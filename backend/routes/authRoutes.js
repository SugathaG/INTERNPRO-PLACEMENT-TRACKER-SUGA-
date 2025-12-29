const express = require('express');
const router = express.Router();
const { registerUser, authUser, updateUserProfile, getUserProfile, getMe, getInterviewers, getPlacementStatus } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', authUser);
router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);
router.get('/me', protect, getMe);
router.get('/interviewers', protect, getInterviewers);
router.get('/placement-status/:registerNumber', getPlacementStatus);

module.exports = router;
