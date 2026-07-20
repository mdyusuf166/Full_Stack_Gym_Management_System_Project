// server/controllers/dashboardController.js
// Returns dashboard summary API data.

const { getDashboardStats } = require('../services/dashboardService');

const getDashboard = async (req, res, next) => {
  try {
    const stats = await getDashboardStats();

    return res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboard
};
