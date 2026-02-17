import { Request, Response } from 'express';
import * as settingService from '../services/setting.service';

/**
 * Get all settings (public)
 */
export const getAllSettingsController = async (req: Request, res: Response) => {
  try {
    const settings = await settingService.getAllSettings();
    res.json(settings);
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get setting by key (public)
 */
export const getSettingByKeyController = async (req: Request, res: Response) => {
  try {
    const setting = await settingService.getSettingByKey(req.params.key as string);
    res.json(setting);
  } catch (error: any) {
    if (error.message === 'Setting not found') {
      return res.status(404).json({ error: error.message });
    }
    console.error('Get setting error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Create or update setting (admin)
 */
export const upsertSettingController = async (req: Request, res: Response) => {
  try {
    const setting = await settingService.upsertSetting(req.params.key as string, req.body);
    res.json(setting);
  } catch (error) {
    console.error('Update setting error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Delete setting (admin)
 */
export const deleteSettingController = async (req: Request, res: Response) => {
  try {
    const result = await settingService.deleteSetting(req.params.key as string);
    res.json(result);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Setting not found' });
    }
    console.error('Delete setting error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
