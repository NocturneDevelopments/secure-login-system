require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const { csrfProtection, attachCsrfToken } = require('./middleware/csrf');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(express.json());
app.use(helmet());
app.use(cookieParser());
app.use(csrfProtection);
app.use(attachCsrfToken);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error:", err));

// Routes
app.get("/", (req, res) => {
  res.send("🔐 Secure Login System by NocturneDevelopments");
});

// CSRF token endpoint
app.get("/csrf-token", (req, res) => {
  res.json({ csrfToken: res.locals.csrfToken });
});

// Centralized routes
app.use('/', routes);

// Error handler (must be last)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
