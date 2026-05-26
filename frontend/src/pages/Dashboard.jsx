import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../services/api';
import { 
  Tv, 
  ChevronRight, 
  TrendingUp, 
  Award, 
  Trophy, 
  CalendarDays 
} from 'lucide-react';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [summaryData, setSummaryData] = useState({
    totalMatches: 0,
    orangeLeader: null,
    purpleLeader: null,
    liveMatch: null,
    recentMatches: [],
    pointsPreview: []
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [matches, players, orange, purple, standings] = await Promise.all([
          apiService.getMatches(),
          apiService.getPlayers(),
          apiService.getOrangeCap(),
          apiService.getPurpleCap(),
          apiService.getPointsTable()
        ]);

        const completedMatchesCount = matches.filter(m => m.status === 'Completed').length;
        const live = matches.find(m => m.status === 'Live');
        const recent = matches.filter(m => m.status === 'Completed').slice(-3);

        setSummaryData({
          totalMatches: matches.length,
          orangeLeader: orange[0] || null,
          purpleLeader: purple[0] || null,
          liveMatch: live || null,
          recentMatches: recent,
          pointsPreview: standings.slice(0, 4) // Top 4 teams (playoffs spots)
        });
      } catch (error) {
        console.error('Error fetching dashboard statistics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-cyan"></div>
      </div>
    );
  }

  const { totalMatches, orangeLeader, purpleLeader, liveMatch, recentMatches, pointsPreview } = summaryData;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-brand-card to-slate-900 p-8 rounded-2xl border border-slate-800 flex justify-between items-center relative overflow-hidden shadow-glass">
        <div className="absolute right-0 top-0 w-64 h-64 bg-brand-cyan/5 rounded-full filter blur-3xl pointer-events-none"></div>
        <div className="space-y-2 relative z-10">
          <span className="px-3 py-1 text-[10px] tracking-wider uppercase bg-brand-cyan/10 border border-brand-cyan/20 rounded-full font-bold text-brand-cyan text-glow-cyan">
            IPL 2026 Analytics
          </span>
          <h2 className="text-3xl font-extrabold text-white">Tournament Overview</h2>
          <p className="text-slate-400 max-w-xl text-sm">
            Welcome to CricketIntel. Track scorecards, explore detailed player statistics, generate AI match commentaries, and analyze standings.
          </p>
        </div>
        <div className="hidden lg:flex space-x-3">
          <Link to="/matches" className="px-5 py-2.5 bg-brand-cyan text-brand-dark rounded-xl font-bold hover:shadow-cyan-glow transition-all duration-200 text-sm">
            View Live Match
          </Link>
          <Link to="/analytics" className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold border border-slate-700 transition-colors text-sm">
            Analytics Charts
          </Link>
        </div>
      </div>

      {/* Grid of Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Matches Played */}
        <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Tournament Games</p>
            <h3 className="text-4xl font-extrabold text-white">{totalMatches}</h3>
            <p className="text-[11px] text-slate-400">Total matches scheduled</p>
          </div>
          <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/50">
            <CalendarDays className="w-6 text-brand-cyan" />
          </div>
        </div>

        {/* Orange Cap Leader */}
        <div className="glass-card p-6 rounded-2xl flex items-center justify-between border-l-4 border-l-brand-orange shadow-orange-glow">
          <div className="space-y-2">
            <p className="text-xs text-brand-orange uppercase font-bold tracking-wider flex items-center gap-1">
              <Award className="w-3.5 h-3.5" /> Orange Cap Leader
            </p>
            <h3 className="text-2xl font-extrabold text-white">
              {orangeLeader ? orangeLeader.name : 'N/A'}
            </h3>
            <p className="text-[11px] text-slate-400">
              {orangeLeader ? `${orangeLeader.runs} Runs (${orangeLeader.team})` : '0 Runs'}
            </p>
          </div>
          <div className="bg-brand-orange/10 p-4 rounded-xl border border-brand-orange/20">
            <TrendingUp className="w-6 text-brand-orange" />
          </div>
        </div>

        {/* Purple Cap Leader */}
        <div className="glass-card p-6 rounded-2xl flex items-center justify-between border-l-4 border-l-brand-purple shadow-purple-glow">
          <div className="space-y-2">
            <p className="text-xs text-brand-purple uppercase font-bold tracking-wider flex items-center gap-1">
              <Award className="w-3.5 h-3.5" /> Purple Cap Leader
            </p>
            <h3 className="text-2xl font-extrabold text-white">
              {purpleLeader ? purpleLeader.name : 'N/A'}
            </h3>
            <p className="text-[11px] text-slate-400">
              {purpleLeader ? `${purpleLeader.wickets} Wickets (${purpleLeader.team})` : '0 Wickets'}
            </p>
          </div>
          <div className="bg-brand-purple/10 p-4 rounded-xl border border-brand-purple/20">
            <TrendingUp className="w-6 text-brand-purple" />
          </div>
        </div>
      </div>

      {/* Main Section Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Columns - Live Match and Recent Matches */}
        <div className="xl:col-span-2 space-y-6">
          {/* Live Match Widget */}
          <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-brand-cyan/20">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 bg-brand-rose rounded-full animate-blink"></span>
                <span className="text-xs font-bold text-brand-rose uppercase tracking-wider">Live Encounter</span>
              </div>
              {liveMatch && (
                <span className="text-xs text-slate-400 font-semibold">{liveMatch.venue}</span>
              )}
            </div>

            {liveMatch ? (
              <div className="space-y-6">
                <div className="flex justify-between items-center px-4">
                  {/* Team A */}
                  <div className="text-center space-y-1">
                    <h4 className="font-extrabold text-lg text-white">{liveMatch.teamA}</h4>
                    <p className="text-2xl font-extrabold text-brand-cyan">
                      {liveMatch.teamAScore.runs}/{liveMatch.teamAScore.wickets}
                    </p>
                    <p className="text-xs text-slate-400">({liveMatch.teamAScore.overs} ov)</p>
                  </div>

                  {/* VS */}
                  <div className="text-xs font-bold uppercase text-slate-500 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full">
                    VS
                  </div>

                  {/* Team B */}
                  <div className="text-center space-y-1">
                    <h4 className="font-extrabold text-lg text-white">{liveMatch.teamB}</h4>
                    <p className="text-2xl font-extrabold text-brand-cyan">
                      {liveMatch.teamBScore.runs}/{liveMatch.teamBScore.wickets}
                    </p>
                    <p className="text-xs text-slate-400">({liveMatch.teamBScore.overs} ov)</p>
                  </div>
                </div>

                {/* Toss and Status */}
                <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 text-center">
                  <p className="text-xs text-brand-cyan font-medium">{liveMatch.toss}</p>
                  <p className="text-xs text-slate-400 mt-1">{liveMatch.result}</p>
                </div>

                {/* Last Event */}
                {liveMatch.timeline && liveMatch.timeline.length > 0 && (
                  <div className="p-4 bg-brand-panel/40 rounded-xl border border-slate-700/30 flex items-start space-x-3">
                    <div className="bg-brand-cyan/10 p-1.5 rounded-lg">
                      <Tv className="w-4 h-4 text-brand-cyan" />
                    </div>
                    <div className="space-y-1 flex-1">
                      <span className="text-[10px] text-brand-cyan font-bold uppercase tracking-wider">Latest Action Event</span>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        {liveMatch.timeline[liveMatch.timeline.length - 1].description}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <Link 
                    to={`/matches/${liveMatch._id}`} 
                    className="flex items-center text-xs font-bold text-brand-cyan hover:underline space-x-1"
                  >
                    <span>View Ball-By-Ball Scorecard</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="text-center py-10 space-y-3">
                <p className="text-slate-400 text-sm">No live matches running at the moment.</p>
                <Link to="/matches" className="inline-block text-xs font-bold text-brand-cyan hover:underline">
                  Check upcoming schedule
                </Link>
              </div>
            )}
          </div>

          {/* Recent Match Outcomes */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-base text-white tracking-wide">Recent Match Results</h4>
              <Link to="/matches" className="text-xs text-brand-cyan hover:underline flex items-center space-x-0.5">
                <span>All matches</span>
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recentMatches.map((match) => (
                <Link 
                  key={match._id} 
                  to={`/matches/${match._id}`}
                  className="glass-card p-4 rounded-xl block border border-slate-800/80 hover:border-slate-700/50"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] text-slate-400 font-semibold bg-slate-900 px-2 py-0.5 rounded">
                      Match #{match.matchNumber}
                    </span>
                    <span className="text-[10px] text-brand-emerald font-bold uppercase tracking-wider bg-brand-emerald/10 px-2 py-0.5 rounded">
                      Completed
                    </span>
                  </div>
                  <div className="space-y-1.5 mb-3">
                    <div className="flex justify-between text-xs font-bold text-white">
                      <span>{match.teamA}</span>
                      <span>{match.teamAScore.runs}/{match.teamAScore.wickets}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-slate-300">
                      <span>{match.teamB}</span>
                      <span>{match.teamBScore.runs}/{match.teamBScore.wickets}</span>
                    </div>
                  </div>
                  <div className="border-t border-slate-800/80 pt-2 text-[10px] text-slate-400 font-semibold">
                    {match.result}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Standings Preview */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl space-y-4 border border-slate-800">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h4 className="font-bold text-base text-white tracking-wide flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-brand-yellow" /> Standings Preview
              </h4>
              <Link to="/points-table" className="text-xs text-brand-cyan hover:underline">
                Full Table
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 font-bold uppercase text-[10px] border-b border-slate-800/80">
                    <th className="py-2">Pos</th>
                    <th className="py-2">Team</th>
                    <th className="py-2 text-center">P</th>
                    <th className="py-2 text-center">PTS</th>
                    <th className="py-2 text-right">NRR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {pointsPreview.map((team, idx) => (
                    <tr key={team.teamName} className="hover:bg-slate-800/20 text-slate-300">
                      <td className="py-2.5 font-extrabold text-brand-cyan">{idx + 1}</td>
                      <td className="py-2.5 font-bold text-white max-w-[120px] truncate">{team.teamName}</td>
                      <td className="py-2.5 text-center">{team.played}</td>
                      <td className="py-2.5 text-center font-extrabold text-brand-yellow">{team.points}</td>
                      <td className={`py-2.5 text-right font-medium ${team.nrr >= 0 ? 'text-brand-emerald' : 'text-brand-rose'}`}>
                        {team.nrr >= 0 ? `+${team.nrr}` : team.nrr}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Stats Nav Cards */}
          <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute right-0 bottom-0 w-24 h-24 bg-brand-cyan/5 rounded-full filter blur-xl"></div>
            <h5 className="font-bold text-sm text-white mb-2">Need detailed summaries?</h5>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Explore past matches to run the sports commentator AI generator on the scorecards.
            </p>
            <Link 
              to="/matches" 
              className="w-full text-center block bg-slate-800 hover:bg-slate-700 text-white font-bold py-2 rounded-xl text-xs border border-slate-700/80 transition-colors"
            >
              Generate AI Summaries
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
