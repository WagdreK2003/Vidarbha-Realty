const Admin = require('../models/Admin');
const User = require('../models/User');
const Property = require('../models/Property');
const Message = require('../models/Message');
const jwt = require('jsonwebtoken');

const generateAdminToken = (id) => {
  return jwt.sign({ id }, process.env.ADMIN_JWT_SECRET, { expiresIn: '1d' });
};

exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email }).select('+password');
    if (!admin || !(await admin.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
    }
    const token = generateAdminToken(admin._id);
    res.json({ success: true, token, admin: { _id: admin._id, name: admin.name, email: admin.email, role: admin.role } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const blockedUsers = await User.countDocuments({ isBlocked: true });
    const totalProperties = await Property.countDocuments({ isActive: true });
    const availableProperties = await Property.countDocuments({ isActive: true, status: 'Available' });
    const soldProperties = await Property.countDocuments({ isActive: true, status: 'Sold' });
    const totalMessages = await Message.countDocuments();
    const unreadMessages = await Message.countDocuments({ isRead: false });

    const cities = ['Nagpur', 'Amravati', 'Yavatmal', 'Akola', 'Washim'];
    const cityDistribution = await Promise.all(
      cities.map(async city => ({
        city,
        count: await Property.countDocuments({ city, isActive: true })
      }))
    );

    const propertyTypes = ['House', 'Flat', 'Plot', 'Villa', 'Shop', 'Office', 'Warehouse', 'Farm Land'];
    const typeDistribution = await Promise.all(
      propertyTypes.map(async type => ({
        type,
        count: await Property.countDocuments({ propertyType: type, isActive: true })
      }))
    );

    const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5).select('name email city createdAt isBlocked');
    const recentProperties = await Property.find({ isActive: true }).sort({ createdAt: -1 }).limit(5)
      .populate('owner', 'name').select('title city price propertyType status createdAt');

    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const start = new Date(d.getFullYear(), d.getMonth(), 1);
      const end = new Date(d.getFullYear(), d.getMonth() + 1, 0);
      const count = await Property.countDocuments({ createdAt: { $gte: start, $lte: end }, isActive: true });
      last6Months.push({ month: start.toLocaleString('default', { month: 'short', year: '2-digit' }), count });
    }

    res.json({
      success: true,
      stats: { totalUsers, blockedUsers, totalProperties, availableProperties, soldProperties, totalMessages, unreadMessages },
      cityDistribution,
      typeDistribution,
      recentUsers,
      recentProperties,
      monthlyListings: last6Months
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    const query = {};
    if (search) query.$or = [{ name: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }];
    const total = await User.countDocuments(query);
    const users = await User.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    res.json({ success: true, users, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.toggleBlockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    user.isBlocked = !user.isBlocked;
    await user.save();
    res.json({ success: true, message: `User ${user.isBlocked ? 'blocked' : 'unblocked'} successfully`, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllProperties = async (req, res) => {
  try {
    const { page = 1, limit = 10, city, search } = req.query;
    const query = { isActive: true };
    if (city) query.city = city;
    if (search) query.$or = [{ title: { $regex: search, $options: 'i' } }, { area: { $regex: search, $options: 'i' } }];
    const total = await Property.countDocuments(query);
    const properties = await Property.find(query)
      .populate('owner', 'name email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({ success: true, properties, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.adminDeleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
    property.isActive = false;
    await property.save();
    res.json({ success: true, message: 'Property removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllMessages = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const total = await Message.countDocuments({ parentMessage: null });
    const messages = await Message.find({ parentMessage: null })
      .populate('sender', 'name email')
      .populate('receiver', 'name email')
      .populate('property', 'title city')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({ success: true, messages, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
