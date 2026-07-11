import React from 'react';
import './Profile.css';
import { Button } from '../../Button/Button';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { ProjectCard } from '../../ProjectCard/ProjectCard';

interface ProfileProps {
  onLogout: () => void;
  onNavigate: (view: string) => void;
}

export const Profile: React.FC<ProfileProps> = ({ onLogout, onNavigate }) => {
  return (
    <DashboardLayout activeItem="Profile" onNavItemClick={onNavigate} onLogout={onLogout}>
      <div className="profile-container">
        
        {/* Profile Header (Cover & Avatar) */}
        <div className="profile-header-card">
          <div className="profile-cover"></div>
          <div className="profile-info-section">
            <div className="profile-avatar-wrapper">
              <img 
                src="https://ui-avatars.com/api/?name=Biniyam&background=1a56db&color=fff&bold=true&size=120" 
                alt="User Avatar" 
                className="profile-avatar-img"
              />
              <span className="profile-status-badge"></span>
            </div>
            
            <div className="profile-details-wrapper">
              <div className="profile-text-info">
                <h1 className="profile-name">Biniyam</h1>
                <p className="profile-role">Product Designer & Admin</p>
                <div className="profile-location">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  San Francisco, CA
                </div>
              </div>
              <div className="profile-actions">
                <Button variant="outline" size="sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 16, height: 16, marginRight: 6 }}>
                    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                    <polyline points="16 6 12 2 8 6"></polyline>
                    <line x1="12" y1="2" x2="12" y2="15"></line>
                  </svg>
                  Share
                </Button>
                <Button variant="primary" size="sm" onClick={() => onNavigate('Settings')}>
                  Edit Profile
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Content (Left Column & Right Column) */}
        <div className="profile-content-grid">
          
          {/* Left Column */}
          <div className="profile-left-col">
            <div className="profile-card">
              <h2 className="profile-card-title">About Me</h2>
              <p className="profile-about-text">
                I'm a passionate Product Designer with over 5 years of experience in creating intuitive and engaging user experiences for SaaS applications. I love turning complex problems into simple, beautiful, and intuitive designs.
              </p>
              
              <div className="profile-divider"></div>
              
              <h2 className="profile-card-title">Skills</h2>
              <div className="profile-skills-tags">
                <span className="skill-tag">UI/UX Design</span>
                <span className="skill-tag">Figma</span>
                <span className="skill-tag">React</span>
                <span className="skill-tag">Prototyping</span>
                <span className="skill-tag">User Research</span>
              </div>
              
              <div className="profile-divider"></div>
              
              <h2 className="profile-card-title">Contact</h2>
              <ul className="profile-contact-list">
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  biniyam@example.com
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  +1 (555) 123-4567
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                  </svg>
                  www.biniyam.design
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column */}
          <div className="profile-right-col">
            <div className="profile-card">
              <div className="profile-section-header">
                <h2 className="profile-card-title">Recent Projects</h2>
                <a href="#" className="profile-see-all" onClick={(e) => { e.preventDefault(); onNavigate('Projects'); }}>See All</a>
              </div>
              
              <div className="profile-projects-grid">
                <ProjectCard 
                  title="Website Redesign" 
                  status="In Progress" 
                  progress={75} 
                  dueDate="May 25, 2025" 
                  team={['Alice', 'Bob', 'Charlie']} 
                />
                <ProjectCard 
                  title="ERP Dashboard" 
                  status="Completed" 
                  progress={100} 
                  dueDate="May 10, 2025" 
                  team={['Dave', 'Eve']} 
                />
              </div>
            </div>

            <div className="profile-card">
              <h2 className="profile-card-title">Recent Activity</h2>
              <div className="profile-activity-feed">
                <div className="activity-item">
                  <div className="activity-icon blue">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                  <div className="activity-details">
                    <p className="activity-text">Completed task <strong>"Design landing page"</strong></p>
                    <span className="activity-time">2 hours ago</span>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon purple">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </div>
                  <div className="activity-details">
                    <p className="activity-text">Commented on <strong>ERP Dashboard</strong></p>
                    <span className="activity-time">5 hours ago</span>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon orange">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="12" y1="18" x2="12" y2="12"></line>
                      <line x1="9" y1="15" x2="15" y2="15"></line>
                    </svg>
                  </div>
                  <div className="activity-details">
                    <p className="activity-text">Created a new project <strong>"Mobile App Design"</strong></p>
                    <span className="activity-time">Yesterday at 3:45 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </DashboardLayout>
  );
};
