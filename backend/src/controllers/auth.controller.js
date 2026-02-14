import authService from '../services/auth.service.js';

/**
 * Controller for authentication endpoints
 * Returns JWT in JSON response body (not cookies)
 */
class AuthController {
  /**
   * Login user with email and password
   * @route POST /auth/login
   */
  async login(req, res) {
    const { email, password } = req.body;

    // Call service layer for authentication
    const { token, user } = await authService.login(email, password);

    // Send token in response header for security
    res.setHeader('Authorization', `Bearer ${token}`);

    // Return only user data in response body
    res.status(200).json({
      success: true,
      data: {
        user
      }
    });
  }

  /**
   * Get current authenticated user details
   * @route GET /auth/me
   */
  async getMe(req, res) {
    // userId is attached by auth middleware from JWT
    const user = await authService.getUserById(req.userId);

    res.status(200).json({
      success: true,
      data: user
    });
  }

  /**
   * Logout user (client-side only - remove token from localStorage)
   * @route POST /auth/logout
   */
  async logout(req, res) {
    // No server-side action needed for stateless JWT
    // Token removal happens on client side

    res.status(200).json({
      success: true,
      message: 'Logged out successfully'
    });
  }
}

export default new AuthController();
