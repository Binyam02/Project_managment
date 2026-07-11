import React, { useState } from 'react';
import './Setting.css';
import { Button } from '../../Button/Button';
import { Input } from '../../Input/Input';
import { DashboardLayout } from '../../layouts/DashboardLayout';

interface SettingProps {
  onLogout: () => void;
  onNavigate?: (view: string) => void;
}

export const Setting: React.FC<SettingProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);
  const [marketingNotif, setMarketingNotif] = useState(true);

  return (
    <DashboardLayout onLogout={onLogout}>
      <div className="setting-page-header">
        <div>
          <h1 className="setting-page-title">Settings</h1>
          <p className="setting-page-subtitle">Manage your account settings and preferences.</p>
        </div>
        <Button variant="primary" size="md">Save Changes</Button>
      </div>

      <div className="setting-container">
        {/* Settings Sidebar Tabs */}
        <aside className="setting-sidebar">
          <nav className="setting-nav">
            <button 
              className={`setting-nav-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              Profile
            </button>
            <button 
              className={`setting-nav-item ${activeTab === 'account' ? 'active' : ''}`}
              onClick={() => setActiveTab('account')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              Account Security
            </button>
            <button 
              className={`setting-nav-item ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
              Notifications
            </button>
            <button 
              className={`setting-nav-item ${activeTab === 'appearance' ? 'active' : ''}`}
              onClick={() => setActiveTab('appearance')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
              Appearance
            </button>
          </nav>
        </aside>

        {/* Settings Content */}
        <div className="setting-content">
          {activeTab === 'profile' && (
            <div className="setting-section">
              <h2 className="setting-section-title">Profile Information</h2>
              <div className="setting-divider" />
              
              <div className="setting-avatar-section">
                <img 
                  src="https://ui-avatars.com/api/?name=Biniyam&background=1a56db&color=fff&bold=true&size=80" 
                  alt="Profile Avatar" 
                  className="setting-avatar-img"
                />
                <div className="setting-avatar-actions">
                  <Button variant="outline" size="sm">Change Avatar</Button>
                  <p className="setting-avatar-hint">JPG, GIF or PNG. 1MB max.</p>
                </div>
              </div>

              <div className="setting-form-grid">
                <div className="form-group">
                  <Input label="First Name" defaultValue="Biniyam" fullWidth />
                </div>
                <div className="form-group">
                  <Input label="Last Name" defaultValue="Admin" fullWidth />
                </div>
                <div className="form-group span-full">
                  <Input label="Email Address" type="email" defaultValue="biniyam@example.com" fullWidth />
                </div>
                <div className="form-group span-full">
                  <label className="input-label">Bio</label>
                  <textarea className="setting-textarea" rows={4} defaultValue="I am a software engineer and admin of TaskFlow." />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="setting-section">
              <h2 className="setting-section-title">Notification Preferences</h2>
              <div className="setting-divider" />
              
              <div className="toggle-list">
                <div className="toggle-item">
                  <div className="toggle-info">
                    <h3 className="toggle-title">Email Notifications</h3>
                    <p className="toggle-desc">Receive activity updates via email.</p>
                  </div>
                  <label className="switch">
                    <input type="checkbox" checked={emailNotif} onChange={(e) => setEmailNotif(e.target.checked)} />
                    <span className="slider round"></span>
                  </label>
                </div>

                <div className="toggle-item">
                  <div className="toggle-info">
                    <h3 className="toggle-title">Push Notifications</h3>
                    <p className="toggle-desc">Receive notifications directly on your device.</p>
                  </div>
                  <label className="switch">
                    <input type="checkbox" checked={pushNotif} onChange={(e) => setPushNotif(e.target.checked)} />
                    <span className="slider round"></span>
                  </label>
                </div>

                <div className="toggle-item">
                  <div className="toggle-info">
                    <h3 className="toggle-title">Marketing Emails</h3>
                    <p className="toggle-desc">Receive updates about new features and promotions.</p>
                  </div>
                  <label className="switch">
                    <input type="checkbox" checked={marketingNotif} onChange={(e) => setMarketingNotif(e.target.checked)} />
                    <span className="slider round"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {(activeTab === 'account' || activeTab === 'appearance') && (
            <div className="setting-section">
              <h2 className="setting-section-title">
                {activeTab === 'account' ? 'Account Security' : 'Appearance'}
              </h2>
              <div className="setting-divider" />
              <div className="setting-placeholder">
                <p>Configuration options for {activeTab === 'account' ? 'security' : 'appearance'} will go here.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};
