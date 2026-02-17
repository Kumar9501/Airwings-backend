import { Request, Response } from 'express';
import * as blogService from '../services/blog.service';

/**
 * Get all published blogs (public)
 */
export const getAllPublishedBlogsController = async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = parseInt(req.query.offset as string) || 0;

    const result = await blogService.getAllPublishedBlogs({ limit, offset });
    res.json(result);
  } catch (error) {
    console.error('Get blogs error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get all blogs including unpublished (admin)
 */
export const getAllBlogsController = async (req: Request, res: Response) => {
  try {
    const blogs = await blogService.getAllBlogs();
    res.json(blogs);
  } catch (error) {
    console.error('Get blogs error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get blog by slug (public)
 */
export const getBlogBySlugController = async (req: Request, res: Response) => {
  try {
    const blog = await blogService.getBlogBySlug(req.params.slug as string);
    res.json(blog);
  } catch (error: any) {
    if (error.message === 'Blog not found') {
      return res.status(404).json({ error: error.message });
    }
    console.error('Get blog error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get blog by ID (admin)
 */
export const getBlogByIdController = async (req: Request, res: Response) => {
  try {
    const blog = await blogService.getBlogById(req.params.id as string);
    res.json(blog);
  } catch (error: any) {
    if (error.message === 'Blog not found') {
      return res.status(404).json({ error: error.message });
    }
    console.error('Get blog error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Create blog
 */
export const createBlogController = async (req: Request, res: Response) => {
  try {
    const blog = await blogService.createBlog(req.body);
    res.status(201).json(blog);
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Slug already exists' });
    }
    console.error('Create blog error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Update blog
 */
export const updateBlogController = async (req: Request, res: Response) => {
  try {
    const blog = await blogService.updateBlog(req.params.id as string, req.body);
    res.json(blog);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Blog not found' });
    }
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Slug already exists' });
    }
    console.error('Update blog error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Delete blog
 */
export const deleteBlogController = async (req: Request, res: Response) => {
  try {
    const result = await blogService.deleteBlog(req.params.id as string);
    res.json(result);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Blog not found' });
    }
    console.error('Delete blog error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
