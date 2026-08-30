const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { logger, errorHandler } = require('./middleware/errorHandler');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// Core Middlewares
app.use(cors()); // Enable CORS for frontend requests
app.use(express.json()); // Parse JSON request body
app.use(express.urlencoded({ extended: true }));
app.use(logger); // Log incoming requests

// Healthcheck Route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Event Management API is running',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/event', require('./routes/eventRoutes'));
app.use('/api/guest', require('./routes/guestRoutes'));
app.use('/api/checkin', require('./routes/checkinRoutes'));

// Error Handler Middleware (must be after routes)
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[Server] Express server running on port ${PORT}`);
});
