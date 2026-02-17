import prisma from '../utils/db';

export interface UpsertSettingDTO {
  value: any;
  type?: 'text' | 'image' | 'json';
}

/**
 * Get all settings (public)
 */
export const getAllSettings = async () => {
  const settings = await prisma.websiteSetting.findMany();

  // Convert to key-value object
  const settingsObj: Record<string, any> = {};
  settings.forEach(setting => {
    if (setting.type === 'json') {
      try {
        settingsObj[setting.key] = JSON.parse(setting.value);
      } catch {
        settingsObj[setting.key] = setting.value;
      }
    } else {
      settingsObj[setting.key] = setting.value;
    }
  });

  return settingsObj;
};

/**
 * Get setting by key (public)
 */
export const getSettingByKey = async (key: string) => {
  const setting = await prisma.websiteSetting.findUnique({
    where: { key },
  });

  if (!setting) {
    throw new Error('Setting not found');
  }

  let value = setting.value;
  if (setting.type === 'json') {
    try {
      value = JSON.parse(setting.value);
    } catch {
      // Keep as string if parsing fails
    }
  }

  return { key: setting.key, value, type: setting.type };
};

/**
 * Create or update setting (admin)
 */
export const upsertSetting = async (key: string, data: UpsertSettingDTO) => {
  const type = data.type || 'text';
  const stringValue = type === 'json' ? JSON.stringify(data.value) : data.value;

  return await prisma.websiteSetting.upsert({
    where: { key },
    update: {
      value: stringValue,
      type,
    },
    create: {
      key,
      value: stringValue,
      type,
    },
  });
};

/**
 * Delete setting (admin)
 */
export const deleteSetting = async (key: string) => {
  await prisma.websiteSetting.delete({
    where: { key },
  });

  return { message: 'Setting deleted successfully' };
};
