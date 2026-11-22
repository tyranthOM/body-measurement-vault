/**
 * Authentication check middleware.
 * Guarantees that the session is authenticated and user is attached.
 */
export function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
  }
  return res.status(401).json({
    success: false,
    message: 'Authentication required. Please log in.'
  });
}
