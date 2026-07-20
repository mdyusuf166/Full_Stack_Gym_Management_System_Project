// server/controllers/scheduleController.js
// Controller for workout schedule CRUD endpoints.

const { validationResult } = require('express-validator');
const Schedule = require('../models/scheduleModel');

const getSchedules = async (req, res, next) => {
  try {
    const result = await Schedule.getAll({
      memberId: req.query.member_id || '',
      trainerId: req.query.trainer_id || '',
      search: req.query.search || '',
      sortBy: req.query.sort_by || 'schedule_id',
      sortOrder: req.query.sort_order || 'ASC',
      page: req.query.page || 1,
      limit: req.query.limit || 10
    });

    return res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getScheduleById = async (req, res, next) => {
  try {
    const schedule = await Schedule.getById(req.params.id);

    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Workout schedule not found' });
    }

    return res.status(200).json({ success: true, data: schedule });
  } catch (error) {
    next(error);
  }
};

const createSchedule = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: errors.array() });
    }

    const insertId = await Schedule.create(req.body);

    return res.status(201).json({ success: true, message: 'Workout schedule created successfully', schedule_id: insertId });
  } catch (error) {
    next(error);
  }
};

const updateSchedule = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: errors.array() });
    }

    const schedule = await Schedule.getById(req.params.id);

    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Workout schedule not found' });
    }

    await Schedule.update(req.params.id, req.body);

    return res.status(200).json({ success: true, message: 'Workout schedule updated successfully' });
  } catch (error) {
    next(error);
  }
};

const deleteSchedule = async (req, res, next) => {
  try {
    const schedule = await Schedule.getById(req.params.id);

    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Workout schedule not found' });
    }

    await Schedule.delete(req.params.id);

    return res.status(200).json({ success: true, message: 'Workout schedule deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSchedules,
  getScheduleById,
  createSchedule,
  updateSchedule,
  deleteSchedule
};
