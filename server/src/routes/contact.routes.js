const express = require('express');
const router = express.Router();
const { submitContact, getLeads } = require('../controllers/contact.controller');
const { validateContact } = require('../middleware/validate');
const { formLimiter } = require('../middleware/rateLimiter');

// POST /api/contact  — submit contact form
router.post('/', formLimiter, validateContact, submitContact);

// GET /api/leads — fetch all leads
router.get('/leads', getLeads);

module.exports = router;
