// Centralized error handling middleware
function errorHandler(err, req, res, next) {
  console.error("❌ Error:", err.message);

  // In production, avoid exposing stack traces
  const response = {
    error: "❌ Something went wrong",
    details: process.env.NODE_ENV === "development" ? err.message : undefined
  };

  res.status(err.status || 500).json(response);
}

module.exports = errorHandler;
