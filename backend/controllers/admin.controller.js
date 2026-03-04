const User = require('../models/User');

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select('-password')
            .populate('group', 'name')
            .sort({ createdAt: -1 });
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getAllUsers };
