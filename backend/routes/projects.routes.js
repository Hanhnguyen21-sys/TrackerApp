const express = require('express');
const router = express.Router();
const { assignUsersToProject } = require('../controllers/projects.controller');
const { protect, authorize } = require('../middleware/auth');

router.put('/:id/assign', protect, authorize('admin'), assignUsersToProject);

module.exports = router;
