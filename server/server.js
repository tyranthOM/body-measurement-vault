import express from 'express';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import passport from 'passport';
import cors from 'cors';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';

import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { configurePassport } from './config/passport.js';
import authRoutes from './routes/authRoutes.js';
import measurementRoutes from './routes/measurementRoutes.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const rawClientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
const CLIENT_URL = rawClientUrl.replace(/\/+$/, '');
const isProduction = process.env.NODE_ENV === 'production' || !!process.env.RENDER;

// Connect MongoDB
connectDB();

// Trust reverse proxy (Render, Cloudflare, Heroku) so secure cookies work properly
app.set('trust proxy', 1);

// CORS setup: allow both exact origin and with/without trailing slash for safety
const allowedOrigins = [
  CLIENT_URL,
  `${CLIENT_URL}/`,
  'http://localhost:5173',
  'https://measure-vault.vercel.app'
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes(origin.replace(/\/+$/, ''))) {
        callback(null, true);
      } else {
        callback(null, true); // fallback allow for OAuth redirects
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
  })
);

// Body Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate Limiting
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later.' }
});
app.use('/api', generalLimiter);

// Session Store Setup
const sessionConfig = {
  secret: process.env.SESSION_SECRET || 'dev_secret_vault_body_measurement_key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax'
  }
};

if (process.env.MONGODB_URI) {
  sessionConfig.store = MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    collectionName: 'sessions',
    ttl: 60 * 60 * 24 * 7
  });
}

app.use(session(sessionConfig));

// Passport
configurePassport();
app.use(passport.initialize());
app.use(passport.session());

// Mount Routes
app.use('/auth', authRoutes);
app.use('/api/measurements', measurementRoutes);
app.use('/api/user', userRoutes);

// Health check endpoint with database status
app.get('/api/health', (req, res) => {
  // readyState 1 means connected
  const isConnected = mongoose.connection.readyState === 1;

  if (isConnected) {
    return res.status(200).json({
      status: 'ok',
      database: 'connected'
    });
  }

  return res.status(503).json({
    status: 'error',
    database: 'disconnected'
  });
});

// General server health check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || 'development'
  });
});

// Centralized error handling
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Body Measurement Vault API running on port ${PORT}`);

  // Auto-ping bot to prevent Render free-tier instance from sleeping (spins down after 15 mins of inactivity)
  const renderExternalUrl = process.env.RENDER_EXTERNAL_URL || (isProduction ? 'https://body-measurement-vault.onrender.com' : null);
  if (renderExternalUrl) {
    const PING_INTERVAL = 14 * 60 * 1000; // Ping every 14 minutes
    console.log(`📡 Auto-ping keeper initialized for: ${renderExternalUrl} (every 14 mins)`);
    
    setInterval(async () => {
      try {
        const pingUrl = `${renderExternalUrl.replace(/\/+$/, '')}/health`;
        const response = await fetch(pingUrl);
        if (response.ok) {
          console.log(`[Keeper Ping] ${new Date().toISOString()} - Ping sent to ${pingUrl}: status ${response.status}`);
        } else {
          console.warn(`[Keeper Ping] ${new Date().toISOString()} - Ping returned status: ${response.status}`);
        }
      } catch (err) {
        console.error(`[Keeper Ping Error] Failed to ping server: ${err.message}`);
      }
    }, PING_INTERVAL);
  }
});

export default app;
