import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  uri: process.env.DATABASE_URL,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  // Match the PDO settings from config.php
  typeCast: function (field, next) {
    if (field.type === 'NEWDECIMAL' || field.type === 'DECIMAL') {
      const val = field.string();
      return val === null ? null : parseFloat(val);
    }
    if (field.type === 'TINY' && field.length === 1) {
      return field.string() === '1';
    }
    return next();
  },
});

/**
 * Execute a SQL query with optional parameters.
 * Named parameters (:name) are converted to positional (?) for mysql2.
 *
 * @param {string} sql - SQL query string (can use :named params or ?)
 * @param {object|array} params - Parameters object or array
 * @returns {Promise<Array>} - Array of result rows
 */
export async function query(sql, params = {}) {
  let finalSql = sql;
  let finalParams = [];

  if (Array.isArray(params)) {
    // Positional params already — just pass through
    finalSql = sql;
    finalParams = params;
  } else if (typeof params === 'object' && params !== null && Object.keys(params).length > 0) {
    // Convert :named params → ? positional
    const keys = [];
    finalSql = sql.replace(/:([a-zA-Z_]\w*)/g, (match, key) => {
      keys.push(key);
      return '?';
    });
    finalParams = keys.map((key) => (params[key] !== undefined ? params[key] : null));
  }

  const [rows] = await pool.execute(finalSql, finalParams);
  return rows;
}

/**
 * Execute an INSERT and return the last inserted ID.
 */
export async function insert(sql, params = {}) {
  let finalSql = sql;
  let finalParams = [];

  if (Array.isArray(params)) {
    finalSql = sql;
    finalParams = params;
  } else if (typeof params === 'object' && params !== null && Object.keys(params).length > 0) {
    const keys = [];
    finalSql = sql.replace(/:([a-zA-Z_]\w*)/g, (match, key) => {
      keys.push(key);
      return '?';
    });
    finalParams = keys.map((key) => (params[key] !== undefined ? params[key] : null));
  }

  const [result] = await pool.execute(finalSql, finalParams);
  return result;
}

/**
 * Get a connection from the pool for transactions (BEGIN/COMMIT/ROLLBACK).
 */
export async function getConnection() {
  return pool.getConnection();
}

export default pool;
