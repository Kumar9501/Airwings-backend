import prisma from '../utils/db';

export interface CreatePageDTO {
  slug: string;
  title: string;
  content: string;
  metaTitle?: string;
  metaDescription?: string;
  isPublished?: boolean;
}

export interface UpdatePageDTO extends Partial<CreatePageDTO> {}

/**
 * Get all published pages (public)
 */
export const getAllPublishedPages = async () => {
  return await prisma.websitePage.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: 'desc' },
  });
};

/**
 * Get all pages including unpublished (admin)
 */
export const getAllPages = async () => {
  return await prisma.websitePage.findMany({
    orderBy: { createdAt: 'desc' },
  });
};

/**
 * Get page by slug (public)
 */
export const getPageBySlug = async (slug: string) => {
  const page = await prisma.websitePage.findUnique({
    where: { slug },
  });

  if (!page || !page.isPublished) {
    throw new Error('Page not found');
  }

  return page;
};

/**
 * Get page by ID (admin)
 */
export const getPageById = async (id: string) => {
  const page = await prisma.websitePage.findUnique({
    where: { id },
  });

  if (!page) {
    throw new Error('Page not found');
  }

  return page;
};

/**
 * Create page
 */
export const createPage = async (data: CreatePageDTO) => {
  return await prisma.websitePage.create({
    data,
  });
};

/**
 * Update page
 */
export const updatePage = async (id: string, data: UpdatePageDTO) => {
  return await prisma.websitePage.update({
    where: { id },
    data,
  });
};

/**
 * Delete page
 */
export const deletePage = async (id: string) => {
  await prisma.websitePage.delete({
    where: { id },
  });

  return { message: 'Page deleted successfully' };
};
