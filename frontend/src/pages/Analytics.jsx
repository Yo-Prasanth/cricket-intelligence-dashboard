import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { LineChart as ChartIcon, BarChart2, PieChart } from 'lucide-react';

const Analytics = () => {
  const [matches, setMatches] = useState([]);
  const [players, setPlayers] = useState([]);
  const [economyBowlers, setEconomyBowlers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true);
        const [matchesData, playersData, economyData] = await Promise.all([
          apiService.getMatches(),
          apiService.getPlayers(),
          apiService.getEconomyRate()
        ]);
        
        setMatches(matchesData.filter(m => m.status === 'Completed'));
        // Sort players for top batsmen
        const sortedBatsmen = [...playersData].sort((a, b) => b.runs - a.runs).slice(0, 10);
        setPlayers(sortedBatsmen);
        setEconomyBowlers(economyData.slice(0, 10));
      } catch (error) {
        console.error('Error fetching analytics data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalyticsData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-cyan"></div>
      </div>
    );
  }

  // Format data for Runs per Match
  const runsData = matches.map(match => ({
    name: `Match ${match.matchNumber}`,
    [match.teamA.split(' ').map(w => w[0]).join('')]: match.teamAScore.runs,
    [match.teamB.split(' ').map(w => w[0]).join('')]: match.teamBScore.runs,
  }));

  // Format data for Wickets
  // Re-sort players by wickets descending
  const topBowlers = [...players]
    .concat(economyBowlers)
    // De-duplicate
    .filter((v, i, a) => a.findIndex(t => t._id === v._id) === i)
    .sort((a, b) => b.wickets - a.wickets)
    .slice(0, 10);

  // Custom tooltips matching the dashboard theme
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-brand-card border border-slate-800 p-3.5 rounded-xl shadow-glass">
          <p className="text-xs text-slate-400 font-extrabold mb-1.5 uppercase tracking-wider">{label}</p>
          {payload.map((item, index) => (
            <div key={index} className="flex items-center justify-between gap-4 text-xs font-bold my-1">
              <span style={{ color: item.color || item.fill }}>{item.name}:</span>
              <span className="text-white">{item.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-wide">Data Analytics Center</h2>
        <p className="text-slate-400 text-sm">Visual analysis of scores, top run scorers, top wicket takers, and economy distributions.</p>
      </div>

      {/* Grid of Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Runs Per Match Chart */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col h-[400px]">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 mb-4">
            <ChartIcon className="w-5 text-brand-cyan" />
            <h3 className="font-extrabold text-sm text-white">Runs per Match Comparison</h3>
          </div>
          <div className="flex-1 w-full text-xs">
            {runsData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={runsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" opacity={0.3} />
                  <XAxis dataKey="name" stroke="#94A3B8" />
                  <YAxis stroke="#94A3B8" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ color: '#E2E8F0', paddingTop: '10px' }} />
                  {/* Generate lines dynamically based on keys */}
                  {Object.keys(runsData[0] || {}).filter(k => k !== 'name').map((key, index) => (
                    <Line 
                      key={key}
                      type="monotone" 
                      dataKey={key} 
                      name={key}
                      stroke={index === 0 ? '#00F2FE' : '#FF7A00'} 
                      strokeWidth={3}
                      activeDot={{ r: 6 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500 font-semibold">No completed matches available for trends.</div>
            )}
          </div>
        </div>

        {/* Top 10 Batsmen Chart (Orange Cap) */}
        <div className="glass-panel p-6 rounded-2xl border border-brand-orange/20 flex flex-col h-[400px] shadow-orange-glow">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 mb-4">
            <BarChart2 className="w-5 text-brand-orange" />
            <h3 className="font-extrabold text-sm text-brand-orange text-glow-orange">Top 10 Batsmen (Runs Scored)</h3>
          </div>
          <div className="flex-1 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={players} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" opacity={0.3} />
                <XAxis dataKey="name" stroke="#94A3B8" tickFormatter={(v) => v.split(' ')[0]} />
                <YAxis stroke="#94A3B8" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="runs" name="Runs" fill="#FF7A00" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top 10 Bowlers Chart (Purple Cap) */}
        <div className="glass-panel p-6 rounded-2xl border border-brand-purple/20 flex flex-col h-[400px] shadow-purple-glow">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 mb-4">
            <BarChart2 className="w-5 text-brand-purple" />
            <h3 className="font-extrabold text-sm text-brand-purple text-glow-purple">Top Bowlers (Wickets Taken)</h3>
          </div>
          <div className="flex-1 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topBowlers} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" opacity={0.3} />
                <XAxis dataKey="name" stroke="#94A3B8" tickFormatter={(v) => v.split(' ')[0]} />
                <YAxis stroke="#94A3B8" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="wickets" name="Wickets" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Economy Rate Distribution Chart */}
        <div className="glass-panel p-6 rounded-2xl border border-brand-cyan/20 flex flex-col h-[400px] shadow-cyan-glow">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 mb-4">
            <PieChart className="w-5 text-brand-cyan" />
            <h3 className="font-extrabold text-sm text-brand-cyan text-glow-cyan">Top Bowlers Economy Rates (Lower is Better)</h3>
          </div>
          <div className="flex-1 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={economyBowlers} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" opacity={0.3} />
                <XAxis dataKey="name" stroke="#94A3B8" tickFormatter={(v) => v.split(' ')[0]} />
                <YAxis stroke="#94A3B8" domain={[4, 12]} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="economyRate" name="Economy Rate" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
