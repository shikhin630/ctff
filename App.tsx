
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Challenges } from './pages/Challenges';
import { Scoreboard } from './pages/Scoreboard';
import { About } from './pages/About';
import { Auth } from './pages/Auth';
import { Team } from './pages/Team';
import { SectorControl } from './pages/SectorControl';

// Protective wrapper to ensure user is authenticated and has a team
const RestrictedGuard: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const isAuthenticated = localStorage.getItem('nebula_auth') === 'true';
  const hasTeam = !!localStorage.getItem('nebula_team_name') && localStorage.getItem('nebula_team_name') !== 'Unaligned Voyager';

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  if (!hasTeam) {
    return <Navigate to="/team" replace />;
  }

  return children;
};

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
            path="/challenges" 
            element={
              <RestrictedGuard>
                <Challenges />
              </RestrictedGuard>
            } 
          />
          <Route path="/scoreboard" element={<Scoreboard />} />
          <Route 
            path="/intel" 
            element={
              <RestrictedGuard>
                <About />
              </RestrictedGuard>
            } 
          />
          <Route path="/auth" element={<Auth />} />
          <Route path="/team" element={<Team />} />
          {/* Obfuscated Admin Route */}
          <Route path="/bridge-control-nexus-09" element={<SectorControl />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
