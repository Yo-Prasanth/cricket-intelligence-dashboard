import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Award, Zap, ShieldAlert, BarChart } from 'lucide-react';

const Leaderboards = () => {
  const [orangeCap, setOrangeCap] = useState([]);
  const [purpleCap, setPurpleCap] = useState([]);
  const [economyRate, setEconomyRate] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboards = async () => {
      try {
        setLoading(true);
        const [orange, purple, economy] = await Promise.all([
          apiService.getOrangeCap(),
          apiService.getPurpleCap(),
          apiService.getEconomyRate()
        ]);
        // Limit to top 10
        setOrangeCap(orange.slice(0, 10));
        setPurpleCap(purple.slice(0, 10));
        setEconomyRate(economy.slice(0, 10));
      } catch (error) {
        console.error('Error fetching leaderboards:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboards();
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
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-wide">Tournament Leaderboards</h2>
        <p className="text-slate-400 text-sm">Real-time statistics for the tournament's top batting and bowling performers.</p>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* ORANGE CAP BOARD */}
        <div className="glass-panel rounded-2xl border border-brand-orange/20 overflow-hidden shadow-orange-glow">
          <div className="p-4 bg-brand-orange/10 border-b border-brand-orange/20 flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-brand-orange text-glow-orange flex items-center gap-1.5">
              <Award className="w-4 h-4" /> Orange Cap Leaders
            </h3>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Runs Board</span>
          </div>
          <div className="p-4">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 uppercase text-[9px] font-bold border-b border-slate-800/80">
                    <th className="py-2">Rank</th>
                    <th className="py-2">Player</th>
                    <th className="py-2 text-center">Mat</th>
                    <th className="py-2 text-right">Runs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {orangeCap.map((player, idx) => (
                    <tr key={player._id} className="hover:bg-slate-850 text-slate-350">
                      <td className="py-2.5 font-extrabold text-brand-orange">#{idx + 1}</td>
                      <td className="py-2.5">
                        <p className="font-bold text-white leading-tight">{player.name}</p>
                        <p className="text-[9px] text-slate-500 font-semibold">{player.team}</p>
                      </td>
                      <td className="py-2.5 text-center font-semibold">{player.matchesPlayed}</td>
                      <td className="py-2.5 text-right font-extrabold text-white text-sm">{player.runs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* PURPLE CAP BOARD */}
        <div className="glass-panel rounded-2xl border border-brand-purple/20 overflow-hidden shadow-purple-glow">
          <div className="p-4 bg-brand-purple/10 border-b border-brand-purple/20 flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-brand-purple text-glow-purple flex items-center gap-1.5">
              <Award className="w-4 h-4" /> Purple Cap Leaders
            </h3>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Wickets Board</span>
          </div>
          <div className="p-4">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 uppercase text-[9px] font-bold border-b border-slate-800/80">
                    <th className="py-2">Rank</th>
                    <th className="py-2">Player</th>
                    <th className="py-2 text-center">Mat</th>
                    <th className="py-2 text-right">Wkts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {purpleCap.map((player, idx) => (
                    <tr key={player._id} className="hover:bg-slate-850 text-slate-350">
                      <td className="py-2.5 font-extrabold text-brand-purple">#{idx + 1}</td>
                      <td className="py-2.5">
                        <p className="font-bold text-white leading-tight">{player.name}</p>
                        <p className="text-[9px] text-slate-500 font-semibold">{player.team}</p>
                      </td>
                      <td className="py-2.5 text-center font-semibold">{player.matchesPlayed}</td>
                      <td className="py-2.5 text-right font-extrabold text-white text-sm">{player.wickets}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ECONOMY RATE BOARD */}
        <div className="glass-panel rounded-2xl border border-brand-cyan/20 overflow-hidden shadow-cyan-glow">
          <div className="p-4 bg-brand-cyan/10 border-b border-brand-cyan/20 flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-brand-cyan text-glow-cyan flex items-center gap-1.5">
              <Zap className="w-4 h-4" /> Economy Rate Leaders
            </h3>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Economy Board</span>
          </div>
          <div className="p-4">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 uppercase text-[9px] font-bold border-b border-slate-800/80">
                    <th className="py-2">Rank</th>
                    <th className="py-2">Player</th>
                    <th className="py-2 text-center">Overs</th>
                    <th className="py-2 text-right">Econ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {economyRate.map((player, idx) => {
                    const overs = (player.ballsBowled / 6).toFixed(1);
                    return (
                      <tr key={player._id} className="hover:bg-slate-850 text-slate-350">
                        <td className="py-2.5 font-extrabold text-brand-cyan">#{idx + 1}</td>
                        <td className="py-2.5">
                          <p className="font-bold text-white leading-tight">{player.name}</p>
                          <p className="text-[9px] text-slate-500 font-semibold">{player.team}</p>
                        </td>
                        <td className="py-2.5 text-center font-semibold">{overs}</td>
                        <td className="py-2.5 text-right font-extrabold text-brand-emerald text-sm">
                          {player.economyRate.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="mt-4 p-2 bg-slate-900/50 border border-slate-800 rounded-lg text-[9px] text-slate-400 text-center font-semibold">
              * Minimum 4 overs (24 balls) bowled required to qualify.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboards;
