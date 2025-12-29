const asyncHandler = require('express-async-handler');
const Application = require('../models/applicationModel');
const Job = require('../models/jobModel');
const Notification = require('../models/notificationModel');

// @desc    Apply for a job
// @route   POST /api/applications
// @access  Private/Student
const applyForJob = asyncHandler(async (req, res) => {
    const { jobId } = req.body;
    const studentId = req.user._id;

    // Check if already applied
    const existingApplication = await Application.findOne({ student: studentId, job: jobId });
    if (existingApplication) {
        res.status(400);
        throw new Error('You have already applied for this job');
    }

    const job = await Job.findById(jobId);
    if (!job) {
        res.status(404);
        throw new Error('Job not found');
    }

    // Check Eligibility (Basic CGPA Check)
    if (req.user.profileData && req.user.profileData.cgpa) {
        if (req.user.profileData.cgpa < job.eligibility.minCGPA) {
            res.status(400);
            throw new Error('You do not meet the CGPA eligibility criteria');
        }
    }

    const application = new Application({
        student: studentId,
        job: jobId,
        status: 'Applied'
    });

    const createdApplication = await application.save();

    // Notify Interviewer (Optional - logic can be complex, so kept simple for now)

    res.status(201).json(createdApplication);
});

// @desc    Get logged in student's applications
// @route   GET /api/applications/my
// @access  Private/Student
const getMyApplications = asyncHandler(async (req, res) => {
    const applications = await Application.find({ student: req.user._id })
        .populate('job', 'title company deadline');
    res.json(applications);
});

// @desc    Get applications for a job (For Admin/Interviewer)
// @route   GET /api/applications/job/:jobId
// @access  Private/Admin/Interviewer
const getJobApplications = asyncHandler(async (req, res) => {
    const applications = await Application.find({ job: req.params.jobId })
        .populate('student', 'name email profileData');
    res.json(applications);
});

// @desc    Update application status
// @route   PUT /api/applications/:id
// @access  Private/Interviewer/Admin
const updateApplicationStatus = asyncHandler(async (req, res) => {
    const { status, feedback, score } = req.body;

    const application = await Application.findById(req.params.id);

    if (application) {
        application.status = status || application.status;
        application.feedback = feedback || application.feedback;
        application.score = score || application.score;

        const updatedApplication = await application.save();

        // Create Notification for Student
        const notif = new Notification({
            message: `Your application for job ${application.job} status has been updated to ${status}`,
            targetRole: 'Student' // Ideally target specific user, but schema was generic. I might need to update schema if I want user specific notifs.
            // For now, let's assume global notifs or frontend filtering for simplicity, OR update schema to support specific user targeting.
        });
        // Note: The requested schema for Notification was "Message, TargetRole, Timestamp". 
        // Often it's better to have a 'recipient' field. I will stick to schema but maybe add 'All' or specific handling.

        await notif.save();

        res.json(updatedApplication);
    } else {
        res.status(404);
        throw new Error('Application not found');
    }
});

module.exports = {
    applyForJob,
    getMyApplications,
    getJobApplications,
    updateApplicationStatus
};
