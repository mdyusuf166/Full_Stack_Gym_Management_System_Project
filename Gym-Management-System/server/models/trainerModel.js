// server/models/trainerModel.js
// This model handles all trainer-related database operations.

const { pool } = require('../config/db');

const Trainer = {
  async getAll({ search = '', sortBy = 'trainer_id', sortOrder = 'ASC', page = 1, limit = 10 }) {
    const offset = (Number(page) - 1) * Number(limit);
    const queryLimit = Number(limit);

    const conditions = [];
    const values = [];

    if (search) {
      conditions.push('(name LIKE ? OR specialization LIKE ? OR email LIKE ? OR phone LIKE ?)');
      values.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const validSortColumns = {
      trainer_id: 'trainer_id',
      name: 'name',
      specialization: 'specialization',
      salary: 'salary',
      joining_date: 'joining_date'
    };

    const sortColumn = validSortColumns[sortBy] || 'trainer_id';
    const orderDirection = sortOrder.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const [rows] = await pool.query(
      `SELECT * FROM trainers ${whereClause}
       ORDER BY ${sortColumn} ${orderDirection}
       LIMIT ? OFFSET ?`,
      [...values, queryLimit, offset]
    );

    const [[countResult]] = await pool.query(
      `SELECT COUNT(*) AS total FROM trainers ${whereClause}`,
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

  async getById(trainerId) {
    const [rows] = await pool.query(
      `SELECT * FROM trainers WHERE trainer_id = ? LIMIT 1`,
      [trainerId]
    );

    return rows[0] || null;
  },

  async create(trainerData) {
    const { name, specialization, phone, email, salary, joining_date } = trainerData;

    const [result] = await pool.query(
      `INSERT INTO trainers (name, specialization, phone, email, salary, joining_date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, specialization, phone, email, salary, joining_date]
    );

    return result.insertId;
  },

  async update(trainerId, trainerData) {
    const { name, specialization, phone, email, salary, joining_date } = trainerData;

    await pool.query(
      `UPDATE trainers
       SET name = ?, specialization = ?, phone = ?, email = ?, salary = ?, joining_date = ?
       WHERE trainer_id = ?`,
      [name, specialization, phone, email, salary, joining_date, trainerId]
    );

    return true;
  },

  async delete(trainerId) {
    await pool.query(`DELETE FROM trainers WHERE trainer_id = ?`, [trainerId]);
    return true;
  }
};

module.exports = Trainer;
