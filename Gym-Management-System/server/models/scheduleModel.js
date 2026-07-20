// server/models/scheduleModel.js
// Workout schedule model with filtering and pagination.

const { pool } = require('../config/db');

const Schedule = {
  async getAll({ memberId = '', trainerId = '', search = '', sortBy = 'schedule_id', sortOrder = 'ASC', page = 1, limit = 10 }) {
    const offset = (Number(page) - 1) * Number(limit);
    const queryLimit = Number(limit);

    const conditions = [];
    const values = [];

    if (memberId) {
      conditions.push('ws.member_id = ?');
      values.push(memberId);
    }

    if (trainerId) {
      conditions.push('ws.trainer_id = ?');
      values.push(trainerId);
    }

    if (search) {
      conditions.push('(ws.exercise_name LIKE ? OR ws.day LIKE ?)');
      values.push(`%${search}%`, `%${search}%`);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const validSortColumns = {
      schedule_id: 'ws.schedule_id',
      exercise_name: 'ws.exercise_name',
      day: 'ws.day',
      start_time: 'ws.start_time'
    };

    const sortColumn = validSortColumns[sortBy] || 'ws.schedule_id';
    const orderDirection = sortOrder.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const [rows] = await pool.query(
      `SELECT ws.*, m.full_name, t.name AS trainer_name
       FROM workout_schedules ws
       LEFT JOIN members m ON ws.member_id = m.member_id
       LEFT JOIN trainers t ON ws.trainer_id = t.trainer_id
       ${whereClause}
       ORDER BY ${sortColumn} ${orderDirection}
       LIMIT ? OFFSET ?`,
      [...values, queryLimit, offset]
    );

    const [[countResult]] = await pool.query(
      `SELECT COUNT(*) AS total FROM workout_schedules ws ${whereClause}`,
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

  async getById(scheduleId) {
    const [rows] = await pool.query(`SELECT * FROM workout_schedules WHERE schedule_id = ? LIMIT 1`, [scheduleId]);
    return rows[0] || null;
  },

  async create(scheduleData) {
    const { member_id, trainer_id, exercise_name, day, start_time, end_time } = scheduleData;

    const [result] = await pool.query(
      `INSERT INTO workout_schedules (member_id, trainer_id, exercise_name, day, start_time, end_time)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [member_id, trainer_id, exercise_name, day, start_time, end_time]
    );

    return result.insertId;
  },

  async update(scheduleId, scheduleData) {
    const { member_id, trainer_id, exercise_name, day, start_time, end_time } = scheduleData;

    await pool.query(
      `UPDATE workout_schedules
       SET member_id = ?, trainer_id = ?, exercise_name = ?, day = ?, start_time = ?, end_time = ?
       WHERE schedule_id = ?`,
      [member_id, trainer_id, exercise_name, day, start_time, end_time, scheduleId]
    );

    return true;
  },

  async delete(scheduleId) {
    await pool.query(`DELETE FROM workout_schedules WHERE schedule_id = ?`, [scheduleId]);
    return true;
  }
};

module.exports = Schedule;
