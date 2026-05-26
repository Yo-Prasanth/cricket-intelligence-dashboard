const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  team: {
    type: String,
    required: true,
    trim: true
  },
  role: {
    type: String,
    enum: ['Batsman', 'Bowler', 'All-Rounder', 'Wicketkeeper-Batsman'],
    required: true
  },
  matchesPlayed: {
    type: Number,
    default: 0
  },
  runs: {
    type: Number,
    default: 0
  },
  ballsFaced: {
    type: Number,
    default: 0
  },
  highScore: {
    type: Number,
    default: 0
  },
  fifties: {
    type: Number,
    default: 0
  },
  hundreds: {
    type: Number,
    default: 0
  },
  wickets: {
    type: Number,
    default: 0
  },
  ballsBowled: {
    type: Number,
    default: 0
  },
  runsConceded: {
    type: Number,
    default: 0
  },
  // Pre-calculated stats for easy sorting/indexing
  strikeRate: {
    type: Number,
    default: 0
  },
  economyRate: {
    type: Number,
    default: 999 // High default for bowlers who haven't bowled
  },
  average: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Calculate statistics automatically before saving
playerSchema.pre('save', function(next) {
  // Batting calculations
  if (this.ballsFaced > 0) {
    this.strikeRate = parseFloat(((this.runs / this.ballsFaced) * 100).toFixed(2));
  } else {
    this.strikeRate = 0;
  }

  if (this.matchesPlayed > 0) {
    this.average = parseFloat((this.runs / this.matchesPlayed).toFixed(2));
  } else {
    this.average = 0;
  }

  // Bowling calculations
  if (this.ballsBowled > 0) {
    const overs = this.ballsBowled / 6;
    this.economyRate = parseFloat((this.runsConceded / overs).toFixed(2));
  } else {
    this.economyRate = 99.99; // Placeholder for non-bowlers
  }

  next();
});

module.exports = mongoose.model('Player', playerSchema);
