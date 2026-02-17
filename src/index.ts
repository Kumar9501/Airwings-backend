import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import adminRoutes from './routes/admin';
import packagesRoutes from './routes/packages';
import servicesRoutes from './routes/services';
import pagesRoutes from './routes/pages';
import blogsRoutes from './routes/blogs';
import settingsRoutes from './routes/settings';
import enquiriesRoutes from './routes/enquiries';
import prisma from './utils/db';
import { apiLimiter } from './middleware/rateLimiter';

dotenv.config();

const app = express();

const PORT = parseInt(process.env.PORT || '3001', 10);
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const ADMIN_PANEL_URL = process.env.ADMIN_PANEL_URL || 'http://localhost:5174';

// Middleware
app.use(cors({
  origin: [
    FRONTEND_URL, 
    ADMIN_PANEL_URL,
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static('uploads'));

// Apply rate limiter to all API routes
app.use('/api/', apiLimiter);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/packages', packagesRoutes);
app.use('/api/services', servicesRoutes);
app.use('/api/pages', pagesRoutes);
app.use('/api/blogs', blogsRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/enquiries', enquiriesRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  console.error('Stack:', err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Test database connection and start server
async function startServer() {
  try {
    await prisma.$connect();
    console.log('✅ Database connected successfully');
    
    // Verify admin user exists
    const adminCount = await prisma.adminUser.count();
    if (adminCount === 0) {
      console.warn('⚠️  No admin users found. Run: npm run db:seed');
    } else {
      console.log(`✅ Found ${adminCount} admin user(s)`);
    }

    // Start server
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📡 API available at http://localhost:${PORT}/api`);
      console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
      console.log(`\n✅ CORS enabled for:`);
      console.log(`   - ${FRONTEND_URL}`);
      console.log(`   - ${ADMIN_PANEL_URL}`);
      console.log(`   - http://localhost:8080 (frontend)`);
      console.log(`   - http://localhost:5173 (default frontend)`);
      console.log(`   - http://localhost:5174 (admin panel)`);
      console.log(`\n🔒 Rate limiting: 30 requests per minute per IP\n`);
    });
  } catch (error: any) {
    console.error('❌ Database connection failed:', error.message);
    console.error('\nPlease ensure:');
    console.error('1. Run: npm run db:generate');
    console.error('2. Run: npm run db:push');
    console.error('3. Run: npm run db:seed');
    console.error('4. Check DATABASE_URL in .env file');
    process.exit(1);
  }
}

startServer();

// Graceful shutdown
process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

export default app;

