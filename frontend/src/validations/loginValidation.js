/**
 * Validation utilities for form inputs
 * Provides real-time validation for user inputs
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {Object} {isValid: boolean, error: string}
 */
export const validateEmail = (email) => {
  if (!email || email.trim() === '') {
    return {
      isValid: false,
      error: 'Email is required'
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return {
      isValid: false,
      error: 'Invalid email format'
    };
  }

  return {
    isValid: true,
    error: ''
  };
};

/**
 * Validate password
 * @param {string} password - Password to validate
 * @returns {Object} {isValid: boolean, error: string}
 */
export const validatePassword = (password) => {
  if (!password || password.trim() === '') {
    return {
      isValid: false,
      error: 'Password is required'
    };
  }

  if (password.length < 6) {
    return {
      isValid: false,
      error: 'Password must be at least 6 characters'
    };
  }

  return {
    isValid: true,
    error: ''
  };
};

/**
 * Validate login form
 * @param {Object} formData - Form data {email, password}
 * @returns {Object} {isValid: boolean, errors: {email: string, password: string}}
 */
export const validateLoginForm = (formData) => {
  const emailValidation = validateEmail(formData.email);
  const passwordValidation = validatePassword(formData.password);

  return {
    isValid: emailValidation.isValid && passwordValidation.isValid,
    errors: {
      email: emailValidation.error,
      password: passwordValidation.error
    }
  };
};
