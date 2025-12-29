import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { LogOut, User, Menu } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            background: 'white',
            borderBottom: '1px solid #e0e0e0',
            zIndex: 100,
            padding: '15px 20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#007bff' }}>
                CampusTracker
            </div>

            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                {user ? (
                    <>
                        <span style={{ color: '#666', fontSize: '14px' }}>
                            Welcome, {user.name} ({user.role})
                        </span>
                        {user.role === 'Student' && (
                            <>
                                <Link to="/student/messages" style={{ color: '#007bff', textDecoration: 'none' }}>Messages</Link>
                                <Link to="/student/profile" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <User size={20} />
                                </Link>
                            </>
                        )}
                        {user.role === 'Interviewer' && (
                            <Link to="/interviewer/messages" style={{ color: '#007bff', textDecoration: 'none' }}>Messages</Link>
                        )}
                        <button onClick={handleLogout} className="btn-secondary" style={{ padding: '8px 15px', display: 'flex', gap: '5px', alignItems: 'center' }}>
                            <LogOut size={16} /> Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/placement-status" style={{ color: '#007bff', textDecoration: 'none' }}>Check Status</Link>
                        <Link to="/login" style={{ color: '#007bff', textDecoration: 'none' }}>Login</Link>
                        <Link to="/register" className="btn-primary" style={{ padding: '8px 20px', textDecoration: 'none' }}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
