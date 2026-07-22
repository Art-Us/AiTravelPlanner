const express = require('express');
const router = express.Router();
const { getDBState } = require('../config/db');

/**
 * @openapi
 * /api/status:
 *   get:
 *     summary: Health Check - Sprawdzanie stanu serwera i MongoDB
 *     tags:
 *       - System
 *     responses:
 *       200:
 *         description: Status serwera Express i połączenia z Mongoose
 */
router.get('/status', (req, res) => {
  const dbState = getDBState();
  const isDbConnected = dbState === 'connected';

  res.status(200).json({
    status: 'OK',
    message: isDbConnected
      ? 'Serwer działa i jest połączony z MongoDB!'
      : 'Serwer działa, ale oczekuje na poprawne połączenie z MongoDB.',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    database: {
      state: dbState,
      connected: isDbConnected
    }
  });
});

module.exports = router;
