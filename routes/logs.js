const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/authMiddleware');

// Path to logs
const errorLogPath = path.join(__dirname, '../logs/error.log');
const combinedLogPath = path.join(__dirname, '../logs/combined.log');

// Admin-only: view error logs
router.get('/errors', authenticate, authorize(['admin']), (req, res) => {
  fs.readFile(errorLogPath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: "❌ Could not read error log" });
    }
    // For production: consider limiting to last N lines
    res.json({ logs: data.split('\n').filter(line => line.trim() !== '') });
  });
});

// Admin-only: view combined logs
router.get('/combined', authenticate, authorize(['admin']), (req, res) => {
  fs.readFile(combinedLogPath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: "❌ Could not read combined log" });
    }
    res.json({ logs: data.split('\n').filter(line => line.trim() !== '') });
  });
});

module.exports = router;
