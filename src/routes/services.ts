import express from 'express';
import { authenticate, requireAdmin } from '../middleware/auth';
import { validate } from '../middleware/validation';
import {
  serviceIdParamsSchema,
  createServiceSchema,
  updateServiceSchema,
} from '../validations/service.validation';
import {
  getAllServicesController,
  getServiceByIdController,
  createServiceController,
  updateServiceController,
  deleteServiceController,
} from '../controllers/service.controller';

const router = express.Router();

// Get all services (public)
router.get('/', getAllServicesController);

// Get single service (public)
router.get('/:id', validate(serviceIdParamsSchema, 'params'), getServiceByIdController);

// Create service (admin only)
router.post('/', authenticate, requireAdmin, validate(createServiceSchema), createServiceController);

// Update service (admin only)
router.put(
  '/:id',
  authenticate,
  requireAdmin,
  validate(serviceIdParamsSchema, 'params'),
  validate(updateServiceSchema),
  updateServiceController
);

// Delete service (admin only)
router.delete(
  '/:id',
  authenticate,
  requireAdmin,
  validate(serviceIdParamsSchema, 'params'),
  deleteServiceController
);

export default router;
