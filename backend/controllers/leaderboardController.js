const Player = require('../models/Player');
const Match = require('../models/Match');
const { isDbConnected } = require('../config/db');
const mockStore = require('../config/mockStore');

// Helper to convert cricket overs notation (e.g., 19.4) to balls
function oversToBalls(overs) {
  const fullOvers = Math.floor(overs);
  const balls = Math.round((overs - fullOvers) * 10);
  return (fullOvers * 6) + balls;
}

// GET /api/leaderboard/orange-cap
const getOrangeCap = async (req, res) => {
  try {
    let players = [];
    if (isDbConnected()) {
      players = await Player.find().sort({ runs: -1 }).limit(15);
    } else {
      players = await mockStore.getPlayers();
      players = [...players].sort((a, b) => b.runs - a.runs).slice(0, 15);
    }
    return res.status(200).json(players);
  } catch (error) {
    return res.status(500).json({ message: `Error fetching Orange Cap leaderboard: ${error.message}` });
  }
};

// GET /api/leaderboard/purple-cap
const getPurpleCap = async (req, res) => {
  try {
    let players = [];
    if (isDbConnected()) {
      players = await Player.find().sort({ wickets: -1 }).limit(15);
    } else {
      players = await mockStore.getPlayers();
      players = [...players].sort((a, b) => b.wickets - a.wickets).slice(0, 15);
    }
    return res.status(200).json(players);
  } catch (error) {
    return res.status(500).json({ message: `Error fetching Purple Cap leaderboard: ${error.message}` });
  }
};

// GET /api/leaderboard/economy-rate
const getEconomyRate = async (req, res) => {
  try {
    let players = [];
    if (isDbConnected()) {
      // Filter bowlers with at least 4 overs bowled (24 balls)
      players = await Player.find({ ballsBowled: { $gte: 24 } })
        .sort({ economyRate: 1 })
        .limit(15);
    } else {
      players = await mockStore.getPlayers();
      players = players.filter(p => p.ballsBowled >= 24);
      players = [...players].sort((a, b) => a.economyRate - b.economyRate).slice(0, 15);
    }
    return res.status(200).json(players);
  } catch (error) {
    return res.status(500).json({ message: `Error fetching Economy Rate leaderboard: ${error.message}` });
  }
};

// GET /api/points-table
const getPointsTable = async (req, res) => {
  try {
    let matches = [];
    let players = [];

    if (isDbConnected()) {
      matches = await Match.find({ status: 'Completed' });
      players = await Player.find();
    } else {
      matches = (await mockStore.getMatches()).filter(m => m.status === 'Completed');
      players = await mockStore.getPlayers();
    }

    // Extract unique teams
    const teamsSet = new Set();
    players.forEach(p => {
      if (p.team) teamsSet.add(p.team);
    });
    matches.forEach(m => {
      teamsSet.add(m.teamA);
      teamsSet.add(m.teamB);
    });

    const teams = Array.from(teamsSet);

    // Initialize standings map
    const standings = {};
    teams.forEach(team => {
      standings[team] = {
        teamName: team,
        played: 0,
        won: 0,
        lost: 0,
        tied: 0,
        points: 0,
        runsScored: 0,
        ballsFaced: 0,
        runsConceded: 0,
        ballsBowled: 0,
        form: []
      };
    });

    // Process matches
    matches.forEach(match => {
      const { teamA, teamB, teamAScore, teamBScore, result } = match;

      if (!standings[teamA] || !standings[teamB]) return;

      standings[teamA].played += 1;
      standings[teamB].played += 1;

      // Handle standard wins/losses
      let winner = '';
      let loser = '';

      if (result.includes(teamA)) {
        winner = teamA;
        loser = teamB;
      } else if (result.includes(teamB)) {
        winner = teamB;
        loser = teamA;
      }

      if (winner && loser) {
        standings[winner].won += 1;
        standings[winner].points += 2;
        standings[winner].form.push('W');

        standings[loser].lost += 1;
        standings[loser].form.push('L');
      } else {
        // Tied or no result
        standings[teamA].tied += 1;
        standings[teamA].points += 1;
        standings[teamA].form.push('D');

        standings[teamB].tied += 1;
        standings[teamB].points += 1;
        standings[teamB].form.push('D');
      }

      // Net Run Rate Calculation logic
      // Under standard NRR rules, if a team is bowled out, they are considered to have faced their full overs quota (e.g. 20 overs)
      const teamABallsFaced = teamAScore.wickets === 10 ? 120 : oversToBalls(teamAScore.overs);
      const teamBBallsFaced = teamBScore.wickets === 10 ? 120 : oversToBalls(teamBScore.overs);

      // Overs bowled = opposition balls faced
      const teamABallsBowled = teamBBallsFaced;
      const teamBBallsBowled = teamABallsFaced;

      standings[teamA].runsScored += teamAScore.runs;
      standings[teamA].ballsFaced += teamABallsFaced;
      standings[teamA].runsConceded += teamBScore.runs;
      standings[teamA].ballsBowled += teamABallsBowled;

      standings[teamB].runsScored += teamBScore.runs;
      standings[teamB].ballsFaced += teamBBallsFaced;
      standings[teamB].runsConceded += teamAScore.runs;
      standings[teamB].ballsBowled += teamABallsBowled;
    });

    // Calculate Net Run Rate and format output list
    const standingsList = Object.values(standings).map(team => {
      let nrr = 0.0;
      if (team.ballsFaced > 0 && team.ballsBowled > 0) {
        const runRateScored = team.runsScored / (team.ballsFaced / 6);
        const runRateConceded = team.runsConceded / (team.ballsBowled / 6);
        nrr = parseFloat((runRateScored - runRateConceded).toFixed(3));
      }

      // Limit form history to last 5 matches
      const recentForm = team.form.slice(-5);

      return {
        teamName: team.teamName,
        played: team.played,
        won: team.won,
        lost: team.lost,
        tied: team.tied,
        points: team.points,
        nrr: nrr,
        form: recentForm
      };
    });

    // Sort standings by: Points (desc), NRR (desc), Wins (desc), Team Name (asc)
    standingsList.sort((a, b) => {
      if (b.points !== a.points) {
        return b.points - a.points;
      }
      if (b.nrr !== a.nrr) {
        return b.nrr - a.nrr;
      }
      return b.won - a.won;
    });

    return res.status(200).json(standingsList);
  } catch (error) {
    return res.status(500).json({ message: `Error calculating points table: ${error.message}` });
  }
};

module.exports = {
  getOrangeCap,
  getPurpleCap,
  getEconomyRate,
  getPointsTable
};
