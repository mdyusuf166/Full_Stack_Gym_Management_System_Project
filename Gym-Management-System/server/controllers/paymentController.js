// server/controllers/paymentController.js
// Controller for payment CRUD endpoints.

const { validationResult } = require('express-validator');
const Payment = require('../models/paymentModel');

const getPayments = async (req, res, next) => {
  try {
    const result = await Payment.getAll({
      search: req.query.search || '',
      memberId: req.query.member_id || '',
      status: req.query.status || '',
      sortBy: req.query.sort_by || 'payment_id',
      sortOrder: req.query.sort_order || 'ASC',
      page: req.query.page || 1,
      limit: req.query.limit || 10
    });

    return res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getPaymentById = async (req, res, next) => {
  try {
    const payment = await Payment.getById(req.params.id);

    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    return res.status(200).json({ success: true, data: payment });
  } catch (error) {
    next(error);
  }
};

const createPayment = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: errors.array() });
    }

    const insertId = await Payment.create(req.body);

    return res.status(201).json({ success: true, message: 'Payment created successfully', payment_id: insertId });
  } catch (error) {
    next(error);
  }
};

const updatePayment = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: errors.array() });
    }

    const payment = await Payment.getById(req.params.id);

    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    await Payment.update(req.params.id, req.body);

    return res.status(200).json({ success: true, message: 'Payment updated successfully' });
  } catch (error) {
    next(error);
  }
};

const deletePayment = async (req, res, next) => {
  try {
    const payment = await Payment.getById(req.params.id);

    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    await Payment.delete(req.params.id);

    return res.status(200).json({ success: true, message: 'Payment deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPayments,
  getPaymentById,
  createPayment,
  updatePayment,
  deletePayment
};
