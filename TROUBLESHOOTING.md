# Troubleshooting Guide

## Login 500 Error

If you're getting a 500 Internal Server Error when trying to login, check the following:

### 1. Check Backend Server Logs

Look at the terminal where you're running `npm run dev` in the backend directory. The error details should be printed there.

### 2. Database Connection

Make sure your database is running and the connection string is correct:

```bash
# Check if PostgreSQL is running
# On Windows:
# Check Services or Task Manager

# Test connection
psql -U your_user -d airwing_db
```

### 3. Prisma Client Generated

Make sure Prisma client is generated:

```bash
cd backend
npm run db:generate
```

### 4. Database Schema Applied

Make sure the database schema is applied:

```bash
cd backend
npm run db:push
```

### 5. Admin User Exists

Make sure the admin user was created:

```bash
cd backend
npm run db:seed
```

Or manually check in Prisma Studio:

```bash
npm run db:studio
```

### 6. Environment Variables

Check that your `.env` file exists and has correct values:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/airwing_db?schema=public"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
ADMIN_PANEL_URL=http://localhost:5174
```

### 7. Common Issues

#### Issue: "PrismaClient is not configured"
**Solution**: Run `npm run db:generate`

#### Issue: "Can't reach database server"
**Solution**: 
- Check PostgreSQL is running
- Verify DATABASE_URL is correct
- Check firewall settings

#### Issue: "Table does not exist"
**Solution**: Run `npm run db:push` or `npm run db:migrate`

#### Issue: "Invalid credentials" (but you know they're correct)
**Solution**: 
- Make sure you ran `npm run db:seed`
- Check the password hash in database matches
- Try resetting the admin password

### 8. Reset Admin User

If you need to reset the admin user:

```bash
cd backend
npm run db:studio
```

Then manually update the password hash, or delete and recreate:

```bash
npm run db:seed
```

### 9. Check Network Tab

In browser DevTools, check:
- Request URL is correct: `http://localhost:3001/api/auth/login`
- Request method is POST
- Request body contains email and password
- Response headers show CORS is working

### 10. Test API Directly

Test the login endpoint directly with curl:

```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@airwing.com","password":"admin123"}'
```

This will show you the exact error message.

