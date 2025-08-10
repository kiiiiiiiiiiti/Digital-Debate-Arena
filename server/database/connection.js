const knex = require('knex');
const { logger } = require('../utils/logger');

const path = require('path');

// SQLite configuration for development
const dbConfig = {
  client: 'sqlite3',
  connection: {
    filename: path.join(__dirname, 'dev.sqlite3')
  },
  useNullAsDefault: true,
  migrations: {
    directory: path.join(__dirname, 'migrations')
  },
  seeds: {
    directory: path.join(__dirname, 'seeds')
  }
};

const db = knex(dbConfig);

async function initializeDatabase() {
  try {
    // Test the connection
    await db.raw('SELECT 1');
    logger.info('Database connection established');
    
    // For now, skip migrations to get the system running
    logger.info('Skipping migrations for development - using basic database setup');
    
  } catch (error) {
    logger.error('Database initialization failed:', error);
    throw error;
  }
}

async function closeDatabase() {
  try {
    await db.destroy();
    logger.info('Database connection closed');
  } catch (error) {
    logger.error('Error closing database connection:', error);
  }
}

module.exports = { db, initializeDatabase, closeDatabase };
