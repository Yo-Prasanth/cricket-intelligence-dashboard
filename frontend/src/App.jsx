import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Matches from './pages/Matches';
import MatchDetail from './pages/MatchDetail';
import Players from './pages/Players';
import Leaderboards from './pages/Leaderboards';
import PointsTable from './pages/PointsTable';
import Analytics from './pages/Analytics';

function App() {
  return (
    <Router>
      <div className="flex bg-brand-dark min-h-screen">
        {/* Left Navigation Sidebar */}
        <Sidebar />

        {/* Right Main Screen Panel */}
        <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
          {/* Top Status Header */}
          <Header />

          {/* Main Views Container */}
          <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-brand-dark">
            <div className="max-w-7xl mx-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/matches" element={<Matches />} />
                <Route path="/matches/:id" element={<MatchDetail />} />
                <Route path="/players" element={<Players />} />
                <Route path="/leaderboards" element={<Leaderboards />} />
                <Route path="/points-table" element={<PointsTable />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="*" element={<Dashboard />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
