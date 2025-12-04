const fs = require('fs');
const path = require('path');
const { createLogger, format, transports } = require('winston');

// Ensure logs directory exists
const logDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

// Configure Winston logger
const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.json()
  ),
  transports: [
    new transports.File({ filename: path.join(logDir, 'error.log'), level: 'error' }),
    new transports.File({ filename: path.join(logDir, 'combined.log') })
  ]
});

// Middleware to log login attempts
function logAttempt(req, res, next) {
  const { email } = req.body;
  logger.info({
    event: 'login_attempt',
    email,
    ip: req.ip,
    route: req.originalUrl,
    method: req.method,
    timestamp: new Date().toISOString()
  });
  next();
}

module.exports = { logger, logAttempt };
