const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Health check route
router.get('/', (req, res) => {
  const dbState = mongoose.connection.readyState;
  const states = ["disconnected", "connected", "connecting", "disconnecting"];

  res.json({
    status: "✅ Server is running",
    uptime: process.uptime(),
    database: states[dbState],
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
