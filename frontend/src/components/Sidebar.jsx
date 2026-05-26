import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Swords, 
  Users, 
  Trophy, 
  Award, 
  LineChart,
  Flame
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Matches', path: '/matches', icon: Swords },
    { name: 'Player Stats', path: '/players', icon: Users },
    { name: 'Leaderboards', path: '/leaderboards', icon: Award },
    { name: 'Points Table', path: '/points-table', icon: Trophy },
    { name: 'Analytics', path: '/analytics', icon: LineChart },
  ];

  return (
    <aside className="w-64 bg-brand-card border-r border-slate-800 flex flex-col justify-between h-screen sticky top-0">
      <div className="flex flex-col">
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-800 flex items-center space-x-3">
          <div className="bg-brand-cyan/10 p-2 rounded-lg border border-brand-cyan/20">
            <Flame className="w-6 text-brand-cyan animate-pulse" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg text-white leading-tight tracking-wide">
              CRICKET<span className="text-brand-cyan">INTEL</span>
            </h1>
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mt-0.5">
              Analytics Hub
            </span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 space-y-1.5 flex-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => 
                  `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                    isActive 
                      ? 'bg-brand-panel border border-brand-cyan/30 text-white font-semibold shadow-cyan-glow' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40 border border-transparent'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${
                      isActive ? 'text-brand-cyan' : 'text-slate-400 group-hover:text-slate-200'
                    }`} />
                    <span>{item.name}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="p-6 border-t border-slate-800">
        <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-800 flex items-center space-x-3">
          <div className="w-2.5 h-2.5 bg-brand-emerald rounded-full animate-blink"></div>
          <div className="text-[11px] text-slate-400 font-medium">
            Tournament Live
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
