import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'Student', // Default role
        // Student specifics
        registerNumber: '',
        department: '',
        section: '',
        // Interviewer specifics
        companyName: '',
        employeeId: ''
    });
    const [error, setError] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const {
                name, email, password, role,
                registerNumber, department, section,
                companyName, employeeId
            } = formData;

            const profileData = role === 'Student' ? { registerNumber, department, section } : {};

            const payload = {
                name, email, password, role,
                profileData,
                companyName: role === 'Interviewer' ? companyName : undefined,
                employeeId: role === 'Interviewer' ? employeeId : undefined
            };

            const user = await register(payload);

            if (user.role === 'Admin') navigate('/admin/home');
            else if (user.role === 'Interviewer') navigate('/interviewer/home');
            else navigate('/student/home');

        } catch (err) {
            setError(err);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            background: '#f8f9fa'
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel"
                style={{ padding: '30px', width: '100%', maxWidth: '500px' }}
            >
                <h2 style={{ fontSize: '24px', marginBottom: '10px', textAlign: 'center', color: '#333' }}>Create Account</h2>
                <p style={{ color: '#666', textAlign: 'center', marginBottom: '20px', fontSize: '14px' }}>
                    Join the platform
                </p>

                {error && (
                    <div style={{
                        background: '#f8d7da',
                        color: '#721c24',
                        padding: '10px',
                        borderRadius: '4px',
                        marginBottom: '15px',
                        textAlign: 'center',
                        border: '1px solid #f5c6cb',
                        fontSize: '14px'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Full Name</label>
                        <input type="text" name="name" className="glass-input" onChange={handleChange} required />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Email Address</label>
                        <input type="email" name="email" className="glass-input" onChange={handleChange} required />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Password</label>
                        <input type="password" name="password" className="glass-input" onChange={handleChange} required />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Role</label>
                        <select name="role" className="glass-input" onChange={handleChange} value={formData.role} style={{ backgroundColor: 'white' }}>
                            <option value="Student">Student</option>
                            <option value="Interviewer">Interviewer</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </div>

                    {formData.role === 'Student' && (
                        <>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Register Number</label>
                                    <input type="text" name="registerNumber" className="glass-input" onChange={handleChange} required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Department</label>
                                    <input type="text" name="department" className="glass-input" onChange={handleChange} required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Section</label>
                                    <input type="text" name="section" className="glass-input" onChange={handleChange} required />
                                </div>
                            </div>
                        </>
                    )}

                    {formData.role === 'Interviewer' && (
                        <>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Company Name</label>
                                    <input type="text" name="companyName" className="glass-input" onChange={handleChange} required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Employee ID</label>
                                    <input type="text" name="employeeId" className="glass-input" onChange={handleChange} required />
                                </div>
                            </div>
                        </>
                    )}

                    <button type="submit" className="btn-primary" style={{ marginTop: '10px', width: '100%' }}>
                        Register
                    </button>
                </form>
                <p style={{ marginTop: '15px', textAlign: 'center', color: '#666', fontSize: '14px' }}>
                    Already have an account? <Link to="/login" style={{ color: '#007bff', textDecoration: 'underline' }}>Login</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Register;
