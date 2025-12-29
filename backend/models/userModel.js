const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ['Admin', 'Student', 'Interviewer'],
        required: true
    },
    // Specific to Student
    profileData: {
        registerNumber: { type: String },
        department: { type: String },
        section: { type: String },
        cgpa: { type: Number },
        backlogs: { type: Number },
        linkedin: { type: String },
        areaOfInterest: { type: String },
        tenthMarks: { type: String },
        twelfthMarks: { type: String },
        phone: { type: String },
        dateOfBirth: { type: String },
        gender: { type: String },
        skills: { type: String },
        internships: { type: String },
        languages: { type: String }
    },
    // Specific to Interviewer
    companyName: { type: String },
    employeeId: { type: String },
}, { timestamps: true });

userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model('User', userSchema);
module.exports = User;
