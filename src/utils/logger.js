/**
 * A simple logger utility to standardize application logging.
 * In a real production system, consider using a library like Winston or Pino.
 */
const logger = {
  info: (message, meta = {}) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [INFO]: ${message}`, Object.keys(meta).length ? meta : '');
  },
  error: (message, error = {}) => {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] [ERROR]: ${message}`, error);
  },
  warn: (message, meta = {}) => {
    const timestamp = new Date().toISOString();
    console.warn(`[${timestamp}] [WARN]: ${message}`, Object.keys(meta).length ? meta : '');
  }
};

module.exports = logger;
