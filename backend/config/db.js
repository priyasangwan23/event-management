const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/event_management',
      {
        serverSelectionTimeoutMS: 3000,
      }
    );
    console.log(`[MongoDB] Connected successfully: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[MongoDB Warning] Database connection failed (${error.message}). Running server without active database connection.`);
  }
};

module.exports = connectDB;
