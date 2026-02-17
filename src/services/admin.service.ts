import bcrypt from 'bcryptjs';
import prisma from '../utils/db';

export interface CreateAdminUserDTO {
  email: string;
  password: string;
  name: string;
  role?: string;
}

export interface UpdateAdminUserDTO {
  email?: string;
  password?: string;
  name?: string;
  role?: string;
  isActive?: boolean;
}

/**
 * Get all admin users
 */
export const getAllAdminUsers = async () => {
  return await prisma.adminUser.findMany({
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: { createdAt: 'desc' },
  });
};

/**
 * Get admin user by ID
 */
export const getAdminUserById = async (id: string) => {
  const user = await prisma.adminUser.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throw new Error('User not found');
  }

  return user;
};

/**
 * Create admin user
 */
export const createAdminUser = async (data: CreateAdminUserDTO) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  return await prisma.adminUser.create({
    data: {
      email: data.email,
      password: hashedPassword,
      name: data.name,
      role: data.role || 'admin',
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      isActive: true,
      createdAt: true,
    },
  });
};

/**
 * Update admin user
 */
export const updateAdminUser = async (id: string, data: UpdateAdminUserDTO) => {
  const updateData: any = {};

  if (data.email) updateData.email = data.email;
  if (data.name) updateData.name = data.name;
  if (data.role) updateData.role = data.role;
  if (typeof data.isActive === 'boolean') updateData.isActive = data.isActive;
  if (data.password) {
    updateData.password = await bcrypt.hash(data.password, 10);
  }

  return await prisma.adminUser.update({
    where: { id },
    data: updateData,
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      isActive: true,
      updatedAt: true,
    },
  });
};

/**
 * Delete admin user
 */
export const deleteAdminUser = async (id: string, currentUserId: string) => {
  // Prevent deleting yourself
  if (id === currentUserId) {
    throw new Error('Cannot delete your own account');
  }

  await prisma.adminUser.delete({
    where: { id },
  });

  return { message: 'User deleted successfully' };
};
