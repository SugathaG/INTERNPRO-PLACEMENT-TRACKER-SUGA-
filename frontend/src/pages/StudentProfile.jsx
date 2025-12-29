import { useState, useContext, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';

const StudentProfile = () => {
    const { user, updateProfile } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        section: '',
        cgpa: '',
        backlogs: '',
        linkedin: '',
        areaOfInterest: '',
        tenthMarks: '',
        twelfthMarks: '',
        phone: '',
        dateOfBirth: '',
        gender: '',
        skills: '',
        internships: '',
        languages: ''
    });

    useEffect(() => {
        if (user && user.profileData) {
            setFormData({
                section: user.profileData.section || '',
                cgpa: user.profileData.cgpa || '',
                backlogs: user.profileData.backlogs || '',
                linkedin: user.profileData.linkedin || '',
                areaOfInterest: user.profileData.areaOfInterest || '',
                tenthMarks: user.profileData.tenthMarks || '',
                twelfthMarks: user.profileData.twelfthMarks || '',
                phone: user.profileData.phone || '',
                dateOfBirth: user.profileData.dateOfBirth || '',
                gender: user.profileData.gender || '',
                skills: user.profileData.skills || '',
                internships: user.profileData.internships || '',
                languages: user.profileData.languages || ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateProfile({ profileData: formData });
            alert('Profile Updated Successfully');
        } catch (error) {
            alert('Failed to update profile');
        }
    };

    if (!user) return null;

    return (
        <div className="page-container" style={{ marginTop: '5rem', display: 'flex', justifyContent: 'center' }}>
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="glass-panel"
                style={{ padding: '2rem', width: '100%', maxWidth: '800px' }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                    <div style={{
                        width: '80px', height: '80px',
                        borderRadius: '50%',
                        background: 'var(--accent-gradient)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '2rem', fontWeight: 'bold'
                    }}>
                        {user.name.charAt(0)}
                    </div>
                    <div>
                        <h2 style={{ fontSize: '1.75rem' }}>{user.name}</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>{user.profileData?.registerNumber} • {user.profileData?.department} • Section {user.profileData?.section}</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    {/* Personal Information */}
                    <div style={{ gridColumn: 'span 2' }}>
                        <h3 style={{ marginBottom: '15px', color: '#333', borderBottom: '2px solid #007bff', paddingBottom: '5px' }}>Personal Information</h3>
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Section</label>
                        <input type="text" name="section" className="glass-input" value={formData.section} onChange={handleChange} />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Phone Number</label>
                        <input type="tel" name="phone" className="glass-input" value={formData.phone} onChange={handleChange} />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Date of Birth</label>
                        <input type="text" name="dateOfBirth" className="glass-input" placeholder="DD/MM/YYYY" value={formData.dateOfBirth} onChange={handleChange} />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Gender</label>
                        <select name="gender" className="glass-input" value={formData.gender} onChange={handleChange}>
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>


                    {/* Academic Information */}
                    <div style={{ gridColumn: 'span 2' }}>
                        <h3 style={{ marginBottom: '15px', marginTop: '20px', color: '#333', borderBottom: '2px solid #007bff', paddingBottom: '5px' }}>Academic Information</h3>
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>CGPA (0-10)</label>
                        <input type="number" step="0.01" name="cgpa" className="glass-input" value={formData.cgpa} onChange={handleChange} />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Current Backlogs</label>
                        <input type="number" name="backlogs" className="glass-input" value={formData.backlogs} onChange={handleChange} />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>10th Marks (%)</label>
                        <input type="text" name="tenthMarks" className="glass-input" value={formData.tenthMarks} onChange={handleChange} />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>12th Marks (%)</label>
                        <input type="text" name="twelfthMarks" className="glass-input" value={formData.twelfthMarks} onChange={handleChange} />
                    </div>

                    {/* Professional Information */}
                    <div style={{ gridColumn: 'span 2' }}>
                        <h3 style={{ marginBottom: '15px', marginTop: '20px', color: '#333', borderBottom: '2px solid #007bff', paddingBottom: '5px' }}>Professional Information</h3>
                    </div>
                    <div style={{ gridColumn: 'span 2' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>LinkedIn Profile URL</label>
                        <input type="url" name="linkedin" className="glass-input" value={formData.linkedin} onChange={handleChange} />
                    </div>
                    <div style={{ gridColumn: 'span 2' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Technical Skills</label>
                        <textarea name="skills" className="glass-input" rows="2" placeholder="e.g., Java, Python, React, SQL..." value={formData.skills} onChange={handleChange}></textarea>
                    </div>
                    <div style={{ gridColumn: 'span 2' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Areas of Interest</label>
                        <textarea name="areaOfInterest" className="glass-input" rows="2" value={formData.areaOfInterest} onChange={handleChange}></textarea>
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Internships/Work Experience</label>
                        <textarea name="internships" className="glass-input" rows="2" value={formData.internships} onChange={handleChange}></textarea>
                    </div>


                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Languages Known</label>
                        <input type="text" name="languages" className="glass-input" placeholder="e.g., English, Hindi, Tamil..." value={formData.languages} onChange={handleChange} />
                    </div>

                    <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
                        <button type="submit" className="btn-primary" style={{ padding: '12px 30px' }}>
                            Save Profile
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default StudentProfile;
