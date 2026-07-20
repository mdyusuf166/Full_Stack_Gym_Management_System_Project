// server/controllers/trainerController.js
// Controller for trainer CRUD endpoints.

const { validationResult } = require('express-validator');
const Trainer = require('../models/trainerModel');

const getTrainers = async (req, res, next) => {
  try {
    const result = await Trainer.getAll({
      search: req.query.search || '',
      sortBy: req.query.sort_by || 'trainer_id',
      sortOrder: req.query.sort_order || 'ASC',
      page: req.query.page || 1,
      limit: req.query.limit || 10
    });

    return res.status(200).json({
      success: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
};

const getTrainerById = async (req, res, next) => {
  try {
    const trainer = await Trainer.getById(req.params.id);

    if (!trainer) {
      return res.status(404).json({
        success: false,
        message: 'Trainer not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: trainer
    });
  } catch (error) {
    next(error);
  }
};

const createTrainer = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const insertId = await Trainer.create(req.body);

    return res.status(201).json({
      success: true,
      message: 'Trainer created successfully',
      trainer_id: insertId
    });
  } catch (error) {
    next(error);
  }
};

const updateTrainer = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const trainer = await Trainer.getById(req.params.id);

    if (!trainer) {
      return res.status(404).json({
        success: false,
        message: 'Trainer not found'
      });
    }

    await Trainer.update(req.params.id, req.body);

    return res.status(200).json({
      success: true,
      message: 'Trainer updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

const deleteTrainer = async (req, res, next) => {
  try {
    const trainer = await Trainer.getById(req.params.id);

    if (!trainer) {
      return res.status(404).json({
        success: false,
        message: 'Trainer not found'
      });
    }

    await Trainer.delete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Trainer deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTrainers,
  getTrainerById,
  createTrainer,
  updateTrainer,
  deleteTrainer
};
