# Backend Setup Steps - Fix Login Error

## The Problem
You're getting a 500 error because the backend isn't properly configured. Follow these steps:

## Step 1: Configure Database Connection

Edit `backend/.env` file and update the `DATABASE_URL`:

```env
DATABASE_URL="postgresql://YOUR_USER:YOUR_PASSWORD@localhost:5432/airwing_db?schema=public"
```

**Replace:**
- `YOUR_USER` - Your PostgreSQL username (usually `postgres`)
- `YOUR_PASSWORD` - Your PostgreSQL password
- `airwing_db` - Database name (create it if it doesn't exist)

### Create Database (if needed):
```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE airwing_db;

-- Exit
\q
```

## Step 2: Generate Prisma Client

```bash
cd backend
npm run db:generate
```

## Step 3: Create Database Tables

```bash
npm run db:push
```

This creates all the tables in your database.

## Step 4: Create Admin User

```bash
npm run db:seed
```

This creates the default admin user:
- Email: `admin@airwing.com`
- Password: `admin123`

## Step 5: Start Backend Server

```bash
npm run dev
```

You should see: `🚀 Server running on http://localhost:3001`

## Step 6: Test Login

Now try logging in again with:
- Email: `admin@airwing.com`
- Password: `admin123`

## Common Issues

### Issue: "Cannot connect to database"
**Solution:**
1. Make sure PostgreSQL is running
2. Check DATABASE_URL in `.env` is correct
3. Verify database exists: `psql -U postgres -l` (should list airwing_db)

### Issue: "PrismaClient is not configured"
**Solution:**
```bash
npm run db:generate
```

### Issue: "Table does not exist"
**Solution:**
```bash
npm run db:push
```

### Issue: "Invalid credentials" (but password is correct)
**Solution:**
```bash
npm run db:seed
```

## Verify Setup

Check if everything is working:

1. **Check .env file exists**: `backend/.env`
2. **Check database connection**: Backend should start without errors
3. **Check tables exist**: Run `npm run db:studio` and verify tables are there
4. **Check admin user**: In Prisma Studio, check `admin_users` table has a user

## Still Having Issues?

1. **Check backend terminal** - Look for error messages when you try to login
2. **Check database logs** - PostgreSQL error logs
3. **Test database connection**:
   ```bash
   psql -U your_user -d airwing_db
   ```
4. **Check if port 3001 is in use**:
   ```bash
   netstat -ano | findstr :3001
   ```

