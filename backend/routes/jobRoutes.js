const express = require('express');
const router = express.Router();
const {
    getJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob,
    getInterviewerJobs
} = require('../controllers/jobController');
const { protect, admin, interviewer } = require('../middleware/authMiddleware');

router.route('/')
    .get(getJobs)
    .post(protect, admin, createJob);

router.route('/interviewer/myjobs')
    .get(protect, interviewer, getInterviewerJobs);

router.route('/:id')
    .get(getJobById)
    .put(protect, admin, updateJob)
    .delete(protect, admin, deleteJob);

module.exports = router;
