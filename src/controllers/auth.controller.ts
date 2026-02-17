import { Response } from 'express';
import * as authService from '../services/auth.service';
import { AuthRequest } from '../middleware/auth';

/**
 * Handle user login
 */
export const loginController = async (req: AuthRequest, res: Response) => {
  try {
    const { email, password } = req.body;

    const result = await authService.login({ email, password });
    res.json(result);
  } catch (error: any) {
    console.error('Login error:', error);
    console.error('Error details:', error.message);
    console.error('Stack:', error.stack);

    // Return detailed error in development
    const errorMessage = process.env.NODE_ENV === 'development'
      ? error.message
      : 'Internal server error';

    // Check for common Prisma errors
    if (error.code === 'P1001' || error.message?.includes("Can't reach database server")) {
      return res.status(500).json({
        error: 'Cannot connect to database. Please check your database connection.',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }

    if (error.code === 'P2002') {
      return res.status(500).json({
        error: 'Database constraint violation',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }

    if (error.message?.includes('PrismaClient') || error.message?.includes('prisma')) {
      return res.status(500).json({
        error: 'Database client error. Please run: npm run db:generate && npm run db:push',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }

    // Handle authentication errors
    if (error.message === 'Invalid credentials' || error.message.includes('inactive')) {
      return res.status(401).json({ error: error.message });
    }

    res.status(500).json({
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

/**
 * Get current authenticated user
 */
export const getCurrentUserController = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const user = await authService.getUserById(req.user.id);
    res.json(user);
  } catch (error: any) {
    console.error('Get user error:', error);

    if (error.message === 'User not found') {
      return res.status(404).json({ error: error.message });
    }

    res.status(500).json({ error: 'Internal server error' });
  }
};
