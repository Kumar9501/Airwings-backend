import Joi from 'joi';

/**
 * Page ID params validation schema
 */
export const pageIdParamsSchema = Joi.object({
  id: Joi.string().uuid().required().messages({
    'string.guid': 'Invalid page ID format',
    'any.required': 'Page ID is required',
  }),
});

/**
 * Page slug params validation schema
 */
export const pageSlugParamsSchema = Joi.object({
  slug: Joi.string().required().messages({
    'any.required': 'Page slug is required',
  }),
});

/**
 * Create page validation schema
 */
export const createPageSchema = Joi.object({
  slug: Joi.string().required().trim().messages({
    'any.required': 'Slug is required',
    'string.empty': 'Slug cannot be empty',
  }),
  title: Joi.string().required().trim().messages({
    'any.required': 'Title is required',
    'string.empty': 'Title cannot be empty',
  }),
  content: Joi.string().required().trim().messages({
    'any.required': 'Content is required',
    'string.empty': 'Content cannot be empty',
  }),
  metaTitle: Joi.string().optional().allow(''),
  metaDescription: Joi.string().optional().allow(''),
  isPublished: Joi.boolean().optional().default(false),
});

/**
 * Update page validation schema
 */
export const updatePageSchema = Joi.object({
  title: Joi.string().optional().trim(),
  content: Joi.string().optional().trim(),
  metaTitle: Joi.string().optional().allow(''),
  metaDescription: Joi.string().optional().allow(''),
  isPublished: Joi.boolean().optional(),
}).min(1);
