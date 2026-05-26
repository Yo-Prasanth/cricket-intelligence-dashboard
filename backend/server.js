require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB, isDbConnected } = require('./config/db');

const matchRoutes = require('./routes/matchRoutes');
const playerRoutes = require('./routes/playerRoutes');
const leaderboardRoutes = require('./routes/leaderboardRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Log incoming requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Register Routes
app.use('/api/matches', matchRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
// Direct mapping for requested endpoints
app.use('/api/points-table', (req, res, next) => {
  req.url = '/points-table'; // Redirect to leaderboard route
  leaderboardRoutes(req, res, next);
});

// Health check and mode status endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    databaseConnected: isDbConnected(),
    mode: isDbConnected() ? 'MongoDB' : 'In-Memory Mock Store Fallback',
    timestamp: new Date()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

// Initialize server
const startServer = async () => {
  // Connect to DB (will fail gracefully to mock store if DB is offline)
  await connectDB();

  app.listen(PORT, () => {
    console.log(`🚀 Cricket Intelligence Server running on port ${PORT}`);
    console.log(`📡 Health Check URL: http://localhost:${PORT}/api/health`);
    console.log(`📦 Data Mode: ${isDbConnected() ? 'MongoDB' : 'In-Memory Fallback'}`);
  });
};

startServer();
