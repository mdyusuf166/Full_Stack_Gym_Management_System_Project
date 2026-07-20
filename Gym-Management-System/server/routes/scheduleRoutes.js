// server/routes/scheduleRoutes.js
// Workout schedule REST API routes.

const express = require('express');
const { body } = require('express-validator');
const { authenticateToken } = require('../middleware/authMiddleware');
const {
  getSchedules,
  getScheduleById,
  createSchedule,
  updateSchedule,
  deleteSchedule
} = require('../controllers/scheduleController');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getSchedules);
router.get('/:id', getScheduleById);

router.post(
  '/',
  [
    body('member_id').isInt({ min: 1 }).withMessage('Member ID must be a valid number'),
    body('trainer_id').isInt({ min: 1 }).withMessage('Trainer ID must be a valid number'),
    body('exercise_name').trim().notEmpty().withMessage('Exercise name is required'),
    body('day').trim().notEmpty().withMessage('Day is required'),
    body('start_time').notEmpty().withMessage('Start time is required'),
    body('end_time').notEmpty().withMessage('End time is required')
  ],
  createSchedule
);

router.put(
  '/:id',
  [
    body('member_id').isInt({ min: 1 }).withMessage('Member ID must be a valid number'),
    body('trainer_id').isInt({ min: 1 }).withMessage('Trainer ID must be a valid number'),
    body('exercise_name').trim().notEmpty().withMessage('Exercise name is required'),
    body('day').trim().notEmpty().withMessage('Day is required'),
    body('start_time').notEmpty().withMessage('Start time is required'),
    body('end_time').notEmpty().withMessage('End time is required')
  ],
  updateSchedule
);

router.delete('/:id', deleteSchedule);

module.exports = router;
