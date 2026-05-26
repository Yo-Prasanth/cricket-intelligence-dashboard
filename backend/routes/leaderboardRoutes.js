const express = require('express');
const router = express.Router();
const {
  getOrangeCap,
  getPurpleCap,
  getEconomyRate,
  getPointsTable
} = require('../controllers/leaderboardController');

// Route configurations
router.get('/orange-cap', getOrangeCap);
router.get('/purple-cap', getPurpleCap);
router.get('/economy-rate', getEconomyRate);
router.get('/points-table', getPointsTable);

module.exports = router;
