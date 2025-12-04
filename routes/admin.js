const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/authMiddleware');

// Admin dashboard route
router.get('/dashboard', authenticate, authorize(['admin']), (req, res) => {
  res.json({ message: "👑 Welcome to the admin dashboard" });
});

// Admin user management route
router.get('/users', authenticate, authorize(['admin']), (req, res) => {
  res.json({ message: "📋 Admin can view all users here" });
});

// Example: system logs (admin only)
router.get('/logs', authenticate, authorize(['admin']), (req, res) => {
  res.json({ message: "📝 Admin can view system logs here" });
});

module.exports = router;
