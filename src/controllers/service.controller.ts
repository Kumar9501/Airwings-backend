import { Request, Response } from 'express';
import * as serviceService from '../services/service.service';

/**
 * Get all services
 */
export const getAllServicesController = async (req: Request, res: Response) => {
  try {
    const services = await serviceService.getAllServices();
    res.json(services);
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get service by ID
 */
export const getServiceByIdController = async (req: Request, res: Response) => {
  try {
    const service = await serviceService.getServiceById(req.params.id as string);
    res.json(service);
  } catch (error: any) {
    if (error.message === 'Service not found') {
      return res.status(404).json({ error: error.message });
    }
    console.error('Get service error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Create service
 */
export const createServiceController = async (req: Request, res: Response) => {
  try {
    const service = await serviceService.createService(req.body);
    res.status(201).json(service);
  } catch (error) {
    console.error('Create service error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Update service
 */
export const updateServiceController = async (req: Request, res: Response) => {
  try {
    const service = await serviceService.updateService(req.params.id as string, req.body);
    res.json(service);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Service not found' });
    }
    console.error('Update service error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Delete service
 */
export const deleteServiceController = async (req: Request, res: Response) => {
  try {
    const result = await serviceService.deleteService(req.params.id as string);
    res.json(result);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Service not found' });
    }
    console.error('Delete service error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
