import { Request, Response } from 'express';
import * as pageService from '../services/page.service';

/**
 * Get all published pages (public)
 */
export const getAllPublishedPagesController = async (req: Request, res: Response) => {
  try {
    const pages = await pageService.getAllPublishedPages();
    res.json(pages);
  } catch (error) {
    console.error('Get pages error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get all pages including unpublished (admin)
 */
export const getAllPagesController = async (req: Request, res: Response) => {
  try {
    const pages = await pageService.getAllPages();
    res.json(pages);
  } catch (error) {
    console.error('Get pages error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get page by slug (public)
 */
export const getPageBySlugController = async (req: Request, res: Response) => {
  try {
    const page = await pageService.getPageBySlug(req.params.slug as string);
    res.json(page);
  } catch (error: any) {
    if (error.message === 'Page not found') {
      return res.status(404).json({ error: error.message });
    }
    console.error('Get page error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get page by ID (admin)
 */
export const getPageByIdController = async (req: Request, res: Response) => {
  try {
    const page = await pageService.getPageById(req.params.id as string);
    res.json(page);
  } catch (error: any) {
    if (error.message === 'Page not found') {
      return res.status(404).json({ error: error.message });
    }
    console.error('Get page error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Create page
 */
export const createPageController = async (req: Request, res: Response) => {
  try {
    const page = await pageService.createPage(req.body);
    res.status(201).json(page);
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Slug already exists' });
    }
    console.error('Create page error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Update page
 */
export const updatePageController = async (req: Request, res: Response) => {
  try {
    const page = await pageService.updatePage(req.params.id as string, req.body);
    res.json(page);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Page not found' });
    }
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Slug already exists' });
    }
    console.error('Update page error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Delete page
 */
export const deletePageController = async (req: Request, res: Response) => {
  try {
    const result = await pageService.deletePage(req.params.id as string);
    res.json(result);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Page not found' });
    }
    console.error('Delete page error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
