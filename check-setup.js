// Quick setup checker
const fs = require('fs');
const path = require('path');

console.log('🔍 Checking backend setup...\n');

// Check .env file
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  console.log('❌ .env file is MISSING!');
  console.log('\n📝 Creating .env file template...\n');
  
  const envTemplate = `# Database
DATABASE_URL="postgresql://user:password@localhost:5432/airwing_db?schema=public"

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
  console.log('✅ .env file created!');
  console.log('⚠️  Please update DATABASE_URL with your PostgreSQL connection string\n');
} else {
  console.log('✅ .env file exists');
}

// Check node_modules
const nodeModulesPath = path.join(__dirname, 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('❌ node_modules not found. Run: npm install');
} else {
  console.log('✅ node_modules exists');
}

// Check Prisma client
const prismaClientPath = path.join(__dirname, 'node_modules', '.prisma', 'client');
if (!fs.existsSync(prismaClientPath)) {
  console.log('❌ Prisma client not generated. Run: npm run db:generate');
} else {
  console.log('✅ Prisma client exists');
}

console.log('\n📋 Next steps:');
console.log('1. Update .env file with your DATABASE_URL');
console.log('2. Run: npm run db:generate');
console.log('3. Run: npm run db:push');
console.log('4. Run: npm run db:seed');
console.log('5. Run: npm run dev');

