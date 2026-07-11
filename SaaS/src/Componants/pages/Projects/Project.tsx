import React from 'react';
import './Project.css';
import { Button } from '../../Button/Button';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { projectsList } from '../../Data/Project';

interface ProjectProps {
  onLogout: () => void;
  onNavigate?: (view: string) => void;
}

export const Project: React.FC<ProjectProps> = ({ onLogout }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'status-progress';
      case 'In Review': return 'status-review';
      case 'Pending': return 'status-pending';
      default: return '';
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'In Progress': return '#1A56DB';
      case 'In Review': return '#7C3AED';
      case 'Pending': return '#F59E0B';
      default: return '#1A56DB';
    }
  };

  return (
    <DashboardLayout onLogout={onLogout}>
      <div className="projects-page-header">
        <h1 className="projects-page-title">Projects</h1>
        <Button variant="primary" size="sm">+ New Project</Button>
      </div>

      <div className="projects-controls">
        <div className="projects-search">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" placeholder="Search projects..." className="projects-search-input" />
        </div>
        <div className="projects-filters">
          <select className="projects-select">
            <option>All Status</option>
            <option>In Progress</option>
            <option>In Review</option>
            <option>Pending</option>
          </select>
          <select className="projects-select">
            <option>Newest</option>
            <option>Oldest</option>
          </select>
        </div>
      </div>

      <div className="projects-list">
        {projectsList.map((project) => (
          <div key={project.id} className="project-list-item">
            <div className="project-item-main">
              <div className="project-item-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#1A56DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
              </div>
              <div className="project-item-info">
                <h3 className="project-item-title">{project.title}</h3>
                <span className="project-item-due">Due {project.dueDate}</span>
              </div>
            </div>

            <div className="project-item-team">
              {project.team.map((member, i) => (
                <div key={i} className="team-avatar" style={{ zIndex: project.team.length - i }}>
                  <img src={`https://ui-avatars.com/api/?name=${member}&background=random&color=fff&bold=true&size=32`} alt={member} />
                </div>
              ))}
            </div>

            <div className="project-item-progress-container">
              <div className="progress-bar-bg">
                <div 
                  className="progress-bar-fill" 
                  style={{ 
                    width: `${project.progress}%`,
                    backgroundColor: getProgressColor(project.status)
                  }} 
                />
              </div>
              <span className="progress-text">{project.progress}%</span>
            </div>

            <div className="project-item-status">
              <span className={`status-badge ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};
