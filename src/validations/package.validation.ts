import Joi from 'joi';

/**
 * Get packages query validation schema
 */
export const getPackagesQuerySchema = Joi.object({
  featured: Joi.string().valid('true', 'false').optional(),
  isActive: Joi.string().valid('true', 'false').optional(),
});

/**
 * Get package by ID params validation schema
 */
export const packageIdParamsSchema = Joi.object({
  id: Joi.string().uuid().required().messages({
    'string.guid': 'Invalid package ID format',
    'any.required': 'Package ID is required',
  }),
});

/**
 * Create package validation schema
 */
export const createPackageSchema = Joi.object({
  title: Joi.string().required().trim().messages({
    'any.required': 'Title is required',
    'string.empty': 'Title cannot be empty',
  }),
  location: Joi.string().required().trim().messages({
    'any.required': 'Location is required',
    'string.empty': 'Location cannot be empty',
  }),
  country: Joi.string().required().trim().messages({
    'any.required': 'Country is required',
    'string.empty': 'Country cannot be empty',
  }),
  duration: Joi.string().required().trim().messages({
    'any.required': 'Duration is required',
    'string.empty': 'Duration cannot be empty',
  }),
  price: Joi.number().min(0).required().messages({
    'number.min': 'Price must be greater than or equal to 0',
    'any.required': 'Price is required',
  }),
  description: Joi.string().required().trim().messages({
    'any.required': 'Description is required',
    'string.empty': 'Description cannot be empty',
  }),
  image: Joi.string().optional().allow('').messages({
    'string.uri': 'Image must be a valid URL',
  }),
  rating: Joi.number().min(0).max(5).optional().default(0),
  tag: Joi.string().optional().allow(''),
  slots: Joi.number().integer().min(0).optional(),
  inclusions: Joi.array().items(Joi.string()).optional().default([]),
  featured: Joi.boolean().optional().default(false),
  isActive: Joi.boolean().optional().default(true),
});

/**
 * Update package validation schema
 */
export const updatePackageSchema = Joi.object({
  title: Joi.string().trim().optional(),
  location: Joi.string().trim().optional(),
  country: Joi.string().trim().optional(),
  duration: Joi.string().trim().optional(),
  price: Joi.number().min(0).optional().messages({
    'number.min': 'Price must be greater than or equal to 0',
  }),
  description: Joi.string().trim().optional(),
  image: Joi.string().uri().optional().allow('').messages({
    'string.uri': 'Image must be a valid URL',
  }),
  rating: Joi.number().min(0).max(5).optional(),
  tag: Joi.string().optional().allow(''),
  slots: Joi.number().integer().min(0).optional(),
  inclusions: Joi.array().items(Joi.string()).optional(),
  featured: Joi.boolean().optional(),
  isActive: Joi.boolean().optional(),
}).min(1); // At least one field must be provided
