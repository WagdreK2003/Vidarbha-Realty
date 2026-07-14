const express = require('express');
const router = express.Router();
const {
  createProperty, getProperties, getPropertyById, getRecommendedProperties,
  getRecentProperties, updateProperty, deleteProperty, getMyProperties, toggleSaveProperty
} = require('../controllers/propertyController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getProperties);
router.get('/recent', getRecentProperties);
router.get('/recommended', protect, getRecommendedProperties);
router.get('/my-listings', protect, getMyProperties);
router.get('/:id', getPropertyById);
router.post('/', protect, upload.array('images', 6), createProperty);
router.put('/:id', protect, upload.array('images', 6), updateProperty);
router.delete('/:id', protect, deleteProperty);
router.post('/save/:id', protect, toggleSaveProperty);

module.exports = router;
