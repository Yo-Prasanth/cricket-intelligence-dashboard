const playersData = [
  {
    _id: "66524310a51c4a001fb1e201",
    name: "Virat Kohli",
    team: "Royal Challengers Bangalore",
    role: "Batsman",
    matchesPlayed: 14,
    runs: 741,
    ballsFaced: 479,
    highScore: 113,
    fifties: 5,
    hundreds: 1,
    wickets: 0,
    ballsBowled: 0,
    runsConceded: 0,
    strikeRate: 154.70,
    economyRate: 99.99,
    average: 52.93
  },
  {
    _id: "66524310a51c4a001fb1e202",
    name: "Rohit Sharma",
    team: "Mumbai Indians",
    role: "Batsman",
    matchesPlayed: 14,
    runs: 417,
    ballsFaced: 278,
    highScore: 105,
    fifties: 3,
    hundreds: 1,
    wickets: 0,
    ballsBowled: 0,
    runsConceded: 0,
    strikeRate: 150.00,
    economyRate: 99.99,
    average: 29.79
  },
  {
    _id: "66524310a51c4a001fb1e203",
    name: "MS Dhoni",
    team: "Chennai Super Kings",
    role: "Wicketkeeper-Batsman",
    matchesPlayed: 14,
    runs: 161,
    ballsFaced: 73,
    highScore: 37,
    fifties: 0,
    hundreds: 0,
    wickets: 0,
    ballsBowled: 0,
    runsConceded: 0,
    strikeRate: 220.55,
    economyRate: 99.99,
    average: 26.83
  },
  {
    _id: "66524310a51c4a001fb1e204",
    name: "Jasprit Bumrah",
    team: "Mumbai Indians",
    role: "Bowler",
    matchesPlayed: 14,
    runs: 25,
    ballsFaced: 18,
    highScore: 12,
    fifties: 0,
    hundreds: 0,
    wickets: 20,
    ballsBowled: 336,
    runsConceded: 363,
    strikeRate: 138.89,
    economyRate: 6.48,
    average: 1.79
  },
  {
    _id: "66524310a51c4a001fb1e205",
    name: "Sunil Narine",
    team: "Kolkata Knight Riders",
    role: "All-Rounder",
    matchesPlayed: 14,
    runs: 488,
    ballsFaced: 270,
    highScore: 109,
    fifties: 3,
    hundreds: 1,
    wickets: 17,
    ballsBowled: 336,
    runsConceded: 375,
    strikeRate: 180.74,
    economyRate: 6.69,
    average: 34.86
  },
  {
    _id: "66524310a51c4a001fb1e206",
    name: "Heinrich Klaasen",
    team: "Sunrisers Hyderabad",
    role: "Wicketkeeper-Batsman",
    matchesPlayed: 14,
    runs: 479,
    ballsFaced: 280,
    highScore: 80,
    fifties: 4,
    hundreds: 0,
    wickets: 0,
    ballsBowled: 0,
    runsConceded: 0,
    strikeRate: 171.07,
    economyRate: 99.99,
    average: 39.92
  },
  {
    _id: "66524310a51c4a001fb1e207",
    name: "Ruturaj Gaikwad",
    team: "Chennai Super Kings",
    role: "Batsman",
    matchesPlayed: 14,
    runs: 583,
    ballsFaced: 412,
    highScore: 108,
    fifties: 4,
    hundreds: 1,
    wickets: 0,
    ballsBowled: 0,
    runsConceded: 0,
    strikeRate: 141.50,
    economyRate: 99.99,
    average: 41.64
  },
  {
    _id: "66524310a51c4a001fb1e208",
    name: "Travis Head",
    team: "Sunrisers Hyderabad",
    role: "Batsman",
    matchesPlayed: 14,
    runs: 567,
    ballsFaced: 296,
    highScore: 102,
    fifties: 4,
    hundreds: 1,
    wickets: 0,
    ballsBowled: 0,
    runsConceded: 0,
    strikeRate: 191.55,
    economyRate: 99.99,
    average: 40.50
  },
  {
    _id: "66524310a51c4a001fb1e209",
    name: "Yuzvendra Chahal",
    team: "Rajasthan Royals",
    role: "Bowler",
    matchesPlayed: 14,
    runs: 10,
    ballsFaced: 15,
    highScore: 5,
    fifties: 0,
    hundreds: 0,
    wickets: 18,
    ballsBowled: 312,
    runsConceded: 440,
    strikeRate: 66.67,
    economyRate: 8.46,
    average: 0.71
  },
  {
    _id: "66524310a51c4a001fb1e210",
    name: "Harshal Patel",
    team: "Punjab Kings",
    role: "Bowler",
    matchesPlayed: 14,
    runs: 62,
    ballsFaced: 40,
    highScore: 18,
    fifties: 0,
    hundreds: 0,
    wickets: 24,
    ballsBowled: 298,
    runsConceded: 432,
    strikeRate: 155.00,
    economyRate: 8.69,
    average: 4.43
  },
  {
    _id: "66524310a51c4a001fb1e211",
    name: "Ravindra Jadeja",
    team: "Chennai Super Kings",
    role: "All-Rounder",
    matchesPlayed: 14,
    runs: 267,
    ballsFaced: 187,
    highScore: 57,
    fifties: 1,
    hundreds: 0,
    wickets: 8,
    ballsBowled: 264,
    runsConceded: 334,
    strikeRate: 142.78,
    economyRate: 7.59,
    average: 19.07
  },
  {
    _id: "66524310a51c4a001fb1e212",
    name: "Andre Russell",
    team: "Kolkata Knight Riders",
    role: "All-Rounder",
    matchesPlayed: 14,
    runs: 222,
    ballsFaced: 120,
    highScore: 64,
    fifties: 1,
    hundreds: 0,
    wickets: 19,
    ballsBowled: 190,
    runsConceded: 275,
    strikeRate: 185.00,
    economyRate: 8.68,
    average: 15.86
  },
  {
    _id: "66524310a51c4a001fb1e213",
    name: "Pat Cummins",
    team: "Sunrisers Hyderabad",
    role: "Bowler",
    matchesPlayed: 14,
    runs: 125,
    ballsFaced: 76,
    highScore: 35,
    fifties: 0,
    hundreds: 0,
    wickets: 18,
    ballsBowled: 324,
    runsConceded: 442,
    strikeRate: 164.47,
    economyRate: 8.19,
    average: 8.93
  },
  {
    _id: "66524310a51c4a001fb1e214",
    name: "Hardik Pandya",
    team: "Mumbai Indians",
    role: "All-Rounder",
    matchesPlayed: 14,
    runs: 216,
    ballsFaced: 151,
    highScore: 46,
    fifties: 0,
    hundreds: 0,
    wickets: 11,
    ballsBowled: 210,
    runsConceded: 341,
    strikeRate: 143.05,
    economyRate: 9.74,
    average: 15.43
  },
  {
    _id: "66524310a51c4a001fb1e215",
    name: "Rishabh Pant",
    team: "Delhi Capitals",
    role: "Wicketkeeper-Batsman",
    matchesPlayed: 13,
    runs: 446,
    ballsFaced: 286,
    highScore: 88,
    fifties: 3,
    hundreds: 0,
    wickets: 0,
    ballsBowled: 0,
    runsConceded: 0,
    strikeRate: 155.94,
    economyRate: 99.99,
    average: 34.31
  }
];

const matchesData = [
  {
    _id: "66524320a51c4a001fb1e301",
    matchNumber: 1,
    teamA: "Chennai Super Kings",
    teamB: "Mumbai Indians",
    venue: "MA Chidambaram Stadium, Chennai",
    date: "2026-05-10T14:00:00.000Z",
    status: "Completed",
    toss: "Mumbai Indians won the toss & elected to field",
    result: "Chennai Super Kings won by 15 runs",
    teamAScore: { runs: 182, wickets: 5, overs: 20 },
    teamBScore: { runs: 167, wickets: 8, overs: 20 },
    scorecard: {
      battingA: [
        { playerName: "Ruturaj Gaikwad", runs: 64, balls: 42, fours: 6, sixes: 2, dismissal: "c Sharma b Bumrah" },
        { playerName: "MS Dhoni", runs: 35, balls: 15, fours: 2, sixes: 3, dismissal: "not out" },
        { playerName: "Ravindra Jadeja", runs: 28, balls: 22, fours: 2, sixes: 0, dismissal: "run out (Pandya)" }
      ],
      bowlingA: [
        { playerName: "Jasprit Bumrah", overs: 4, maidens: 0, runs: 24, wickets: 2, economy: 6.00 },
        { playerName: "Hardik Pandya", overs: 4, maidens: 0, runs: 42, wickets: 1, economy: 10.50 }
      ],
      battingB: [
        { playerName: "Rohit Sharma", runs: 58, balls: 38, fours: 5, sixes: 3, dismissal: "c Dhoni b Jadeja" },
        { playerName: "Hardik Pandya", runs: 22, balls: 16, fours: 2, sixes: 0, dismissal: "c Gaikwad b Jadeja" }
      ],
      bowlingB: [
        { playerName: "Ravindra Jadeja", overs: 4, maidens: 0, runs: 22, wickets: 3, economy: 5.50 }
      ]
    },
    timeline: [
      { over: 0, ball: 1, type: "toss", description: "Mumbai Indians win the toss and elect to bowl first under overcast skies." },
      { over: 4, ball: 2, type: "boundary", description: "Ruturaj Gaikwad slaps Jasprit Bumrah through covers for a majestic FOUR!", playerName: "Ruturaj Gaikwad" },
      { over: 9, ball: 5, type: "milestone", description: "Ruturaj Gaikwad completes a brilliant half-century off 32 balls.", playerName: "Ruturaj Gaikwad" },
      { over: 13, ball: 4, type: "wicket", description: "OUT! Ruturaj Gaikwad is caught by Rohit Sharma at long-off. Bumrah strikes!", playerName: "Ruturaj Gaikwad" },
      { over: 19, ball: 6, type: "boundary", description: "SIX! MS Dhoni dispatches Pandya over cow corner. Classic Dhoni finish!", playerName: "MS Dhoni" },
      { over: 27, ball: 3, type: "wicket", description: "OUT! Rohit Sharma is caught behind by Dhoni off Jadeja's spin. Huge blow for MI!", playerName: "Rohit Sharma" },
      { over: 39, ball: 6, type: "normal", description: "CSK secure a comfortable 15-run win as Jadeja defends the final over successfully." }
    ],
    aiSummary: {
      short: "Chennai Super Kings defeated Mumbai Indians by 15 runs in Chennai. Ruturaj Gaikwad set up the match with 64, while Ravindra Jadeja defended the target with 3 wickets.",
      detailed: "A classic El Clasico match at the Chepauk saw Chennai Super Kings lock horns with Mumbai Indians. Batting first, CSK put up a competitive total of 182/5, heavily anchored by skipper Ruturaj Gaikwad's fluent 64, and polished off with MS Dhoni's rapid 35* in the death overs. In reply, Mumbai Indians' chase stuttered despite Rohit Sharma's quickfire 58. Ravindra Jadeja tore through the middle-order, picking up 3 key wickets for just 22 runs, leaving MI short by 15 runs. A masterful tactical display by CSK under pressure.",
      generatedAt: "2026-05-10T18:30:00.000Z"
    }
  },
  {
    _id: "66524320a51c4a001fb1e302",
    matchNumber: 2,
    teamA: "Royal Challengers Bangalore",
    teamB: "Kolkata Knight Riders",
    venue: "M Chinnaswamy Stadium, Bangalore",
    date: "2026-05-14T14:00:00.000Z",
    status: "Completed",
    toss: "Royal Challengers Bangalore won the toss & elected to bat",
    result: "Royal Challengers Bangalore won by 42 runs",
    teamAScore: { runs: 218, wickets: 3, overs: 20 },
    teamBScore: { runs: 176, wickets: 9, overs: 20 },
    scorecard: {
      battingA: [
        { playerName: "Virat Kohli", runs: 113, balls: 62, fours: 12, sixes: 4, dismissal: "not out" },
        { playerName: "Glenn Maxwell", runs: 45, balls: 20, fours: 3, sixes: 4, dismissal: "c Narine b Russell" }
      ],
      bowlingA: [
        { playerName: "Sunil Narine", overs: 4, maidens: 0, runs: 28, wickets: 0, economy: 7.00 },
        { playerName: "Andre Russell", overs: 4, maidens: 0, runs: 48, wickets: 2, economy: 12.00 }
      ],
      battingB: [
        { playerName: "Sunil Narine", runs: 48, balls: 24, fours: 5, sixes: 3, dismissal: "c Kohli b Maxwell" },
        { playerName: "Andre Russell", runs: 35, balls: 18, fours: 2, sixes: 3, dismissal: "b Maxwell" }
      ],
      bowlingB: [
        { playerName: "Glenn Maxwell", overs: 3, maidens: 0, runs: 24, wickets: 2, economy: 8.00 }
      ]
    },
    timeline: [
      { over: 0, ball: 1, type: "toss", description: "Royal Challengers Bangalore win the toss and elect to bat on a batting paradise." },
      { over: 9, ball: 4, type: "boundary", description: "SIX! Virat Kohli steps down the track and lofts Narine over long-on.", playerName: "Virat Kohli" },
      { over: 18, ball: 2, type: "milestone", description: "CENTURY! Virat Kohli hits a single and punches the air as he reaches his 100 off 54 balls!", playerName: "Virat Kohli" },
      { over: 23, ball: 5, type: "boundary", description: "FOUR! Narine goes ballistic in the powerplay, scoring 48 in no time.", playerName: "Sunil Narine" },
      { over: 31, ball: 2, type: "wicket", description: "OUT! Andre Russell is clean bowled by Maxwell attempting a wild heave.", playerName: "Andre Russell" }
    ],
    aiSummary: {
      short: "Royal Challengers Bangalore cruised to a 42-run victory against KKR, fueled by Virat Kohli's majestic unbeaten 113. KKR's chase ended at 176/9.",
      detailed: "An absolute run-fest at the Chinnaswamy Stadium. Royal Challengers Bangalore batted first and piled up a massive 218/3 on the board. The legendary Virat Kohli was the architect of the innings, striking a jaw-dropping 113* off just 62 balls. Glenn Maxwell provided the explosive support with a quickfire 45. Kolkata Knight Riders put up an aggressive chase early on with Sunil Narine firing 48, but the target proved too steep. Glenn Maxwell did double duty, picking up 2 crucial wickets to wrap up KKR for 176, handing RCB a convincing 42-run win.",
      generatedAt: "2026-05-14T18:15:00.000Z"
    }
  },
  {
    _id: "66524320a51c4a001fb1e303",
    matchNumber: 3,
    teamA: "Sunrisers Hyderabad",
    teamB: "Delhi Capitals",
    venue: "Rajiv Gandhi International Stadium, Hyderabad",
    date: "2026-05-18T14:00:00.000Z",
    status: "Completed",
    toss: "Sunrisers Hyderabad won the toss & elected to bat",
    result: "Sunrisers Hyderabad won by 6 wickets",
    teamAScore: { runs: 165, wickets: 10, overs: 19.4 },
    teamBScore: { runs: 168, wickets: 4, overs: 18.2 },
    scorecard: {
      battingA: [
        { playerName: "Travis Head", runs: 52, balls: 24, fours: 7, sixes: 3, dismissal: "c Pant b Shami" },
        { playerName: "Heinrich Klaasen", runs: 30, balls: 18, fours: 1, sixes: 2, dismissal: "b Patel" }
      ],
      bowlingA: [
        { playerName: "Pat Cummins", overs: 4, maidens: 0, runs: 34, wickets: 1, economy: 8.50 }
      ],
      battingB: [
        { playerName: "Rishabh Pant", runs: 72, balls: 40, fours: 6, sixes: 4, dismissal: "not out" }
      ],
      bowlingB: [
        { playerName: "Harshal Patel", overs: 4, maidens: 0, runs: 28, wickets: 3, economy: 7.00 }
      ]
    },
    timeline: [
      { over: 0, ball: 1, type: "toss", description: "SRH win the toss and elect to bat first on a dry pitch." },
      { over: 3, ball: 4, type: "milestone", description: "Travis Head reaches a fiery 50 in just 22 deliveries.", playerName: "Travis Head" },
      { over: 19, ball: 4, type: "wicket", description: "OUT! Harshal Patel cleans up the tail. SRH bowled out for 165.", playerName: "Pat Cummins" }
    ],
    aiSummary: {
      short: "Delhi Capitals chased down 165 to beat Sunrisers Hyderabad by 6 wickets. Rishabh Pant led the chase with a stellar unbeaten 72.",
      detailed: "A highly tactical match in Hyderabad. Sunrisers Hyderabad started explosively thanks to Travis Head's 52, but a disciplined bowling display led by Harshal Patel (3 wickets) triggered a collapse, bowling SRH out for 165 in 19.4 overs. In reply, Delhi Capitals lost early wickets, but captain Rishabh Pant stood like a rock, carving out a magnificent 72* off 40 balls to comfortably guide DC to a 6-wicket victory with 10 balls to spare.",
      generatedAt: "2026-05-18T18:25:00.000Z"
    }
  },
  {
    _id: "66524320a51c4a001fb1e304",
    matchNumber: 4,
    teamA: "Mumbai Indians",
    teamB: "Royal Challengers Bangalore",
    venue: "Wankhede Stadium, Mumbai",
    date: "2026-05-25T14:00:00.000Z",
    status: "Live",
    toss: "Royal Challengers Bangalore won the toss & elected to bowl",
    result: "Match in progress...",
    teamAScore: { runs: 195, wickets: 6, overs: 20 },
    teamBScore: { runs: 161, wickets: 4, overs: 16.4 },
    scorecard: {
      battingA: [
        { playerName: "Rohit Sharma", runs: 75, balls: 45, fours: 8, sixes: 4, dismissal: "c Kohli b Maxwell" },
        { playerName: "Hardik Pandya", runs: 42, balls: 22, fours: 3, sixes: 3, dismissal: "not out" }
      ],
      bowlingA: [
        { playerName: "Jasprit Bumrah", overs: 3, maidens: 0, runs: 18, wickets: 2, economy: 6.00 }
      ],
      battingB: [
        { playerName: "Virat Kohli", runs: 85, balls: 49, fours: 9, sixes: 3, dismissal: "not out" },
        { playerName: "Glenn Maxwell", runs: 12, balls: 8, fours: 1, sixes: 1, dismissal: "c Pandya b Bumrah" }
      ],
      bowlingB: [
        { playerName: "Glenn Maxwell", overs: 4, maidens: 0, runs: 36, wickets: 2, economy: 9.00 }
      ]
    },
    timeline: [
      { over: 0, ball: 1, type: "toss", description: "Royal Challengers Bangalore win the toss and choose to bowl first under Wankhede lights." },
      { over: 8, ball: 4, type: "milestone", description: "Rohit Sharma brings up his half-century in front of a roaring home crowd.", playerName: "Rohit Sharma" },
      { over: 19, ball: 6, type: "boundary", description: "SIX! Hardik Pandya smashes Boult into the second tier to finish the innings at 195/6.", playerName: "Hardik Pandya" },
      { over: 25, ball: 2, type: "boundary", description: "FOUR! Virat Kohli plays a classic cover drive off Bumrah to start RCB's reply in style.", playerName: "Virat Kohli" },
      { over: 34, ball: 5, type: "wicket", description: "OUT! Bumrah gets Maxwell! Maxwell tries to pull but top edges, caught by Pandya.", playerName: "Glenn Maxwell" },
      { over: 36, ball: 4, type: "milestone", description: "Virat Kohli matches the pressure with a brilliant 50 off 32 balls.", playerName: "Virat Kohli" }
    ],
    aiSummary: {
      short: "",
      detailed: ""
    }
  },
  {
    _id: "66524320a51c4a001fb1e305",
    matchNumber: 5,
    teamA: "Chennai Super Kings",
    teamB: "Kolkata Knight Riders",
    venue: "MA Chidambaram Stadium, Chennai",
    date: "2026-05-27T14:30:00.000Z",
    status: "Upcoming",
    toss: "Toss at 14:00 local time",
    result: "Upcoming Match",
    teamAScore: { runs: 0, wickets: 0, overs: 0 },
    teamBScore: { runs: 0, wickets: 0, overs: 0 },
    scorecard: {
      battingA: [],
      bowlingA: [],
      battingB: [],
      bowlingB: []
    },
    timeline: [
      { over: 0, ball: 0, type: "normal", description: "Teams are warming up. Play starts tomorrow." }
    ],
    aiSummary: {
      short: "",
      detailed: ""
    }
  }
];

module.exports = { playersData, matchesData };
