import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

// Create authentication context
const AuthContext = createContext(null);

/**
 * Custom hook to use authentication context
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

/**
 * Authentication provider component
 * Manages authentication state and provides auth methods
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /**
   * Check authentication status on app load
   * Verifies token by calling /auth/me
   */
  useEffect(() => {
    const checkAuth = async () => {
      // Check if we have a token
      const token = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');

      if (token && storedUser) {
        try {
          // Verify token is still valid
          const response = await api.get('/auth/me');
          
          if (response.data.success) {
            // Update user data from server
            setUser(response.data.data);
            localStorage.setItem('user', JSON.stringify(response.data.data));
          }
        } catch (error) {
          // Token expired or invalid - clear storage
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setUser(null);
        }
      }
      
      setLoading(false);
    };

    checkAuth();
  }, []);

  /**
   * Login function
   * Authenticates user and stores token + user data
   */
  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      
      if (response.data.success) {
        // Extract token from response header (case-insensitive)
        const authHeader = response.headers['authorization'] || response.headers['Authorization'];
        
        if (!authHeader) {
          console.error('No Authorization header in response');
          console.log('Response headers:', response.headers);
          return { success: false, error: 'No token received from server' };
        }
        
        const token = authHeader.replace('Bearer ', '');
        
        console.log('Token received and stored');
        
        const { user: newUser } = response.data.data;

        // Store token in localStorage
        localStorage.setItem('token', token);
        
        // Store user data
        setUser(newUser);
        localStorage.setItem('user', JSON.stringify(newUser));

        return { success: true };
      }
      
      return { success: false, error: 'Login failed' };
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      return { success: false, error: message };
    }
  };

  /**
   * Logout function
   * Clears token and user data from localStorage
   */
  const logout = async () => {
    try {
      // Call backend logout endpoint (optional cleanup)
      await api.post('/auth/logout');
    } catch (error) {
      // Log error but continue with client-side logout
      if (process.env.NODE_ENV !== 'production') {
        console.error('Logout API error:', error);
      }
    } finally {
      // Clear token and user data
      setUser(null);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
