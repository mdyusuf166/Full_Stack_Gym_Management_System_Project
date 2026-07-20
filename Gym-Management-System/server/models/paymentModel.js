// server/models/paymentModel.js
// Payment model with search and pagination support.

const { pool } = require('../config/db');

const Payment = {
  async getAll({ search = '', memberId = '', status = '', sortBy = 'payment_id', sortOrder = 'ASC', page = 1, limit = 10 }) {
    const offset = (Number(page) - 1) * Number(limit);
    const queryLimit = Number(limit);

    const conditions = [];
    const values = [];

    if (search) {
      conditions.push('(m.full_name LIKE ? OR p.payment_method LIKE ? OR p.status LIKE ?)');
      values.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (memberId) {
      conditions.push('p.member_id = ?');
      values.push(memberId);
    }

    if (status) {
      conditions.push('p.status = ?');
      values.push(status);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const validSortColumns = {
      payment_id: 'p.payment_id',
      amount: 'p.amount',
      payment_date: 'p.payment_date',
      status: 'p.status'
    };

    const sortColumn = validSortColumns[sortBy] || 'p.payment_id';
    const orderDirection = sortOrder.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const [rows] = await pool.query(
      `SELECT p.*, m.full_name
       FROM payments p
       LEFT JOIN members m ON p.member_id = m.member_id
       ${whereClause}
       ORDER BY ${sortColumn} ${orderDirection}
       LIMIT ? OFFSET ?`,
      [...values, queryLimit, offset]
    );

    const [[countResult]] = await pool.query(
      `SELECT COUNT(*) AS total FROM payments p ${whereClause}`,
      values
    );

    return {
      data: rows,
      pagination: {
        page: Number(page),
        limit: queryLimit,
        total: Number(countResult.total),
        totalPages: Math.ceil(Number(countResult.total) / queryLimit)
      }
    };
  },

  async getById(paymentId) {
    const [rows] = await pool.query(`SELECT * FROM payments WHERE payment_id = ? LIMIT 1`, [paymentId]);
    return rows[0] || null;
  },

  async create(paymentData) {
    const { member_id, amount, payment_method, payment_date, status } = paymentData;

    const [result] = await pool.query(
      `INSERT INTO payments (member_id, amount, payment_method, payment_date, status)
       VALUES (?, ?, ?, ?, ?)`,
      [member_id, amount, payment_method, payment_date, status]
    );

    return result.insertId;
  },

  async update(paymentId, paymentData) {
    const { member_id, amount, payment_method, payment_date, status } = paymentData;

    await pool.query(
      `UPDATE payments
       SET member_id = ?, amount = ?, payment_method = ?, payment_date = ?, status = ?
       WHERE payment_id = ?`,
      [member_id, amount, payment_method, payment_date, status, paymentId]
    );

    return true;
  },

  async delete(paymentId) {
    await pool.query(`DELETE FROM payments WHERE payment_id = ?`, [paymentId]);
    return true;
  }
};

module.exports = Payment;
