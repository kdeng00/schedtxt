import { useState } from 'react';

import AddContact from './AddContact';
// import ViewContact from './ViewContact';
import ViewSentMessages from './ViewSentMessages';

import './Dashboard.css';
import SendMessageWizardModal from './SendMessageWizard/SendMessageWizardModal';
import ViewContactWizardModal from './ViewContactWizard/ViewContactWizardModal';

const Dashboard = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isViewContactWizardOpen, setIsViewContactWizardOpen] = useState(false);
  const [isViewSentMessagesOpen, setViewSentMessagesOpen] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  // const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleAddContactClick = () => {
    setShowContactForm(true);
  };

  const handleContactSuccess = (contactData) => {
    console.log('Contact created successfully:', contactData);

    // You could:
    // 1. Refresh the contacts list if you have one
    // 2. Show a success notification
    // 3. Update local state with the new contact
  };

  const handleWizardComplete = () => {
    // Add your logic here for each button
    setIsWizardOpen(false);
  };

  const handleWizardClose = () => {
    setIsWizardOpen(false);
  };

  const handleViewWizardComplete = () => {
    setIsViewContactWizardOpen(false);
  };

  const handleViewWizardClose = () => {
    setIsViewContactWizardOpen(false);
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
              onClick={() => setIsWizardOpen(true)}
            >
              <span className="btn-text">Send Message</span>
              <span className="btn-hint">Send a message</span>
            </button>

            <SendMessageWizardModal
              isOpen={isWizardOpen}
              onClose={handleWizardClose}
              onComplete={handleWizardComplete}
            />

            <button
              className="dashboard-btn primary"
              onClick={() => setViewSentMessagesOpen(true)}
            >
              <span className="btn-text">Sent messages</span>
              <span className="btn-hint">View sent messages</span>
            </button>

            <ViewSentMessages
              isOpen={isViewSentMessagesOpen}
              onClose={() => setViewSentMessagesOpen(false)}
            />

            <button
              className="dashboard-btn secondary"
              onClick={() => handleAddContactClick()}
            >
              <span className="btn-text">Add Contact</span>
              <span className="btn-hint">
                Create contacts to send text messages
              </span>
            </button>

            {/* Contact Form Modal - Now self-contained */}
            <AddContact
              isOpen={showContactForm}
              onClose={() => setShowContactForm(false)}
              onSuccess={handleContactSuccess}
            />

            <button
              className="dashboard-btn tertiary"
              onClick={() => setIsViewContactWizardOpen(true)}
              style={{
                padding: '12px 24px',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '16px',
              }}
            >
              <span className="btn-text">View Contact</span>
              <span className="btn-hint">View created contacts</span>
            </button>

            <ViewContactWizardModal
              isOpen={isViewContactWizardOpen}
              onClose={handleViewWizardClose}
              onComplete={handleViewWizardComplete}
              title="Item List"
            />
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
