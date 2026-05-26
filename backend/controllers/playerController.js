const Player = require('../models/Player');
const { isDbConnected } = require('../config/db');
const mockStore = require('../config/mockStore');

// Get all players (with filtering options)
const getPlayers = async (req, res) => {
  try {
    const { team, role, search } = req.query;
    let players = [];

    if (isDbConnected()) {
      let filter = {};
      if (team) filter.team = team;
      if (role) filter.role = role;
      if (search) filter.name = { $regex: search, $options: 'i' };

      players = await Player.find(filter).sort({ runs: -1 });
    } else {
      players = await mockStore.getPlayers();
      
      // Apply mock memory filters
      if (team) {
        players = players.filter(p => p.team.toLowerCase() === team.toLowerCase());
      }
      if (role) {
        players = players.filter(p => p.role.toLowerCase() === role.toLowerCase());
      }
      if (search) {
        players = players.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
      }
      
      // Default sort by runs descending
      players.sort((a, b) => b.runs - a.runs);
    }

    return res.status(200).json(players);
  } catch (error) {
    return res.status(500).json({ message: `Error fetching players: ${error.message}` });
  }
};

module.exports = {
  getPlayers
};
