import prisma from '../utils/db';
import { parseJsonArray, stringifyJsonArray } from '../utils/json';

export interface GetBlogsQuery {
  limit?: number;
  offset?: number;
}

export interface CreateBlogDTO {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  image?: string;
  tags?: string[];
  isPublished?: boolean;
}

export interface UpdateBlogDTO extends Partial<CreateBlogDTO> {}

/**
 * Get all published blogs (public)
 */
export const getAllPublishedBlogs = async (query: GetBlogsQuery) => {
  const limit = query.limit || 10;
  const offset = query.offset || 0;

  const blogs = await prisma.blog.findMany({
    where: { isPublished: true },
    orderBy: { publishedAt: 'desc' },
    take: limit,
    skip: offset,
  });

  const total = await prisma.blog.count({
    where: { isPublished: true },
  });

  const blogsWithParsedArrays = blogs.map(blog => ({
    ...blog,
    tags: parseJsonArray(blog.tags),
  }));

  return {
    blogs: blogsWithParsedArrays,
    total,
    limit,
    offset,
  };
};

/**
 * Get all blogs including unpublished (admin)
 */
export const getAllBlogs = async () => {
  const blogs = await prisma.blog.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return blogs.map(blog => ({
    ...blog,
    tags: parseJsonArray(blog.tags),
  }));
};

/**
 * Get blog by slug (public)
 */
export const getBlogBySlug = async (slug: string) => {
  const blog = await prisma.blog.findUnique({
    where: { slug },
  });

  if (!blog || !blog.isPublished) {
    throw new Error('Blog not found');
  }

  return {
    ...blog,
    tags: parseJsonArray(blog.tags),
  };
};

/**
 * Get blog by ID (admin)
 */
export const getBlogById = async (id: string) => {
  const blog = await prisma.blog.findUnique({
    where: { id },
  });

  if (!blog) {
    throw new Error('Blog not found');
  }

  return {
    ...blog,
    tags: parseJsonArray(blog.tags),
  };
};

/**
 * Create blog
 */
export const createBlog = async (data: CreateBlogDTO) => {
  const blogData: any = {
    ...data,
    publishedAt: data.isPublished ? new Date() : null,
    tags: stringifyJsonArray(data.tags),
  };

  const blog = await prisma.blog.create({
    data: blogData,
  });

  return {
    ...blog,
    tags: parseJsonArray(blog.tags),
  };
};

/**
 * Update blog
 */
export const updateBlog = async (id: string, data: UpdateBlogDTO) => {
  const updateData: any = { ...data };

  if (updateData.tags !== undefined) {
    updateData.tags = stringifyJsonArray(updateData.tags);
  }

  // If publishing for the first time, set publishedAt
  if (updateData.isPublished) {
    const existing = await prisma.blog.findUnique({
      where: { id },
    });
    if (existing && !existing.publishedAt) {
      updateData.publishedAt = new Date();
    }
  }

  const blog = await prisma.blog.update({
    where: { id },
    data: updateData,
  });

  return {
    ...blog,
    tags: parseJsonArray(blog.tags),
  };
};

/**
 * Delete blog
 */
export const deleteBlog = async (id: string) => {
  await prisma.blog.delete({
    where: { id },
  });

  return { message: 'Blog deleted successfully' };
};
