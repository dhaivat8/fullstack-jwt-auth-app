import jwt from 'jsonwebtoken';

/**
 * Generate JWT token for authenticated user
 * @param {string} userId - User's unique identifier
 * @returns {string} JWT token
 * 
 * @deprecated This utility is now part of AuthService
 * Use authService.generateToken() instead
 */
export const generateToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }

  const token = jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    {
      expiresIn: '1h',
      issuer: 'auth-api',
      audience: 'users'
    }
  );

  return token;
};

export default generateToken;
