const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

const config = {
  app: {
    port: parseInt(process.env.PORT, 10) || 3000,
    env: process.env.NODE_ENV || 'development',
  },
  email: {
    host: process.env.MAIL_HOST || 'localhost',
    port: parseInt(process.env.MAIL_PORT, 10) || 1025,
    secure: false, // true for 465, false for other ports
  }
};

module.exports = config;
