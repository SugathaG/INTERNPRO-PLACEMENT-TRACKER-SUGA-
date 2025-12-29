const express = require('express');
const { sendMessage, getMessages, getConversations } = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .post(protect, sendMessage)
    .get(protect, getConversations);

router.route('/:userId')
    .get(protect, getMessages);

module.exports = router;