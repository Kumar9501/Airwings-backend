import express from 'express';
import { authenticate, requireAdmin } from '../middleware/auth';
import { validate } from '../middleware/validation';
import {
  getBlogsQuerySchema,
  blogIdParamsSchema,
  blogSlugParamsSchema,
  createBlogSchema,
  updateBlogSchema,
} from '../validations/blog.validation';
import {
  getAllPublishedBlogsController,
  getAllBlogsController,
  getBlogBySlugController,
  getBlogByIdController,
  createBlogController,
  updateBlogController,
  deleteBlogController,
} from '../controllers/blog.controller';

const router = express.Router();

// Get all published blogs (public)
router.get('/', validate(getBlogsQuerySchema, 'query'), getAllPublishedBlogsController);

// Get single blog by slug (public)
router.get('/slug/:slug', validate(blogSlugParamsSchema, 'params'), getBlogBySlugController);

// Get all blogs including unpublished (admin only)
router.get('/admin/all', authenticate, requireAdmin, getAllBlogsController);

// Get single blog by id (admin only)
router.get('/:id', authenticate, requireAdmin, validate(blogIdParamsSchema, 'params'), getBlogByIdController);

// Create blog (admin only)
router.post('/', authenticate, requireAdmin, validate(createBlogSchema), createBlogController);

// Update blog (admin only)
router.put(
  '/:id',
  authenticate,
  requireAdmin,
  validate(blogIdParamsSchema, 'params'),
  validate(updateBlogSchema),
  updateBlogController
);

// Delete blog (admin only)
router.delete(
  '/:id',
  authenticate,
  requireAdmin,
  validate(blogIdParamsSchema, 'params'),
  deleteBlogController
);

export default router;
