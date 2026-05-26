const { playersData, matchesData } = require('../data/mockSource');

// Initialize in-memory arrays copied from our mock source
let mockPlayers = JSON.parse(JSON.stringify(playersData));
let mockMatches = JSON.parse(JSON.stringify(matchesData));

const getPlayers = async () => {
  return mockPlayers;
};

const getPlayerById = async (id) => {
  return mockPlayers.find(p => p._id.toString() === id.toString()) || null;
};

const getMatches = async () => {
  return mockMatches;
};

const getMatchById = async (id) => {
  return mockMatches.find(m => m._id.toString() === id.toString() || m.matchNumber.toString() === id.toString()) || null;
};

const updateMatchSummary = async (id, shortSummary, detailedSummary) => {
  const matchIndex = mockMatches.findIndex(m => m._id.toString() === id.toString() || m.matchNumber.toString() === id.toString());
  if (matchIndex !== -1) {
    mockMatches[matchIndex].aiSummary = {
      short: shortSummary,
      detailed: detailedSummary,
      generatedAt: new Date()
    };
    return mockMatches[matchIndex];
  }
  return null;
};

module.exports = {
  getPlayers,
  getPlayerById,
  getMatches,
  getMatchById,
  updateMatchSummary,
  // Expose raw lists in case we need to reset/re-seed
  mockPlayers,
  mockMatches
};
