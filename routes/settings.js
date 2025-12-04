const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/authMiddleware');

// View account settings (users + admins only)
router.get('/', authenticate, authorize(['user', 'admin']), (req, res) => {
  res.json({
    message: "⚙️ Account settings retrieved successfully",
    user: {
      id: req.user.id,
      role: req.user.role
    }
  });
});

// Update account settings (users + admins only)
router.put('/update', authenticate, authorize(['user', 'admin']), (req, res) => {
  // TODO: update account settings in DB
  res.json({ message: "✏️ Account settings updated successfully" });
});

// Admin-only route: view all user settings
router.get('/all', authenticate, authorize(['admin']), (req, res) => {
  res.json({ message: "👑 Admin can view all user settings here" });
});

module.exports = router;
