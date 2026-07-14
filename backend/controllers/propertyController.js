const Property = require('../models/Property');
const User = require('../models/User');
const path = require('path');
const fs = require('fs');

exports.createProperty = async (req, res) => {
  try {
    const { title, description, price, city, area, propertyType, bedrooms, bathrooms, squareFeet } = req.body;
    const images = req.files ? req.files.map(f => `/uploads/${f.filename}`) : [];
    const property = await Property.create({
      title, description, price: Number(price), city, area, propertyType,
      bedrooms: bedrooms ? Number(bedrooms) : null,
      bathrooms: bathrooms ? Number(bathrooms) : null,
      squareFeet: squareFeet ? Number(squareFeet) : null,
      images,
      owner: req.user._id
    });
    await property.populate('owner', 'name contactNumber city');
    res.status(201).json({ success: true, message: 'Property listed successfully', property });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getProperties = async (req, res) => {
  try {
    const { city, propertyType, minPrice, maxPrice, status, search, page = 1, limit = 9 } = req.query;
    const query = { isActive: true };
    if (city) query.city = city;
    if (propertyType) query.propertyType = propertyType;
    if (status) query.status = status;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { area: { $regex: search, $options: 'i' } }
      ];
    }
    const total = await Property.countDocuments(query);
    const properties = await Property.find(query)
      .populate('owner', 'name contactNumber city')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({
      success: true,
      properties,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit),
        limit: Number(limit)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('owner', 'name contactNumber city email');
    if (!property || !property.isActive) {
      return res.status(404).json({ success: false, message: 'Property not found' });
    }
    property.views += 1;
    await property.save();
    res.json({ success: true, property });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getRecommendedProperties = async (req, res) => {
  try {
    const userCity = req.user.city;
    const cityProperties = await Property.find({ city: userCity, isActive: true, status: 'Available' })
      .populate('owner', 'name city')
      .sort({ createdAt: -1 })
      .limit(6);
    const otherProperties = await Property.find({ city: { $ne: userCity }, isActive: true, status: 'Available' })
      .populate('owner', 'name city')
      .sort({ createdAt: -1 })
      .limit(6);
    res.json({ success: true, recommended: cityProperties, others: otherProperties });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getRecentProperties = async (req, res) => {
  try {
    const properties = await Property.find({ isActive: true, status: 'Available' })
      .populate('owner', 'name city')
      .sort({ createdAt: -1 })
      .limit(8);
    res.json({ success: true, properties });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    const updates = req.body;
    if (req.files && req.files.length > 0) {
      updates.images = req.files.map(f => `/uploads/${f.filename}`);
    }
    const updated = await Property.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true })
      .populate('owner', 'name contactNumber city');
    res.json({ success: true, message: 'Property updated', property: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    property.isActive = false;
    await property.save();
    res.json({ success: true, message: 'Property deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMyProperties = async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.user._id, isActive: true })
      .sort({ createdAt: -1 });
    res.json({ success: true, properties });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.toggleSaveProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
    const user = await User.findById(req.user._id);
    const idx = user.savedProperties.indexOf(req.params.id);
    if (idx === -1) {
      user.savedProperties.push(req.params.id);
      property.savedBy.push(req.user._id);
      await user.save(); await property.save();
      return res.json({ success: true, saved: true, message: 'Property saved to favorites' });
    } else {
      user.savedProperties.splice(idx, 1);
      property.savedBy = property.savedBy.filter(id => id.toString() !== req.user._id.toString());
      await user.save(); await property.save();
      return res.json({ success: true, saved: false, message: 'Removed from favorites' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
