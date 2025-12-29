import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { motion } from 'framer-motion';

const AdminHome = () => {
    const [jobs, setJobs] = useState([]);
    const [interviewers, setInterviewers] = useState([]);
    const [stats, setStats] = useState([]);

    const [newJob, setNewJob] = useState({
        title: '', company: '', description: '', jobType: 'Placement',
        eligibility: { minCGPA: 0, department: [] },
        assignedInterviewer: '', deadline: ''
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const jobsRes = await api.get('/jobs');
                setJobs(jobsRes.data);
                
                const interviewersRes = await api.get('/auth/interviewers');
                setInterviewers(interviewersRes.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        fetchData();
    }, []);

    const handleCreateJob = async (e) => {
        e.preventDefault();
        try {
            await api.post('/jobs', {
                ...newJob,
                eligibility: { ...newJob.eligibility, department: newJob.eligibility.department.split(',') }
            });
            alert('Job Posted');
            // Refresh
        } catch (error) {
            alert('Error posting job');
        }
    }

    const handleSendNotification = async (msg, role) => {
        try {
            await api.post('/notifications', { message: msg, targetRole: role });
            alert('Notification Sent');
        } catch (e) { alert('Error sending notification'); }
    }

    return (
        <div className="page-container" style={{ marginTop: '5rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Admin Dashboard</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* Post Job */}
                <motion.div className="glass-panel" style={{ padding: '2rem' }} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                    <h3 style={{ marginBottom: '1rem' }}>Post New Job</h3>
                    <form onSubmit={handleCreateJob} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input type="text" placeholder="Job Title" className="glass-input" required
                            onChange={(e) => setNewJob({ ...newJob, title: e.target.value })} />
                        <input type="text" placeholder="Company" className="glass-input" required
                            onChange={(e) => setNewJob({ ...newJob, company: e.target.value })} />
                        <select className="glass-input" style={{ backgroundColor: '#1e293b' }}
                            onChange={(e) => setNewJob({ ...newJob, jobType: e.target.value })}>
                            <option value="Placement">Placement</option>
                            <option value="Internship">Internship</option>
                        </select>
                        <textarea placeholder="Description" className="glass-input" rows="3"
                            onChange={(e) => setNewJob({ ...newJob, description: e.target.value })} />
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <input type="number" step="0.1" placeholder="Min CGPA" className="glass-input" required
                                onChange={(e) => setNewJob({ ...newJob, eligibility: { ...newJob.eligibility, minCGPA: e.target.value } })} />
                            <input type="date" placeholder="Deadline" className="glass-input" required
                                onChange={(e) => setNewJob({ ...newJob, deadline: e.target.value })} />
                        </div>
                        <input type="text" placeholder="Depts (comma sep)" className="glass-input"
                            onChange={(e) => setNewJob({ ...newJob, eligibility: { ...newJob.eligibility, department: e.target.value } })} />
                        <select className="glass-input" style={{ backgroundColor: '#1e293b' }}
                            onChange={(e) => setNewJob({ ...newJob, assignedInterviewer: e.target.value })}>
                            <option value="">Select Interviewer</option>
                            {interviewers.map(interviewer => (
                                <option key={interviewer._id} value={interviewer._id}>
                                    {interviewer.name} - {interviewer.companyName}
                                </option>
                            ))}
                        </select>

                        <button type="submit" className="btn-primary">Post Job</button>
                    </form>
                </motion.div>

                {/* Notifications */}
                <motion.div className="glass-panel" style={{ padding: '2rem' }} initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                    <h3 style={{ marginBottom: '1rem' }}>Send Notification</h3>
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        handleSendNotification(e.target.msg.value, e.target.role.value);
                        e.target.reset();
                    }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <textarea name="msg" placeholder="Message" className="glass-input" required rows="3" />
                        <select name="role" className="glass-input" style={{ backgroundColor: '#1e293b' }}>
                            <option value="All">All</option>
                            <option value="Student">Students</option>
                            <option value="Interviewer">Interviewers</option>
                        </select>
                        <button type="submit" className="btn-primary">Send</button>
                    </form>
                </motion.div>
            </div>

            <div style={{ marginTop: '3rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Job Stats Overview</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {jobs.map(job => (
                        <div key={job._id} className="glass-panel" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                <div>
                                    <h4>{job.title}</h4>
                                    <p style={{ color: 'var(--text-secondary)' }}>{job.company}</p>
                                    <span style={{
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '12px',
                                        fontSize: '0.75rem',
                                        backgroundColor: job.jobType === 'Placement' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(59, 130, 246, 0.2)',
                                        color: job.jobType === 'Placement' ? 'var(--success)' : '#60a5fa'
                                    }}>
                                        {job.jobType}
                                    </span>
                                </div>
                                <div style={{ textAlign: 'right', fontSize: '0.8rem' }}>
                                    <div>Min CGPA: {job.eligibility.minCGPA}</div>
                                    <div style={{ color: 'var(--text-secondary)' }}>Deadline: {new Date(job.deadline).toLocaleDateString()}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminHome;
