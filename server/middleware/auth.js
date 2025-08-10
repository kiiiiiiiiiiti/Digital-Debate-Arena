const jwt = require('jsonwebtoken');
const { db } = require('../database/connection');
const { logger } = require('../utils/logger');

const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ 
        error: 'Access token required',
        code: 'TOKEN_MISSING'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    
    // Get user from database
    const user = await db('users')
      .select('id', 'username', 'email', 'first_name', 'last_name', 'avatar_url', 'is_premium', 'is_banned', 'level', 'experience_points')
      .where('id', decoded.userId)
      .first();

    if (!user) {
      return res.status(401).json({ 
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    if (user.is_banned) {
      return res.status(403).json({ 
        error: 'Account has been banned',
        code: 'ACCOUNT_BANNED'
      });
    }

    // Update last active timestamp
    await db('users')
      .where('id', user.id)
      .update({ last_active_at: new Date() });

    req.user = user;
    next();
  } catch (error) {
    logger.error('Authentication error:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        error: 'Invalid token',
        code: 'INVALID_TOKEN'
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        error: 'Token expired',
        code: 'TOKEN_EXPIRED'
      });
    }

    return res.status(500).json({ 
      error: 'Authentication failed',
      code: 'AUTH_ERROR'
    });
  }
};

const requirePremium = (req, res, next) => {
  if (!req.user.is_premium) {
    return res.status(403).json({ 
      error: 'Premium subscription required',
      code: 'PREMIUM_REQUIRED'
    });
  }
  next();
};

const requireModerator = async (req, res, next) => {
  try {
    const user = await db('users')
      .select('role')
      .where('id', req.user.id)
      .first();

    if (!user || user.role !== 'moderator') {
      return res.status(403).json({ 
        error: 'Moderator access required',
        code: 'MODERATOR_REQUIRED'
      });
    }
    next();
  } catch (error) {
    logger.error('Moderator check error:', error);
    return res.status(500).json({ 
      error: 'Authorization check failed',
      code: 'AUTH_CHECK_ERROR'
    });
  }
};

const requireAdmin = async (req, res, next) => {
  try {
    const user = await db('users')
      .select('role')
      .where('id', req.user.id)
      .first();

    if (!user || user.role !== 'admin') {
      return res.status(403).json({ 
        error: 'Admin access required',
        code: 'ADMIN_REQUIRED'
      });
    }
    next();
  } catch (error) {
    logger.error('Admin check error:', error);
    return res.status(500).json({ 
      error: 'Authorization check failed',
      code: 'AUTH_CHECK_ERROR'
    });
  }
};

const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
      
      const user = await db('users')
        .select('id', 'username', 'email', 'first_name', 'last_name', 'avatar_url', 'is_premium', 'is_banned', 'level', 'experience_points')
        .where('id', decoded.userId)
        .first();

      if (user && !user.is_banned) {
        req.user = user;
      }
    }
    next();
  } catch (error) {
    // Silently continue without authentication
    next();
  }
};

module.exports = {
  authenticateToken,
  requirePremium,
  requireModerator,
  requireAdmin,
  optionalAuth
};
