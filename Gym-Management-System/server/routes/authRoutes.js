// server/routes/authRoutes.js
// API routes for admin authentication.

const express = require('express');
const { body } = require('express-validator');
const { loginAdmin, getProfile, logoutAdmin } = require('../controllers/authController');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/auth/login
router.post(
  '/login',
  [
    body('username').trim().notEmpty().withMessage('Username is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  loginAdmin
);

// GET /api/auth/profile
router.get('/profile', authenticateToken, getProfile);

// POST /api/auth/logout
router.post('/logout', authenticateToken, logoutAdmin);

module.exports = router;
