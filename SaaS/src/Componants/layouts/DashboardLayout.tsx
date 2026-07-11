import { useState, type ReactNode } from 'react';
import { Sidebar } from '../Sidebar/Sidebar';
import { SearchBar } from '../SearchBar/SearchBar';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import './DashboardLayout.css';

interface DashboardLayoutProps {
  children: ReactNode;
  onLogout?: () => void;
  activeItem?: string;
  onNavItemClick?: (view: string) => void;
}

export const DashboardLayout = ({ children, onLogout }: DashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside className={`dl-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <Sidebar onLogout={onLogout} />
      </aside>

      {/* Main Area */}
      <div className="dl-main">
        {/* Top Header Bar */}
        <header className="dl-header">
          {/* Left: Hamburger + Search */}
          <div className="dl-header-left">
            <button
              className="dl-hamburger"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Toggle sidebar"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <SearchBar />
          </div>

          {/* Right: Actions + Profile */}
          <div className="dl-header-right">
            <ThemeToggle />

            {/* Settings Icon */}
            <button className="dl-header-icon" aria-label="Settings">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </button>

            {/* Notification Bell */}
            <button className="dl-header-icon dl-bell" aria-label="Notifications">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="dl-bell-badge" />
            </button>

            {/* Divider */}
            <div className="dl-header-divider" />

            {/* User Profile */}
            <div className="dl-user-profile">
              <div className="dl-avatar">
                <img
                  src="https://ui-avatars.com/api/?name=Biniyam&background=1a56db&color=fff&bold=true&size=40"
                  alt="User avatar"
                />
                <span className="dl-avatar-status" />
              </div>
              <div className="dl-user-info">
                <span className="dl-user-name">Biniyam</span>
                <span className="dl-user-role">Admin</span>
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <main className="dl-content">
          {children}
        </main>
      </div>
    </div>
  );
};
