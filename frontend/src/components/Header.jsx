import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Database, Wifi, WifiOff, RefreshCw } from 'lucide-react';

const Header = () => {
  const [health, setHealth] = useState({ loading: true, online: false, mode: '' });

  const checkHealth = async () => {
    try {
      setHealth(prev => ({ ...prev, loading: true }));
      const response = await apiService.getHealth();
      setHealth({
        loading: false,
        online: true,
        mode: response.mode || (response.databaseConnected ? 'MongoDB' : 'Mock Store')
      });
    } catch (error) {
      setHealth({
        loading: false,
        online: false,
        mode: 'Offline'
      });
    }
  };

  useEffect(() => {
    checkHealth();
    // Check health every 15 seconds
    const interval = setInterval(checkHealth, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-brand-card border-b border-slate-800 h-20 px-8 flex justify-between items-center sticky top-0 z-30">
      <div className="flex items-center space-x-2">
        <h2 className="text-xl font-bold text-white tracking-wide">Cricket Intelligence Dashboard</h2>
      </div>

      <div className="flex items-center space-x-6">
        {/* System Health Indicators */}
        <div className="flex items-center space-x-4">
          {/* Server Connection Status */}
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900/50 border border-slate-800">
            {health.online ? (
              <>
                <Wifi className="w-4 h-4 text-brand-emerald" />
                <span className="text-xs text-slate-300 font-medium">API Connected</span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-brand-rose" />
                <span className="text-xs text-slate-400 font-medium">API Offline</span>
              </>
            )}
          </div>

          {/* Database Mode Status */}
          {health.online && (
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900/50 border border-slate-800">
              <Database className={`w-4 h-4 ${health.mode.includes('MongoDB') ? 'text-brand-cyan' : 'text-brand-orange animate-pulse'}`} />
              <span className="text-xs text-slate-300 font-medium">{health.mode}</span>
            </div>
          )}

          {/* Refresh Action */}
          <button 
            onClick={checkHealth}
            disabled={health.loading}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/60 transition-colors border border-transparent hover:border-slate-700/50"
            title="Refresh System Health"
          >
            <RefreshCw className={`w-4 h-4 ${health.loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Date Time Badge */}
        <div className="text-right hidden md:block">
          <p className="text-xs text-slate-400 font-medium">May 26, 2026</p>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">IPL Playoffs Season</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
