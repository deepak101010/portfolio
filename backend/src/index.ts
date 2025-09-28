import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import connectDB from './config/database';
import contactRoutes from './routes/contact';
import authRoutes from './routes/auth';
import { apiLimiter } from './middleware/rateLimiter';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));

// Body parser middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Apply rate limiting to all API routes
app.use('/api', apiLimiter);

// Portfolio API status endpoint
app.get('/api/portfolio', (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: '🚀 Deepak Keshri Portfolio API is live and ready!',
    owner: 'Deepak Keshri',
    role: 'Full Stack Developer',
    email: 'deepakkeshri263@gmail.com',
    version: '1.0.0',
    status: 'active',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    services: {
      contactForm: 'active',
      authentication: 'active',
      emailService: process.env.SMTP_USER ? 'configured' : 'not-configured',
      database: 'connected'
    }
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/contact', contactRoutes);

// Root endpoint - Portfolio welcome
app.get('/', (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: '🎆 Welcome to Deepak Keshri\'s Portfolio API!',
    description: 'Backend API powering the modern portfolio website',
    owner: 'Deepak Keshri - Full Stack Developer',
    version: '1.0.0',
    endpoints: {
      portfolio: '/api/portfolio',
      contact: '/api/contact',
      auth: '/api/auth/login'
    },
    github: 'https://github.com/deepak101010',
    linkedin: 'https://linkedin.com/in/deepak-keshri-89b99213'
  });
});

// Global error handler
app.use((error: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('❌ Global Error Handler:', error);
  
  res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : error.message,
  });
});

// Handle unmatched API routes with specific message
app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
    availableEndpoints: [
      'GET /api/portfolio - Portfolio API status',
      'POST /api/contact - Submit contact form',
      'POST /api/auth/login - Admin authentication',
      'GET /api/contact/messages - View messages (Admin)',
      'GET /api/contact/stats - View statistics (Admin)'
    ],
  });
});

// Handle all other unmatched routes
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📡 API URL: http://localhost:${PORT}/api`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err: Error) => {
  console.error('❌ Unhandled Promise Rejection:', err.message);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err: Error) => {
  console.error('❌ Uncaught Exception:', err.message);
  process.exit(1);
});

export default app;