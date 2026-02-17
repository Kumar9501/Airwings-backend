import express from 'express';
import { authenticate, requireAdmin } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { upload } from '../utils/upload';
import {
  getPackagesQuerySchema,
  packageIdParamsSchema,
  createPackageSchema,
  updatePackageSchema,
} from '../validations/package.validation';
import {
  getAllPackagesController,
  getPackageByIdController,
  createPackageController,
  updatePackageController,
  deletePackageController,
  uploadPackageImageController,
} from '../controllers/package.controller';

const router = express.Router();

// Get all packages (public)
router.get('/', validate(getPackagesQuerySchema, 'query'), getAllPackagesController);

// Upload image for package (admin only) - MUST come before /:id route
router.post(
  '/upload-image',
  authenticate,
  requireAdmin,
  upload.single('image'),
  uploadPackageImageController
);

// Get single package (public) - MUST come after /upload-image route
router.get('/:id', validate(packageIdParamsSchema, 'params'), getPackageByIdController);

// Create package (admin only)
router.post(
  '/',
  authenticate,
  requireAdmin,
  validate(createPackageSchema),
  createPackageController
);

// Update package (admin only)
router.put(
  '/:id',
  authenticate,
  requireAdmin,
  validate(packageIdParamsSchema, 'params'),
  validate(updatePackageSchema),
  updatePackageController
);

// Delete package (admin only)
router.delete(
  '/:id',
  authenticate,
  requireAdmin,
  validate(packageIdParamsSchema, 'params'),
  deletePackageController
);

export default router;
