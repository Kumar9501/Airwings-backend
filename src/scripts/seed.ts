import bcrypt from 'bcryptjs';
import prisma from '../utils/db';

async function main() {
  // Create default admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const email = 'admin@airwing.com'.toLowerCase().trim();
  
  const admin = await prisma.adminUser.upsert({
    where: { email },
    update: {
      password: hashedPassword, // Update password if user exists
      isActive: true, // Ensure user is active
    },
    create: {
      email,
      password: hashedPassword,
      name: 'Admin User',
      role: 'admin',
      isActive: true,
    },
  });

  console.log('✅ Admin user ready:', admin.email);
  console.log('📝 Default password: admin123');
  console.log('⚠️  Please change the password after first login!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

