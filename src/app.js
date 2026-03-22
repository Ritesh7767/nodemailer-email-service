const express = require('express');
const cors = require('cors');
const emailRoutes = require('./routes/email.routes');
const logger = require('./utils/logger');

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parse incoming JSON requests

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', message: 'Email Service is running' });
});

// Mount Routes
app.use('/api/email', emailRoutes);

// Catch 404 and forward to error handler
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: 'API route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  logger.error('Unhandled application error', err);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error'
  });
});

module.exports = app;
