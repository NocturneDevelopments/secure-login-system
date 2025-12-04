const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const adminRoutes = require('./admin');
const profileRoutes = require('./profile');
const settingsRoutes = require('./settings');
const logsRoutes = require('./logs');
const healthRoutes = require('./health');

router.use('/auth', authRoutes);
router.use('/admin', adminRoutes);
router.use('/profile', profileRoutes);
router.use('/settings', settingsRoutes);
router.use('/logs', logsRoutes);
router.use('/health', healthRoutes);

module.exports = router;
