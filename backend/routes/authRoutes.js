const express = require('express');
const router = express.Router();
const { register, login, getProfile, updateProfile, saveProperty } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.post('/save-property/:propertyId', protect, saveProperty);

module.exports = router;
