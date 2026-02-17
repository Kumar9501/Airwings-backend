import Joi from 'joi';

/**
 * Setting key params validation schema
 */
export const settingKeyParamsSchema = Joi.object({
  key: Joi.string().required().messages({
    'any.required': 'Setting key is required',
  }),
});

/**
 * Upsert setting validation schema
 */
export const upsertSettingSchema = Joi.object({
  value: Joi.alternatives().try(
    Joi.string(),
    Joi.number(),
    Joi.boolean(),
    Joi.object(),
    Joi.array()
  ).required().messages({
    'any.required': 'Value is required',
  }),
  type: Joi.string().valid('text', 'image', 'json').optional().default('text'),
});
