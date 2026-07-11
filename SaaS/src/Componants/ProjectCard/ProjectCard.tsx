import { Card } from '../Card/Card';
import './ProjectCard.css';

interface ProjectCardProps {
  title: string;
  status: 'In Progress' | 'Completed' | 'Pending' | 'In Review';
  progress: number;
  dueDate: string;
  team: string[];
}

export const ProjectCard = ({ title, status, progress, dueDate, team }: ProjectCardProps) => {
  const getStatusColor = () => {
    switch (status) {
      case 'In Progress': return 'status-progress';
      case 'Completed': return 'status-completed';
      case 'Pending': return 'status-pending';
      case 'In Review': return 'status-review';
      default: return '';
    }
  };

  return (
    <Card className="project-card">
      <div className="project-card-header">
        <h3 className="project-title">{title}</h3>
        <span className={`project-status ${getStatusColor()}`}>{status}</span>
      </div>
      
      <div className="project-progress-section">
        <div className="progress-labels">
          <span className="progress-text">Progress</span>
          <span className="progress-value">{progress}%</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="project-card-footer">
        <div className="project-team">
          {team.map((member, idx) => (
            <div key={idx} className="team-avatar" title={member}>
              {member.charAt(0)}
            </div>
          ))}
        </div>
        <div className="project-due-date">
          Due {dueDate}
        </div>
      </div>
    </Card>
  );
};
