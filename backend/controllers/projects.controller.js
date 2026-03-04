const Project = require('../models/Project');

const assignUsersToProject = async (req, res) => {
    const { userIds } = req.body;
    if (!Array.isArray(userIds)) {
        return res.status(400).json({ message: 'userIds must be an array' });
    }
    try {
        const project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ message: 'Project not found' });

        project.users = userIds;
        await project.save();

        res.status(200).json({ message: 'Users assigned', project });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { assignUsersToProject };
