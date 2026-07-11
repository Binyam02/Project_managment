import React from 'react';
import './Team.css';
import { Button } from '../../Button/Button';
import { DashboardLayout } from '../../layouts/DashboardLayout';

interface TeamProps {
  onLogout: () => void;
  onNavigate?: (view: string) => void;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  status: 'Online' | 'Offline';
}

const teamMembers: TeamMember[] = [
  { id: '1', name: 'Biniyam', role: 'Admin', email: 'biniyam@example.com', status: 'Online' },
  { id: '2', name: 'Alice Smith', role: 'Designer', email: 'alice.s@example.com', status: 'Online' },
  { id: '3', name: 'Bob Jones', role: 'Developer', email: 'bob.j@example.com', status: 'Offline' },
  { id: '4', name: 'Charlie Brown', role: 'Project Manager', email: 'charlie.b@example.com', status: 'Online' },
  { id: '5', name: 'Dana White', role: 'Marketing', email: 'dana.w@example.com', status: 'Offline' },
  { id: '6', name: 'Eli Vance', role: 'Developer', email: 'eli.v@example.com', status: 'Online' },
  { id: '7', name: 'Frank Castle', role: 'Security', email: 'frank.c@example.com', status: 'Offline' },
  { id: '8', name: 'Grace Hopper', role: 'Lead Developer', email: 'grace.h@example.com', status: 'Online' },
];

export const Team: React.FC<TeamProps> = ({ onLogout }) => {
  return (
    <DashboardLayout onLogout={onLogout}>
      <div className="team-page-header">
        <h1 className="team-page-title">Team Members</h1>
        <Button variant="primary" size="sm">+ Invite Member</Button>
      </div>

      <div className="team-controls">
        <div className="team-search">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" placeholder="Search team members..." className="team-search-input" />
        </div>
        <div className="team-filters">
          <select className="team-select">
            <option>All Roles</option>
            <option>Admin</option>
            <option>Developer</option>
            <option>Designer</option>
            <option>Manager</option>
          </select>
          <select className="team-select">
            <option>All Status</option>
            <option>Online</option>
            <option>Offline</option>
          </select>
        </div>
      </div>

      <div className="team-grid">
        {teamMembers.map(member => (
          <div key={member.id} className="team-card">
            <div className="team-card-header">
              <div className="team-avatar-container">
                <img 
                  src={`https://ui-avatars.com/api/?name=${member.name}&background=random&color=fff&bold=true&size=64`} 
                  alt={member.name} 
                  className="team-avatar-img"
                />
                <span className={`team-status-indicator ${member.status === 'Online' ? 'online' : 'offline'}`}></span>
              </div>
              <button className="team-more-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="5" r="1"></circle>
                  <circle cx="12" cy="12" r="1"></circle>
                  <circle cx="12" cy="19" r="1"></circle>
                </svg>
              </button>
            </div>
            
            <div className="team-card-body">
              <h3 className="team-member-name">{member.name}</h3>
              <p className="team-member-role">{member.role}</p>
              <div className="team-member-contact">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <span>{member.email}</span>
              </div>
            </div>
            
            <div className="team-card-footer">
              <button className="team-action-btn message-btn">Message</button>
              <button className="team-action-btn profile-btn">Profile</button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};
