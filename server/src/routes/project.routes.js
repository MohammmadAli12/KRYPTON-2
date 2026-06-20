const express = require('express');
const router = express.Router();
const { submitProjectRequest, getProjectRequests } = require('../controllers/project.controller');
const { validateProjectRequest } = require('../middleware/validate');
const { formLimiter } = require('../middleware/rateLimiter');

// POST /api/project-request — submit project intake form
router.post('/', formLimiter, validateProjectRequest, submitProjectRequest);

// GET /api/project-requests — fetch all project requests
router.get('/all', getProjectRequests);

module.exports = router;
