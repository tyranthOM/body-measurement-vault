import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { User } from '../models/User.js';

export function configurePassport() {
  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findById(id).select('-__v');
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  });

  const clientID = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const callbackURL = process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5000/auth/google/callback';

  if (!clientID || !clientSecret) {
    console.warn('⚠️ Google OAuth credentials missing. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env');
    return;
  }

  passport.use(
    new GoogleStrategy(
      {
        clientID,
        clientSecret,
        callbackURL,
        proxy: true
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          const email = profile.emails && profile.emails[0]?.value;
          if (!email) {
            return done(new Error('No email found in Google profile'), null);
          }

          let user = await User.findOne({ googleId: profile.id });

          if (!user) {
            // Check if user with same email exists
            user = await User.findOne({ email });
            if (user) {
              user.googleId = profile.id;
              if (profile.photos?.[0]?.value) {
                user.profilePicture = profile.photos[0].value;
              }
              await user.save();
            } else {
              user = await User.create({
                googleId: profile.id,
                email,
                name: profile.displayName || email.split('@')[0],
                profilePicture: profile.photos?.[0]?.value || '',
                preferredUnit: 'cm'
              });
            }
          } else {
            // Update photo if changed
            if (profile.photos?.[0]?.value && user.profilePicture !== profile.photos[0].value) {
              user.profilePicture = profile.photos[0].value;
              await user.save();
            }
          }

          return done(null, user);
        } catch (error) {
          return done(error, null);
        }
      }
    )
  );
}
