import Joi from 'joi';

/**
 * Service ID params validation schema
 */
export const serviceIdParamsSchema = Joi.object({
  id: Joi.string().uuid().required().messages({
    'string.guid': 'Invalid service ID format',
    'any.required': 'Service ID is required',
  }),
});

/**
 * Create service validation schema
 */
export const createServiceSchema = Joi.object({
  title: Joi.string().required().trim().messages({
    'any.required': 'Title is required',
    'string.empty': 'Title cannot be empty',
  }),
  description: Joi.string().required().trim().messages({
    'any.required': 'Description is required',
    'string.empty': 'Description cannot be empty',
  }),
  icon: Joi.string().required().trim().messages({
    'any.required': 'Icon is required',
    'string.empty': 'Icon cannot be empty',
  }),
  order: Joi.number().integer().min(0).optional().default(0),
  isActive: Joi.boolean().optional().default(true),
});

/**
 * Update service validation schema
 */
export const updateServiceSchema = Joi.object({
  title: Joi.string().optional().trim(),
  description: Joi.string().optional().trim(),
  icon: Joi.string().optional().trim(),
  order: Joi.number().integer().min(0).optional(),
  isActive: Joi.boolean().optional(),
}).min(1);
