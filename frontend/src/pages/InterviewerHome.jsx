import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { MessageCircle, Filter, Star, Bell } from 'lucide-react';

const InterviewerHome = () => {
    const { user } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);
    const [selectedJobId, setSelectedJobId] = useState(null);
    const [applications, setApplications] = useState([]);
    const [sortBy, setSortBy] = useState('name');
    const [showMessageModal, setShowMessageModal] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [messageText, setMessageText] = useState('');
    const [showFeedbackModal, setShowFeedbackModal] = useState(false);
    const [feedbackData, setFeedbackData] = useState({ status: '', feedback: '', score: '', appId: '' });
    const [notifications, setNotifications] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const jobsRes = await api.get('/jobs/interviewer/myjobs');
                setJobs(jobsRes.data);
                if (jobsRes.data.length > 0) setSelectedJobId(jobsRes.data[0]._id);
                
                const notifRes = await api.get('/notifications');
                setNotifications(notifRes.data);
            } catch (e) {
                console.error(e);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        if (selectedJobId) {
            const fetchApplications = async () => {
                const res = await api.get(`/applications/job/${selectedJobId}`);
                setApplications(res.data);
            };
            fetchApplications();
        }
    }, [selectedJobId]);

    const handleUpdateStatus = async (appId, status, feedback, score) => {
        try {
            await api.put(`/applications/${appId}`, { status, feedback, score });
            setApplications(apps => apps.map(app =>
                app._id === appId ? { ...app, status, feedback, score } : app
            ));
        } catch (error) {
            alert('Failed to update status');
        }
    };

    const handleSendMessage = async () => {
        try {
            await api.post('/messages', {
                recipient: selectedStudent._id,
                message: messageText,
                relatedJob: selectedJobId
            });
            alert('Message sent successfully');
            setShowMessageModal(false);
            setMessageText('');
        } catch (error) {
            alert('Failed to send message');
        }
    };

    const sortedApplications = [...applications].sort((a, b) => {
        switch(sortBy) {
            case 'cgpa':
                return (b.student.profileData?.cgpa || 0) - (a.student.profileData?.cgpa || 0);
            case 'name':
                return a.student.name.localeCompare(b.student.name);
            case 'department':
                return (a.student.profileData?.department || '').localeCompare(b.student.profileData?.department || '');
            default:
                return 0;
        }
    });

    const stats = {
        total: applications.length,
        selected: applications.filter(a => a.status === 'Selected').length,
        rejected: applications.filter(a => a.status === 'Rejected').length,
        pending: applications.filter(a => a.status === 'Applied' || a.status === 'Verified').length,
    };

    return (
        <div className="page-container" style={{ marginTop: '5rem' }}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '2rem' }}>Interviewer Dashboard</h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                    <h3 style={{ fontSize: '2rem', color: 'var(--accent-primary)' }}>{stats.total}</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Total Applicants</p>
                </div>
                <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                    <h3 style={{ fontSize: '2rem', color: 'var(--success)' }}>{stats.selected}</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Selected</p>
                </div>
                <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                    <h3 style={{ fontSize: '2rem', color: 'var(--danger)' }}>{stats.rejected}</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Rejected</p>
                </div>
                <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                    <h3 style={{ fontSize: '2rem', color: 'var(--warning)' }}>{stats.pending}</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Pending</p>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                {jobs.map(job => (
                    <button
                        key={job._id}
                        onClick={() => setSelectedJobId(job._id)}
                        className={selectedJobId === job._id ? 'btn-primary' : 'btn-secondary'}
                        style={{ whiteSpace: 'nowrap' }}
                    >
                        {job.title}
                    </button>
                ))}
            </div>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '15px', alignItems: 'center' }}>
                <Filter size={16} color="#666" />
                <span style={{ fontSize: '14px', color: '#666' }}>Sort by:</span>
                <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className="glass-input"
                    style={{ backgroundColor: 'white', width: 'auto', minWidth: '150px' }}
                >
                    <option value="name">Sort by Name</option>
                    <option value="cgpa">Sort by CGPA</option>
                    <option value="department">Sort by Department</option>
                </select>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Applicants</h3>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'left' }}>
                                <th style={{ padding: '1rem' }}>Name</th>
                                <th style={{ padding: '1rem' }}>Department</th>
                                <th style={{ padding: '1rem' }}>CGPA</th>
                                <th style={{ padding: '1rem' }}>Status</th>
                                <th style={{ padding: '1rem' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedApplications.map(app => (
                                <tr key={app._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <td style={{ padding: '1rem' }}>
                                        <div>
                                            <div>{app.student.name}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                                {app.student.profileData?.areaOfInterest}
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>{app.student.profileData?.department}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <Star size={14} color="gold" />
                                            {app.student.profileData?.cgpa}
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '20px',
                                            fontSize: '0.85rem',
                                            backgroundColor: app.status === 'Selected' ? 'rgba(16, 185, 129, 0.2)' :
                                                app.status === 'Rejected' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                                            color: app.status === 'Selected' ? 'var(--success)' :
                                                app.status === 'Rejected' ? 'var(--danger)' : 'var(--warning)'
                                        }}>
                                            {app.status}
                                        </span>
                                        {app.score && <div style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Score: {app.score}</div>}
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                            <button
                                                onClick={() => {
                                                    setFeedbackData({ status: 'Selected', feedback: '', score: '', appId: app._id });
                                                    setShowFeedbackModal(true);
                                                }}
                                                className="btn-secondary"
                                                style={{ color: 'var(--success)', borderColor: 'var(--success)', fontSize: '0.8rem' }}
                                            >
                                                Select
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setFeedbackData({ status: 'Rejected', feedback: '', score: '', appId: app._id });
                                                    setShowFeedbackModal(true);
                                                }}
                                                className="btn-secondary"
                                                style={{ color: 'var(--danger)', borderColor: 'var(--danger)', fontSize: '0.8rem' }}
                                            >
                                                Reject
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setSelectedStudent(app.student);
                                                    setShowMessageModal(true);
                                                }}
                                                className="btn-secondary"
                                                style={{ fontSize: '0.8rem' }}
                                            >
                                                <MessageCircle size={14} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            {/* Message Modal */}
            {showMessageModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', zIndex: 1000
                }}>
                    <div className="glass-panel" style={{ padding: '2rem', width: '400px' }}>
                        <h3>Send Message to {selectedStudent?.name}</h3>
                        <textarea
                            className="glass-input"
                            rows="4"
                            placeholder="Type your message..."
                            value={messageText}
                            onChange={(e) => setMessageText(e.target.value)}
                            style={{ marginTop: '1rem', marginBottom: '1rem' }}
                        />
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button
                                onClick={() => setShowMessageModal(false)}
                                className="btn-secondary"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSendMessage}
                                className="btn-primary"
                                disabled={!messageText.trim()}
                            >
                                Send
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Feedback Modal */}
            {showFeedbackModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', zIndex: 1000
                }}>
                    <div className="glass-panel" style={{ padding: '2rem', width: '400px' }}>
                        <h3>Update Status: {feedbackData.status}</h3>
                        <div style={{ marginTop: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Feedback</label>
                            <textarea
                                className="glass-input"
                                rows="3"
                                placeholder="Enter feedback..."
                                value={feedbackData.feedback}
                                onChange={(e) => setFeedbackData({...feedbackData, feedback: e.target.value})}
                                style={{ marginBottom: '1rem' }}
                            />
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Score</label>
                            <input
                                type="text"
                                className="glass-input"
                                placeholder="Enter score..."
                                value={feedbackData.score}
                                onChange={(e) => setFeedbackData({...feedbackData, score: e.target.value})}
                                style={{ marginBottom: '1rem' }}
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button
                                onClick={() => setShowFeedbackModal(false)}
                                className="btn-secondary"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    handleUpdateStatus(feedbackData.appId, feedbackData.status, feedbackData.feedback, feedbackData.score);
                                    setShowFeedbackModal(false);
                                    setFeedbackData({ status: '', feedback: '', score: '', appId: '' });
                                }}
                                className="btn-primary"
                            >
                                Update Status
                            </button>
                        </div>
                    </div>
                </div>
            )}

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
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center' }}>No notifications</p>
                            ) : (
                                notifications.slice(0, 5).map(notif => (
                                    <div key={notif._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                                        <p style={{ fontSize: '0.8rem', margin: 0 }}>{notif.message}</p>
                                        <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                                            {new Date(notif.timestamp).toLocaleDateString()}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InterviewerHome;
