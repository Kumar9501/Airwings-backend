import { Request, Response } from 'express';
import * as enquiryService from '../services/enquiry.service';

/**
 * Create enquiry (public)
 */
export const createEnquiryController = async (req: Request, res: Response) => {
  try {
    const enquiry = await enquiryService.createEnquiry(req.body);
    res.status(201).json(enquiry);
  } catch (error) {
    console.error('Create enquiry error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get all enquiries (admin)
 */
export const getAllEnquiriesController = async (req: Request, res: Response) => {
  try {
    const status = req.query.status as 'new' | 'contacted' | 'resolved' | undefined;
    const enquiries = await enquiryService.getAllEnquiries({ status });
    res.json(enquiries);
  } catch (error) {
    console.error('Get enquiries error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get enquiry by ID (admin)
 */
export const getEnquiryByIdController = async (req: Request, res: Response) => {
  try {
    const enquiry = await enquiryService.getEnquiryById(req.params.id as string);
    res.json(enquiry);
  } catch (error: any) {
    if (error.message === 'Enquiry not found') {
      return res.status(404).json({ error: error.message });
    }
    console.error('Get enquiry error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Update enquiry status (admin)
 */
export const updateEnquiryStatusController = async (req: Request, res: Response) => {
  try {
    const enquiry = await enquiryService.updateEnquiryStatus(req.params.id as string, req.body);
    res.json(enquiry);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Enquiry not found' });
    }
    console.error('Update enquiry error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Delete enquiry (admin)
 */
export const deleteEnquiryController = async (req: Request, res: Response) => {
  try {
    const result = await enquiryService.deleteEnquiry(req.params.id as string);
    res.json(result);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Enquiry not found' });
    }
    console.error('Delete enquiry error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
