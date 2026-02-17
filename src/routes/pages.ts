import express from 'express';
import { authenticate, requireAdmin } from '../middleware/auth';
import { validate } from '../middleware/validation';
import {
  pageIdParamsSchema,
  pageSlugParamsSchema,
  createPageSchema,
  updatePageSchema,
} from '../validations/page.validation';
import {
  getAllPublishedPagesController,
  getAllPagesController,
  getPageBySlugController,
  getPageByIdController,
  createPageController,
  updatePageController,
  deletePageController,
} from '../controllers/page.controller';

const router = express.Router();

// Get all published pages (public)
router.get('/', getAllPublishedPagesController);

// Get single page by slug (public)
router.get('/slug/:slug', validate(pageSlugParamsSchema, 'params'), getPageBySlugController);

// Get all pages including unpublished (admin only)
router.get('/admin/all', authenticate, requireAdmin, getAllPagesController);

// Get single page by id (admin only)
router.get('/:id', authenticate, requireAdmin, validate(pageIdParamsSchema, 'params'), getPageByIdController);

// Create page (admin only)
router.post('/', authenticate, requireAdmin, validate(createPageSchema), createPageController);

// Update page (admin only)
router.put(
  '/:id',
  authenticate,
  requireAdmin,
  validate(pageIdParamsSchema, 'params'),
  validate(updatePageSchema),
  updatePageController
);

// Delete page (admin only)
router.delete(
  '/:id',
  authenticate,
  requireAdmin,
  validate(pageIdParamsSchema, 'params'),
  deletePageController
);

export default router;
