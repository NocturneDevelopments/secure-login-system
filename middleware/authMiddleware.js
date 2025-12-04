const jwt = require('jsonwebtoken');

// Middleware to check if user is authenticated
function authenticate(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ error: "❌ No token provided" });
  }

  // Support "Bearer <token>" format
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : authHeader;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach user payload to request
    next();
  } catch (err) {
    return res.status(403).json({ error: "❌ Invalid or expired token" });
  }
}

// Middleware to check if user has required role(s)
function authorize(roles = []) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: "❌ Access denied" });
    }
    next();
  };
}

module.exports = { authenticate, authorize };
