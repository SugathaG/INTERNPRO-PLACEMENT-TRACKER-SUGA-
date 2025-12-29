const asyncHandler = require('express-async-handler');
const Job = require('../models/jobModel');
const User = require('../models/userModel');

// @desc    Fetch all jobs
// @route   GET /api/jobs
// @access  Public (or Student/Admin)
const getJobs = asyncHandler(async (req, res) => {
    const jobs = await Job.find({}).populate('assignedInterviewer', 'name companyName');
    res.json(jobs);
});

// @desc    Fetch single job
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.id).populate('assignedInterviewer', 'name companyName');

    if (job) {
        res.json(job);
    } else {
        res.status(404);
        throw new Error('Job not found');
    }
});

// @desc    Create a job
// @route   POST /api/jobs
// @access  Private/Admin
const createJob = asyncHandler(async (req, res) => {
    const { title, company, description, jobType, eligibility, assignedInterviewer, deadline } = req.body;

    const job = new Job({
        title,
        company,
        description,
        jobType,
        eligibility,
        assignedInterviewer,
        deadline,
        postedBy: req.user._id
    });

    const createdJob = await job.save();
    res.status(201).json(createdJob);
});

// @desc    Update a job
// @route   PUT /api/jobs/:id
// @access  Private/Admin
const updateJob = asyncHandler(async (req, res) => {
    const { title, company, description, jobType, eligibility, assignedInterviewer, deadline } = req.body;

    const job = await Job.findById(req.params.id);

    if (job) {
        job.title = title;
        job.company = company;
        job.description = description;
        job.jobType = jobType;
        job.eligibility = eligibility;
        job.assignedInterviewer = assignedInterviewer;
        job.deadline = deadline;

        const updatedJob = await job.save();
        res.json(updatedJob);
    } else {
        res.status(404);
        throw new Error('Job not found');
    }
});

// @desc    Delete a job
// @route   DELETE /api/jobs/:id
// @access  Private/Admin
const deleteJob = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.id);

    if (job) {
        await job.deleteOne();
        res.json({ message: 'Job removed' });
    } else {
        res.status(404);
        throw new Error('Job not found');
    }
});

// @desc    Get jobs assigned to an interviewer
// @route   GET /api/jobs/interviewer/myjobs
// @access  Private/Interviewer
const getInterviewerJobs = asyncHandler(async (req, res) => {
    const jobs = await Job.find({ assignedInterviewer: req.user._id });
    res.json(jobs);
});


module.exports = {
    getJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob,
    getInterviewerJobs
};
