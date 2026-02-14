# Full-Stack Authentication Backend

A **production-grade** Express.js backend with comprehensive security features, clean architecture, and enterprise-level best practices.

## 🎯 Key Features

- ✅ **JWT Authentication** via HTTP-only cookies
- ✅ **Service Layer Architecture** for clean separation of concerns
- ✅ **Input Validation** using express-validator
- ✅ **Rate Limiting** to prevent brute force attacks
- ✅ **Comprehensive Security** (Helmet, CORS, bcrypt)
- ✅ **Centralized Error Handling** with standardized responses
- ✅ **PostgreSQL** with parameterized queries
- ✅ **Production-Ready** configuration

## 🛠 Tech Stack

| Technology             | Purpose                      |
| ---------------------- | ---------------------------- |
| **Node.js**            | JavaScript runtime           |
| **Express.js**         | Web framework                |
| **PostgreSQL**         | Relational database          |
| **JWT**                | Stateless authentication     |
| **bcrypt**             | Password hashing (10 rounds) |
| **express-validator**  | Input validation             |
| **helmet**             | Security headers             |
| **express-rate-limit** | API rate limiting            |
| **morgan**             | HTTP request logging         |
| **cookie-parser**      | Cookie handling              |

## 📋 Prerequisites

- Node.js v16+ or v18+ recommended
- PostgreSQL v12+ or v14+ recommended
- npm or yarn

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Configuration

Create a `.env` file:

```bash
cp .env.example .env
```

Configure your environment variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/fullStackTask

# JWT Configuration
JWT_SECRET=your-super-secret-random-string

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

**Security Notes:**

- **JWT_SECRET**: Use a strong, random string (recommended: 32+ characters)
- Generate with: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- **Never commit** `.env` to version control

### 3. Database Setup

```bash
# Create database

createdb fullStackTask

#OR
createdb -U postgres fullStackTask

# Or using psql
psql -U postgres
CREATE DATABASE fullStackTask;
\q
```

### 4. Seed Database

```bash
npm run seed
```

**Output:**

```
🌱 Starting database seed...
✅ Users table created/verified
✅ Test user created successfully
   📧 Email: test@example.com
   🔑 Password: Test@123
   🆔 ID: <uuid>
   📅 Created: <timestamp>
🎉 Database seed completed!
```

### 5. Start Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

**Server will start on:** `http://localhost:5000`

## 📡 API Documentation

### Base URL

```
http://localhost:5000
```

### Response Format

All responses follow a consistent format:

**Success Response:**

```json
{
  "success": true,
  "data": { ... }
}
```

**Error Response:**

```json
{
  "success": false,
  "message": "Error description"
}
```

---

### Authentication Endpoints

#### 1. POST `/auth/login`

Authenticate user and receive HTTP-only cookie.

**Request:**

```http
POST /auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "Test@123"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "test@example.com"
    }
  }
}
```

**Cookie Set:**

```
Set-Cookie: access_token=<jwt-token>; HttpOnly; Secure; SameSite=Strict; Max-Age=3600; Path=/
```

**Validation Error (400):**

```json
{
  "success": false,
  "message": "Email must be valid, Password is required"
}
```

**Invalid Credentials (400):**

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

**Rate Limit Exceeded (429):**

```json
{
  "success": false,
  "message": "Too many login attempts, please try again later"
}
```

**Rate Limit:** 5 requests per 15 minutes

---

#### 2. GET `/auth/me`

Get authenticated user details. **Requires authentication.**

**Request:**

```http
GET /auth/me
Cookie: access_token=<jwt-token>
```

_Note: Cookie is sent automatically by the browser_

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "test@example.com",
    "created_at": "2026-02-14T10:57:54.000Z"
  }
}
```

**Unauthorized (401):**

```json
{
  "success": false,
  "message": "No token provided"
}
```

**Token Expired (401):**

```json
{
  "success": false,
  "message": "Token expired"
}
```

---

#### 3. POST `/auth/logout`

Logout user by clearing authentication cookie.

**Request:**

```http
POST /auth/logout
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### Health Check

#### GET `/health`

Check server status.

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "status": "OK",
    "timestamp": "2026-02-14T11:17:30.000Z"
  }
}
```

---

## 🗄 Database Schema

### `users` Table

| Column          | Type         | Constraints                              |
| --------------- | ------------ | ---------------------------------------- |
| `id`            | UUID         | PRIMARY KEY, DEFAULT `gen_random_uuid()` |
| `email`         | VARCHAR(255) | UNIQUE, NOT NULL                         |
| `password_hash` | VARCHAR(255) | NOT NULL                                 |
| `created_at`    | TIMESTAMP    | DEFAULT `CURRENT_TIMESTAMP`              |

**Indexes:**

- Primary key on `id`
- Unique index on `email`

---

## 🏗 Project Architecture

### Layered Architecture

```
backend/
├── server.js                  # Application entry point
├── src/
│   ├── app.js                 # Express configuration
│   ├── config/
│   │   └── db.js              # Database connection
│   ├── controllers/
│   │   └── auth.controller.js # HTTP handlers
│   ├── services/
│   │   └── auth.service.js    # Business logic
│   ├── routes/
│   │   └── auth.routes.js     # Route definitions
│   ├── middlewares/
│   │   ├── auth.middleware.js # JWT verification
│   │   ├── error.middleware.js# Error handling
│   │   └── validate.middleware.js # Validation
│   ├── validators/
│   │   └── auth.validator.js  # Validation rules
│   ├── utils/
│   │   └── generateToken.js   # Token utilities
│   └── seed/
│       └── seed.js            # Database seeding
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

### Layer Responsibilities

| Layer           | Responsibility                                   |
| --------------- | ------------------------------------------------ |
| **Controllers** | Handle HTTP requests/responses, set status codes |
| **Services**    | Business logic, database operations, bcrypt, JWT |
| **Middlewares** | Authentication, validation, error handling       |
| **Validators**  | Input validation rules                           |
| **Routes**      | Define endpoints, apply middlewares              |

---

## 🔒 Security Features

### 1. HTTP-Only Cookies

**Why:**

- Prevents XSS attacks by making JWT inaccessible to JavaScript
- Token cannot be stolen via `document.cookie`

**Implementation:**

```javascript
res.cookie("access_token", token, {
  httpOnly: true, // No JavaScript access
  secure: true, // HTTPS only in production
  sameSite: "strict", // CSRF protection
  maxAge: 3600000, // 1 hour expiration
});
```

### 2. Password Hashing

**Algorithm:** bcrypt with 10 salt rounds

**Security:**

- Computationally expensive (prevents brute force)
- Includes salt automatically
- Timing-attack resistant

### 3. JWT Security

**Claims:**

```json
{
  "id": "user-id",
  "iat": 1708000000,
  "exp": 1708003600,
  "iss": "auth-api", // Issuer validation
  "aud": "users" // Audience validation
}
```

**Expiration:** 1 hour
**Algorithm:** HS256

### 4. Rate Limiting

**Endpoint:** `POST /auth/login`  
**Limit:** 5 attempts per 15 minutes  
**Purpose:** Prevents brute force password attacks

### 5. Input Validation

**Library:** express-validator

**Validations:**

- Email format
- Required fields
- Input trimming
- Email normalization

### 6. SQL Injection Prevention

**Method:** Parameterized queries

**Example:**

```javascript
// ✅ Safe
query("SELECT * FROM users WHERE email = $1", [email]);

// ❌ Never do this
query(`SELECT * FROM users WHERE email = '${email}'`);
```

### 7. CORS Protection

**Configuration:**

```javascript
{
  origin: process.env.FRONTEND_URL,
  credentials: true  // Required for cookies
}
```

### 8. Security Headers

**Helmet.js** sets:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Strict-Transport-Security` (HTTPS)

### 9. Error Handling

**Security Measures:**

- No stack traces in production
- Generic error messages (prevents information disclosure)
- User enumeration prevention

### 10. Logging

**Morgan** logs:

- HTTP method and path
- Status code
- Response time
- IP address (in production)

---

## ⚠️ CSRF Considerations

**Important:** Cookie-based authentication is vulnerable to CSRF attacks.

### Current State

- **Development:** `sameSite: 'strict'` provides CSRF protection
- **Production:** If frontend is on different domain, `sameSite: 'none'` is required

### Production Recommendations

**Option 1: CSRF Tokens**

```bash
npm install csurf
```

**Option 2: Double Submit Cookie Pattern**

- Generate random token
- Send in cookie AND request header
- Verify match on server

**Option 3: Custom Header**

- Require custom header (e.g., `X-Requested-With: XMLHttpRequest`)
- Browsers don't send custom headers in CSRF attacks

**Note:** This is documented but not implemented. For production deployment, implement one of these patterns.

---

## 📊 HTTP Status Codes

| Code    | Meaning               | Usage                                    |
| ------- | --------------------- | ---------------------------------------- |
| **200** | OK                    | Successful request                       |
| **400** | Bad Request           | Validation error or invalid input        |
| **401** | Unauthorized          | Missing, invalid, or expired token       |
| **403** | Forbidden             | Valid token but insufficient permissions |
| **404** | Not Found             | Resource doesn't exist                   |
| **429** | Too Many Requests     | Rate limit exceeded                      |
| **500** | Internal Server Error | Server error                             |

---

## 🔧 Environment Variables

| Variable       | Required | Description                  | Example                                    |
| -------------- | -------- | ---------------------------- | ------------------------------------------ |
| `PORT`         | No       | Server port                  | `5000`                                     |
| `NODE_ENV`     | No       | Environment mode             | `development` / `production`               |
| `DATABASE_URL` | **Yes**  | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/db` |
| `JWT_SECRET`   | **Yes**  | Secret for signing JWTs      | 32+ random characters                      |
| `FRONTEND_URL` | No       | Frontend URL for CORS        | `http://localhost:5173`                    |

---

## 🧪 Testing

### Manual Testing with curl

**Login:**

```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test@123"}' \
  -c cookies.txt -v
```

**Get User:**

```bash
curl http://localhost:5000/auth/me \
  -b cookies.txt
```

**Logout:**

```bash
curl -X POST http://localhost:5000/auth/logout \
  -b cookies.txt -c cookies.txt
```

### Test Validation

**Invalid email:**

```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"invalid","password":"Test@123"}'
```

**Expected:**

```json
{
  "success": false,
  "message": "Email must be valid"
}
```

### Test Rate Limiting

```bash
# Try logging in 6 times rapidly
for i in {1..6}; do
  curl -X POST http://localhost:5000/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"wrong@email.com","password":"wrong"}'
done
```

**6th request:**

```json
{
  "success": false,
  "message": "Too many login attempts, please try again later"
}
```

---

## 🐛 Troubleshooting

### Database Connection Failed

**Error:** `Database connection error`

**Solutions:**

1. Ensure PostgreSQL is running: `pg_ctl status`
2. Verify database exists: `psql -l | grep fullStackTask`
3. Check credentials in `.env`
4. Test connection: `psql -U username -d fullStackTask`

### Port Already in Use

**Error:** `EADDRINUSE`

**Solutions:**

1. Change port in `.env`: `PORT=5001`
2. Or kill process: `lsof -ti:5000 | xargs kill` (Mac/Linux)

### JWT Secret Not Defined

**Error:** `JWT_SECRET is not defined`

**Solution:**

```bash
# Generate a strong secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Add to .env
JWT_SECRET=<generated-secret>
```

### Cookie Not Being Set

**Possible Causes:**

1. CORS not configured with `credentials: true`
2. Frontend not sending `withCredentials: true`
3. Mismatched domains (check `sameSite` setting)

**Solution:**

- Development: `sameSite: 'strict'`
- Production (cross-domain): `sameSite: 'none'` + `secure: true` (HTTPS required)

---

## 🎯 Best Practices Implemented

✅ **Clean Architecture** - Layered structure  
✅ **Security First** - Multiple layers of protection  
✅ **Error Handling** - Centralized, consistent  
✅ **Input Validation** - All user inputs validated  
✅ **SQL Safety** - Parameterized queries  
✅ **Secrets Management** - Environment variables  
✅ **Graceful Shutdown** - Clean process termination  
✅ **Production Config** - Environment-based settings  
✅ **Logging** - Morgan for HTTP requests  
✅ **Code Quality** - ESM, async/await, comprehensive comments

---

## 📄 License

ISC

---

## 🤝 Contributing

This is a production-grade template for authentication systems. Feel free to adapt and extend for your needs.

---

**Built with enterprise-level best practices for security, scalability, and maintainability.**
