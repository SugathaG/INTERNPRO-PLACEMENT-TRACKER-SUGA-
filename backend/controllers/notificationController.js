const asyncHandler = require('express-async-handler');
const Notification = require('../models/notificationModel');

// @desc    Get notifications
// @route   GET /api/notifications
// @access  Private
const getNotifications = asyncHandler(async (req, res) => {
    // Return notifications that target 'All' or the user's role
    const notifications = await Notification.find({
        targetRole: { $in: ['All', req.user.role] }
    }).sort({ createdAt: -1 });
    res.json(notifications);
});

// @desc    Create notification
// @route   POST /api/notifications
// @access  Private/Admin
const createNotification = asyncHandler(async (req, res) => {
    const { message, targetRole } = req.body;

    const notification = new Notification({
        message,
        targetRole
    });

    const createdNotification = await notification.save();
    res.status(201).json(createdNotification);
});

module.exports = { getNotifications, createNotification };
