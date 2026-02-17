import express from 'express';
import { authenticate, requireAdmin } from '../middleware/auth';
import { validate } from '../middleware/validation';
import {
  settingKeyParamsSchema,
  upsertSettingSchema,
} from '../validations/setting.validation';
import {
  getAllSettingsController,
  getSettingByKeyController,
  upsertSettingController,
  deleteSettingController,
} from '../controllers/setting.controller';

const router = express.Router();

// Get all settings (public)
router.get('/', getAllSettingsController);

// Get single setting (public)
router.get('/:key', validate(settingKeyParamsSchema, 'params'), getSettingByKeyController);

// Create or update setting (admin only)
router.put(
  '/:key',
  authenticate,
  requireAdmin,
  validate(settingKeyParamsSchema, 'params'),
  validate(upsertSettingSchema),
  upsertSettingController
);

// Delete setting (admin only)
router.delete(
  '/:key',
  authenticate,
  requireAdmin,
  validate(settingKeyParamsSchema, 'params'),
  deleteSettingController
);

export default router;
