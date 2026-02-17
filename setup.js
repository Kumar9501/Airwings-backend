#!/usr/bin/env node

/**
 * Setup script for Airwing Backend
 * This script helps initialize the database and verify the setup
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Airwing Backend Setup\n');

// Check if .env exists
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  console.error('❌ .env file not found!');
  console.log('Creating .env file from template...');

  const envTemplate = `# Database (PostgreSQL)
# Format: postgresql://username:password@localhost:5432/database_name?schema=public
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/airwing_db?schema=public"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Server
PORT=3001
NODE_ENV=development

# CORS
FRONTEND_URL=http://localhost:5173
ADMIN_PANEL_URL=http://localhost:5174

# File Upload
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880
`;

  fs.writeFileSync(envPath, envTemplate);
  console.log('✅ Created .env file\n');
  console.log('⚠️  Please update DATABASE_URL with your PostgreSQL credentials!\n');
} else {
  console.log('✅ .env file exists\n');
}

// Check if PostgreSQL is configured
console.log('🔍 Checking PostgreSQL configuration...');
try {
  const envContent = fs.readFileSync(envPath, 'utf8');
  if (envContent.includes('postgresql://')) {
    console.log('✅ PostgreSQL connection string found\n');
  } else {
    console.warn('⚠️  Warning: DATABASE_URL may not be configured for PostgreSQL\n');
  }
} catch (error) {
  console.error('❌ Could not read .env file');
}

console.log('📝 Setup Instructions:');
console.log('   1. Make sure PostgreSQL is installed and running');
console.log('   2. Create a database named "airwing_db" (or update DATABASE_URL)');
console.log('   3. Update DATABASE_URL in .env with your credentials\n');

// Step 1: Generate Prisma Client
console.log('📦 Step 1: Generating Prisma Client...');
try {
  execSync('npm run db:generate', { stdio: 'inherit', cwd: __dirname });
  console.log('✅ Prisma Client generated\n');
} catch (error) {
  console.error('❌ Failed to generate Prisma Client');
  console.error('   Make sure PostgreSQL is installed and accessible');
  process.exit(1);
}

// Step 2: Push database schema
console.log('🗄️  Step 2: Creating database tables...');
try {
  execSync('npm run db:push', { stdio: 'inherit', cwd: __dirname });
  console.log('✅ Database tables created\n');
} catch (error) {
  console.error('❌ Failed to create database tables');
  console.error('   Please check:');
  console.error('   - PostgreSQL is running');
  console.error('   - Database exists');
  console.error('   - DATABASE_URL in .env is correct');
  process.exit(1);
}

// Step 3: Seed database
console.log('🌱 Step 3: Seeding database with admin user...');
try {
  execSync('npm run db:seed', { stdio: 'inherit', cwd: __dirname });
  console.log('✅ Database seeded\n');
} catch (error) {
  console.error('❌ Failed to seed database');
  process.exit(1);
}

console.log('✅ Setup complete!\n');
console.log('📝 Default admin credentials:');
console.log('   Email: admin@airwing.com');
console.log('   Password: admin123\n');
console.log('⚠️  Remember to change the password after first login!\n');
console.log('🚀 Start the server with: npm run dev\n');
