import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import ScaleSimulator from './components/ScaleSimulator';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--primary)', borderRadius: '8px' }}></div>
          <span>ScaleWatch AI</span>
        </div>

        <nav className="nav-links">
          <div
            className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </div>
          <div
            className={`nav-link ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            Reports
          </div>
        </nav>

        <div style={{ marginTop: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          System Version 1.0.0
        </div>
      </aside>

      <main className="main-content">
        {activeTab === 'dashboard' ? <Dashboard /> : <Reports />}

        {/* Simulator at the bottom for testing */}
        <ScaleSimulator />
      </main>
    </div>
  );
}

export default App;
