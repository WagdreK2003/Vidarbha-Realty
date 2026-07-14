const Message = require('../models/Message');
const Property = require('../models/Property');

exports.sendMessage = async (req, res) => {
  try {
    const { subject, message, propertyId } = req.body;
    const property = await Property.findById(propertyId);
    if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
    if (property.owner.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'Cannot message yourself' });
    }
    const newMessage = await Message.create({
      property: propertyId,
      sender: req.user._id,
      receiver: property.owner,
      subject,
      message
    });
    await newMessage.populate([
      { path: 'sender', select: 'name email city' },
      { path: 'receiver', select: 'name email city' },
      { path: 'property', select: 'title city price' }
    ]);
    res.status(201).json({ success: true, message: 'Message sent successfully', data: newMessage });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.replyMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const parentMsg = await Message.findById(req.params.id).populate('property');
    if (!parentMsg) return res.status(404).json({ success: false, message: 'Message not found' });
    const receiverId = parentMsg.sender.toString() === req.user._id.toString()
      ? parentMsg.receiver
      : parentMsg.sender;
    const reply = await Message.create({
      property: parentMsg.property._id,
      sender: req.user._id,
      receiver: receiverId,
      subject: `Re: ${parentMsg.subject}`,
      message,
      parentMessage: parentMsg._id
    });
    parentMsg.replies.push(reply._id);
    await parentMsg.save();
    await reply.populate([
      { path: 'sender', select: 'name email city' },
      { path: 'receiver', select: 'name email city' },
      { path: 'property', select: 'title city price' }
    ]);
    res.status(201).json({ success: true, message: 'Reply sent', data: reply });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getInbox = async (req, res) => {
  try {
    const messages = await Message.find({ receiver: req.user._id, parentMessage: null })
      .populate('sender', 'name city email')
      .populate('property', 'title city price images')
      .sort({ createdAt: -1 });
    res.json({ success: true, messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getSent = async (req, res) => {
  try {
    const messages = await Message.find({ sender: req.user._id, parentMessage: null })
      .populate('receiver', 'name city email')
      .populate('property', 'title city price images')
      .sort({ createdAt: -1 });
    res.json({ success: true, messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMessageThread = async (req, res) => {
  try {
    const msg = await Message.findById(req.params.id)
      .populate('sender', 'name city email')
      .populate('receiver', 'name city email')
      .populate('property', 'title city price images')
      .populate({
        path: 'replies',
        populate: [
          { path: 'sender', select: 'name city' },
          { path: 'receiver', select: 'name city' }
        ]
      });
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
    if (msg.receiver._id.toString() === req.user._id.toString() && !msg.isRead) {
      msg.isRead = true;
      await msg.save();
    }
    res.json({ success: true, message: msg });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getUnreadCount = async (req, res) => {
  try {
    const count = await Message.countDocuments({ receiver: req.user._id, isRead: false });
    res.json({ success: true, count });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
