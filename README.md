# Digital Debate Arena 🏛️

A real-time debate platform with AI-powered insights, featuring live debates, intelligent argument analysis, and a global community of debaters.

## 🚀 Features

### Core Functionality
- **Real-time Debates**: Live, structured debates with timed rounds and instant feedback
- **AI-Powered Analysis**: Intelligent argument scoring and feedback using OpenAI
- **Global Community**: Connect with debaters worldwide across various topics
- **Competitive Rankings**: Leaderboards and achievement system
- **Multiple Formats**: Timed, untimed, and structured debate formats

### Advanced Features
- **Real-time Communication**: WebSocket-based live debate rooms
- **Argument Scoring**: AI analysis of logical coherence, evidence, and persuasiveness
- **Audience Participation**: Spectator reactions and voting
- **Debate History**: Complete records of past debates and arguments
- **User Profiles**: Detailed statistics and achievement tracking
- **Premium Features**: Advanced analytics and exclusive content

### Technical Features
- **Full-stack Application**: React frontend with Node.js/Express backend
- **Real-time Updates**: Socket.IO for live debate functionality
- **Database**: PostgreSQL with Knex.js ORM
- **Authentication**: JWT-based auth with email verification
- **File Uploads**: AWS S3 integration for avatars and media
- **Payments**: Stripe integration for premium subscriptions
- **Email/SMS**: Nodemailer and Twilio for notifications
- **Testing**: Comprehensive test suite with Jest and Playwright

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Zustand** for state management
- **Socket.IO Client** for real-time communication
- **React Query** for data fetching
- **React Hook Form** for form handling
- **Framer Motion** for animations

### Backend
- **Node.js** with Express
- **Socket.IO** for real-time features
- **PostgreSQL** with Knex.js
- **Redis** for caching and sessions
- **JWT** for authentication
- **OpenAI API** for AI features
- **Stripe** for payments
- **AWS S3** for file storage

### DevOps & Tools
- **Docker** for containerization
- **Jest** for unit testing
- **Playwright** for E2E testing
- **ESLint** & **Prettier** for code quality
- **Husky** for git hooks

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm
- PostgreSQL 12+
- Redis 6+
- (Optional) Docker and Docker Compose

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/digital-debate-arena.git
   cd digital-debate-arena
   ```

2. **Install dependencies**
   ```bash
   # Install frontend dependencies
   npm install
   
   # Install backend dependencies
   cd server
   npm install
   cd ..
   ```

3. **Set up environment variables**
   ```bash
   # Copy example environment file
   cp env.example .env
   
   # Edit .env with your configuration
   nano .env
   ```

4. **Set up the database**
   ```bash
   # Create PostgreSQL database
   createdb debate_arena
   
   # Run migrations
   cd server
   npm run db:migrate
   npm run db:seed
   cd ..
   ```

5. **Start the development servers**
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or start them separately
   npm run dev:frontend  # Frontend on http://localhost:3000
   npm run dev:backend   # Backend on http://localhost:5000
   ```

### Docker Setup (Alternative)

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## 🔧 Configuration

### Environment Variables

Copy `env.example` to `.env` and configure:

```env
# Required
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your-super-secret-jwt-key
OPENAI_API_KEY=your-openai-api-key

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=debate_arena

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Email (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# AWS S3 (optional)
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_S3_BUCKET=debate-arena-uploads

# Stripe (optional)
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

### Database Setup

The application uses PostgreSQL with the following main tables:
- `users` - User accounts and profiles
- `debates` - Debate information and metadata
- `debate_rounds` - Individual debate rounds and arguments
- `notifications` - User notifications
- `subscriptions` - Premium subscriptions

## 🧪 Testing

### Run Tests
```bash
# Unit tests
npm test

# Watch mode
npm run test:watch

# E2E tests
npm run test:e2e

# Coverage report
npm run test:coverage
```

### Test Structure
- `src/__tests__/` - Frontend unit tests
- `server/__tests__/` - Backend unit tests
- `e2e/` - End-to-end tests
- `src/test/mocks/` - Test mocks and fixtures

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/forgot-password` - Password reset request
- `POST /api/auth/reset-password` - Password reset
- `GET /api/auth/me` - Get current user

### Debate Endpoints
- `GET /api/debates` - List debates
- `POST /api/debates` - Create debate
- `GET /api/debates/:id` - Get debate details
- `PUT /api/debates/:id` - Update debate
- `DELETE /api/debates/:id` - Delete debate
- `GET /api/debates/:id/rounds` - Get debate rounds

### Real-time Events (Socket.IO)
- `join-debate` - Join a debate room
- `start-debate` - Start a debate
- `submit-argument` - Submit an argument
- `audience-reaction` - Give audience reaction
- `end-debate` - End a debate

## 🚀 Deployment

### Production Build
```bash
# Build frontend
npm run build

# Start production server
npm start
```

### Environment Setup
1. Set `NODE_ENV=production`
2. Configure production database
3. Set up Redis for sessions
4. Configure email/SMS services
5. Set up file storage (AWS S3)
6. Configure payment processing (Stripe)

### Docker Deployment
```bash
# Build production image
docker build -t debate-arena .

# Run with environment variables
docker run -p 5000:5000 --env-file .env debate-arena
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing code style
- Write tests for new features
- Update documentation as needed
- Use conventional commits
- Ensure all tests pass

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OpenAI](https://openai.com/) for AI-powered argument analysis
- [Socket.IO](https://socket.io/) for real-time communication
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Shadcn/ui](https://ui.shadcn.com/) for UI components
- [Unsplash](https://unsplash.com/) for stock photos

## 📞 Support

- **Documentation**: [Wiki](https://github.com/yourusername/digital-debate-arena/wiki)
- **Issues**: [GitHub Issues](https://github.com/yourusername/digital-debate-arena/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/digital-debate-arena/discussions)
- **Email**: support@debatearena.com

---

**Built with ❤️ by the Digital Debate Arena team**
