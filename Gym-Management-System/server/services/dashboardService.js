// server/services/dashboardService.js
// Aggregates summary data used by the dashboard API.

const { pool } = require('../config/db');

const getDashboardStats = async () => {
  const [membersCount] = await pool.query(`SELECT COUNT(*) AS total FROM members`);
  const [trainersCount] = await pool.query(`SELECT COUNT(*) AS total FROM trainers`);
  const [membershipsCount] = await pool.query(`SELECT COUNT(*) AS total FROM memberships`);
  const [paymentsTotal] = await pool.query(`SELECT COALESCE(SUM(amount), 0) AS total FROM payments WHERE status = 'Paid'`);

  return {
    members: Number(membersCount[0].total),
    trainers: Number(trainersCount[0].total),
    memberships: Number(membershipsCount[0].total),
    totalPayments: Number(paymentsTotal[0].total)
  };
};

module.exports = {
  getDashboardStats
};
