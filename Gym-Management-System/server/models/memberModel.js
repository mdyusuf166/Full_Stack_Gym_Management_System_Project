// server/models/memberModel.js
// This model handles all member-related database operations.
// It uses async/await and parameterized queries for safe CRUD behavior.

const { pool } = require('../config/db');

const Member = {
  async getAll({ search = '', status = '', membershipId = '', trainerId = '', sortBy = 'member_id', sortOrder = 'ASC', page = 1, limit = 10 }) {
    const offset = (Number(page) - 1) * Number(limit);
    const queryLimit = Number(limit);

    const conditions = [];
    const values = [];

    if (search) {
      conditions.push('(m.full_name LIKE ? OR m.email LIKE ? OR m.phone LIKE ?)');
      values.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (status) {
      conditions.push('m.status = ?');
      values.push(status);
    }

    if (membershipId) {
      conditions.push('m.membership_id = ?');
      values.push(membershipId);
    }

    if (trainerId) {
      conditions.push('m.trainer_id = ?');
      values.push(trainerId);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const validSortColumns = {
      member_id: 'm.member_id',
      full_name: 'm.full_name',
      join_date: 'm.join_date',
      status: 'm.status'
    };

    const sortColumn = validSortColumns[sortBy] || 'm.member_id';
    const orderDirection = sortOrder.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const [rows] = await pool.query(
      `SELECT
        m.member_id,
        m.full_name,
        m.gender,
        m.phone,
        m.email,
        m.address,
        m.date_of_birth,
        m.join_date,
        m.membership_id,
        m.trainer_id,
        m.status,
        ms.membership_name,
        t.name AS trainer_name
      FROM members m
      LEFT JOIN memberships ms ON m.membership_id = ms.membership_id
      LEFT JOIN trainers t ON m.trainer_id = t.trainer_id
      ${whereClause}
      ORDER BY ${sortColumn} ${orderDirection}
      LIMIT ? OFFSET ?`,
      [...values, queryLimit, offset]
    );

    const [[countResult]] = await pool.query(
      `SELECT COUNT(*) AS total FROM members m ${whereClause}`,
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

  async getById(memberId) {
    const [rows] = await pool.query(
      `SELECT
        m.member_id,
        m.full_name,
        m.gender,
        m.phone,
        m.email,
        m.address,
        m.date_of_birth,
        m.join_date,
        m.membership_id,
        m.trainer_id,
        m.status,
        ms.membership_name,
        t.name AS trainer_name
      FROM members m
      LEFT JOIN memberships ms ON m.membership_id = ms.membership_id
      LEFT JOIN trainers t ON m.trainer_id = t.trainer_id
      WHERE m.member_id = ? LIMIT 1`,
      [memberId]
    );

    return rows[0] || null;
  },

  async create(memberData) {
    const {
      full_name,
      gender,
      phone,
      email,
      address,
      date_of_birth,
      join_date,
      membership_id,
      trainer_id,
      status
    } = memberData;

    const [result] = await pool.query(
      `INSERT INTO members
        (full_name, gender, phone, email, address, date_of_birth, join_date, membership_id, trainer_id, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [full_name, gender, phone, email, address, date_of_birth, join_date, membership_id, trainer_id, status]
    );

    return result.insertId;
  },

  async update(memberId, memberData) {
    const {
      full_name,
      gender,
      phone,
      email,
      address,
      date_of_birth,
      join_date,
      membership_id,
      trainer_id,
      status
    } = memberData;

    await pool.query(
      `UPDATE members
      SET
        full_name = ?,
        gender = ?,
        phone = ?,
        email = ?,
        address = ?,
        date_of_birth = ?,
        join_date = ?,
        membership_id = ?,
        trainer_id = ?,
        status = ?
      WHERE member_id = ?`,
      [full_name, gender, phone, email, address, date_of_birth, join_date, membership_id, trainer_id, status, memberId]
    );

    return true;
  },

  async delete(memberId) {
    await pool.query(`DELETE FROM members WHERE member_id = ?`, [memberId]);
    return true;
  }
};

module.exports = Member;
