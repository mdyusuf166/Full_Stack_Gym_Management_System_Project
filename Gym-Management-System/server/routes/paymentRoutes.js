// server/routes/paymentRoutes.js
// Payment REST API routes.

const express = require('express');
const { body } = require('express-validator');
const { authenticateToken } = require('../middleware/authMiddleware');
const {
  getPayments,
  getPaymentById,
  createPayment,
  updatePayment,
  deletePayment
} = require('../controllers/paymentController');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getPayments);
router.get('/:id', getPaymentById);

router.post(
  '/',
  [
    body('member_id').isInt({ min: 1 }).withMessage('Member ID must be a valid number'),
    body('amount').isDecimal().withMessage('Amount must be a valid number'),
    body('payment_method').isIn(['Cash', 'Card', 'Bank Transfer', 'Online']).withMessage('Invalid payment method'),
    body('payment_date').isISO8601().withMessage('Payment date must be a valid date'),
    body('status').isIn(['Paid', 'Pending', 'Failed']).withMessage('Invalid payment status')
  ],
  createPayment
);

router.put(
  '/:id',
  [
    body('member_id').isInt({ min: 1 }).withMessage('Member ID must be a valid number'),
    body('amount').isDecimal().withMessage('Amount must be a valid number'),
    body('payment_method').isIn(['Cash', 'Card', 'Bank Transfer', 'Online']).withMessage('Invalid payment method'),
    body('payment_date').isISO8601().withMessage('Payment date must be a valid date'),
    body('status').isIn(['Paid', 'Pending', 'Failed']).withMessage('Invalid payment status')
  ],
  updatePayment
);

router.delete('/:id', deletePayment);

module.exports = router;
