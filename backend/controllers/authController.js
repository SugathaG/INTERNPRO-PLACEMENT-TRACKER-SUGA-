const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const generateToken = require('../utils/generateToken');

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
            profileData: user.profileData, // Include for students
        });
    } else {
        res.status(401);
        throw new Error('Invalid email or password');
    }
});

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password, role, profileData, companyName, employeeId } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    // Role validation
    if (role === 'Student' && !email.endsWith('@sece.ac.in')) {
        res.status(400);
        throw new Error('Students must use @sece.ac.in email');
    }

    const user = await User.create({
        name,
        email,
        password,
        role,
        profileData: role === 'Student' ? profileData : undefined,
        companyName: role === 'Interviewer' ? companyName : undefined,
        employeeId: role === 'Interviewer' ? employeeId : undefined,
    });

    if (user) {
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            profileData: user.profileData,
            companyName: user.companyName,
            employeeId: user.employeeId,
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateUserProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        if (req.body.password) {
            user.password = req.body.password;
        }

        // Update role specific data
        if (user.role === 'Student' && req.body.profileData) {
            user.profileData = { ...user.profileData, ...req.body.profileData };
        }
        if (user.role === 'Interviewer') {
            user.companyName = req.body.companyName || user.companyName;
            user.employeeId = req.body.employeeId || user.employeeId;
        }

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
            token: generateToken(updatedUser._id),
            profileData: updatedUser.profileData,
            companyName: updatedUser.companyName,
            employeeId: updatedUser.employeeId,
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc Get current logged in user
// @route GET /api/auth/me
// @access Private
const getMe = asyncHandler(async (req, res) => {
    res.status(200).json(req.user);
})

// @desc Get all interviewers
// @route GET /api/auth/interviewers
// @access Private/Admin
const getInterviewers = asyncHandler(async (req, res) => {
    const interviewers = await User.find({ role: 'Interviewer' }).select('_id name companyName employeeId');
    res.json(interviewers);
});

// @desc Get placement status by register number
// @route GET /api/auth/placement-status/:registerNumber
// @access Public
const getPlacementStatus = asyncHandler(async (req, res) => {
    const Application = require('../models/applicationModel');
    const { registerNumber } = req.params;
    const { department, section, company } = req.query;
    
    const student = await User.findOne({ 
        'profileData.registerNumber': registerNumber,
        'profileData.department': department,
        'profileData.section': section
    });
    
    if (!student) {
        res.status(404);
        throw new Error('Student not found');
    }
    
    const applications = await Application.find({ student: student._id })
        .populate('job', 'title company jobType')
        .populate('student', 'name profileData');
    
    const filteredApps = company ? 
        applications.filter(app => app.job.company.toLowerCase().includes(company.toLowerCase())) : 
        applications;
    
    res.json({
        student: {
            name: student.name,
            registerNumber: student.profileData.registerNumber,
            department: student.profileData.department,
            section: student.profileData.section
        },
        applications: filteredApps
    });
});

module.exports = { authUser, registerUser, getUserProfile, updateUserProfile, getMe, getInterviewers, getPlacementStatus };
