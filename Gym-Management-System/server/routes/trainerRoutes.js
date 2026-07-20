// server/routes/trainerRoutes.js
// Trainer REST API routes.

const express = require('express');
const { body } = require('express-validator');
const { authenticateToken } = require('../middleware/authMiddleware');
const {
  getTrainers,
  getTrainerById,
  createTrainer,
  updateTrainer,
  deleteTrainer
} = require('../controllers/trainerController');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getTrainers);
router.get('/:id', getTrainerById);

router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Trainer name is required'),
    body('specialization').trim().notEmpty().withMessage('Specialization is required'),
    body('phone').trim().notEmpty().withMessage('Phone is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('salary').isDecimal().withMessage('Salary must be a valid number'),
    body('joining_date').isISO8601().withMessage('Joining date must be a valid date')
  ],
  createTrainer
);

router.put(
  '/:id',
  [
    body('name').trim().notEmpty().withMessage('Trainer name is required'),
    body('specialization').trim().notEmpty().withMessage('Specialization is required'),
    body('phone').trim().notEmpty().withMessage('Phone is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('salary').isDecimal().withMessage('Salary must be a valid number'),
    body('joining_date').isISO8601().withMessage('Joining date must be a valid date')
  ],
  updateTrainer
);

router.delete('/:id', deleteTrainer);

module.exports = router;
