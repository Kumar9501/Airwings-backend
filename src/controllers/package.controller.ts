import { Request, Response } from 'express';
import * as packageService from '../services/package.service';

/**
 * Get all packages
 */
export const getAllPackagesController = async (req: Request, res: Response) => {
  try {
    const { featured, isActive } = req.query;

    const filter = {
      featured: featured === 'true',
      isActive: isActive === 'false' ? false : true,
    };

    const packages = await packageService.getAllPackages(filter);
    res.json(packages);
  } catch (error) {
    console.error('Get packages error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get package by ID
 */
export const getPackageByIdController = async (req: Request, res: Response) => {
  try {
    const pkg = await packageService.getPackageById(req.params.id as string);
    res.json(pkg);
  } catch (error: any) {
    if (error.message === 'Package not found') {
      return res.status(404).json({ error: error.message });
    }
    console.error('Get package error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Create new package
 */
export const createPackageController = async (req: Request, res: Response) => {
  try {
    const pkg = await packageService.createPackage(req.body);
    res.status(201).json(pkg);
  } catch (error) {
    console.error('Create package error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Update package
 */
export const updatePackageController = async (req: Request, res: Response) => {
  try {
    const pkg = await packageService.updatePackage(req.params.id as string, req.body);
    res.json(pkg);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Package not found' });
    }
    console.error('Update package error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Delete package
 */
export const deletePackageController = async (req: Request, res: Response) => {
  try {
    const result = await packageService.deletePackage(req.params.id as string);
    res.json(result);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Package not found' });
    }
    console.error('Delete package error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Upload package image
 */
export const uploadPackageImageController = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    // Return the image URL
    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ imageUrl });
  } catch (error: any) {
    console.error('Upload image error:', error);
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Maximum size is 5MB' });
    }
    res.status(500).json({ error: error.message || 'Failed to upload image' });
  }
};
