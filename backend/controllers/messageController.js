const asyncHandler = require('express-async-handler');
const Message = require('../models/messageModel');

// @desc Send message
// @route POST /api/messages
// @access Private
const sendMessage = asyncHandler(async (req, res) => {
    const { recipient, message, relatedJob } = req.body;
    
    const newMessage = new Message({
        sender: req.user._id,
        recipient,
        message,
        relatedJob
    });
    
    const savedMessage = await newMessage.save();
    const populatedMessage = await Message.findById(savedMessage._id)
        .populate('sender', 'name role')
        .populate('recipient', 'name role');
    
    res.status(201).json(populatedMessage);
});

// @desc Get messages between two users
// @route GET /api/messages/:userId
// @access Private
const getMessages = asyncHandler(async (req, res) => {
    const { userId } = req.params;
    
    const messages = await Message.find({
        $or: [
            { sender: req.user._id, recipient: userId },
            { sender: userId, recipient: req.user._id }
        ]
    })
    .populate('sender', 'name role')
    .populate('recipient', 'name role')
    .sort({ createdAt: 1 });
    
    res.json(messages);
});

// @desc Get all conversations for a user
// @route GET /api/messages
// @access Private
const getConversations = asyncHandler(async (req, res) => {
    const messages = await Message.find({
        $or: [
            { sender: req.user._id },
            { recipient: req.user._id }
        ]
    })
    .populate('sender', 'name role')
    .populate('recipient', 'name role')
    .sort({ createdAt: -1 });
    
    // Group by conversation partner
    const conversations = {};
    messages.forEach(msg => {
        const partnerId = msg.sender._id.toString() === req.user._id.toString() 
            ? msg.recipient._id.toString() 
            : msg.sender._id.toString();
        
        if (!conversations[partnerId]) {
            conversations[partnerId] = {
                partner: msg.sender._id.toString() === req.user._id.toString() ? msg.recipient : msg.sender,
                lastMessage: msg,
                messages: []
            };
        }
        conversations[partnerId].messages.push(msg);
    });
    
    res.json(Object.values(conversations));
});

module.exports = { sendMessage, getMessages, getConversations };