import { query } from '../config/db.js';

/**
 * Repository layer for user data access
 * Handles all database operations related to users
 * Separates SQL queries from business logic
 */
class UserRepository {
  /**
   * Find user by email
   * @param {string} email - User email
   * @returns {Object|null} User object with password_hash or null if not found
   */
  async findByEmail(email)  {
    const result = await query(
      'SELECT id, email, password_hash, created_at FROM users WHERE email = $1',
      [email]
    );
    
    return result.rows.length > 0 ? result.rows[0] : null;
  }

  /**
   * Find user by ID
   * @param {string} userId - User ID
   * @returns {Object|null} User object without sensitive data or null if not found
   */
  async findById(userId) {
    const result = await query(
      'SELECT id, email, created_at FROM users WHERE id = $1',
      [userId]
    );
    
    return result.rows.length > 0 ? result.rows[0] : null;
  }

  /**
   * Create a new user
   * @param {Object} userData - User data
   * @param {string} userData.email - User email
   * @param {string} userData.passwordHash - Hashed password
   * @returns {Object} Created user object
   */
  async create({ email, passwordHash }) {
    const result = await query(
      'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, created_at',
      [email, passwordHash]
    );
    
    return result.rows[0];
  }

  /**
   * Update user by ID
   * @param {string} userId - User ID
   * @param {Object} updates - Fields to update
   * @returns {Object|null} Updated user or null if not found
   */
  async update(userId, updates) {
    const updateFields = [];
    const values = [];
    let paramCount = 1;

    // Dynamically build UPDATE query
    if (updates.email) {
      updateFields.push(`email = $${paramCount++}`);
      values.push(updates.email);
    }
    
    if (updates.passwordHash) {
      updateFields.push(`password_hash = $${paramCount++}`);
      values.push(updates.passwordHash);
    }

    if (updateFields.length === 0) {
      return null;
    }

    values.push(userId);
    
    const result = await query(
      `UPDATE users SET ${updateFields.join(', ')} WHERE id = $${paramCount} RETURNING id, email, created_at`,
      values
    );
    
    return result.rows.length > 0 ? result.rows[0] : null;
  }

  /**
   * Delete user by ID
   * @param {string} userId - User ID
   * @returns {boolean} True if deleted, false if not found
   */
  async delete(userId) {
    const result = await query(
      'DELETE FROM users WHERE id = $1 RETURNING id',
      [userId]
    );
    
    return result.rows.length > 0;
  }

  /**
   * Check if email exists
   * @param {string} email - Email to check
   * @returns {boolean} True if exists
   */
  async emailExists(email) {
    const result = await query(
      'SELECT 1 FROM users WHERE email = $1',
      [email]
    );
    
    return result.rows.length > 0;
  }
}

export default new UserRepository();
