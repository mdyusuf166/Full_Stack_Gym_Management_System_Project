// server/models/adminModel.js
// This model handles all admin-related database operations.

const { pool } = require('../config/db');

const Admin = {
  async findByUsernameOrEmail(identifier) {
    const [rows] = await pool.query(
      `SELECT * FROM admins WHERE username = ? OR email = ? LIMIT 1`,
      [identifier, identifier]
    );

    return rows[0] || null;
  },

  async findById(adminId) {
    const [rows] = await pool.query(
      `SELECT * FROM admins WHERE admin_id = ? LIMIT 1`,
      [adminId]
    );

    return rows[0] || null;
  },

  async create({ username, email, password }) {
    const [result] = await pool.query(
      `INSERT INTO admins (username, email, password) VALUES (?, ?, ?)`,
      [username, email, password]
    );

    return result.insertId;
  }
};

module.exports = Admin;
