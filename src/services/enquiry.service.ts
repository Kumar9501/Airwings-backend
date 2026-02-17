import prisma from '../utils/db';

export interface CreateEnquiryDTO {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface UpdateEnquiryDTO {
  status: 'new' | 'contacted' | 'resolved';
}

export interface GetEnquiriesFilter {
  status?: 'new' | 'contacted' | 'resolved';
}

/**
 * Create enquiry (public)
 */
export const createEnquiry = async (data: CreateEnquiryDTO) => {
  return await prisma.enquiry.create({
    data,
  });
};

/**
 * Get all enquiries with optional filter (admin)
 */
export const getAllEnquiries = async (filter: GetEnquiriesFilter) => {
  const where: any = {};
  if (filter.status) {
    where.status = filter.status;
  }

  return await prisma.enquiry.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  });
};

/**
 * Get enquiry by ID (admin)
 */
export const getEnquiryById = async (id: string) => {
  const enquiry = await prisma.enquiry.findUnique({
    where: { id },
  });

  if (!enquiry) {
    throw new Error('Enquiry not found');
  }

  return enquiry;
};

/**
 * Update enquiry status (admin)
 */
export const updateEnquiryStatus = async (id: string, data: UpdateEnquiryDTO) => {
  return await prisma.enquiry.update({
    where: { id },
    data: { status: data.status },
  });
};

/**
 * Delete enquiry (admin)
 */
export const deleteEnquiry = async (id: string) => {
  await prisma.enquiry.delete({
    where: { id },
  });

  return { message: 'Enquiry deleted successfully' };
};
