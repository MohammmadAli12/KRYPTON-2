require('dotenv').config();
const app  = require('./src/app');
const pool = require('./src/config/db'); // triggers DB connection test

const PORT = parseInt(process.env.PORT) || 5000;

const server = app.listen(PORT, () => {
  console.log('');
  console.log('╔══════════════════════════════════════════╗');
  console.log('║        KryptonIX Backend Server          ║');
  console.log('╠══════════════════════════════════════════╣');
  console.log(`║  🚀  Running on  http://localhost:${PORT}   ║`);
  console.log(`║  🌿  Environment: ${(process.env.NODE_ENV || 'development').padEnd(21)}║`);
  console.log(`║  🌐  Allowed Origin: ${'Dynamic localhost'.padEnd(18)}║`);
  console.log(`║  🔗  Frontend URL: ${'http://localhost:*'.padEnd(20)}║`);
  console.log('╠══════════════════════════════════════════╣');
  console.log('║  Endpoints:                              ║');
  console.log('║  GET  /api/health                        ║');
  console.log('║  POST /api/contact                       ║');
  console.log('║  POST /api/project-request               ║');
  console.log('║  GET  /api/leads                         ║');
  console.log('║  GET  /api/project-requests              ║');
  console.log('╚══════════════════════════════════════════╝');
  console.log('');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n🛑 SIGTERM received — shutting down gracefully...');
  server.close(async () => {
    await pool.end();
    console.log('✅ Server and DB pool closed.');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('\n🛑 SIGINT received — shutting down...');
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
});
