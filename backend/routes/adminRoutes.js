const express = require('express');
const router = express.Router();
const {
  adminLogin, getDashboard, getAllUsers, toggleBlockUser,
  getAllProperties, adminDeleteProperty, getAllMessages
} = require('../controllers/adminController');
const { adminProtect } = require('../middleware/auth');

router.post('/login', adminLogin);
router.get('/dashboard', adminProtect, getDashboard);
router.get('/users', adminProtect, getAllUsers);
router.put('/users/:id/block', adminProtect, toggleBlockUser);
router.get('/properties', adminProtect, getAllProperties);
router.delete('/properties/:id', adminProtect, adminDeleteProperty);
router.get('/messages', adminProtect, getAllMessages);

module.exports = router;
