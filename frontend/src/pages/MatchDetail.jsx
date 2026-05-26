import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiService } from '../services/api';
import { 
  ArrowLeft, 
  Sparkles, 
  Tv, 
  Calendar, 
  MapPin, 
  Award,
  ChevronRight,
  TrendingUp
} from 'lucide-react';

const MatchDetail = () => {
  const { id } = useParams();
  const [match, setMatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generatingSummary, setGeneratingSummary] = useState(false);
  const [activeTab, setActiveTab] = useState('scorecard'); // 'scorecard', 'timeline'
  const [inningsTab, setInningsTab] = useState('innings1'); // 'innings1', 'innings2'

  const fetchMatchDetails = async () => {
    try {
      setLoading(true);
      const data = await apiService.getMatchById(id);
      setMatch(data);
    } catch (error) {
      console.error('Error fetching match details:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatchDetails();
  }, [id]);

  const handleGenerateSummary = async () => {
    try {
      setGeneratingSummary(true);
      const response = await apiService.generateMatchSummary(match._id || match.matchNumber);
      setMatch(prev => ({
        ...prev,
        aiSummary: response.aiSummary
      }));
    } catch (error) {
      console.error('Error generating AI Summary:', error);
      alert('Failed to generate summary. Please ensure backend is running.');
    } finally {
      setGeneratingSummary(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-cyan"></div>
      </div>
    );
  }

  if (!match) {
    return (
      <div className="glass-panel p-12 text-center rounded-2xl border border-slate-800 space-y-4">
        <h4 className="font-bold text-lg text-white">Match not found</h4>
        <Link to="/matches" className="inline-flex items-center text-xs font-bold text-brand-cyan hover:underline space-x-1">
          <ArrowLeft className="w-4 h-4" /> <span>Back to matches</span>
        </Link>
      </div>
    );
  }

  const hasSummary = match.aiSummary && match.aiSummary.short;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Back button */}
      <div>
        <Link to="/matches" className="inline-flex items-center text-slate-400 hover:text-white text-xs font-bold space-x-1.5 transition-colors">
          <ArrowLeft className="w-4 h-4" /> <span>Back to matches</span>
        </Link>
      </div>

      {/* Match Header Panel */}
      <div className="glass-panel p-6 md:p-8 rounded-2xl border border-slate-800">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 pb-6 border-b border-slate-800/80">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest bg-slate-900 px-2 py-0.5 rounded">
                Match #{match.matchNumber}
              </span>
              {match.status === 'Live' && (
                <span className="w-2 h-2 bg-brand-rose rounded-full animate-blink"></span>
              )}
              <span className={`text-[10px] font-bold uppercase tracking-wider ${
                match.status === 'Live' ? 'text-brand-rose' : match.status === 'Completed' ? 'text-brand-emerald' : 'text-brand-cyan'
              }`}>
                {match.status}
              </span>
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-wide">
              {match.teamA} <span className="text-slate-500 font-medium">vs</span> {match.teamB}
            </h2>
            <div className="flex flex-wrap gap-4 text-xs text-slate-400 font-semibold pt-1">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-500" /> {match.venue}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-500" /> {new Date(match.date).toLocaleString()}</span>
            </div>
          </div>

          {/* Core Score Summary */}
          {match.status !== 'Upcoming' && (
            <div className="flex space-x-8">
              <div className="text-right">
                <span className="text-slate-400 text-[10px] uppercase font-extrabold block tracking-wider">{match.teamA}</span>
                <span className="text-2xl font-extrabold text-white">{match.teamAScore.runs}/{match.teamAScore.wickets}</span>
                <span className="text-xs text-slate-500 block">({match.teamAScore.overs} ov)</span>
              </div>
              <div className="h-12 w-[1px] bg-slate-800 self-center"></div>
              <div className="text-right">
                <span className="text-slate-400 text-[10px] uppercase font-extrabold block tracking-wider">{match.teamB}</span>
                <span className="text-2xl font-extrabold text-white">{match.teamBScore.runs}/{match.teamBScore.wickets}</span>
                <span className="text-xs text-slate-500 block">({match.teamBScore.overs} ov)</span>
              </div>
            </div>
          )}
        </div>

        {/* Toss & Result Details */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs">
          <p className="text-slate-300 font-medium bg-slate-900/60 border border-slate-800/80 px-4 py-2 rounded-xl">
            Toss: <span className="text-brand-cyan">{match.toss}</span>
          </p>
          {match.result && (
            <p className="text-brand-yellow font-extrabold text-sm border-l-2 border-brand-yellow pl-3 py-1">
              {match.result}
            </p>
          )}
        </div>
      </div>

      {/* AI Summary Generator Widget */}
      {match.status === 'Completed' && (
        <div className="glass-panel p-6 rounded-2xl border border-brand-purple/20 bg-brand-purple/5 relative overflow-hidden shadow-glass">
          <div className="absolute right-0 top-0 w-32 h-32 bg-brand-purple/10 rounded-full filter blur-2xl"></div>
          
          <div className="flex justify-between items-center mb-4 relative z-10">
            <h3 className="text-sm uppercase font-extrabold tracking-widest text-brand-purple text-glow-purple flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> AI Commentator Summary
            </h3>
            {hasSummary && (
              <button
                onClick={handleGenerateSummary}
                disabled={generatingSummary}
                className="text-[10px] bg-slate-900 border border-slate-800 hover:border-brand-purple/50 text-slate-300 px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 transition-colors disabled:opacity-50"
              >
                <Sparkles className="w-3 h-3 text-brand-purple" /> Re-generate
              </button>
            )}
          </div>

          {generatingSummary ? (
            <div className="py-8 flex flex-col items-center justify-center space-y-3">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-purple"></div>
              <p className="text-xs text-slate-400 font-semibold animate-pulse">AI is analyzing scorecard statistics & commentary templates...</p>
            </div>
          ) : hasSummary ? (
            <div className="space-y-4 relative z-10">
              <div className="p-4 bg-slate-900/80 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Quick Match Recap</span>
                <p className="text-xs text-slate-200 leading-relaxed font-semibold">{match.aiSummary.short}</p>
              </div>
              <div className="p-4 bg-slate-900/80 rounded-xl border border-slate-800 space-y-2">
                <span className="text-[10px] text-brand-purple font-bold uppercase tracking-wider block">Live Commentary Audio-Style transcript</span>
                <p className="text-xs text-slate-300 leading-relaxed italic">"{match.aiSummary.detailed}"</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 space-y-4 relative z-10">
              <p className="text-xs text-slate-400 max-w-lg mx-auto">
                Generate a live sports-style AI commentary summary for this match scorecard.
              </p>
              <button
                onClick={handleGenerateSummary}
                className="bg-brand-purple text-white font-bold px-6 py-2.5 rounded-xl hover:shadow-purple-glow text-xs flex items-center gap-1.5 mx-auto transition-all duration-200"
              >
                <Sparkles className="w-4 h-4" /> Generate AI Commentary
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tabs Menu */}
      <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('scorecard')}
          className={`px-6 py-2.5 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'scorecard'
              ? 'bg-brand-panel text-white shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Detailed Scorecard
        </button>
        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-6 py-2.5 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'timeline'
              ? 'bg-brand-panel text-white shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Match Timeline Events
        </button>
      </div>

      {/* Scorecard Tab */}
      {activeTab === 'scorecard' && (
        <div className="space-y-6">
          {match.status === 'Upcoming' ? (
            <div className="glass-panel p-12 text-center rounded-2xl border border-slate-800 space-y-2">
              <Calendar className="w-12 h-12 text-slate-600 mx-auto" />
              <h4 className="font-bold text-lg text-white">Fixture is upcoming</h4>
              <p className="text-slate-400 text-sm">Detailed scorecards will be available once play starts.</p>
            </div>
          ) : (
            <>
              {/* Innings Toggle */}
              <div className="flex bg-slate-950 p-1 rounded-lg w-fit border border-slate-900">
                <button
                  onClick={() => setInningsTab('innings1')}
                  className={`px-4 py-2 text-xs font-bold rounded-md transition-colors ${
                    inningsTab === 'innings1'
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {match.teamA} Innings
                </button>
                <button
                  onClick={() => setInningsTab('innings2')}
                  className={`px-4 py-2 text-xs font-bold rounded-md transition-colors ${
                    inningsTab === 'innings2'
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {match.teamB} Innings
                </button>
              </div>

              {/* Innings 1 Scorecard */}
              {inningsTab === 'innings1' && (
                <div className="grid grid-cols-1 gap-6">
                  {/* Batting Card */}
                  <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
                    <div className="p-4 bg-slate-900 border-b border-slate-800">
                      <h4 className="font-bold text-sm text-white">Batting Scorecard ({match.teamA})</h4>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] border-b border-slate-800">
                            <th className="p-4">Batsman</th>
                            <th className="p-4">Dismissal</th>
                            <th className="p-4 text-center">Runs</th>
                            <th className="p-4 text-center">Balls</th>
                            <th className="p-4 text-center">4s</th>
                            <th className="p-4 text-center">6s</th>
                            <th className="p-4 text-right">SR</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          {match.scorecard.battingA && match.scorecard.battingA.length > 0 ? (
                            match.scorecard.battingA.map((bat) => {
                              const sr = bat.balls > 0 ? ((bat.runs / bat.balls) * 100).toFixed(2) : '0.00';
                              return (
                                <tr key={bat.playerName} className="hover:bg-slate-900/20 text-slate-300">
                                  <td className="p-4 font-bold text-white">{bat.playerName}</td>
                                  <td className="p-4 text-slate-400 font-medium">{bat.dismissal}</td>
                                  <td className="p-4 text-center font-bold text-white">{bat.runs}</td>
                                  <td className="p-4 text-center">{bat.balls}</td>
                                  <td className="p-4 text-center">{bat.fours}</td>
                                  <td className="p-4 text-center">{bat.sixes}</td>
                                  <td className="p-4 text-right font-semibold text-brand-cyan">{sr}</td>
                                </tr>
                              );
                            })
                          ) : (
                            <tr>
                              <td colSpan="7" className="p-4 text-center text-slate-500">No batting data recorded yet.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Bowling Card */}
                  <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
                    <div className="p-4 bg-slate-900 border-b border-slate-800">
                      <h4 className="font-bold text-sm text-white">Bowling Figures ({match.teamB})</h4>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] border-b border-slate-800">
                            <th className="p-4">Bowler</th>
                            <th className="p-4 text-center">Overs</th>
                            <th className="p-4 text-center">Maidens</th>
                            <th className="p-4 text-center">Runs</th>
                            <th className="p-4 text-center">Wickets</th>
                            <th className="p-4 text-right">Economy</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          {match.scorecard.bowlingA && match.scorecard.bowlingA.length > 0 ? (
                            match.scorecard.bowlingA.map((bowl) => (
                              <tr key={bowl.playerName} className="hover:bg-slate-900/20 text-slate-300">
                                <td className="p-4 font-bold text-white">{bowl.playerName}</td>
                                <td className="p-4 text-center font-bold">{bowl.overs}</td>
                                <td className="p-4 text-center">{bowl.maidens}</td>
                                <td className="p-4 text-center">{bowl.runs}</td>
                                <td className="p-4 text-center font-extrabold text-brand-cyan">{bowl.wickets}</td>
                                <td className="p-4 text-right font-semibold text-brand-emerald">{bowl.economy.toFixed(2)}</td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan="6" className="p-4 text-center text-slate-500">No bowling data recorded yet.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Innings 2 Scorecard */}
              {inningsTab === 'innings2' && (
                <div className="grid grid-cols-1 gap-6">
                  {/* Batting Card */}
                  <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
                    <div className="p-4 bg-slate-900 border-b border-slate-800">
                      <h4 className="font-bold text-sm text-white">Batting Scorecard ({match.teamB})</h4>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] border-b border-slate-800">
                            <th className="p-4">Batsman</th>
                            <th className="p-4">Dismissal</th>
                            <th className="p-4 text-center">Runs</th>
                            <th className="p-4 text-center">Balls</th>
                            <th className="p-4 text-center">4s</th>
                            <th className="p-4 text-center">6s</th>
                            <th className="p-4 text-right">SR</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          {match.scorecard.battingB && match.scorecard.battingB.length > 0 ? (
                            match.scorecard.battingB.map((bat) => {
                              const sr = bat.balls > 0 ? ((bat.runs / bat.balls) * 100).toFixed(2) : '0.00';
                              return (
                                <tr key={bat.playerName} className="hover:bg-slate-900/20 text-slate-300">
                                  <td className="p-4 font-bold text-white">{bat.playerName}</td>
                                  <td className="p-4 text-slate-400 font-medium">{bat.dismissal}</td>
                                  <td className="p-4 text-center font-bold text-white">{bat.runs}</td>
                                  <td className="p-4 text-center">{bat.balls}</td>
                                  <td className="p-4 text-center">{bat.fours}</td>
                                  <td className="p-4 text-center">{bat.sixes}</td>
                                  <td className="p-4 text-right font-semibold text-brand-cyan">{sr}</td>
                                </tr>
                              );
                            })
                          ) : (
                            <tr>
                              <td colSpan="7" className="p-4 text-center text-slate-500">No batting data recorded yet.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Bowling Card */}
                  <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
                    <div className="p-4 bg-slate-900 border-b border-slate-800">
                      <h4 className="font-bold text-sm text-white">Bowling Figures ({match.teamA})</h4>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] border-b border-slate-800">
                            <th className="p-4">Bowler</th>
                            <th className="p-4 text-center">Overs</th>
                            <th className="p-4 text-center">Maidens</th>
                            <th className="p-4 text-center">Runs</th>
                            <th className="p-4 text-center">Wickets</th>
                            <th className="p-4 text-right">Economy</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          {match.scorecard.bowlingB && match.scorecard.bowlingB.length > 0 ? (
                            match.scorecard.bowlingB.map((bowl) => (
                              <tr key={bowl.playerName} className="hover:bg-slate-900/20 text-slate-300">
                                <td className="p-4 font-bold text-white">{bowl.playerName}</td>
                                <td className="p-4 text-center font-bold">{bowl.overs}</td>
                                <td className="p-4 text-center">{bowl.maidens}</td>
                                <td className="p-4 text-center">{bowl.runs}</td>
                                <td className="p-4 text-center font-extrabold text-brand-cyan">{bowl.wickets}</td>
                                <td className="p-4 text-right font-semibold text-brand-emerald">{bowl.economy.toFixed(2)}</td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan="6" className="p-4 text-center text-slate-500">No bowling data recorded yet.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Timeline Tab */}
      {activeTab === 'timeline' && (
        <div className="glass-panel p-6 rounded-2xl border border-slate-800">
          <h4 className="font-bold text-sm text-white mb-6">Key Events Timeline</h4>
          
          <div className="relative border-l border-slate-800 ml-4 space-y-6">
            {match.timeline && match.timeline.length > 0 ? (
              match.timeline.map((event, index) => {
                let badgeColor = 'bg-slate-800 text-slate-300';
                let iconText = 'EVENT';
                
                if (event.type === 'wicket') {
                  badgeColor = 'bg-brand-rose/15 text-brand-rose border border-brand-rose/25';
                  iconText = 'WICKET';
                } else if (event.type === 'boundary') {
                  badgeColor = 'bg-brand-yellow/15 text-brand-yellow border border-brand-yellow/25';
                  iconText = 'BOUND';
                } else if (event.type === 'milestone') {
                  badgeColor = 'bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/25';
                  iconText = 'MILESTONE';
                } else if (event.type === 'toss') {
                  badgeColor = 'bg-brand-purple/15 text-brand-purple border border-brand-purple/25';
                  iconText = 'TOSS';
                }

                return (
                  <div key={index} className="relative pl-8">
                    {/* Event Timeline node dot */}
                    <div className={`absolute -left-2 top-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center ${
                      event.type === 'wicket' ? 'bg-brand-rose shadow-glow-rose' : event.type === 'boundary' ? 'bg-brand-yellow' : 'bg-slate-800'
                    }`}>
                      <div className="w-1.5 h-1.5 bg-slate-900 rounded-full"></div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-bold text-slate-500">
                          {event.over >= 20 ? `Innings 2 - Over ${event.over - 20}.${event.ball}` : `Innings 1 - Over ${event.over}.${event.ball}`}
                        </span>
                        <span className={`text-[9px] px-2 py-0.5 rounded font-extrabold uppercase ${badgeColor}`}>
                          {iconText}
                        </span>
                        {event.playerName && (
                          <span className="text-[10px] text-brand-cyan font-bold">{event.playerName}</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed font-medium">
                        {event.description}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-slate-500 text-xs pl-4">No events logged for this match.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MatchDetail;
