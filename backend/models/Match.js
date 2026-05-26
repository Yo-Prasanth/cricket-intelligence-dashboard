const mongoose = require('mongoose');

const batsmanScorecardSchema = new mongoose.Schema({
  playerName: { type: String, required: true },
  runs: { type: Number, default: 0 },
  balls: { type: Number, default: 0 },
  fours: { type: Number, default: 0 },
  sixes: { type: Number, default: 0 },
  dismissal: { type: String, default: 'not out' }
});

const bowlerScorecardSchema = new mongoose.Schema({
  playerName: { type: String, required: true },
  overs: { type: Number, default: 0 },
  maidens: { type: Number, default: 0 },
  runs: { type: Number, default: 0 },
  wickets: { type: Number, default: 0 },
  economy: { type: Number, default: 0 }
});

const timelineEventSchema = new mongoose.Schema({
  over: { type: Number, required: true },
  ball: { type: Number, required: true },
  type: {
    type: String,
    enum: ['wicket', 'boundary', 'milestone', 'normal', 'toss'],
    default: 'normal'
  },
  description: { type: String, required: true },
  playerName: { type: String }
});

const matchSchema = new mongoose.Schema({
  matchNumber: {
    type: Number,
    required: true,
    unique: true
  },
  teamA: {
    type: String,
    required: true
  },
  teamB: {
    type: String,
    required: true
  },
  venue: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['Upcoming', 'Live', 'Completed'],
    default: 'Upcoming'
  },
  toss: {
    type: String,
    default: ''
  },
  result: {
    type: String,
    default: ''
  },
  teamAScore: {
    runs: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    overs: { type: Number, default: 0 }
  },
  teamBScore: {
    runs: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    overs: { type: Number, default: 0 }
  },
  scorecard: {
    battingA: [batsmanScorecardSchema],
    bowlingA: [bowlerScorecardSchema], // Bowling figures of Team A in their innings
    battingB: [batsmanScorecardSchema],
    bowlingB: [bowlerScorecardSchema]  // Bowling figures of Team B in their innings
  },
  timeline: [timelineEventSchema],
  aiSummary: {
    short: { type: String, default: '' },
    detailed: { type: String, default: '' },
    generatedAt: { type: Date }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Match', matchSchema);
