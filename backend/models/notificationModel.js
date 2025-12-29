const mongoose = require('mongoose');

const notificationSchema = mongoose.Schema({
    message: { type: String, required: true },
    targetRole: {
        type: String,
        enum: ['Student', 'Interviewer', 'Admin', 'All'],
        default: 'All'
    },
    timestamp: { type: Date, default: Date.now }
});

const Notification = mongoose.model('Notification', notificationSchema);
module.exports = Notification;
