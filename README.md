# Airwing Backend API

Modern backend API server for Airwing Journeys travel website built with **Express.js**, **PostgreSQL**, **Prisma ORM**, and **TypeScript**.

## 🚀 Features

- ✅ **PostgreSQL Database** - Production-ready relational database
- ✅ **MVC Architecture** - Clean separation: Routes → Controllers → Services
- ✅ **Joi Validation** - Robust input validation with clear error messages
- ✅ **Rate Limiting** - 30 requests per minute per IP
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **TypeScript** - Type-safe codebase
- ✅ **Function-Based** - Modern functional programming approach
- ✅ **File Uploads** - Multer integration for image handling
- ✅ **CORS Enabled** - Configured for frontend integration

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **PostgreSQL** (v14 or higher)
- **npm** or **yarn**

## ⚡ Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup PostgreSQL Database

Create a PostgreSQL database:

```bash
# Access PostgreSQL
sudo -u postgres psql

# Create database
CREATE DATABASE airwing_db;

# Create user (if needed)
CREATE USER postgres WITH PASSWORD 'postgres';

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE airwing_db TO postgres;

# Exit
\q
```

### 3. Configure Environment

Update the `.env` file with your PostgreSQL credentials:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/airwing_db?schema=public"
```

### 4. Run Setup Script

Run the automated setup script:

```bash
node setup.js
```

Or manually:

```bash
# Generate Prisma Client
npm run db:generate

# Create database tables
npm run db:push

# Seed admin user
npm run db:seed
```

### 5. Start Server

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm run build
npm start
```

The server will start on `http://localhost:3001`

## 🔐 Default Admin Credentials

After running the seed script:

- **Email**: `admin@airwing.com`
- **Password**: `admin123`

⚠️ **Important**: Change the password after first login!

## 🌍 Environment Variables

Create a `.env` file in the root directory:

```env
# Database (PostgreSQL)
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/airwing_db?schema=public"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Server
PORT=3001
NODE_ENV=development

# CORS Origins
FRONTEND_URL=http://localhost:5173
ADMIN_PANEL_URL=http://localhost:5174

# File Upload
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880
```

## 📁 Project Structure

```
backend/
├── src/
│   ├── index.ts              # Server entry point
│   ├── routes/               # API routes (routing only)
│   │   ├── auth.ts
│   │   ├── admin.ts
│   │   ├── packages.ts
│   │   ├── services.ts
│   │   ├── blogs.ts
│   │   ├── pages.ts
│   │   ├── settings.ts
│   │   └── enquiries.ts
│   ├── controllers/          # Request/response handling
│   │   ├── auth.controller.ts
│   │   ├── admin.controller.ts
│   │   ├── package.controller.ts
│   │   ├── service.controller.ts
│   │   ├── blog.controller.ts
│   │   ├── page.controller.ts
│   │   ├── setting.controller.ts
│   │   └── enquiry.controller.ts
│   ├── services/             # Business logic & DB operations
│   │   ├── auth.service.ts
│   │   ├── admin.service.ts
│   │   ├── package.service.ts
│   │   ├── service.service.ts
│   │   ├── blog.service.ts
│   │   ├── page.service.ts
│   │   ├── setting.service.ts
│   │   └── enquiry.service.ts
│   ├── validations/          # Joi validation schemas
│   │   ├── auth.validation.ts
│   │   ├── admin.validation.ts
│   │   ├── package.validation.ts
│   │   ├── service.validation.ts
│   │   ├── blog.validation.ts
│   │   ├── page.validation.ts
│   │   ├── setting.validation.ts
│   │   └── enquiry.validation.ts
│   ├── middleware/
│   │   ├── auth.ts           # JWT authentication
│   │   ├── validation.ts     # Joi validation middleware
│   │   └── rateLimiter.ts    # Rate limiting
│   ├── utils/
│   │   ├── db.ts             # Prisma client
│   │   ├── json.ts           # JSON helpers
│   │   └── upload.ts         # File upload config
│   └── scripts/
│       └── seed.ts           # Database seeding
├── prisma/
│   └── schema.prisma         # Database schema
├── uploads/                  # Uploaded files
├── .env                      # Environment variables
└── package.json
```

## 🛣️ API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current user (requires auth)

### Admin Users (Protected)
- `GET /api/admin/users` - List all admin users
- `GET /api/admin/users/:id` - Get admin user by ID
- `POST /api/admin/users` - Create admin user
- `PUT /api/admin/users/:id` - Update admin user
- `DELETE /api/admin/users/:id` - Delete admin user

### Travel Packages
- `GET /api/packages` - List packages (public)
- `GET /api/packages/:id` - Get package by ID (public)
- `POST /api/packages` - Create package (admin)
- `POST /api/packages/upload-image` - Upload package image (admin)
- `PUT /api/packages/:id` - Update package (admin)
- `DELETE /api/packages/:id` - Delete package (admin)

### Services
- `GET /api/services` - List services (public)
- `GET /api/services/:id` - Get service by ID (public)
- `POST /api/services` - Create service (admin)
- `PUT /api/services/:id` - Update service (admin)
- `DELETE /api/services/:id` - Delete service (admin)

### Website Pages
- `GET /api/pages` - List published pages (public)
- `GET /api/pages/slug/:slug` - Get page by slug (public)
- `GET /api/pages/admin/all` - List all pages (admin)
- `GET /api/pages/:id` - Get page by ID (admin)
- `POST /api/pages` - Create page (admin)
- `PUT /api/pages/:id` - Update page (admin)
- `DELETE /api/pages/:id` - Delete page (admin)

### Blog Posts
- `GET /api/blogs` - List published blogs (public)
- `GET /api/blogs/slug/:slug` - Get blog by slug (public)
- `GET /api/blogs/admin/all` - List all blogs (admin)
- `GET /api/blogs/:id` - Get blog by ID (admin)
- `POST /api/blogs` - Create blog (admin)
- `PUT /api/blogs/:id` - Update blog (admin)
- `DELETE /api/blogs/:id` - Delete blog (admin)

### Website Settings
- `GET /api/settings` - Get all settings (public)
- `GET /api/settings/:key` - Get setting by key (public)
- `PUT /api/settings/:key` - Update setting (admin)
- `DELETE /api/settings/:key` - Delete setting (admin)

### Contact Enquiries
- `POST /api/enquiries` - Create enquiry (public)
- `GET /api/enquiries` - List enquiries (admin)
- `GET /api/enquiries/:id` - Get enquiry by ID (admin)
- `PUT /api/enquiries/:id` - Update enquiry status (admin)
- `DELETE /api/enquiries/:id` - Delete enquiry (admin)

### Health Check
- `GET /api/health` - Server health status

## 🔒 Rate Limiting

The API implements rate limiting to prevent abuse:

- **30 requests per minute** per IP address
- Applies to all `/api/*` endpoints
- Returns `429 Too Many Requests` when limit exceeded
- Rate limit info in response headers:
  - `RateLimit-Limit`: Maximum requests allowed
  - `RateLimit-Remaining`: Requests remaining
  - `RateLimit-Reset`: Time when limit resets

## 🗄️ Database Management

### Prisma Studio
View and edit database records with a GUI:

```bash
npm run db:studio
```

### Database Migrations

```bash
# Create a new migration
npm run db:migrate

# Apply migrations
npm run db:push

# Reset database (⚠️ deletes all data)
npm run db:push --force-reset
```

### Seed Database

```bash
npm run db:seed
```

## 🔧 Available Scripts

```bash
npm run dev          # Start development server with hot reload
npm run build        # Compile TypeScript to JavaScript
npm start            # Start production server
npm run db:generate  # Generate Prisma Client
npm run db:push      # Push schema changes to database
npm run db:migrate   # Create and apply migrations
npm run db:studio    # Open Prisma Studio
npm run db:seed      # Seed database with initial data
```

## 🐛 Troubleshooting

### Database Connection Error

```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Verify database exists
psql -U postgres -l

# Test connection
psql -U postgres -d airwing_db
```

### Prisma Client Not Found

```bash
npm run db:generate
```

### 500 Error on Login

1. **Regenerate Prisma Client:**
   ```bash
   npm run db:generate
   npm run db:push
   ```

2. **Verify admin user exists:**
   ```bash
   npm run db:seed
   ```

3. **Check DATABASE_URL** in `.env` is correct

4. **Review server logs** for detailed error messages

### TypeScript Errors

```bash
# Check for errors
npx tsc --noEmit

# Rebuild
npm run build
```

## 🚀 Production Deployment

1. **Update environment variables:**
   - Set strong `JWT_SECRET`
   - Set `NODE_ENV=production`
   - Update `DATABASE_URL` to production database
   - Configure proper CORS origins

2. **Build the project:**
   ```bash
   npm run build
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Use a process manager:**
   ```bash
   # Using PM2
   pm2 start dist/index.js --name airwing-api

   # Or using systemd service
   sudo systemctl start airwing-backend
   ```

## 🧪 Testing

```bash
# Run tests (if configured)
npm test

# Type check
npx tsc --noEmit
```

## 📝 License

This project is proprietary software for Airwing Journeys.

## 👥 Support

For issues and questions, contact the development team.

---

**Built with ❤️ using Express.js, PostgreSQL, Prisma, and TypeScript**
