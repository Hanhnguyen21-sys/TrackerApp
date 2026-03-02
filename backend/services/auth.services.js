const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (userId) =>
    jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });

const registerUser = async (name, email, password) => {
    const existing = await User.findOne({ email });
    if (existing) {
        const err = new Error('Email already in use');
        err.statusCode = 409;
        throw err;
    }

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id);

    return {
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role, group: user.group },
    };
};

const loginUser = async (email, password) => {
    const user = await User.findOne({ email });
    if (!user) {
        const err = new Error('Invalid credentials');
        err.statusCode = 401;
        throw err;
    }

    const match = await user.comparePassword(password);
    if (!match) {
        const err = new Error('Invalid credentials');
        err.statusCode = 401;
        throw err;
    }

    const token = generateToken(user._id);

    return {
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role, group: user.group },
    };
};

module.exports = { registerUser, loginUser };
