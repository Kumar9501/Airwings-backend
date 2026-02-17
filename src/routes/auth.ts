import express from 'express';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { loginSchema } from '../validations/auth.validation';
import { loginController, getCurrentUserController } from '../controllers/auth.controller';

const router = express.Router();

// Login
router.post('/login', validate(loginSchema), loginController);

// Get current user
router.get('/me', authenticate, getCurrentUserController);

export default router;
