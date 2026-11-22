import express from 'express';
import { User } from '../models/User.js';
import { Measurement } from '../models/Measurement.js';
import { ensureAuthenticated } from '../middleware/auth.js';

const router = express.Router();

router.use(ensureAuthenticated);

// @route   GET /api/user/profile
// @desc    Get user profile details
router.get('/profile', async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-__v');
    const measurementCount = await Measurement.countDocuments({ user: req.user._id });

    return res.json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        profilePicture: user.profilePicture,
        preferredUnit: user.preferredUnit,
        measurementCount,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   PATCH /api/user/preferences
// @desc    Update user preferences such as preferred unit
router.patch('/preferences', async (req, res, next) => {
  try {
    const { preferredUnit } = req.body;
    if (!['cm', 'in', 'm', 'ft'].includes(preferredUnit)) {
      return res.status(400).json({ success: false, message: 'Invalid unit. Must be cm, in, m, or ft' });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { preferredUnit },
      { new: true }
    ).select('-__v');

    return res.json({
      success: true,
      message: 'Preferences updated successfully',
      data: {
        preferredUnit: user.preferredUnit
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/user/measurements
// @desc    Delete all measurements belonging to the user
router.delete('/measurements', async (req, res, next) => {
  try {
    await Measurement.deleteMany({ user: req.user._id });
    return res.json({ success: true, message: 'All measurements deleted successfully' });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/user/account
// @desc    Permanently delete user account and all associated measurements
router.delete('/account', async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Delete all measurements
    await Measurement.deleteMany({ user: userId });

    // Delete user
    await User.findByIdAndDelete(userId);

    // Destroy session
    req.logout((err) => {
      if (err) console.error('Logout error during deletion:', err);
      req.session.destroy(() => {
        res.clearCookie('connect.sid', { path: '/' });
        return res.json({ success: true, message: 'Account and all data deleted permanently' });
      });
    });
  } catch (error) {
    next(error);
  }
});

export default router;
