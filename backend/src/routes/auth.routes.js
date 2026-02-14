import express from 'express';
import rateLimit from 'express-rate-limit';
import authController from '../controllers/auth.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import { loginValidator } from '../validators/auth.validator.js';
import { validate } from '../middlewares/validate.middleware.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = express.Router();

/**
 * Rate limiter for login endpoint
 * Prevents brute force password attacks
 * Limit: 5 attempts per 15 minutes per IP
 */
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per window
  message: {
    success: false,
    message: 'Too many login attempts, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * @route   POST /auth/login
 * @desc    Login user with email and password
 * @access  Public
 * @rate    5 requests per 15 minutes
 */
router.post(
  '/login',
  loginLimiter,
  loginValidator,
  validate,
  asyncHandler(authController.login.bind(authController))
);

/**
 * @route   GET /auth/me
 * @desc    Get current authenticated user
 * @access  Private (requires JWT cookie)
 */
router.get(
  '/me',
  authMiddleware,
  asyncHandler(authController.getMe.bind(authController))
);

/**
 * @route   POST /auth/logout
 * @desc    Logout user (clear cookie)
 * @access  Public
 */
router.post(
  '/logout',
  asyncHandler(authController.logout.bind(authController))
);

export default router;
