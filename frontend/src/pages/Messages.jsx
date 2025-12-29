import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Send, ArrowLeft } from 'lucide-react';

const Messages = () => {
    const { user } = useContext(AuthContext);
    const [conversations, setConversations] = useState([]);
    const [selectedConversation, setSelectedConversation] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');

    useEffect(() => {
        fetchConversations();
    }, []);

    const fetchConversations = async () => {
        try {
            const res = await api.get('/messages');
            setConversations(res.data);
        } catch (error) {
            console.error('Error fetching conversations:', error);
        }
    };

    const fetchMessages = async (partnerId) => {
        try {
            const res = await api.get(`/messages/${partnerId}`);
            setMessages(res.data);
        } catch (error) {
            console.error('Error fetching messages:', error);
        }
    };

    const sendMessage = async () => {
        if (!newMessage.trim() || !selectedConversation) return;
        
        try {
            await api.post('/messages', {
                recipient: selectedConversation.partner._id,
                message: newMessage
            });
            setNewMessage('');
            fetchMessages(selectedConversation.partner._id);
        } catch (error) {
            console.error('Error sending message:', error);
        }
    };

    return (
        <div className="page-container" style={{ marginTop: '5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', height: '70vh' }}>
                {/* Conversations List */}
                <div className="glass-panel" style={{ padding: '1rem' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Messages</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {conversations.map(conv => (
                            <div
                                key={conv.partner._id}
                                onClick={() => {
                                    setSelectedConversation(conv);
                                    fetchMessages(conv.partner._id);
                                }}
                                style={{
                                    padding: '1rem',
                                    borderRadius: '8px',
                                    backgroundColor: selectedConversation?.partner._id === conv.partner._id ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)',
                                    cursor: 'pointer',
                                    transition: 'background-color 0.2s'
                                }}
                            >
                                <h4 style={{ margin: 0, fontSize: '0.9rem' }}>{conv.partner.name}</h4>
                                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    {conv.partner.role}
                                </p>
                                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                                    {conv.lastMessage.message.substring(0, 50)}...
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Area */}
                <div className="glass-panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column' }}>
                    {selectedConversation ? (
                        <>
                            <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                                <h3 style={{ margin: 0 }}>{selectedConversation.partner.name}</h3>
                                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    {selectedConversation.partner.role}
                                </p>
                            </div>
                            
                            {/* Messages */}
                            <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1rem' }}>
                                {messages.map(msg => (
                                    <div
                                        key={msg._id}
                                        style={{
                                            marginBottom: '1rem',
                                            display: 'flex',
                                            justifyContent: msg.sender._id === user._id ? 'flex-end' : 'flex-start'
                                        }}
                                    >
                                        <div
                                            style={{
                                                maxWidth: '70%',
                                                padding: '0.75rem',
                                                borderRadius: '12px',
                                                backgroundColor: msg.sender._id === user._id ? 'var(--accent-primary)' : 'rgba(255,255,255,0.1)'
                                            }}
                                        >
                                            <p style={{ margin: 0, fontSize: '0.9rem' }}>{msg.message}</p>
                                            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                                                {new Date(msg.createdAt).toLocaleTimeString()}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Send Message */}
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <input
                                    type="text"
                                    className="glass-input"
                                    placeholder="Type a message..."
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                                    style={{ flex: 1 }}
                                />
                                <button
                                    onClick={sendMessage}
                                    className="btn-primary"
                                    style={{ padding: '0.75rem' }}
                                >
                                    <Send size={16} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                            <p style={{ color: 'var(--text-secondary)' }}>Select a conversation to start messaging</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Messages;