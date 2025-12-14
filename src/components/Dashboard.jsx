import { useState } from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const [activeView, setActiveView] = useState('dashboard');

  const handleButtonClick = (buttonNumber) => {
    console.log(`Button ${buttonNumber} clicked`);
    // Add your logic here for each button
  };

  const handleNavClick = (view) => {
    setActiveView(view);
  };

  return (
    <div className="dashboard-container">
      {/* Navbar */}
      <nav className="dashboard-nav">
        <div className="nav-logo">
          <span className="logo-text">Dashboard</span>
        </div>
        <div className="nav-links">
          <button
            className={`nav-link ${activeView === 'dashboard' ? 'active' : ''}`}
            onClick={() => handleNavClick('dashboard')}
          >
            Dashboard
          </button>
          <button
            className={`nav-link ${activeView === 'settings' ? 'active' : ''}`}
            onClick={() => handleNavClick('settings')}
          >
            Settings
          </button>
          <button
            className={`nav-link ${activeView === 'profile' ? 'active' : ''}`}
            onClick={() => handleNavClick('profile')}
          >
            Profile
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="dashboard-content">
        <div className="dashboard-card">
          <h1 className="dashboard-title">Dashboard</h1>

          <div className="button-grid">
            <button
              className="dashboard-btn primary"
              onClick={() => handleButtonClick(1)}
            >
              <span className="btn-text">Choice 1</span>
              <span className="btn-hint">Click for action 1</span>
            </button>

            <button
              className="dashboard-btn secondary"
              onClick={() => handleButtonClick(2)}
            >
              <span className="btn-text">Choice 2</span>
              <span className="btn-hint">Click for action 2</span>
            </button>

            <button
              className="dashboard-btn tertiary"
              onClick={() => handleButtonClick(3)}
            >
              <span className="btn-text">Choice 3</span>
              <span className="btn-hint">Click for action 3</span>
            </button>
          </div>

          {/* Content based on active view */}
          <div className="view-content">
            {activeView === 'dashboard' && (
              <p className="view-text">
                Dashboard view is active. Select one of the buttons above.
              </p>
            )}
            {activeView === 'settings' && (
              <p className="view-text">
                Settings view - Configuration options will go here.
              </p>
            )}
            {activeView === 'profile' && (
              <p className="view-text">
                Profile view - User information will go here.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
