const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoSanitize = require('express-mongo-sanitize');

// Load environment config first
const config = require('./config/env');

// Connect to database
const connectDB = require('./config/db');
connectDB();

const app = express();

// Middleware Order specification:
// 1. morgan('dev')
app.use(morgan('dev'));

// 2. helmet()
app.use(helmet());

// 3. cors()
app.use(
  cors({
    origin: config.nodeEnv === 'production' ? config.frontendUrl : '*'
  })
);

// 4. express.json() limit: 10kb
app.use(express.json({ limit: '10kb' }));

// 5. mongoSanitize()
app.use(mongoSanitize());

// Mount Routes
app.use('/api', require('./routes/index'));

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: Date.now()
  });
});

// Global Error Handler
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

const PORT = config.port;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${config.nodeEnv} mode on port ${PORT}`);
});

// Graceful Shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully.');
  server.close(() => {
    console.log('Server closed.');
    const mongoose = require('mongoose');
    mongoose.connection.close(false, () => {
      console.log('MongoDB connection closed.');
      process.exit(0);
    });
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received. Shutting down gracefully.');
  server.close(() => {
    console.log('Server closed.');
    const mongoose = require('mongoose');
    mongoose.connection.close(false, () => {
      console.log('MongoDB connection closed.');
      process.exit(0);
    });
  });
});
