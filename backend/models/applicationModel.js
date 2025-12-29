const mongoose = require('mongoose');

const applicationSchema = mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    job: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true
    },
    status: {
        type: String,
        enum: ['Applied', 'Verified', 'Interviewed', 'Selected', 'Rejected'],
        default: 'Applied'
    },
    feedback: { type: String },
    score: { type: String },
}, { timestamps: true });

const Application = mongoose.model('Application', applicationSchema);
module.exports = Application;
