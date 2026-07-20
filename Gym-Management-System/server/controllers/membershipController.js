// server/controllers/membershipController.js
// Controller for membership CRUD endpoints.

const { validationResult } = require('express-validator');
const Membership = require('../models/membershipModel');

const getMemberships = async (req, res, next) => {
  try {
    const result = await Membership.getAll({
      search: req.query.search || '',
      sortBy: req.query.sort_by || 'membership_id',
      sortOrder: req.query.sort_order || 'ASC',
      page: req.query.page || 1,
      limit: req.query.limit || 10
    });

    return res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getMembershipById = async (req, res, next) => {
  try {
    const membership = await Membership.getById(req.params.id);

    if (!membership) {
      return res.status(404).json({ success: false, message: 'Membership not found' });
    }

    return res.status(200).json({ success: true, data: membership });
  } catch (error) {
    next(error);
  }
};

const createMembership = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: errors.array() });
    }

    const insertId = await Membership.create(req.body);

    return res.status(201).json({ success: true, message: 'Membership created successfully', membership_id: insertId });
  } catch (error) {
    next(error);
  }
};

const updateMembership = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: errors.array() });
    }

    const membership = await Membership.getById(req.params.id);

    if (!membership) {
      return res.status(404).json({ success: false, message: 'Membership not found' });
    }

    await Membership.update(req.params.id, req.body);

    return res.status(200).json({ success: true, message: 'Membership updated successfully' });
  } catch (error) {
    next(error);
  }
};

const deleteMembership = async (req, res, next) => {
  try {
    const membership = await Membership.getById(req.params.id);

    if (!membership) {
      return res.status(404).json({ success: false, message: 'Membership not found' });
    }

    await Membership.delete(req.params.id);

    return res.status(200).json({ success: true, message: 'Membership deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMemberships,
  getMembershipById,
  createMembership,
  updateMembership,
  deleteMembership
};
