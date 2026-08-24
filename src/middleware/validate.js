const { body, param, query, validationResult } = require('express-validator');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }
  next();
};

const validateCollege = [
  body('name_ar').notEmpty().withMessage('Arabic name required'),
  body('name_en').notEmpty().withMessage('English name required'),
  body('code').notEmpty().withMessage('Code required'),
  handleValidation
];

const validateDepartment = [
  body('name_ar').notEmpty().withMessage('Arabic name required'),
  body('name_en').notEmpty().withMessage('English name required'),
  body('code').notEmpty().withMessage('Code required'),
  body('college_id').isInt().withMessage('College ID required'),
  handleValidation
];

const validateCourse = [
  body('name_ar').notEmpty().withMessage('Arabic name required'),
  body('name_en').notEmpty().withMessage('English name required'),
  body('code').notEmpty().withMessage('Code required'),
  handleValidation
];

const validateWeeklyEntry = [
  body('assignment_id').isInt().withMessage('Assignment ID required'),
  body('period_id').isInt().withMessage('Period ID required'),
  body('lectures_count').isInt({ min: 0 }).withMessage('Lectures count must be non-negative'),
  body('labs_count').isInt({ min: 0 }).withMessage('Labs count must be non-negative'),
  handleValidation
];

module.exports = {
  handleValidation,
  validateCollege,
  validateDepartment,
  validateCourse,
  validateWeeklyEntry
};
