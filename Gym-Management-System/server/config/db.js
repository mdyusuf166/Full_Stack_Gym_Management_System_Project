// server/config/db.js
// This file centralizes MySQL connection pooling for the application.
// It uses environment variables so the project stays secure and portable.

const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'gym_management',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4'
};

// Create a reusable connection pool.
// Pooling helps the server handle many database requests efficiently.
const pool = mysql.createPool(dbConfig);

// Optional health check function for verifying the database connection.
async function testConnection() {
  let connection;

  try {
    connection = await pool.getConnection();
    console.log('✅ MySQL database connection successful.');
    return true;
  } catch (error) {
    console.error('❌ MySQL database connection failed:', error.message);
    return false;
  } finally {
    if (connection) {
      connection.release();
    }
  }
}

module.exports = {
  pool,
  testConnection
};
