// server/controllers/memberController.js
// This controller manages HTTP requests for member operations.

const { validationResult } = require('express-validator');
const Member = require('../models/memberModel');

const getMembers = async (req, res, next) => {
  try {
    const result = await Member.getAll({
      search: req.query.search || '',
      status: req.query.status || '',
      membershipId: req.query.membership_id || '',
      trainerId: req.query.trainer_id || '',
      sortBy: req.query.sort_by || 'member_id',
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

const getMemberById = async (req, res, next) => {
  try {
    const member = await Member.getById(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: member
    });
  } catch (error) {
    next(error);
  }
};

const createMember = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const insertId = await Member.create(req.body);

    return res.status(201).json({
      success: true,
      message: 'Member created successfully',
      member_id: insertId
    });
  } catch (error) {
    next(error);
  }
};

const updateMember = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const member = await Member.getById(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found'
      });
    }

    await Member.update(req.params.id, req.body);

    return res.status(200).json({
      success: true,
      message: 'Member updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

const deleteMember = async (req, res, next) => {
  try {
    const member = await Member.getById(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found'
      });
    }

    await Member.delete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Member deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember
};
