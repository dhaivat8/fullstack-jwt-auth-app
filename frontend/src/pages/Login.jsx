import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePassword } from '../validations/loginValidation';

/**
 * Login page component with real-time validation
 */
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });
  const [showPassword, setShowPassword] = useState(false);
  
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Check for session expiration message on mount
  useEffect(() => {
    const sessionExpiredMsg = localStorage.getItem('sessionExpired');
    if (sessionExpiredMsg) {
      setServerError(sessionExpiredMsg);
      localStorage.removeItem('sessionExpired'); // Clear it after showing
      
      // Auto-dismiss after 5 seconds
      const timer = setTimeout(() => {
        setServerError('');
      }, 5000);
      
      // Cleanup timer on unmount
      return () => clearTimeout(timer);
    }
  }, []);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/profile');
    }
  }, [isAuthenticated, navigate]);

  /**
   * Handle email change with real-time validation
   */
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setServerError(''); // Clear server error on input change

    // Only show errors after field has been touched
    if (touched.email) {
      const validation = validateEmail(value);
      setErrors(prev => ({ ...prev, email: validation.error }));
    }
  };

  /**
   * Handle password change with real-time validation
   */
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setServerError(''); // Clear server error on input change

    // Only show errors after field has been touched
    if (touched.password) {
      const validation = validatePassword(value);
      setErrors(prev => ({ ...prev, password: validation.error }));
    }
  };

  /**
   * Handle field blur (mark as touched)
   */
  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));

    // Validate on blur
    if (field === 'email') {
      const validation = validateEmail(email);
      setErrors(prev => ({ ...prev, email: validation.error }));
    } else if (field === 'password') {
      const validation = validatePassword(password);
      setErrors(prev => ({ ...prev, password: validation.error }));
    }
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    // Mark all fields as touched
    setTouched({ email: true, password: true });

    // Validate all fields
    const emailValidation = validateEmail(email);
    const passwordValidation = validatePassword(password);

    setErrors({
      email: emailValidation.error,
      password: passwordValidation.error
    });

    // Stop if validation fails
    if (!emailValidation.isValid || !passwordValidation.isValid) {
      return;
    }

    setLoading(true);

    // Attempt login
    const result = await login(email, password);

    setLoading(false);

    if (result.success) {
      // Redirect to profile on success
      navigate('/profile');
    } else {
      // Show server error
      setServerError(result.error);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">Sign in to your account</p>

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {/* Server Error Message */}
          {serverError && (
            <div className="error-box">
              <svg className="error-icon" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {serverError}
            </div>
          )}

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              onBlur={() => handleBlur('email')}
              placeholder="test@example.com"
              className={`form-input ${errors.email && touched.email ? 'input-error' : ''}`}
              disabled={loading}
              autoComplete="email"
            />
            {errors.email && touched.email && (
              <p className="field-error">{errors.email}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input-wrapper">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={handlePasswordChange}
                onBlur={() => handleBlur('password')}
                placeholder="Enter your password"
                className={`form-input ${errors.password && touched.password ? 'input-error' : ''}`}
                disabled={loading}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                tabIndex={-1}
              >
                {showPassword ? (
                  <svg className="password-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                ) : (
                  <svg className="password-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
            {errors.password && touched.password && (
              <p className="field-error">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-hint">
          <p><strong>Test Credentials:</strong></p>
          <p>Email: test@example.com</p>
          <p>Password: Test@123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
