// Load environment configuration
const config = require('../env.config.js');
require('express-async-errors');

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const session = require('express-session');
const RedisStore = require('connect-redis').default;
const Redis = require('ioredis');

// Import routes and middleware
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const debateRoutes = require('./routes/debates');
const leaderboardRoutes = require('./routes/leaderboard');
const notificationRoutes = require('./routes/notifications');
const paymentRoutes = require('./routes/payments');
const analyticsRoutes = require('./routes/analytics');

// Import middleware
const { errorHandler, notFound } = require('./middleware/errorHandler');
const { authenticateToken } = require('./middleware/auth');
const { logger } = require('./utils/logger');

// Import socket handlers
const { setupSocketHandlers } = require('./socket/debateHandlers');
const { setupNotificationHandlers } = require('./socket/notificationHandlers');

// Import database
const { initializeDatabase } = require('./database/connection');

// Import services
const { initializeRedis } = require('./services/redis');
const { initializeQueue } = require('./services/queue');
const { initializeAI } = require('./services/ai');

const app = express();
const server = http.createServer(app);

// Redis configuration with fallback
let redis = null;
let sessionStore = null;
let socketAdapter = null;

// Try to initialize Redis, fallback to in-memory if not available
async function initializeRedisWithFallback() {
  // For development, skip Redis entirely if not explicitly configured
  if (config.NODE_ENV === 'development' && !config.REDIS_HOST) {
    logger.info('Redis not configured for development, using in-memory alternatives');
    redis = null;
    sessionStore = new session.MemoryStore();
    socketAdapter = null;
    return false;
  }

  try {
    // Check if Redis is available by trying to connect
    const testRedis = new Redis({
      host: config.REDIS_HOST || 'localhost',
      port: config.REDIS_PORT || 6379,
      password: config.REDIS_PASSWORD,
      retryDelayOnFailover: 100,
      maxRetriesPerRequest: 1,
      lazyConnect: false, // Connect immediately to test
      connectTimeout: 2000, // 2 second timeout
    });

    // Test the connection
    await testRedis.ping();
    await testRedis.quit(); // Close test connection
    
    logger.info('Redis is available, initializing...');
    
    // Now initialize the main Redis connection
    redis = new Redis({
      host: config.REDIS_HOST || 'localhost',
      port: config.REDIS_PORT || 6379,
      password: config.REDIS_PASSWORD,
      retryDelayOnFailover: 100,
      maxRetriesPerRequest: 3,
      lazyConnect: true,
    });

    // Initialize Redis-based session store
    sessionStore = new RedisStore({
      client: redis,
      prefix: "session:",
    });
    
    // Initialize Redis-based Socket.IO adapter
    try {
      const socketIORedis = require('socket.io-redis');
      socketAdapter = socketIORedis({
        host: config.REDIS_HOST || 'localhost',
        port: config.REDIS_PORT || 6379,
        password: config.REDIS_PASSWORD,
      });
    } catch (adapterError) {
      logger.warn('Socket.IO Redis adapter not available:', adapterError.message);
      socketAdapter = null;
    }
    
    return true;
  } catch (error) {
    logger.warn('Redis not available, using in-memory alternatives:', error.message);
    redis = null;
    
    // Use in-memory session store
    sessionStore = new session.MemoryStore();
    
    // Use default Socket.IO adapter (in-memory)
    socketAdapter = null;
    
    return false;
  }
}

// Initialize Socket.IO with optional Redis adapter
const io = socketIo(server, {
  cors: {
    origin: config.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true
  },
  // adapter will be set after Redis initialization
});

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      scriptSrc: ["'self'"],
      connectSrc: ["'self'", "ws:", "wss:"],
    },
  },
}));

// CORS configuration
app.use(cors({
  origin: config.FRONTEND_URL || "http://localhost:3000",
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// More strict rate limiting for auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: 'Too many authentication attempts, please try again later.',
});

app.use('/api/auth/', authLimiter);

// Session configuration
app.use(session({
  store: sessionStore || new session.MemoryStore(),
  secret: config.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: config.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    sameSite: 'strict'
  }
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression middleware
app.use(compression());

// Logging middleware
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: config.NODE_ENV || 'development',
    redis: redis ? 'connected' : 'in-memory'
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/users', authenticateToken, userRoutes);
app.use('/api/debates', debateRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/notifications', authenticateToken, notificationRoutes);
app.use('/api/payments', authenticateToken, paymentRoutes);
app.use('/api/analytics', authenticateToken, analyticsRoutes);

// Socket.IO connection handling
io.on('connection', (socket) => {
  logger.info(`User connected: ${socket.id}`);
  
  // Setup debate handlers
  setupSocketHandlers(io, socket);
  
  // Setup notification handlers
  setupNotificationHandlers(io, socket);
  
  socket.on('disconnect', () => {
    logger.info(`User disconnected: ${socket.id}`);
  });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Initialize services
async function initializeServices() {
  try {
    // Initialize database
    await initializeDatabase();
    logger.info('Database initialized successfully');
    
    // Initialize Redis with fallback
    const redisAvailable = await initializeRedisWithFallback();
    if (redisAvailable) {
      logger.info('Redis initialized successfully');
    } else {
      logger.info('Using in-memory alternatives for Redis');
    }
    
    // Set Socket.IO adapter after Redis initialization
    if (socketAdapter) {
      io.adapter(socketAdapter);
      logger.info('Socket.IO Redis adapter configured');
    } else {
      logger.info('Socket.IO using in-memory adapter');
    }
    
    // Initialize queue system
    await initializeQueue();
    logger.info('Queue system initialized successfully');
    
    // Initialize AI services
    await initializeAI();
    logger.info('AI services initialized successfully');
    
  } catch (error) {
    logger.error('Failed to initialize services:', error);
    process.exit(1);
  }
}

// Start server
const PORT = config.PORT || 5000;

async function startServer() {
  await initializeServices();
  
  server.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
    logger.info(`Environment: ${config.NODE_ENV || 'development'}`);
    logger.info(`Frontend URL: ${config.FRONTEND_URL || 'http://localhost:3000'}`);
  });
}

// Handle graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully');
  server.close(() => {
    if (redis) {
      redis.quit();
    }
    logger.info('Process terminated');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down gracefully');
  server.close(() => {
    if (redis) {
      redis.quit();
    }
    logger.info('Process terminated');
    process.exit(0);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

startServer();

module.exports = { app, server, io };
