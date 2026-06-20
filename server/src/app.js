const express = require('express');
const cors    = require('cors');
const helmet  = require('helmet');
require('dotenv').config();

const { apiLimiter }     = require('./middleware/rateLimiter');
const contactRoutes      = require('./routes/contact.routes');
const projectRoutes      = require('./routes/project.routes');

const app = express();

// ─── Security Headers ──────────────────────────────────────────
app.use(helmet());

// ─── CORS ──────────────────────────────────────────────────────
const allowedOrigins = (process.env.FRONTEND_ORIGINS || '')
  .split(',')
  .map(o => o.trim())
  .filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. curl, Postman, same-origin)
    if (!origin) {
      return callback(null, true);
    }
    
    // Dynamic Validation: Allow any localhost or 127.0.0.1 port during development
    if (
      origin.startsWith('http://localhost:') || 
      origin.startsWith('https://localhost:') || 
      origin.startsWith('http://127.0.0.1:') || 
      origin.startsWith('https://127.0.0.1:')
    ) {
      return callback(null, true);
    }

    // Check explicit whitelist for production domains
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    callback(new Error(`CORS: Origin ${origin} is not allowed.`));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

// ─── Body Parsing ──────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// ─── Trust proxy (needed for correct IP behind load balancer) ──
app.set('trust proxy', 1);

// ─── Global Rate Limit ─────────────────────────────────────────
app.use('/api', apiLimiter);

// ─── Health Check ──────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'KryptonIX API is running.',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || 'development',
  });
});

// ─── Routes ────────────────────────────────────────────────────
app.use('/api/contact',         contactRoutes);
app.use('/api/project-request', projectRoutes);

// Convenience alias: GET /api/leads → handled by contactRoutes
// GET /api/project-requests → handled by projectRoutes at /all
app.get('/api/leads',            (req, res) => res.redirect('/api/contact/leads'));
app.get('/api/project-requests', (req, res) => res.redirect('/api/project-request/all'));

// ─── 404 Handler ───────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found.` });
});

// ─── Global Error Handler ──────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('🔥 Unhandled error:', err.message);
  res.status(err.status || 500).json({
    success: false,
    message: process.env.NODE_ENV === 'production'
      ? 'An unexpected error occurred.'
      : err.message,
  });
});

module.exports = app;
