import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userRepository from '../repositories/user.repository.js';
import { AppError } from '../middlewares/error.middleware.js';

/**
 * Service layer for authentication business logic
 * Uses repository layer for database operations
 * Handles password hashing and token generation
 */
class AuthService {
  /**
   * Authenticate user with email and password
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Object} User object and JWT token
   * @throws {AppError} If credentials are invalid
   */
  async login(email, password) {
    // Find user using repository layer
    const user = await userRepository.findByEmail(email);

    // Use generic error message to prevent user enumeration attacks
    // Don't reveal whether email exists or password is wrong
    if (!user) {
      throw new AppError('Invalid email or password', 400);
    }

    // Compare provided password with stored hash
    // bcrypt handles timing attack prevention internally
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      throw new AppError('Invalid email or password', 400);
    }

    // Generate JWT token for authenticated user
    const token = this.generateToken(user.id);

    // Return user data without password hash
    return {
      token,
      user: {
        id: user.id,
        email: user.email
      }
    };
  }

  /**
   * Get user by ID
   * @param {string} userId - User ID
   * @returns {Object} User object without sensitive data
   * @throws {AppError} If user not found
   */
  async getUserById(userId) {
    const user = await userRepository.findById(userId);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    return user;
  }

  /**
   * Generate JWT token with security claims
   * @param {string} userId - User ID
   * @returns {string} JWT token
   */
  generateToken(userId) {
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is not defined in environment variables');
    }

    // Generate token with additional security claims
    const token = jwt.sign(
      { id: userId }, // Payload
      process.env.JWT_SECRET, // Secret key
      {
        expiresIn: '1h',  // Token lifetime
        issuer: 'auth-api', // Identifies token issuer
        audience: 'users' // Identifies intended recipients
      }
    );

    return token;
  }

  /**
   * Hash password using bcrypt
   * @param {string} password - Plain text password
   * @returns {string} Hashed password
   */
  async hashPassword(password) {
    // 10 rounds provides good balance between security and performance
    // Each additional round doubles the time required to hash
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
  }
}

export default new AuthService();
