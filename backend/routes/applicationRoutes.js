const express = require('express');
const router = express.Router();
const {
    applyForJob,
    getMyApplications,
    getJobApplications,
    updateApplicationStatus
} = require('../controllers/applicationController');
const { protect, admin, interviewer } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, applyForJob);

router.route('/my')
    .get(protect, getMyApplications);

router.route('/job/:jobId')
    .get(protect, getJobApplications); // Admin or Interviewer can use this

router.route('/:id')
    .put(protect, updateApplicationStatus); // Admin or Interviewer

module.exports = router;
