const express = require('express');
const router = express.Router();
const { getMatches, getMatchById, generateSummary } = require('../controllers/matchController');

// Route configurations
router.get('/', getMatches);
router.get('/:id', getMatchById);
router.post('/:id/summary', generateSummary);

module.exports = router;
