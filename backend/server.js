import dotenv from 'dotenv';
import app from './src/app.js';
import { pool, connectDatabase } from './src/config/db.js';

// Load environment variables FIRST
dotenv.config();

/**
 * Validate required environment variables
 * Fail fast if critical configuration is missing
 */
function validateEnvironment() {
  const required = [
    'JWT_SECRET',
    'DATABASE_URL',
    'PORT'
  ];

  const missing = required.filter(key => !process.env[key]);

  if (missing.length > 0) {
    console.error('❌ ENVIRONMENT VALIDATION FAILED');
    console.error('Missing required environment variables:');
    missing.forEach(key => {
      console.error(`  - ${key}`);
    });
    console.error('\nPlease check your .env file and ensure all required variables are set.');
    console.error('See .env.example for reference.\n');
    process.exit(1);
  }

  console.log('✅ Environment validation passed');
}

const PORT = process.env.PORT || 5000;

/**
 * Start the Express server
 */
const startServer = async () => {
  try {
    // Validate environment variables first
    validateEnvironment();

    // Test database connection
    await connectDatabase();
    
    // Start Express server
    const server = app.listen(PORT, () => {
      if (process.env.NODE_ENV !== 'production') {
        console.log(`✅ Server running on port ${PORT}`);
        console.log(`🔗 API available at http://localhost:${PORT}`);
        console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
      }
    });

    return server;
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

/**
 * Handle graceful shutdown
 */
const shutdown = async () => {
  console.log('\n🛑 Shutting down gracefully...');
  try {
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('Error during shutdown:', error);
    process.exit(1);
  }
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  shutdown();
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  shutdown();
});

startServer();
