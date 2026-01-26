const express = require('express');
const router = express.Router();
const Resource = require('../models/Resource');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to protect routes
const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }
    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

// Middleware for Admin only
const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as an admin' });
    }
};

// @desc    Get all verified resources
// @route   GET /api/resources
// @access  Public
router.get('/', async (req, res) => {
    const { category, search } = req.query;
    let query = { status: 'verified' };

    if (category && category !== 'all') {
        query.category = category;
    }

    if (search) {
        query.$or = [
            { title: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
            { source: { $regex: search, $options: 'i' } },
        ];
    }

    try {
        const resources = await Resource.find(query).sort({ createdAt: -1 });
        res.json(resources);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Submit a new resource
// @route   POST /api/resources
// @access  Private
router.post('/', protect, async (req, res) => {
    const { title, description, url, category, type } = req.body;

    // Extract source domain purely for display (simple logic)
    let source = 'Web';
    try {
        source = new URL(url).hostname.replace('www.', '');
    } catch (e) { }

    try {
        const resource = await Resource.create({
            title,
            description,
            url,
            category,
            type,
            source,
            submittedBy: req.user._id,
            status: 'pending' // Default is pending
        });
        res.status(201).json(resource);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @desc    Get all pending resources
// @route   GET /api/resources/pending
// @access  Private/Admin
router.get('/pending', protect, admin, async (req, res) => {
    try {
        const resources = await Resource.find({ status: 'pending' }).sort({ createdAt: -1 });
        res.json(resources);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Verify/Approve a resource
// @route   PATCH /api/resources/:id/verify
// @access  Private/Admin
router.patch('/:id/verify', protect, admin, async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);

        if (resource) {
            resource.status = 'verified';
            const updatedResource = await resource.save();
            res.json(updatedResource);
        } else {
            res.status(404).json({ message: 'Resource not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Reject/Delete a resource
// @route   DELETE /api/resources/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);

        if (resource) {
            await resource.deleteOne();
            res.json({ message: 'Resource removed' });
        } else {
            res.status(404).json({ message: 'Resource not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
