const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  city: {
    type: String,
    required: [true, 'City is required'],
    enum: ['Nagpur', 'Amravati', 'Yavatmal', 'Akola', 'Washim']
  },
  area: {
    type: String,
    required: [true, 'Area/Location is required'],
    trim: true
  },
  propertyType: {
    type: String,
    required: [true, 'Property type is required'],
    enum: ['House', 'Flat', 'Plot', 'Villa', 'Shop', 'Office', 'Warehouse', 'Farm Land']
  },
  images: [{
    type: String
  }],
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['Available', 'Sold'],
    default: 'Available'
  },
  bedrooms: {
    type: Number,
    default: null
  },
  bathrooms: {
    type: Number,
    default: null
  },
  squareFeet: {
    type: Number,
    default: null
  },
  isActive: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  },
  savedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, { timestamps: true });

propertySchema.index({ city: 1, propertyType: 1, price: 1 });
propertySchema.index({ title: 'text', description: 'text', area: 'text' });

module.exports = mongoose.model('Property', propertySchema);
