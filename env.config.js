// Environment configuration for development
module.exports = {
  NODE_ENV: 'development',
  PORT: 5000,
  FRONTEND_URL: 'http://localhost:3000',
  
  // Database Configuration (SQLite for development)
  DB_HOST: 'localhost',
  DB_PORT: 5432,
  DB_USER: 'postgres',
  DB_PASSWORD: 'your_password',
  DB_NAME: 'debate_arena',
  
  // Redis Configuration (disabled for development)
  REDIS_HOST: null, // Set to 'localhost' if you have Redis installed
  REDIS_PORT: 6379,
  REDIS_PASSWORD: '',
  
  // JWT Configuration
  JWT_SECRET: 'your-super-secret-jwt-key-change-this-in-production',
  SESSION_SECRET: 'your-super-secret-session-key-change-this-in-production',
  
  // OpenAI Configuration
  OPENAI_API_KEY: 'your-openai-api-key',
  
  // Email Configuration (SMTP)
  SMTP_HOST: 'smtp.gmail.com',
  SMTP_PORT: 587,
  SMTP_USER: 'your-email@gmail.com',
  SMTP_PASS: 'your-app-password',
  EMAIL_FROM: 'noreply@debatearena.com',
  
  // AWS Configuration (for file uploads)
  AWS_ACCESS_KEY_ID: 'your-aws-access-key',
  AWS_SECRET_ACCESS_KEY: 'your-aws-secret-key',
  AWS_REGION: 'us-east-1',
  AWS_S3_BUCKET: 'debate-arena-uploads',
  
  // Stripe Configuration (for payments)
  STRIPE_SECRET_KEY: 'your-stripe-secret-key',
  STRIPE_PUBLISHABLE_KEY: 'your-stripe-publishable-key',
  STRIPE_WEBHOOK_SECRET: 'your-stripe-webhook-secret',
  
  // Twilio Configuration (for SMS)
  TWILIO_ACCOUNT_SID: 'your-twilio-account-sid',
  TWILIO_AUTH_TOKEN: 'your-twilio-auth-token',
  TWILIO_PHONE_NUMBER: 'your-twilio-phone-number',
  
  // Rate Limiting
  RATE_LIMIT_WINDOW_MS: 900000,
  RATE_LIMIT_MAX_REQUESTS: 100,
  AUTH_RATE_LIMIT_MAX_REQUESTS: 5,
  
  // File Upload Limits
  MAX_FILE_SIZE: 5242880,
  ALLOWED_FILE_TYPES: 'image/jpeg,image/png,image/gif,image/webp',
  
  // Logging
  LOG_LEVEL: 'info',
  LOG_FILE: 'logs/app.log',
  
  // Security
  CORS_ORIGIN: 'http://localhost:3000',
  HELMET_ENABLED: true,
  COMPRESSION_ENABLED: true,
  
  // Performance
  CACHE_TTL: 3600,
  SESSION_TTL: 86400,
  
  // Feature Flags
  ENABLE_AI_ANALYSIS: true,
  ENABLE_EMAIL_VERIFICATION: true,
  ENABLE_SMS_VERIFICATION: false,
  ENABLE_PAYMENTS: true,
  ENABLE_FILE_UPLOADS: true,
  ENABLE_SOCIAL_LOGIN: false
};
