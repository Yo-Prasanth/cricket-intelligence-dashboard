const { OpenAI } = require('openai');

// Initialize OpenAI client if API key is provided
let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
}

/**
 * Generates AI summary for a cricket match.
 * Falls back to a rich template-based commentator engine if OpenAI is unavailable.
 */
const generateMatchSummary = async (matchData) => {
  if (openai) {
    try {
      console.log(`🤖 Requesting OpenAI summary for Match #${matchData.matchNumber}...`);
      const prompt = `
You are a legendary, energetic, and highly knowledgeable cricket commentator (like Harsha Bhogle, Ravi Shastri, or Tony Greig).
Analyze the following cricket match data and generate a match summary in JSON format containing two fields:
1. "short": A 2-3 sentence quick summary of the match outcome, key scores, and star players.
2. "detailed": A rich, exciting, color-commentary style paragraph (4-6 sentences) full of cricketing metaphors, energy, describing the match flow, key player contributions, and final moments.

MATCH DATA:
- Match: Match #${matchData.matchNumber} - ${matchData.teamA} vs ${matchData.teamB}
- Venue: ${matchData.venue}
- Toss: ${matchData.toss}
- Status: ${matchData.status}
- Result: ${matchData.result}
- Team A (${matchData.teamA}) Score: ${matchData.teamAScore.runs}/${matchData.teamAScore.wickets} in ${matchData.teamAScore.overs} overs
- Team B (${matchData.teamB}) Score: ${matchData.teamBScore.runs}/${matchData.teamBScore.wickets} in ${matchData.teamBScore.overs} overs
- Top Batsmen (Team A): ${JSON.stringify(matchData.scorecard.battingA)}
- Top Bowlers (Team A): ${JSON.stringify(matchData.scorecard.bowlingA)}
- Top Batsmen (Team B): ${JSON.stringify(matchData.scorecard.battingB)}
- Top Bowlers (Team B): ${JSON.stringify(matchData.scorecard.bowlingB)}
- Key Events Timeline: ${JSON.stringify(matchData.timeline.slice(0, 10))}

Return strictly a JSON object matching this structure:
{
  "short": "...",
  "detailed": "..."
}
`;

      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
      });

      const result = JSON.parse(response.choices[0].message.content);
      return {
        short: result.short,
        detailed: result.detailed
      };
    } catch (error) {
      console.warn(`⚠️ OpenAI API call failed (${error.message}). Falling back to local Commentator Engine.`);
    }
  }

  // Fallback Rule-Based Sports Commentator Engine
  return generateLocalCommentary(matchData);
};

/**
 * Custom Commentator Pattern Engine
 */
function generateLocalCommentary(match) {
  const { teamA, teamB, teamAScore, teamBScore, result, venue, scorecard } = match;

  // Extract top performers
  const allBatting = [...(scorecard.battingA || []), ...(scorecard.battingB || [])];
  const allBowling = [...(scorecard.bowlingA || []), ...(scorecard.bowlingB || [])];

  const topBatsman = allBatting.sort((a, b) => b.runs - a.runs)[0] || { playerName: "the batsmen", runs: 0, balls: 0 };
  const topBowler = allBowling.sort((a, b) => b.wickets - a.wickets || a.runs - b.runs)[0] || { playerName: "the bowlers", wickets: 0, runs: 0 };

  // Identify winner and loser
  let winner = "No one";
  let loser = "No one";
  if (result.includes(teamA)) {
    winner = teamA;
    loser = teamB;
  } else if (result.includes(teamB)) {
    winner = teamB;
    loser = teamA;
  } else {
    winner = "both teams";
  }

  // Generate Short Summary
  let short = "";
  if (match.status === "Live") {
    short = `Live action at ${venue}! ${teamA} posted ${teamAScore.runs}/${teamAScore.wickets}, and ${teamB} is currently at ${teamBScore.runs}/${teamBScore.wickets} in reply. ${topBatsman.playerName} is leading the runs sheet with a gritty knock.`;
  } else if (match.status === "Upcoming") {
    short = `The upcoming clash between powerhouse squads ${teamA} and ${teamB} is set to take place at the historic ${venue}. High-octane drama is expected!`;
  } else {
    short = `In a highly anticipated match at ${venue}, ${winner} claimed a sensational victory over ${loser} by virtue of ${result.replace(winner + ' won by ', '')}. ${topBatsman.playerName} starred with the bat, while ${topBowler.playerName} led the bowling attack.`;
  }

  // Generate Detailed Commentator Style
  let detailed = "";
  if (match.status === "Live") {
    detailed = `Welcome back to the stadium! We are witnessing an absolute nail-biter under the floodlights at ${venue}. ${teamA} took the first lease of the pitch and batted with great discipline to reach ${teamAScore.runs}/${teamAScore.wickets}. Now, in the second innings, ${teamB} is answering back strongly, sitting at ${teamBScore.runs}/${teamBScore.wickets}. Every single delivery is packed with tension. If ${topBatsman.playerName} stays at the crease, we could be in for a spectacular finish. Hold on to your seats, cricket fans!`;
  } else if (match.status === "Upcoming") {
    detailed = `The excitement is building and the crowds are pouring in here at ${venue}! It's a blockbuster matchup on the cards as ${teamA} gears up to face ${teamB}. Both sides boast an array of world-class match-winners, and the captain winning the toss will face a crucial tactical decision. Pitch reports indicate a fair balance between bat and ball, promising an entertaining, high-stakes battle. Live coverage starts soon—don't miss a single ball of this epic encounter!`;
  } else {
    // Commentary style phrases
    const intros = [
      `What a sensational day of cricket we've witnessed here at the beautiful ${venue}!`,
      `An absolute masterclass of high-stakes cricket under the pressure cookers at ${venue}!`,
      `Cricketing drama at its absolute finest! ${winner} has completely outplayed ${loser} in a clash that will be remembered for ages.`
    ];

    const batPhrases = [
      `The defining story of the match was the batsmanship of ${topBatsman.playerName}, who played a breathtaking knock of ${topBatsman.runs} runs off ${topBatsman.balls} deliveries, piercing the gaps with absolute precision.`,
      `${topBatsman.playerName} was the anchor and the aggressor rolled into one, dismantling the opposition bowlers with a spectacular ${topBatsman.runs} off ${topBatsman.balls} balls.`,
      `Batting was a joy to watch as ${topBatsman.playerName} took center stage, smashing ${topBatsman.runs} runs to single-handedly steer the innings.`
    ];

    const bowlPhrases = [
      `On the bowling front, ${topBowler.playerName} was virtually unplayable, picking up ${topBowler.wickets} critical wickets while conceding just ${topBowler.runs} runs to choke the run rate.`,
      `The bowling unit found its hero in ${topBowler.playerName}, who spun/swung a web around the batsmen to finish with match-winning figures of ${topBowler.wickets} for ${topBowler.runs}.`,
      `But let's not forget the bowling excellence of ${topBowler.playerName}, who came on in the crucial overs and delivered a lethal spell of ${topBowler.wickets}/${topBowler.runs} to seal the fate of the game.`
    ];

    const conclusions = [
      `Ultimately, it was ${winner}'s clinical execution in all three departments that earned them this well-deserved victory.`,
      `In the end, ${loser} fell short, leaving their fans heartbroken while ${winner} celebrates a truly comprehensive win!`,
      `With this victory, ${winner} cements their dominance in the league, leaving ${loser} with plenty of questions to answer before their next outing.`
    ];

    // Build the commentary dynamically
    const intro = intros[match.matchNumber % intros.length];
    const bat = topBatsman.runs > 0 ? batPhrases[match.matchNumber % batPhrases.length] : "Both batting lineups found the going tough on a challenging pitch.";
    const bowl = topBowler.wickets > 0 ? bowlPhrases[match.matchNumber % bowlPhrases.length] : "The bowlers operated in partnerships without any single bowler dominating.";
    const conclusion = conclusions[match.matchNumber % conclusions.length];

    detailed = `${intro} ${bat} ${bowl} ${conclusion}`;
  }

  return { short, detailed };
}

module.exports = { generateMatchSummary };
