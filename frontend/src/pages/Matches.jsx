import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../services/api';
import { Swords, Calendar, MapPin, CheckCircle, Radio, Sparkles } from 'lucide-react';

const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All'); // 'All', 'Live', 'Completed', 'Upcoming'

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        const data = await apiService.getMatches();
        setMatches(data);
      } catch (error) {
        console.error('Error fetching matches:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  const filteredMatches = matches.filter(match => {
    if (filter === 'All') return true;
    return match.status === filter;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Live':
        return (
          <span className="flex items-center space-x-1.5 px-2.5 py-1 bg-brand-rose/10 text-brand-rose border border-brand-rose/20 rounded-full text-[10px] font-bold uppercase tracking-wider">
            <Radio className="w-3 h-3 animate-pulse" />
            <span className="animate-blink">Live Match</span>
          </span>
        );
      case 'Completed':
        return (
          <span className="flex items-center space-x-1 px-2.5 py-1 bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20 rounded-full text-[10px] font-bold uppercase tracking-wider">
            <CheckCircle className="w-3 h-3" />
            <span>Completed</span>
          </span>
        );
      case 'Upcoming':
      default:
        return (
          <span className="flex items-center space-x-1 px-2.5 py-1 bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 rounded-full text-[10px] font-bold uppercase tracking-wider">
            <Calendar className="w-3 h-3" />
            <span>Scheduled</span>
          </span>
        );
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-cyan"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide">Match Fixtures & Results</h2>
          <p className="text-slate-400 text-sm">Browse, filter, and access live summaries and timelines.</p>
        </div>

        {/* Tab Filters */}
        <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-xl">
          {['All', 'Live', 'Completed', 'Upcoming'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                filter === status
                  ? 'bg-brand-panel text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Matches */}
      {filteredMatches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredMatches.map((match) => (
            <Link
              key={match._id}
              to={`/matches/${match._id}`}
              className={`glass-panel p-6 rounded-2xl block hover:shadow-glass hover:scale-[1.01] transition-all duration-300 relative border ${
                match.status === 'Live' ? 'border-brand-cyan/20 bg-brand-panel/15' : 'border-slate-800/80 hover:border-slate-700/50'
              }`}
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Fixture #{match.matchNumber}
                </span>
                {getStatusBadge(match.status)}
              </div>

              {/* Head-to-Head Section */}
              <div className="space-y-4 mb-4">
                {/* Team A */}
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white tracking-wide">{match.teamA}</span>
                  {match.status !== 'Upcoming' ? (
                    <div className="text-right">
                      <span className="font-extrabold text-lg text-white">
                        {match.teamAScore.runs}/{match.teamAScore.wickets}
                      </span>
                      <span className="text-[11px] text-slate-400 block">({match.teamAScore.overs} ov)</span>
                    </div>
                  ) : (
                    <span className="text-slate-500 font-bold text-xs uppercase">To Bat</span>
                  )}
                </div>

                {/* VS Separator */}
                <div className="flex items-center">
                  <div className="h-[1px] bg-slate-800 flex-1"></div>
                  <span className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">VS</span>
                  <div className="h-[1px] bg-slate-800 flex-1"></div>
                </div>

                {/* Team B */}
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white tracking-wide">{match.teamB}</span>
                  {match.status !== 'Upcoming' ? (
                    <div className="text-right">
                      <span className="font-extrabold text-lg text-white">
                        {match.teamBScore.runs}/{match.teamBScore.wickets}
                      </span>
                      <span className="text-[11px] text-slate-400 block">({match.teamBScore.overs} ov)</span>
                    </div>
                  ) : (
                    <span className="text-slate-500 font-bold text-xs uppercase">To Bat</span>
                  )}
                </div>
              </div>

              {/* Match Venue and Date Info */}
              <div className="border-t border-slate-800/80 pt-4 flex flex-col md:flex-row md:justify-between gap-2 text-xs text-slate-400 font-semibold">
                <div className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span className="truncate max-w-[200px]">{match.venue}</span>
                </div>
                <div className="flex items-center space-x-1.5 md:self-end">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>{new Date(match.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>

              {/* Match Result Banner */}
              {match.result && (
                <div className="mt-4 p-2 rounded-lg bg-slate-900/60 border border-slate-800 flex justify-between items-center">
                  <span className="text-xs text-brand-cyan font-bold">{match.result}</span>
                  {match.aiSummary && match.aiSummary.short && (
                    <span className="flex items-center text-[10px] text-brand-purple font-bold uppercase gap-1 bg-brand-purple/10 border border-brand-purple/20 px-2 py-0.5 rounded">
                      <Sparkles className="w-3 h-3" /> AI Summary
                    </span>
                  )}
                </div>
              )}
            </Link>
          ))}
        </div>
      ) : (
        <div className="glass-panel p-12 text-center rounded-2xl border border-slate-800 space-y-2">
          <Swords className="w-12 h-12 text-slate-600 mx-auto" />
          <h4 className="font-bold text-lg text-white">No matches found</h4>
          <p className="text-slate-400 text-sm">There are no fixtures matching the "{filter}" status filter.</p>
        </div>
      )}
    </div>
  );
};

export default Matches;
