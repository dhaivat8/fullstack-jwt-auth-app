# Full-Stack Authentication Application

A complete authentication system with Node.js/Express backend and React frontend.

## 📦 Project Structure

```
FullStack Task/
├── backend/          # Node.js + Express + PostgreSQL
└── frontend/         # React + Vite
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16+)
- PostgreSQL (v12+)
- npm or yarn

### 1. Setup Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your PostgreSQL credentials
# DATABASE_URL=postgresql://user:password@localhost:5432/fullStackTask

# Create database
createdb fullStackTask

#OR
createdb -U postgres fullStackTask

# Seed database
npm run seed

# Start server
npm run dev
```

Backend will run on: `http://localhost:5000`

### 2. Setup Frontend

```bash
# Navigate to frontend (in a new terminal)
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
```

Frontend will run on: `http://localhost:5173`

## 🔑 Test Credentials

```
Email: test@example.com
Password: Test@123
```

## 🛠 Tech Stack

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing (10 salt rounds)
- **helmet** - Security headers
- **CORS** - Cross-origin resource sharing

### Frontend

- **React 18** - UI library
- **Vite** - Build tool
- **React Router v6** - Routing
- **Axios** - HTTP client
- **Context API** - State management

## 📡 API Endpoints

| Method | Endpoint    | Description              | Auth Required |
| ------ | ----------- | ------------------------ | ------------- |
| POST   | /auth/login | Login with credentials   | No            |
| GET    | /auth/me    | Get current user details | Yes           |
| GET    | /health     | Health check             | No            |

## 🎯 Features

### Backend

- ✅ JWT-based authentication (1-hour expiration)
- ✅ Password hashing with bcrypt
- ✅ PostgreSQL database with UUID primary keys
- ✅ Protected routes with middleware
- ✅ Comprehensive error handling
- ✅ Security headers with helmet
- ✅ CORS configuration
- ✅ Database seeding script
- ✅ Clean architecture (MVC pattern)

### Frontend

- ✅ Modern dark theme UI
- ✅ Login/logout functionality
- ✅ Protected routes
- ✅ JWT token management
- ✅ Persistent authentication (localStorage)
- ✅ Automatic token refresh
- ✅ Loading states
- ✅ Error handling
- ✅ Responsive design
- ✅ Smooth animations

## 🗄 Database Schema

### users Table

| Column        | Type         | Constraints               |
| ------------- | ------------ | ------------------------- |
| id            | UUID         | PRIMARY KEY, AUTO         |
| email         | VARCHAR(255) | UNIQUE, NOT NULL          |
| password_hash | VARCHAR(255) | NOT NULL                  |
| created_at    | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP |

## 📖 Documentation

- [Backend README](./backend/README.md) - Detailed backend documentation
- [Frontend README](./frontend/README.md) - Detailed frontend documentation

## 🔒 Security Features

- Passwords hashed with bcrypt (10+ salt rounds)
- JWT tokens with 1-hour expiration
- HTTP security headers via helmet
- CORS protection
- Input validation
- Proper error handling
- Never exposes password hashes

## 🧪 Testing the Application

1. **Start both servers** (backend and frontend)

2. **Open browser** to `http://localhost:5173`

3. **Login** with test credentials:
   - Email: `test@example.com`
   - Password: `Test@123`

4. **View profile** - You'll be redirected to `/profile` showing:
   - Email address
   - User ID
   - Account creation date

5. **Logout** - Clears token and returns to login

## 🐛 Troubleshooting

### Database Connection Error

- Ensure PostgreSQL is running
- Verify DATABASE_URL in backend/.env
- Check database exists: `createdb fullStackTask`

### Frontend Can't Connect to Backend

- Ensure backend is running on port 5000
- Check VITE_API_URL in frontend/.env
- Verify CORS is enabled in backend

### Token Issues

- Tokens expire after 1 hour
- Clear localStorage and login again
- Check JWT_SECRET is set in backend/.env

## 📝 Scripts

### Backend

```bash
npm start      # Production server
npm run dev    # Development server (nodemon)
npm run seed   # Seed database
```

### Frontend

```bash
npm run dev     # Development server
npm run build   # Production build
npm run preview # Preview production build
```

## 🏗 Project Architecture

### Backend Structure

```
backend/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # Business logic
│   ├── middlewares/     # Auth & error handling
│   ├── routes/          # API routes
│   ├── utils/           # Helper functions
│   ├── seed/            # Database seeding
│   └── app.js           # Express setup
├── server.js            # Entry point
├── package.json
└── .env.example
```

### Frontend Structure

```
frontend/
├── src/
│   ├── api/             # Axios configuration
│   ├── context/         # State management
│   ├── pages/           # Page components
│   ├── components/      # Reusable components
│   ├── App.jsx          # Main component
│   └── index.css        # Global styles
├── index.html
├── vite.config.js
└── package.json
```

## 🎨 Design Philosophy

- **Clean Code**: Separation of concerns, reusable functions
- **Security First**: bcrypt, JWT, helmet, input validation
- **User Experience**: Loading states, error messages, smooth animations
- **Modern Stack**: Latest stable versions of all dependencies
- **Production Ready**: Complete error handling, logging, validation

## 📄 License

ISC

---

**Built with ❤️ using Node.js, Express, PostgreSQL, React, and Vite**
