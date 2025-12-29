import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Bell, Briefcase, CheckCircle, XCircle, Clock, User } from 'lucide-react';

const StudentHome = () => {
    const { user } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [filter, setFilter] = useState('');
    const [jobTypeFilter, setJobTypeFilter] = useState('All');
    const [showNotifications, setShowNotifications] = useState(false);



    useEffect(() => {
        const fetchData = async () => {
            try {
                const jobsRes = await api.get('/jobs');
                setJobs(jobsRes.data);

                const appsRes = await api.get('/applications/my');
                setApplications(appsRes.data);

                const notifRes = await api.get('/notifications');
                setNotifications(notifRes.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchData();
    }, []);

    const handleApply = async (jobId) => {
        try {
            await api.post('/applications', { jobId });
            alert('Applied Successfully!');
            // Refresh
            const appsRes = await api.get('/applications/my');
            setApplications(appsRes.data);
        } catch (error) {
            alert(error.response?.data?.message || 'Error applying');
        }
    };

    const hasApplied = (jobId) => applications.some(app => app.job._id === jobId);

    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(filter.toLowerCase()) ||
            job.company.toLowerCase().includes(filter.toLowerCase());
        const matchesType = jobTypeFilter === 'All' || job.jobType === jobTypeFilter;
        return matchesSearch && matchesType;
    });





    return (
        <div className="page-container" style={{ marginTop: '5rem', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
                <div style={{ width: '100%', maxWidth: '900px' }}>
                    {/* Available Jobs Section */}
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', textAlign: 'center' }}>Available Jobs</h2>
                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                            <input
                                type="text"
                                placeholder="Search jobs..."
                                className="glass-input"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                style={{ flex: 1 }}
                            />
                            <select
                                className="glass-input"
                                value={jobTypeFilter}
                                onChange={(e) => setJobTypeFilter(e.target.value)}
                                style={{ backgroundColor: 'white', width: '150px' }}
                            >
                                <option value="All">All Types</option>
                                <option value="Placement">Placements</option>
                                <option value="Internship">Internships</option>
                            </select>
                        </div>
                        <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '3rem' }}>
                            {filteredJobs.map(job => (
                                <motion.div
                                    key={job._id}
                                    whileHover={{ scale: 1.01 }}
                                    className="glass-panel"
                                    style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                                >
                                    <div>
                                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{job.title}</h3>
                                        <p style={{ color: '#666' }}>{job.company} • Min CGPA: {job.eligibility.minCGPA}</p>
                                        <p style={{ fontSize: '0.875rem', marginTop: '0.5rem', opacity: 0.8 }}>{job.description}</p>
                                    </div>
                                    <div>
                                        {hasApplied(job._id) ? (
                                            <span style={{ color: '#28a745', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                <CheckCircle size={18} /> Applied
                                            </span>
                                        ) : (
                                            <button
                                                className="btn-primary"
                                                onClick={() => handleApply(job._id)}
                                                disabled={user.profileData?.cgpa < job.eligibility.minCGPA}
                                                style={{ opacity: user.profileData?.cgpa < job.eligibility.minCGPA ? 0.5 : 1 }}
                                            >
                                                Apply Now
                                            </button>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Application Status Section */}
                    <div>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', textAlign: 'center' }}>My Applications Status</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                            {applications.map(app => (
                                <motion.div
                                    key={app._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="glass-panel" 
                                    style={{ padding: '1.5rem' }}
                                >
                                    <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{app.job.title}</h4>
                                    <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>{app.job.company}</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                        {app.status === 'Selected' ? <CheckCircle color="#28a745" size={16} /> :
                                            app.status === 'Rejected' ? <XCircle color="#dc3545" size={16} /> :
                                                <Clock color="#ffc107" size={16} />}
                                        <span style={{
                                            color: app.status === 'Selected' ? '#28a745' :
                                                app.status === 'Rejected' ? '#dc3545' : '#ffc107',
                                            fontWeight: 'bold'
                                        }}>
                                            {app.status}
                                        </span>
                                    </div>
                                    {app.score && <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Score: <strong>{app.score}</strong></p>}
                                    {app.feedback && (
                                        <div style={{ marginTop: '1rem', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px', border: '1px solid #e0e0e0' }}>
                                            <p style={{ fontSize: '0.85rem', margin: 0 }}><strong>Feedback:</strong> {app.feedback}</p>
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Notification Button */}
            <button
                onClick={() => setShowNotifications(!showNotifications)}
                style={{
                    position: 'fixed',
                    top: '80px',
                    right: '20px',
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: '#007bff',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 1000,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                }}
            >
                <Bell size={20} color="white" />
                {notifications.length > 0 && (
                    <span style={{
                        position: 'absolute',
                        top: '-5px',
                        right: '-5px',
                        background: '#ef4444',
                        color: 'white',
                        borderRadius: '50%',
                        width: '20px',
                        height: '20px',
                        fontSize: '0.7rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        {notifications.length}
                    </span>
                )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
                <div style={{
                    position: 'fixed',
                    top: '140px',
                    right: '20px',
                    width: '300px',
                    zIndex: 999
                }}>
                    <div className="glass-panel" style={{ padding: '1rem' }}>
                        <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Notifications</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '300px', overflowY: 'auto' }}>
                            {notifications.length === 0 ? (
                                <p style={{ fontSize: '0.8rem', color: '#666', textAlign: 'center' }}>No notifications</p>
                            ) : (
                                notifications.slice(0, 5).map(notif => (
                                    <div key={notif._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                                        <p style={{ fontSize: '0.8rem', margin: 0 }}>{notif.message}</p>
                                        <span style={{ fontSize: '0.7rem', color: '#666' }}>
                                            {new Date(notif.timestamp).toLocaleDateString()}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
            
            {/* Account Logo at Bottom */}
            <Link to="/student/profile" style={{ position: 'fixed', bottom: '20px', right: '20px', textDecoration: 'none' }}>
                <div style={{
                    width: '60px', height: '60px',
                    borderRadius: '50%',
                    background: '#28a745',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    cursor: 'pointer'
                }}>
                    <User size={24} color="white" />
                </div>
            </Link>
        </div>
    );
};

export default StudentHome;
