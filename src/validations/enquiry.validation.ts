import Joi from 'joi';

/**
 * Enquiry ID params validation schema
 */
export const enquiryIdParamsSchema = Joi.object({
  id: Joi.string().uuid().required().messages({
    'string.guid': 'Invalid enquiry ID format',
    'any.required': 'Enquiry ID is required',
  }),
});

/**
 * Get enquiries query validation schema
 */
export const getEnquiriesQuerySchema = Joi.object({
  status: Joi.string().valid('new', 'contacted', 'resolved').optional(),
});

/**
 * Create enquiry validation schema
 */
export const createEnquirySchema = Joi.object({
  name: Joi.string().required().trim().messages({
    'any.required': 'Name is required',
    'string.empty': 'Name cannot be empty',
  }),
  email: Joi.string().email().required().lowercase().trim().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required',
  }),
  phone: Joi.string().optional().allow(''),
  subject: Joi.string().required().trim().messages({
    'any.required': 'Subject is required',
    'string.empty': 'Subject cannot be empty',
  }),
  message: Joi.string().required().trim().messages({
    'any.required': 'Message is required',
    'string.empty': 'Message cannot be empty',
  }),
});

/**
 * Update enquiry status validation schema
 */
export const updateEnquiryStatusSchema = Joi.object({
  status: Joi.string().valid('new', 'contacted', 'resolved').required().messages({
    'any.required': 'Status is required',
    'any.only': 'Status must be one of: new, contacted, resolved',
  }),
});
