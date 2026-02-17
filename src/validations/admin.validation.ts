import Joi from 'joi';

/**
 * User ID params validation schema
 */
export const userIdParamsSchema = Joi.object({
  id: Joi.string().uuid().required().messages({
    'string.guid': 'Invalid user ID format',
    'any.required': 'User ID is required',
  }),
});

/**
 * Create admin user validation schema
 */
export const createAdminUserSchema = Joi.object({
  email: Joi.string().email().required().lowercase().trim().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required',
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': 'Password must be at least 6 characters long',
    'any.required': 'Password is required',
  }),
  name: Joi.string().required().trim().messages({
    'any.required': 'Name is required',
    'string.empty': 'Name cannot be empty',
  }),
  role: Joi.string().optional().default('admin'),
});

/**
 * Update admin user validation schema
 */
export const updateAdminUserSchema = Joi.object({
  email: Joi.string().email().optional().lowercase().trim().messages({
    'string.email': 'Please provide a valid email address',
  }),
  password: Joi.string().min(6).optional().messages({
    'string.min': 'Password must be at least 6 characters long',
  }),
  name: Joi.string().optional().trim(),
  role: Joi.string().optional(),
  isActive: Joi.boolean().optional(),
}).min(1);
