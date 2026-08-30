// Request logger middleware
const logger = (req, res, next) => {
  console.log(`[API Log] ${req.method} ${req.originalUrl}`);
  next();
};

// Global error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error(`[Error] ${err.message}`);

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = { logger, errorHandler };
