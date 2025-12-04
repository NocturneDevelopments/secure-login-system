const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/authMiddleware');

// Profile route: accessible to users and admins
router.get('/', authenticate, authorize(['user', 'admin']), (req, res) => {
  res.json({
    message: "👤 Profile access granted",
    user: {
      id: req.user.id,
      role: req.user.role
    }
  });
});

// Update profile (users + admins only)
router.put('/update', authenticate, authorize(['user', 'admin']), (req, res) => {
  // TODO: update user profile in DB
  res.json({ message: "✏️ Profile updated successfully" });
});

// Guest-only route
router.get('/guest-only', authenticate, authorize(['guest']), (req, res) => {
  res.json({ message: "👥 Guest route accessed" });
});

module.exports = router;
