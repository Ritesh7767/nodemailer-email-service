const app = require('./app');
const config = require('./config/env');
const logger = require('./utils/logger');

const startServer = () => {
  try {
    app.listen(config.app.port, () => {
      logger.info(`Server is up and running in ${config.app.env} mode on port ${config.app.port}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
