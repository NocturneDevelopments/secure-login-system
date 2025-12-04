const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const loginLimiter = require('../middleware/rateLimiter');
const { logAttempt } = require('../middleware/logger');

// Register
router.post('/register', (req, res, next) => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ error: "❌ Email and password required" });
  }
  authController.register(req, res, next);
});

// Login (with audit logging + rate limiting)
router.post('/login', logAttempt, loginLimiter, (req, res, next) => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ error: "❌ Email and password required" });
  }
  authController.login(req, res, next);
});

// Verify OTP
router.post('/verify-otp', authController.verifyOtp);

// Refresh token
router.post('/refresh-token', authController.refreshToken);

// Logout
router.post('/logout', authController.logout);

module.exports = router;
