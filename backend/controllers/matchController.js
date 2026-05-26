const Match = require('../models/Match');
const { isDbConnected } = require('../config/db');
const mockStore = require('../config/mockStore');
const { generateMatchSummary } = require('../services/aiService');

// Get all matches
const getMatches = async (req, res) => {
  try {
    if (isDbConnected()) {
      const matches = await Match.find().sort({ matchNumber: 1 });
      return res.status(200).json(matches);
    } else {
      const matches = await mockStore.getMatches();
      return res.status(200).json(matches);
    }
  } catch (error) {
    return res.status(500).json({ message: `Error fetching matches: ${error.message}` });
  }
};

// Get match by ID or match number
const getMatchById = async (req, res) => {
  const { id } = req.params;
  try {
    if (isDbConnected()) {
      // Check if it's a numeric match number or ObjectId
      let match;
      if (!isNaN(id)) {
        match = await Match.findOne({ matchNumber: parseInt(id) });
      } else {
        match = await Match.findById(id);
      }
      
      if (!match) {
        return res.status(404).json({ message: 'Match not found' });
      }
      return res.status(200).json(match);
    } else {
      const match = await mockStore.getMatchById(id);
      if (!match) {
        return res.status(404).json({ message: 'Match not found' });
      }
      return res.status(200).json(match);
    }
  } catch (error) {
    return res.status(500).json({ message: `Error fetching match details: ${error.message}` });
  }
};

// Generate AI summary for a match
const generateSummary = async (req, res) => {
  const { id } = req.params;
  try {
    let match;
    if (isDbConnected()) {
      if (!isNaN(id)) {
        match = await Match.findOne({ matchNumber: parseInt(id) });
      } else {
        match = await Match.findById(id);
      }
    } else {
      match = await mockStore.getMatchById(id);
    }

    if (!match) {
      return res.status(404).json({ message: 'Match not found to generate summary for' });
    }

    // Call the AI Service
    const summary = await generateMatchSummary(match);

    // Save summary back to match
    if (isDbConnected()) {
      match.aiSummary = {
        short: summary.short,
        detailed: summary.detailed,
        generatedAt: new Date()
      };
      await match.save();
    } else {
      await mockStore.updateMatchSummary(id, summary.short, summary.detailed);
    }

    return res.status(200).json({
      message: 'AI Summary generated successfully',
      aiSummary: match.aiSummary
    });
  } catch (error) {
    return res.status(500).json({ message: `Error generating AI summary: ${error.message}` });
  }
};

module.exports = {
  getMatches,
  getMatchById,
  generateSummary
};
