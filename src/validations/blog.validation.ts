import Joi from 'joi';

/**
 * Get blogs query validation schema
 */
export const getBlogsQuerySchema = Joi.object({
  limit: Joi.number().integer().min(1).max(100).optional(),
  offset: Joi.number().integer().min(0).optional(),
});

/**
 * Blog ID params validation schema
 */
export const blogIdParamsSchema = Joi.object({
  id: Joi.string().uuid().required().messages({
    'string.guid': 'Invalid blog ID format',
    'any.required': 'Blog ID is required',
  }),
});

/**
 * Blog slug params validation schema
 */
export const blogSlugParamsSchema = Joi.object({
  slug: Joi.string().required().messages({
    'any.required': 'Blog slug is required',
  }),
});

/**
 * Create blog validation schema
 */
export const createBlogSchema = Joi.object({
  title: Joi.string().required().trim().messages({
    'any.required': 'Title is required',
    'string.empty': 'Title cannot be empty',
  }),
  slug: Joi.string().required().trim().messages({
    'any.required': 'Slug is required',
    'string.empty': 'Slug cannot be empty',
  }),
  excerpt: Joi.string().required().trim().messages({
    'any.required': 'Excerpt is required',
    'string.empty': 'Excerpt cannot be empty',
  }),
  content: Joi.string().required().trim().messages({
    'any.required': 'Content is required',
    'string.empty': 'Content cannot be empty',
  }),
  author: Joi.string().required().trim().messages({
    'any.required': 'Author is required',
    'string.empty': 'Author cannot be empty',
  }),
  image: Joi.string().uri().optional().allow(''),
  tags: Joi.array().items(Joi.string()).optional().default([]),
  isPublished: Joi.boolean().optional().default(false),
});

/**
 * Update blog validation schema
 */
export const updateBlogSchema = Joi.object({
  title: Joi.string().optional().trim(),
  excerpt: Joi.string().optional().trim(),
  content: Joi.string().optional().trim(),
  author: Joi.string().optional().trim(),
  image: Joi.string().uri().optional().allow(''),
  tags: Joi.array().items(Joi.string()).optional(),
  isPublished: Joi.boolean().optional(),
}).min(1);
