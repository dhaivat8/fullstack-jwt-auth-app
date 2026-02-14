# Database Setup Guide

This guide explains how to set up the PostgreSQL database for the authentication application.

## Prerequisites

- PostgreSQL installed (v12+)
- Access to PostgreSQL command line or GUI tool (pgAdmin, DBeaver, etc.)

## Method 1: Using schema.sql (Recommended)

### Step 1: Create Database

```bash
# Using createdb command
createdb fullStackTask

#OR
createdb -U postgres fullStackTask

# Or using psql
psql -U postgres
CREATE DATABASE fullStackTask;
\q
```

### Step 2: Apply Schema

```bash
# Apply the schema file
psql -U postgres -d fullStackTask -f database/schema.sql
```

**What this does**:

- Creates `users` table with proper structure
- Adds UUID extension
- Creates indexes for performance
- Sets up auto-update trigger for `updated_at`

### Step 3: Verify Schema

```bash
# Connect to database
psql -U postgres -d fullStackTask

# List tables
\dt

# Describe users table
\d users

# Expected output:
#  Column        | Type                     | Modifiers
# ---------------+--------------------------+------------------
#  id            | uuid                     | PK, default
#  email         | varchar(255)             | unique, not null
#  password_hash | varchar(255)             | not null
#  created_at    | timestamp                | default now()
#  updated_at    | timestamp                | default now()
```

### Step 4: Seed Database

```bash
# From backend directory
npm run seed
```

**Expected output**:

```
🌱 Starting database seed...
✅ Users table created/verified
✅ Test user created successfully
   📧 Email: test@example.com
   🔑 Password: Test@123
   🆔 ID: <uuid>
🎉 Database seed completed!
```

## Method 2: Using Seed Script Only

If you prefer, the seed script (`src/seed/seed.js`) includes table creation:

```bash
# This will create table AND insert test user
npm run seed
```

## Verify Everything Works

1. **Check user exists**:

```sql
psql -U postgres -d fullStackTask -c "SELECT id, email, created_at FROM users;"
```

2. **Test backend connection**:

```bash
# Start backend
npm run dev

# Should see:
# ✅ Environment validation passed
# ✅ Database connected successfully
# ✅ Server running on port 5000
```

3. **Test login**:

```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test@123"}' \
  -c cookies.txt

# Should return:
# {"success":true,"data":{"user":{"id":"...","email":"test@example.com"}}}
```

## Troubleshooting

### Error: database "fullStackTask" does not exist

```bash
# Create the database first
createdb fullStackTask
```

### Error: role "postgres" does not exist

```bash
# Use your PostgreSQL username
psql -U your_username -d fullStackTask -f database/schema.sql
```

### Error: permission denied

```bash
# Run as superuser or grant permissions
sudo -u postgres psql -d fullStackTask -f database/schema.sql
```

### Error: UUID extension not available

```bash
# The schema file handles this, but if issues persist:
psql -U postgres -d fullStackTask -c "CREATE EXTENSION IF NOT EXISTS \"uuid-ossp\";"
```

## Development vs Production

### Development

- Use local PostgreSQL instance
- `DATABASE_URL=postgresql://localhost:5432/fullStackTask`

### Production

- Use managed database service (AWS RDS, Heroku Postgres, etc.)
- Enable SSL: `DATABASE_URL=postgresql://user:pass@host:5432/db?ssl=true`
- Update `src/config/db.js` SSL settings

## Database Migrations (Future Enhancement)

For production applications, consider using a migration tool:

**TypeORM**:

```bash
npm install typeorm
npx typeorm migration:create -n CreateUsersTable
```

**Prisma**:

```bash
npm install prisma
npx prisma init
npx prisma migrate dev --name init
```

**Sequelize**:

```bash
npm install sequelize-cli
npx sequelize-cli migration:create --name create-users-table
```

## Schema Design Decisions

### UUID vs Auto-Increment ID

- ✅ **UUID**: Better for distributed systems, harder to enumerate
- ❌ Auto-increment: Sequential, predictable

### Password Storage

- ✅ **Bcrypt hash**: Industry standard, includes salt automatically
- ❌ Plain text: Never do this
- ❌ MD5/SHA: Not designed for passwords

### Timestamps

- `created_at`: Immutable record creation time
- `updated_at`: Auto-updated on every modification via trigger

### Indexes

- Email index: Speeds up login queries (frequently searched)

## Backup and Restore

### Backup

```bash
# Backup entire database
pg_dump -U postgres fullStackTask > backup.sql

# Backup schema only
pg_dump -U postgres --schema-only fullStackTask > schema_backup.sql

# Backup data only
pg_dump -U postgres --data-only fullStackTask > data_backup.sql
```

### Restore

```bash
psql -U postgres -d fullStackTask < backup.sql
```

---

**Your database is now ready for the authentication application!**
