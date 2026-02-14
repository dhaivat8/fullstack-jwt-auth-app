# Full-Stack Authentication Frontend

A production-grade React frontend with secure cookie-based authentication, modern UI/UX, and professional architecture.

## 🎯 Key Features

- ✅ **Cookie-Based Authentication** - Secure HTTP-only cookies
- ✅ **Auto-Authentication Check** - Verifies session on app load
- ✅ **Protected Routes** - Automatic redirect for unauthorized access
- ✅ **Modern UI** - Dark theme with smooth animations
- ✅ **Error Handling** - User-friendly error messages
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Loading States** - Prevents UI flickering

## 🛠 Tech Stack

| Technology          | Purpose                        |
| ------------------- | ------------------------------ |
| **React 18**        | UI library with hooks          |
| **Vite**            | Fast build tool and dev server |
| **React Router v6** | Client-side routing            |
| **Axios**           | HTTP client with interceptors  |
| **Context API**     | Global state management        |

## 📋 Prerequisites

- Node.js v16+ or v18+ recommended
- npm or yarn
- Backend API running (see backend README)

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Environment Configuration

Create a `.env` file:

```bash
cp .env.example .env
```

Configure your environment:

```env
VITE_API_URL=http://localhost:5000
```

**Note:** Must match your backend server URL

### 3. Start Development Server

```bash
npm run dev
```

**App will open at:** `http://localhost:5173`

## 🎨 Features & Functionality

### Authentication Flow

#### 1. **App Load**

- Checks localStorage for user data
- If found, calls `/auth/me` to verify session
- Updates user data from server (source of truth)
- Handles expired sessions gracefully

#### 2. **Login Page** (`/`)

- Email and password form
- Client-side and server-side validation
- Error messages for invalid credentials
- Rate limiting feedback (5 attempts/15min)
- Auto-redirect if already authenticated
- Test credentials displayed for convenience

#### 3. **Profile Page** (`/profile`)

- Protected route (requires authentication)
- Fetches user data from `/auth/me`
- Displays: email, UUID, account creation date
- Logout functionality
- Loading state while fetching data
- Error handling with fallback UI

#### 4. **Protected Routes**

- Automatic authentication check
- Prevents premature redirects with loading state
- Smooth user experience during auth verification

### State Management

**AuthContext** provides:

```javascript
{
  (user, // User object or null
    isAuthenticated, // Boolean
    loading, // Boolean (checking auth)
    login(email, pwd), // Login function
    logout()); // Logout function
}
```

### API Integration

**Axios Configuration:**

```javascript
{
  baseURL: 'http://localhost:5000',
  withCredentials: true  // Sends cookies automatically
}
```

**Features:**

- Automatic cookie sending
- Response interceptor for 401 errors
- Auto-logout on token expiration
- Error handling with user-friendly messages

## 📁 Project Structure

```
frontend/
├── src/
│   ├── api/
│   │   └── axios.js           # Axios instance
│   ├── context/
│   │   └── AuthContext.jsx    # Auth state
│   ├── pages/
│   │   ├── Login.jsx          # Login page
│   │   └── Profile.jsx        # Profile page
│   ├── components/
│   │   └── PrivateRoute.jsx   # Route protection
│   ├── App.jsx                # Main app
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html
├── vite.config.js
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## 🔒 Security Features

### 1. HTTP-Only Cookies

**Security:**

- JWT stored in HTTP-only cookie (not accessible to JavaScript)
- Prevents XSS attacks - token cannot be stolen via `document.cookie`
- Automatic sending - no manual token management

**Configuration:**

```javascript
// axios.js
withCredentials: true;
```

### 2. CSRF Protection

**Browser Protection:**

- Cookies with `sameSite: 'strict'` (development)
- Prevents cross-site request forgery
- Production: `sameSite: 'none'` requires HTTPS

### 3. Secure Data Storage

**What's Stored:**

- ✅ User data in localStorage (non-sensitive: id, email)
- ❌ JWT token (in HTTP-only cookie, not localStorage)

**Why:**

- Prevents XSS token theft
- Token automatically included in requests

### 4. Auto-Logout

**Triggers:**

- Token expiration (1 hour)
- 401 response from server
- Explicit logout action

**Behavior:**

- Clears localStorage
- Calls `/auth/logout` to clear cookie
- Redirects to login

### 5. XSS Prevention

- React escapes all rendered content automatically
- No `dangerouslySetInnerHTML` usage
- HTTP-only cookies prevent token access

## 📝 Available Routes

| Route      | Component | Protected | Description                 |
| ---------- | --------- | --------- | --------------------------- |
| `/`        | Login     | No        | Login page with credentials |
| `/profile` | Profile   | Yes       | User profile and logout     |
| `*` (any)  | Navigate  | -         | Redirects to `/`            |

## 🎨 UI/UX Features

### Design Elements

- **Dark Theme**: Modern gradient-based color palette
- **Glassmorphism**: Backdrop blur effects
- **Animations**: Smooth transitions, fade-ins, pulse effects
- **Typography**: Inter font from Google Fonts
- **Responsive**: Mobile-first, adapts to all screen sizes

### User Experience

- **Loading States**: Prevents UI flickering
- **Error Messages**: User-friendly, actionable feedback
- **Form Validation**: Real-time feedback
- **Visual Feedback**: Button states, hover effects
- **Accessibility**: Focus states, semantic HTML

## 🔧 Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## 🧪 Testing

### Manual Testing Flow

1. **Initial Load**
   - App should check authentication
   - Shows loading state if checking
   - Redirects based on auth status

2. **Login**
   - Enter: `test@example.com` / `Test@123`
   - Should redirect to `/profile`
   - Cookie set in browser (check DevTools)

3. **Profile**
   - Displays user email and ID
   - Shows creation date
   - Logout button functional

4. **Logout**
   - Clears cookie
   - Redirects to login
   - No page reload needed

5. **Protected Route**
   - Try accessing `/profile` without login
   - Should redirect to `/`
   - No error flash

### Browser DevTools

**Check Cookie (Chrome/Edge):**

1. F12 → Application → Cookies
2. Look for `access_token`
3. Verify: HttpOnly ✓, Secure ✓ (production), SameSite

**Check Network:**

1. F12 → Network
2. Login request should show `Set-Cookie` header
3. Subsequent requests include `Cookie` header automatically

## 🐛 Troubleshooting

### Cannot Connect to Backend

**Error:** Network Error or Failed to Fetch

**Solutions:**

1. Verify backend is running: `http://localhost:5000/health`
2. Check `VITE_API_URL` in `.env`
3. Verify CORS in backend includes `credentials: true`
4. Check browser console for CORS errors

### Cookie Not Being Set

**Possible Causes:**

1. `withCredentials: true` not set in axios
2. Backend CORS not allowing credentials
3. Mismatched domains
4. Browser blocking third-party cookies

**Solutions:**

```javascript
// frontend/src/api/axios.js
withCredentials: true; // Must be present

// backend/src/app.js
cors({
  origin: "http://localhost:5173",
  credentials: true, // Must be true
});
```

### Login Redirect Loop

**Cause:** Auth check failing repeatedly

**Solution:**

1. Clear browser cookies: DevTools → Application → Clear cookies
2. Clear localStorage: `localStorage.clear()`
3. Restart frontend dev server
4. Check backend is responding to `/auth/me`

### Session Expires Immediately

**Cause:** Token expiration or clock skew

**Solution:**

1. Check system time is correct
2. Verify token expiration: default is 1 hour
3. Check backend logs for JWT errors

### Page Not Loading

**Solutions:**

1. Clear browser cache: Ctrl+Shift+Delete
2. Hard reload: Ctrl+Shift+R
3. Check browser console for errors
4. Restart Vite dev server

## 🎨 Customization

### Colors

Edit CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #6366f1; /* Indigo */
  --secondary-color: #8b5cf6; /* Purple */
  --danger-color: #ef4444; /* Red */
  --bg-primary: #0f172a; /* Dark blue */
  --text-primary: #f1f5f9; /* Light gray */
}
```

### API URL

Change in `.env`:

```env
VITE_API_URL=https://api.yourapp.com
```

### Token Expiration

Backend controls token lifetime. To change:

```javascript
// backend/src/services/auth.service.js
expiresIn: "2h"; // Change to desired duration
```

## 🔗 Backend Integration

### Expected API Responses

All responses from backend follow this format:

**Success:**

```json
{
  "success": true,
  "data": { ... }
}
```

**Error:**

```json
{
  "success": false,
  "message": "Error description"
}
```

### Login Response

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

_Cookie automatically set by backend_

### Profile Response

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

## 📊 Performance

### Vite Benefits

- ⚡ **Instant HMR** - Sub-second hot module replacement
- 🚀 **Fast Refresh** - Preserves component state
- 📦 **Optimized Build** - Tree-shaking, code splitting
- 🔧 **Zero Config** - Works out of the box

### Production Build

```bash
npm run build
```

**Output:**

- Minified JavaScript
- Optimized CSS
- Chunk splitting for lazy loading
- Asset optimization

## 🎯 Best Practices Implemented

✅ **Secure Authentication** - HTTP-only cookies  
✅ **Auto-Session Check** - Verifies auth on load  
✅ **Loading States** - No UI flickering  
✅ **Error Handling** - User-friendly messages  
✅ **Clean Architecture** - Separation of concerns  
✅ **Modern React** - Hooks, functional components  
✅ **Responsive Design** - Mobile-first  
✅ **Accessibility** - Semantic HTML, ARIA labels  
✅ **Professional UI** - Modern design patterns  
✅ **Production Ready** - Environment-based config

## 🔑 Test Credentials

```
Email: test@example.com
Password: Test@123
```

## 📄 License

ISC

---

**Built with modern React best practices for security, performance, and user experience.**
