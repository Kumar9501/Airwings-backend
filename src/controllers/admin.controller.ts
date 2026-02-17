import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as adminService from '../services/admin.service';

/**
 * Get all admin users
 */
export const getAllAdminUsersController = async (req: Request, res: Response) => {
  try {
    const users = await adminService.getAllAdminUsers();
    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get admin user by ID
 */
export const getAdminUserByIdController = async (req: Request, res: Response) => {
  try {
    const user = await adminService.getAdminUserById(req.params.id as string);
    res.json(user);
  } catch (error: any) {
    if (error.message === 'User not found') {
      return res.status(404).json({ error: error.message });
    }
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Create admin user
 */
export const createAdminUserController = async (req: Request, res: Response) => {
  try {
    const user = await adminService.createAdminUser(req.body);
    res.status(201).json(user);
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    console.error('Create user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Update admin user
 */
export const updateAdminUserController = async (req: Request, res: Response) => {
  try {
    const user = await adminService.updateAdminUser(req.params.id as string, req.body);
    res.json(user);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'User not found' });
    }
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    console.error('Update user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Delete admin user
 */
export const deleteAdminUserController = async (req: AuthRequest, res: Response) => {
  try {
    const result = await adminService.deleteAdminUser(req.params.id as string, req.user!.id);
    res.json(result);
  } catch (error: any) {
    if (error.message === 'Cannot delete your own account') {
      return res.status(400).json({ error: error.message });
    }
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'User not found' });
    }
    console.error('Delete user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
