import prisma from '../utils/db';

export interface CreateServiceDTO {
  title: string;
  description: string;
  icon: string;
  order?: number;
  isActive?: boolean;
}

export interface UpdateServiceDTO extends Partial<CreateServiceDTO> {}

/**
 * Get all active services
 */
export const getAllServices = async () => {
  return await prisma.service.findMany({
    where: { isActive: true },
    orderBy: { order: 'asc' },
  });
};

/**
 * Get service by ID
 */
export const getServiceById = async (id: string) => {
  const service = await prisma.service.findUnique({
    where: { id },
  });

  if (!service) {
    throw new Error('Service not found');
  }

  return service;
};

/**
 * Create service
 */
export const createService = async (data: CreateServiceDTO) => {
  return await prisma.service.create({
    data,
  });
};

/**
 * Update service
 */
export const updateService = async (id: string, data: UpdateServiceDTO) => {
  return await prisma.service.update({
    where: { id },
    data,
  });
};

/**
 * Delete service
 */
export const deleteService = async (id: string) => {
  await prisma.service.delete({
    where: { id },
  });

  return { message: 'Service deleted successfully' };
};
