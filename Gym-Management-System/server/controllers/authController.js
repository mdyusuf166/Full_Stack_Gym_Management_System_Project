// server/controllers/authController.js
// This controller handles admin login, logout, and profile access.

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const Admin = require('../models/adminModel');

const createToken = (admin) => {
  return jwt.sign(
    {
      adminId: admin.admin_id,
      username: admin.username,
      email: admin.email
    },
    process.env.JWT_SECRET || 'supersecretkey',
    { expiresIn: '1h' }
  );
};

const loginAdmin = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { username, password } = req.body;

    const admin = await Admin.findByUsernameOrEmail(username);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      });
    }

    const passwordMatch = await bcrypt.compare(password, admin.password);

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      });
    }

    const token = createToken(admin);

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      admin: {
        admin_id: admin.admin_id,
        username: admin.username,
        email: admin.email,
        created_at: admin.created_at
      }
    });
  } catch (error) {
    next(error);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin.adminId);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: 'Admin not found'
      });
    }

    return res.status(200).json({
      success: true,
      admin: {
        admin_id: admin.admin_id,
        username: admin.username,
        email: admin.email,
        created_at: admin.created_at
      }
    });
  } catch (error) {
    next(error);
  }
};

const logoutAdmin = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: 'Logout successful'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to logout'
    });
  }
};

module.exports = {
  loginAdmin,
  getProfile,
  logoutAdmin
};
