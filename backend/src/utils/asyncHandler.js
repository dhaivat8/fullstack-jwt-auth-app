/**
 * Async error wrapper for Express route handlers
 * Eliminates the need for try-catch blocks in controllers
 * Automatically catches errors and passes them to error middleware
 * 
 * Usage:
 * router.post('/login', asyncHandler(controller.login));
 * 
 * @param {Function} fn - Async route handler function
 * @returns {Function} Express middleware function
 */
export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export default asyncHandler;
