// server/models/membershipModel.js
// This model handles all membership-related database operations.

const { pool } = require('../config/db');

const Membership = {
  async getAll({ search = '', sortBy = 'membership_id', sortOrder = 'ASC', page = 1, limit = 10 }) {
    const offset = (Number(page) - 1) * Number(limit);
    const queryLimit = Number(limit);

    const conditions = [];
    const values = [];

    if (search) {
      conditions.push('(membership_name LIKE ? OR duration LIKE ? OR price LIKE ?)');
      values.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const validSortColumns = {
      membership_id: 'membership_id',
      membership_name: 'membership_name',
      duration: 'duration',
      price: 'price'
    };

    const sortColumn = validSortColumns[sortBy] || 'membership_id';
    const orderDirection = sortOrder.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const [rows] = await pool.query(
      `SELECT * FROM memberships ${whereClause}
       ORDER BY ${sortColumn} ${orderDirection}
       LIMIT ? OFFSET ?`,
      [...values, queryLimit, offset]
    );

    const [[countResult]] = await pool.query(
      `SELECT COUNT(*) AS total FROM memberships ${whereClause}`,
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

  async getById(membershipId) {
    const [rows] = await pool.query(
      `SELECT * FROM memberships WHERE membership_id = ? LIMIT 1`,
      [membershipId]
    );

    return rows[0] || null;
  },

  async create(membershipData) {
    const { membership_name, duration, price } = membershipData;

    const [result] = await pool.query(
      `INSERT INTO memberships (membership_name, duration, price)
       VALUES (?, ?, ?)`,
      [membership_name, duration, price]
    );

    return result.insertId;
  },

  async update(membershipId, membershipData) {
    const { membership_name, duration, price } = membershipData;

    await pool.query(
      `UPDATE memberships
       SET membership_name = ?, duration = ?, price = ?
       WHERE membership_id = ?`,
      [membership_name, duration, price, membershipId]
    );

    return true;
  },

  async delete(membershipId) {
    await pool.query(`DELETE FROM memberships WHERE membership_id = ?`, [membershipId]);
    return true;
  }
};

module.exports = Membership;
