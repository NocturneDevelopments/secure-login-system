const csrf = require('csurf');

// Configure CSRF protection
// Tokens will be stored in cookies
const csrfProtection = csrf({ cookie: true });

// Middleware to attach CSRF token to responses
function attachCsrfToken(req, res, next) {
  res.locals.csrfToken = req.csrfToken();
  next();
}

module.exports = { csrfProtection, attachCsrfToken };
