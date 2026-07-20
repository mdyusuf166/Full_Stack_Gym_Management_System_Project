// server/routes/memberRoutes.js
// Member REST API routes.

const express = require('express');
const { body } = require('express-validator');
const { authenticateToken } = require('../middleware/authMiddleware');
const {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember
} = require('../controllers/memberController');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getMembers);
router.get('/:id', getMemberById);

router.post(
  '/',
  [
    body('full_name').trim().notEmpty().withMessage('Full name is required'),
    body('gender').isIn(['Male', 'Female', 'Other']).withMessage('Invalid gender'),
    body('phone').trim().notEmpty().withMessage('Phone is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('address').trim().notEmpty().withMessage('Address is required'),
    body('date_of_birth').isISO8601().withMessage('Date of birth must be a valid date'),
    body('join_date').isISO8601().withMessage('Join date must be a valid date'),
    body('membership_id').isInt({ min: 1 }).withMessage('Membership ID must be a valid number'),
    body('trainer_id').isInt({ min: 1 }).withMessage('Trainer ID must be a valid number'),
    body('status').isIn(['Active', 'Inactive', 'Pending']).withMessage('Invalid status')
  ],
  createMember
);

router.put(
  '/:id',
  [
    body('full_name').trim().notEmpty().withMessage('Full name is required'),
    body('gender').isIn(['Male', 'Female', 'Other']).withMessage('Invalid gender'),
    body('phone').trim().notEmpty().withMessage('Phone is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('address').trim().notEmpty().withMessage('Address is required'),
    body('date_of_birth').isISO8601().withMessage('Date of birth must be a valid date'),
    body('join_date').isISO8601().withMessage('Join date must be a valid date'),
    body('membership_id').isInt({ min: 1 }).withMessage('Membership ID must be a valid number'),
    body('trainer_id').isInt({ min: 1 }).withMessage('Trainer ID must be a valid number'),
    body('status').isIn(['Active', 'Inactive', 'Pending']).withMessage('Invalid status')
  ],
  updateMember
);

router.delete('/:id', deleteMember);

module.exports = router;
