import { useState } from 'react';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

const PlacementStatus = () => {
    const [searchData, setSearchData] = useState({
        registerNumber: '',
        department: '',
        section: '',
        company: ''
    });
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { registerNumber, department, section, company } = searchData;
            const res = await api.get(`/auth/placement-status/${registerNumber}?department=${department}&section=${section}&company=${company}`);
            setResult(res.data);
        } catch (error) {
            alert('Student not found or error occurred');
            setResult(null);
        }
        setLoading(false);
    };

    return (
        <div className="page-container" style={{ marginTop: '5rem' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel"
                style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}
            >
                <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', textAlign: 'center' }}>
                    Check Placement Status
                </h2>
                
                <form onSubmit={handleSearch} style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
                        <input
                            type="text"
                            placeholder="Register Number"
                            className="glass-input"
                            value={searchData.registerNumber}
                            onChange={(e) => setSearchData({...searchData, registerNumber: e.target.value})}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Department"
                            className="glass-input"
                            value={searchData.department}
                            onChange={(e) => setSearchData({...searchData, department: e.target.value})}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Section"
                            className="glass-input"
                            value={searchData.section}
                            onChange={(e) => setSearchData({...searchData, section: e.target.value})}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Company (Optional)"
                            className="glass-input"
                            value={searchData.company}
                            onChange={(e) => setSearchData({...searchData, company: e.target.value})}
                        />
                    </div>
                    <button 
                        type="submit" 
                        className="btn-primary" 
                        disabled={loading}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 auto' }}
                    >
                        <Search size={16} /> {loading ? 'Searching...' : 'Search Status'}
                    </button>
                </form>

                {result && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={{ marginTop: '2rem' }}
                    >
                        <h3 style={{ marginBottom: '1rem' }}>
                            Results for {result.student.name}
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                            {result.student.registerNumber} • {result.student.department} • Section {result.student.section}
                        </p>
                        
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {result.applications.length === 0 ? (
                                <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                                    No applications found
                                </p>
                            ) : (
                                result.applications.map(app => (
                                    <div key={app._id} className="glass-panel" style={{ padding: '1.5rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                            <div>
                                                <h4>{app.job.title}</h4>
                                                <p style={{ color: 'var(--text-secondary)' }}>{app.job.company}</p>
                                                <span style={{
                                                    padding: '0.25rem 0.5rem',
                                                    borderRadius: '12px',
                                                    fontSize: '0.75rem',
                                                    backgroundColor: app.job.jobType === 'Placement' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(59, 130, 246, 0.2)',
                                                    color: app.job.jobType === 'Placement' ? 'var(--success)' : '#60a5fa'
                                                }}>
                                                    {app.job.jobType}
                                                </span>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <span style={{
                                                    padding: '0.5rem 1rem',
                                                    borderRadius: '20px',
                                                    fontSize: '0.9rem',
                                                    backgroundColor: app.status === 'Selected' ? 'rgba(16, 185, 129, 0.2)' :
                                                        app.status === 'Rejected' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                                                    color: app.status === 'Selected' ? 'var(--success)' :
                                                        app.status === 'Rejected' ? 'var(--danger)' : 'var(--warning)'
                                                }}>
                                                    {app.status}
                                                </span>
                                                {app.score && (
                                                    <div style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                                                        Score: {app.score}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        {app.feedback && (
                                            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                                <strong>Feedback:</strong> {app.feedback}
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

export default PlacementStatus;