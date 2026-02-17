import express from 'express';
import { authenticate, requireAdmin } from '../middleware/auth';
import { validate } from '../middleware/validation';
import {
  userIdParamsSchema,
  createAdminUserSchema,
  updateAdminUserSchema,
} from '../validations/admin.validation';
import {
  getAllAdminUsersController,
  getAdminUserByIdController,
  createAdminUserController,
  updateAdminUserController,
  deleteAdminUserController,
} from '../controllers/admin.controller';

const router = express.Router();

// All routes require authentication and admin role
router.use(authenticate);
router.use(requireAdmin);

// Get all admin users
router.get('/users', getAllAdminUsersController);

// Get single admin user
router.get('/users/:id', validate(userIdParamsSchema, 'params'), getAdminUserByIdController);

// Create admin user
router.post('/users', validate(createAdminUserSchema), createAdminUserController);

// Update admin user
router.put(
  '/users/:id',
  validate(userIdParamsSchema, 'params'),
  validate(updateAdminUserSchema),
  updateAdminUserController
);

// Delete admin user
router.delete('/users/:id', validate(userIdParamsSchema, 'params'), deleteAdminUserController);

export default router;
