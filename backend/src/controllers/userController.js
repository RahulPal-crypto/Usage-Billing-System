const User = require('../models/User');

const listUsers = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.status(200).json({ users });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch users', error: error.message });
    }
};

const createUser = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email) {
            return res.status(400).json({ message: 'name and email are required' });
        }

        const user = await User.create({
            name: name.trim(),
            email: email.trim(),
            phone: (phone || '').trim(),
        });

        res.status(201).json({ message: 'User created successfully', user });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'User email already exists' });
        }
        res.status(500).json({ message: 'Failed to create user', error: error.message });
    }
};

module.exports = { listUsers, createUser };
