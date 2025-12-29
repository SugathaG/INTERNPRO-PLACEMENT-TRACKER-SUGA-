const mongoose = require('mongoose');

const jobSchema = mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    description: { type: String },
    jobType: { type: String, enum: ['Placement', 'Internship'], default: 'Placement' },
    eligibility: {
        minCGPA: { type: Number, required: true },
        department: [String],
    },
    assignedInterviewer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    deadline: { type: Date, required: true },
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User' // Admin who posted it
    }
}, { timestamps: true });

const Job = mongoose.model('Job', jobSchema);
module.exports = Job;
