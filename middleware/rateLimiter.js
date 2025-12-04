const rateLimit = require('express-rate-limit');

// Limit: 5 login requests per minute per IP
const loginLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5,              // limit each IP to 5 requests per windowMs
  message: {
    error: "⏳ Too many login attempts. Please try again later."
  },
  standardHeaders: true, // Return rate limit info in headers
  legacyHeaders: false   // Disable X-RateLimit headers
});

module.exports = loginLimiter;
