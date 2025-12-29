const express = require('express');
const router = express.Router();
const { getNotifications, createNotification } = require('../controllers/notificationController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getNotifications)
    .post(protect, admin, createNotification);

module.exports = router;
