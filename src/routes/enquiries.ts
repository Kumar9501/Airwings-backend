import express from 'express';
import { authenticate, requireAdmin } from '../middleware/auth';
import { validate } from '../middleware/validation';
import {
  enquiryIdParamsSchema,
  getEnquiriesQuerySchema,
  createEnquirySchema,
  updateEnquiryStatusSchema,
} from '../validations/enquiry.validation';
import {
  createEnquiryController,
  getAllEnquiriesController,
  getEnquiryByIdController,
  updateEnquiryStatusController,
  deleteEnquiryController,
} from '../controllers/enquiry.controller';

const router = express.Router();

// Create enquiry (public)
router.post('/', validate(createEnquirySchema), createEnquiryController);

// Get all enquiries (admin only)
router.get(
  '/',
  authenticate,
  requireAdmin,
  validate(getEnquiriesQuerySchema, 'query'),
  getAllEnquiriesController
);

// Get single enquiry (admin only)
router.get(
  '/:id',
  authenticate,
  requireAdmin,
  validate(enquiryIdParamsSchema, 'params'),
  getEnquiryByIdController
);

// Update enquiry status (admin only)
router.put(
  '/:id',
  authenticate,
  requireAdmin,
  validate(enquiryIdParamsSchema, 'params'),
  validate(updateEnquiryStatusSchema),
  updateEnquiryStatusController
);

// Delete enquiry (admin only)
router.delete(
  '/:id',
  authenticate,
  requireAdmin,
  validate(enquiryIdParamsSchema, 'params'),
  deleteEnquiryController
);

export default router;
