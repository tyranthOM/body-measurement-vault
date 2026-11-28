import express from 'express';
import passport from 'passport';

const router = express.Router();

// @route   GET /auth/google
// @desc    Initiate Google OAuth
router.get(
  '/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    prompt: 'select_account'
  })
);

// @route   GET /auth/google/callback
// @desc    Google OAuth Callback
router.get(
  '/google/callback',
  passport.authenticate('google', {
    failureRedirect: `${process.env.CLIENT_URL || 'http://localhost:5173'}/login?error=auth_failed`
  }),
  (req, res) => {
    // Successful login - redirect back to frontend dashboard
    const targetUrl = (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/+$/, '');
    res.redirect(`${targetUrl}/dashboard`);
  }
);

// @route   GET /auth/current-user
// @desc    Get current authenticated session user
router.get('/current-user', (req, res) => {
  if (!req.isAuthenticated || !req.isAuthenticated()) {
    return res.json({ authenticated: false, user: null });
  }

  return res.json({
    authenticated: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      profilePicture: req.user.profilePicture,
      preferredUnit: req.user.preferredUnit,
      createdAt: req.user.createdAt
    }
  });
});

// @route   POST /auth/logout
// @desc    Log out user and destroy session
router.post('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.session.destroy((destroyErr) => {
      if (destroyErr) {
        console.error('Session destruction error:', destroyErr);
      }
      res.clearCookie('connect.sid', { path: '/' });
      return res.json({ success: true, message: 'Successfully logged out' });
    });
  });
});

export default router;
