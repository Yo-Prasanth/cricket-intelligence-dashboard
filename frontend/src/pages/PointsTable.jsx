import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Trophy, HelpCircle } from 'lucide-react';

const PointsTable = () => {
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPointsTable = async () => {
      try {
        setLoading(true);
        const data = await apiService.getPointsTable();
        setStandings(data);
      } catch (error) {
        console.error('Error fetching points table:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPointsTable();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-cyan"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
             Standings Table
          </h2>
          <p className="text-slate-400 text-sm">League standings, points allocations, and Net Run Rate rankings.</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl flex items-center space-x-2 text-xs font-semibold text-slate-300">
          <Trophy className="w-4 h-4 text-brand-yellow" />
          <span>Top 4 Qualify for Playoffs</span>
        </div>
      </div>

      {/* Standings Grid Panel */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-glass">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-900/80 text-slate-400 font-bold uppercase text-[10px] border-b border-slate-800">
                <th className="p-4 w-16 text-center">Pos</th>
                <th className="p-4">Team</th>
                <th className="p-4 text-center">Played</th>
                <th className="p-4 text-center">Won</th>
                <th className="p-4 text-center">Lost</th>
                <th className="p-4 text-center">Tied</th>
                <th className="p-4 text-center font-bold text-slate-200">Points</th>
                <th className="p-4 text-center">NRR</th>
                <th className="p-4 text-right pr-6">Recent Form</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {standings.map((team, idx) => {
                const isPlayoffSpot = idx < 4;
                return (
                  <tr 
                    key={team.teamName} 
                    className={`hover:bg-slate-800/10 text-slate-350 ${
                      isPlayoffSpot ? 'border-l-2 border-l-brand-cyan/70' : 'border-l-2 border-l-transparent'
                    }`}
                  >
                    {/* Rank Position */}
                    <td className={`p-4 text-center font-extrabold text-sm ${
                      isPlayoffSpot ? 'text-brand-cyan' : 'text-slate-500'
                    }`}>
                      {idx + 1}
                    </td>

                    {/* Team Name */}
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white text-sm">{team.teamName}</span>
                        {isPlayoffSpot && (
                          <span className="text-[9px] px-2 py-0.5 rounded bg-brand-cyan/15 text-brand-cyan font-bold border border-brand-cyan/20 uppercase tracking-wider scale-90">
                            Q
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Counts */}
                    <td className="p-4 text-center font-semibold">{team.played}</td>
                    <td className="p-4 text-center text-brand-emerald font-semibold">{team.won}</td>
                    <td className="p-4 text-center text-brand-rose font-semibold">{team.lost}</td>
                    <td className="p-4 text-center">{team.tied}</td>

                    {/* Points */}
                    <td className="p-4 text-center font-extrabold text-white text-sm">{team.points}</td>

                    {/* Net Run Rate */}
                    <td className={`p-4 text-center font-bold ${
                      team.nrr >= 0 ? 'text-brand-emerald' : 'text-brand-rose'
                    }`}>
                      {team.nrr >= 0 ? `+${team.nrr.toFixed(3)}` : team.nrr.toFixed(3)}
                    </td>

                    {/* Form indicator */}
                    <td className="p-4 text-right pr-6">
                      <div className="flex items-center justify-end space-x-1.5">
                        {team.form && team.form.length > 0 ? (
                          team.form.map((result, index) => {
                            let dotBg = 'bg-slate-700';
                            let titleText = 'No Result';
                            
                            if (result === 'W') {
                              dotBg = 'bg-brand-emerald';
                              titleText = 'Win';
                            } else if (result === 'L') {
                              dotBg = 'bg-brand-rose';
                              titleText = 'Loss';
                            } else if (result === 'D') {
                              dotBg = 'bg-slate-500';
                              titleText = 'Draw / Tied';
                            }

                            return (
                              <span 
                                key={index} 
                                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-extrabold text-slate-950 ${dotBg}`}
                                title={titleText}
                              >
                                {result}
                              </span>
                            );
                          })
                        ) : (
                          <span className="text-slate-500 font-semibold text-[10px]">-</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Help info footer */}
      <div className="p-4 bg-slate-900/40 border border-slate-800/80 rounded-xl flex items-start space-x-3 text-xs text-slate-400 leading-relaxed font-semibold">
        <HelpCircle className="w-4 h-4 text-brand-cyan mt-0.5 shrink-0" />
        <div>
          <p className="text-slate-300">Calculating Net Run Rate (NRR) Guidelines:</p>
          <p className="mt-1">
            NRR is computed by taking the average runs per over scored by a team, and subtracting the average runs per over conceded by that team. If a team is bowled out inside their 20 overs, they are credited with having faced the full 20 overs allocation.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PointsTable;
