const { body, validationResult } = require('express-validator');

/**
 * Returns a middleware that checks for validation errors.
 * If any exist, responds with 422 and the error list.
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'Validation failed. Please check your input.',
      errors: errors.array().map(e => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

// ─── Contact Form Validators ───────────────────────────────────
const validateContact = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required.')
    .isLength({ max: 120 }).withMessage('Name must be under 120 characters.'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email is required.')
    .isEmail().withMessage('Please enter a valid email address.')
    .normalizeEmail(),

  body('phone')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 30 }).withMessage('Phone number is too long.'),

  body('subject')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 200 }).withMessage('Subject must be under 200 characters.'),

  body('message')
    .trim()
    .notEmpty().withMessage('Message is required.')
    .isLength({ min: 10 }).withMessage('Message must be at least 10 characters.')
    .isLength({ max: 5000 }).withMessage('Message is too long.'),

  handleValidationErrors,
];

// ─── Project Request Form Validators ──────────────────────────
const validateProjectRequest = [
  body('business_name')
    .trim()
    .notEmpty().withMessage('Business name is required.')
    .isLength({ max: 200 }).withMessage('Business name is too long.'),

  body('owner_name')
    .trim()
    .notEmpty().withMessage('Owner/Contact name is required.')
    .isLength({ max: 120 }).withMessage('Name must be under 120 characters.'),

  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required.')
    .isLength({ max: 30 }).withMessage('Phone number is too long.'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email is required.')
    .isEmail().withMessage('Please enter a valid email address.')
    .normalizeEmail(),

  body('business_location')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 200 }).withMessage('Location is too long.'),

  body('business_type')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 200 }).withMessage('Business type is too long.'),

  body('project_types')
    .isArray().withMessage('project_types must be an array.')
    .notEmpty().withMessage('Please select at least one project type.'),

  body('project_types.*')
    .trim()
    .isLength({ max: 100 }).withMessage('Each project type value is too long.'),

  body('required_features')
    .isArray().withMessage('required_features must be an array.'),

  body('budget_range')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 50 }).withMessage('Budget range value is too long.'),

  body('timeline')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 50 }).withMessage('Timeline value is too long.'),

  body('additional_notes')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 5000 }).withMessage('Notes must be under 5000 characters.'),

  handleValidationErrors,
];

module.exports = { validateContact, validateProjectRequest };
