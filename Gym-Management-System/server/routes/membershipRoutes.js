// server/routes/membershipRoutes.js
// Membership REST API routes.

const express = require('express');
const { body } = require('express-validator');
const { authenticateToken } = require('../middleware/authMiddleware');
const {
  getMemberships,
  getMembershipById,
  createMembership,
  updateMembership,
  deleteMembership
} = require('../controllers/membershipController');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getMemberships);
router.get('/:id', getMembershipById);

router.post(
  '/',
  [
    body('membership_name').trim().notEmpty().withMessage('Membership name is required'),
    body('duration').isInt({ min: 1 }).withMessage('Duration must be a positive integer'),
    body('price').isDecimal().withMessage('Price must be a valid number')
  ],
  createMembership
);

router.put(
  '/:id',
  [
    body('membership_name').trim().notEmpty().withMessage('Membership name is required'),
    body('duration').isInt({ min: 1 }).withMessage('Duration must be a positive integer'),
    body('price').isDecimal().withMessage('Price must be a valid number')
  ],
  updateMembership
);

router.delete('/:id', deleteMembership);

module.exports = router;
