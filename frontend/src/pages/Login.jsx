import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Student');
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const user = await login(email, password);
            // Redirect based on role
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
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel"
                style={{ padding: '30px', width: '100%', maxWidth: '400px' }}
            >
                <h2 style={{ fontSize: '24px', marginBottom: '10px', textAlign: 'center', color: '#333' }}>Welcome Back</h2>
                <p style={{ color: '#666', textAlign: 'center', marginBottom: '20px', fontSize: '14px' }}>
                    Login to your account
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
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Login As</label>
                        <select
                            className="glass-input"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            style={{ backgroundColor: 'white' }}
                        >
                            <option value="Student">Student</option>
                            <option value="Interviewer">Interviewer</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Email Address</label>
                        <input
                            type="email"
                            className="glass-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={role === 'Student' ? 'you@sece.ac.in' : 'your@email.com'}
                            required
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Password</label>
                        <input
                            type="password"
                            className="glass-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button type="submit" className="btn-primary" style={{ marginTop: '10px', width: '100%' }}>
                        Sign In
                    </button>
                </form>

                <p style={{ marginTop: '15px', textAlign: 'center', color: '#666', fontSize: '14px' }}>
                    Don't have an account? <Link to="/register" style={{ color: '#007bff', textDecoration: 'underline' }}>Register</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Login;
