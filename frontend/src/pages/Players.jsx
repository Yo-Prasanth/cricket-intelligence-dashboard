import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Search, Filter, Award, ChevronDown } from 'lucide-react';

const Players = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [teamFilter, setTeamFilter] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [teams, setTeams] = useState([]);

  const roles = ['Batsman', 'Bowler', 'All-Rounder', 'Wicketkeeper-Batsman'];

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        setLoading(true);
        const data = await apiService.getPlayers({
          search: search,
          team: teamFilter,
          role: roleFilter
        });
        setPlayers(data);

        // Extract unique team names for the filter dropdown
        if (teams.length === 0 && data.length > 0) {
          const allPlayers = await apiService.getPlayers();
          const uniqueTeams = Array.from(new Set(allPlayers.map(p => p.team).filter(Boolean)));
          setTeams(uniqueTeams);
        }
      } catch (error) {
        console.error('Error fetching players:', error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce search/filters
    const delayDebounceFn = setTimeout(() => {
      fetchPlayers();
    }, 200);

    return () => clearTimeout(delayDebounceFn);
  }, [search, teamFilter, roleFilter]);

  // Find overall leaders to assign cap badges inline
  const maxRuns = players.length > 0 ? Math.max(...players.map(p => p.runs)) : 0;
  const maxWickets = players.length > 0 ? Math.max(...players.map(p => p.wickets)) : 0;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-wide">Player Statistics Catalog</h2>
        <p className="text-slate-400 text-sm">Analyze batting averages, strike rates, bowling economies, and match stats.</p>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row gap-4 items-center">
        {/* Search Input */}
        <div className="relative w-full md:w-1/3">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-slate-500" />
          </span>
          <input
            type="text"
            placeholder="Search players by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900/80 border border-slate-800 hover:border-slate-700/50 focus:border-brand-cyan/60 rounded-xl py-2 pl-10 pr-4 text-xs font-semibold text-slate-200 placeholder-slate-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Team Filter */}
        <div className="relative w-full md:w-1/4">
          <select
            value={teamFilter}
            onChange={(e) => setTeamFilter(e.target.value)}
            className="w-full bg-slate-900/80 border border-slate-800 hover:border-slate-700/50 focus:border-brand-cyan/60 rounded-xl py-2 px-4 text-xs font-semibold text-slate-300 appearance-none focus:outline-none cursor-pointer transition-colors"
          >
            <option value="">All Franchise Teams</option>
            {teams.map(team => (
              <option key={team} value={team}>{team}</option>
            ))}
          </select>
          <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </span>
        </div>

        {/* Role Filter */}
        <div className="relative w-full md:w-1/4">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="w-full bg-slate-900/80 border border-slate-800 hover:border-slate-700/50 focus:border-brand-cyan/60 rounded-xl py-2 px-4 text-xs font-semibold text-slate-300 appearance-none focus:outline-none cursor-pointer transition-colors"
          >
            <option value="">All Squad Roles</option>
            {roles.map(role => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
          <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </span>
        </div>
      </div>

      {/* Players Stats Table */}
      {loading ? (
        <div className="flex items-center justify-center min-h-[40vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-cyan"></div>
        </div>
      ) : players.length > 0 ? (
        <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-900 text-slate-400 font-bold uppercase text-[10px] border-b border-slate-800">
                  <th className="p-4">Player</th>
                  <th className="p-4">Team</th>
                  <th className="p-4">Role</th>
                  <th className="p-4 text-center">Matches</th>
                  <th className="p-4 text-center">Runs</th>
                  <th className="p-4 text-center">Wickets</th>
                  <th className="p-4 text-center">HS</th>
                  <th className="p-4 text-center">Avg</th>
                  <th className="p-4 text-center">SR</th>
                  <th className="p-4 text-right">Economy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {players.map((player) => {
                  const isOrangeCap = maxRuns > 0 && player.runs === maxRuns;
                  const isPurpleCap = maxWickets > 0 && player.wickets === maxWickets;

                  return (
                    <tr key={player._id} className="hover:bg-slate-800/10 text-slate-300">
                      {/* Name with cap badges */}
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-white text-sm">{player.name}</span>
                          {isOrangeCap && (
                            <span 
                              className="px-2 py-0.5 rounded bg-brand-orange/10 text-brand-orange border border-brand-orange/30 font-bold text-[9px] uppercase tracking-wider flex items-center gap-0.5 shadow-orange-glow"
                              title="Orange Cap Holder"
                            >
                              <Award className="w-2.5 h-2.5" /> Orange
                            </span>
                          )}
                          {isPurpleCap && (
                            <span 
                              className="px-2 py-0.5 rounded bg-brand-purple/10 text-brand-purple border border-brand-purple/30 font-bold text-[9px] uppercase tracking-wider flex items-center gap-0.5 shadow-purple-glow"
                              title="Purple Cap Holder"
                            >
                              <Award className="w-2.5 h-2.5" /> Purple
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 font-semibold text-slate-400">{player.team}</td>
                      <td className="p-4 font-medium">{player.role}</td>
                      <td className="p-4 text-center font-bold">{player.matchesPlayed}</td>
                      
                      {/* Batting metrics */}
                      <td className="p-4 text-center font-bold text-white">{player.runs}</td>
                      <td className="p-4 text-center font-bold text-white">{player.wickets}</td>
                      <td className="p-4 text-center">{player.highScore}</td>
                      <td className="p-4 text-center font-semibold text-brand-emerald">
                        {player.average > 0 ? player.average.toFixed(2) : '-'}
                      </td>
                      <td className="p-4 text-center font-semibold text-brand-cyan">
                        {player.strikeRate > 0 ? player.strikeRate.toFixed(2) : '-'}
                      </td>
                      
                      {/* Bowling economy */}
                      <td className="p-4 text-right font-semibold text-brand-yellow">
                        {player.economyRate < 99.9 ? player.economyRate.toFixed(2) : '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="glass-panel p-12 text-center rounded-2xl border border-slate-800 space-y-2">
          <p className="text-slate-400 text-sm">No players found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Players;
