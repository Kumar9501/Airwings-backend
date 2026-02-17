import prisma from '../utils/db';
import { parseJsonArray, stringifyJsonArray } from '../utils/json';

export interface PackageFilter {
  featured?: boolean;
  isActive?: boolean;
}

export interface CreatePackageDTO {
  title: string;
  location: string;
  country: string;
  duration: string;
  price: number;
  description: string;
  image?: string;
  rating?: number;
  tag?: string;
  slots?: number;
  inclusions?: string[];
  featured?: boolean;
  isActive?: boolean;
}

export interface UpdatePackageDTO extends Partial<CreatePackageDTO> {}

/**
 * Get all packages with optional filters
 */
export const getAllPackages = async (filter: PackageFilter) => {
  const where: any = {};

  // Handle isActive filter
  if (filter.isActive === false) {
    where.isActive = false;
  } else {
    where.isActive = true;
  }

  if (filter.featured === true) {
    where.featured = true;
  }

  const packages = await prisma.travelPackage.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  });

  console.log(`📦 Found ${packages.length} packages with filter:`, where);
  if (packages.length > 0) {
    console.log(`   Active packages: ${packages.filter(p => p.isActive).length}`);
    console.log(`   Featured packages: ${packages.filter(p => p.featured).length}`);
  }

  // Parse JSON arrays
  return packages.map(pkg => ({
    ...pkg,
    inclusions: parseJsonArray(pkg.inclusions),
  }));
};

/**
 * Get package by ID
 */
export const getPackageById = async (id: string) => {
  const pkg = await prisma.travelPackage.findUnique({
    where: { id },
  });

  if (!pkg) {
    throw new Error('Package not found');
  }

  // Parse JSON arrays
  return {
    ...pkg,
    inclusions: parseJsonArray(pkg.inclusions),
  };
};

/**
 * Create new package
 */
export const createPackage = async (data: CreatePackageDTO) => {
  const packageData: any = { ...data };

  // Convert arrays to JSON strings for database compatibility
  packageData.inclusions = stringifyJsonArray(packageData.inclusions);

  // Ensure isActive defaults to true if not provided
  if (packageData.isActive === undefined || packageData.isActive === null) {
    packageData.isActive = true;
  } else if (typeof packageData.isActive === 'string') {
    packageData.isActive = packageData.isActive === 'true' || packageData.isActive === 'on';
  }
  packageData.isActive = Boolean(packageData.isActive);

  console.log('📦 Creating package with data:', {
    title: packageData.title,
    isActive: packageData.isActive,
    featured: packageData.featured,
    location: packageData.location,
  });

  const pkg = await prisma.travelPackage.create({
    data: packageData,
  });

  console.log('✅ Package created successfully:', {
    id: pkg.id,
    title: pkg.title,
    isActive: pkg.isActive,
    featured: pkg.featured,
  });

  // Parse JSON arrays in response
  return {
    ...pkg,
    inclusions: parseJsonArray(pkg.inclusions),
  };
};

/**
 * Update package
 */
export const updatePackage = async (id: string, data: UpdatePackageDTO) => {
  const updateData: any = { ...data };

  // Convert arrays to JSON strings for database compatibility
  if (updateData.inclusions !== undefined) {
    updateData.inclusions = stringifyJsonArray(updateData.inclusions);
  }

  // Handle isActive boolean conversion
  if (updateData.isActive !== undefined && updateData.isActive !== null) {
    if (typeof updateData.isActive === 'string') {
      updateData.isActive = updateData.isActive === 'true' || updateData.isActive === 'on';
    }
    updateData.isActive = Boolean(updateData.isActive);
  }

  // Handle featured boolean conversion
  if (updateData.featured !== undefined && updateData.featured !== null) {
    if (typeof updateData.featured === 'string') {
      updateData.featured = updateData.featured === 'true' || updateData.featured === 'on';
    }
    updateData.featured = Boolean(updateData.featured);
  }

  console.log('📦 Updating package with data:', {
    id,
    isActive: updateData.isActive,
    featured: updateData.featured,
    title: updateData.title,
  });

  const pkg = await prisma.travelPackage.update({
    where: { id },
    data: updateData,
  });

  console.log('✅ Package updated successfully:', {
    id: pkg.id,
    title: pkg.title,
    isActive: pkg.isActive,
    featured: pkg.featured,
  });

  // Parse JSON arrays in response
  return {
    ...pkg,
    inclusions: parseJsonArray(pkg.inclusions),
  };
};

/**
 * Delete package
 */
export const deletePackage = async (id: string) => {
  await prisma.travelPackage.delete({
    where: { id },
  });

  return { message: 'Package deleted successfully' };
};
