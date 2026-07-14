const express = require('express');
const router = express.Router();
const { sendMessage, replyMessage, getInbox, getSent, getMessageThread, getUnreadCount } = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/send', sendMessage);
router.post('/reply/:id', replyMessage);
router.get('/inbox', getInbox);
router.get('/sent', getSent);
router.get('/unread-count', getUnreadCount);
router.get('/:id', getMessageThread);

module.exports = router;
