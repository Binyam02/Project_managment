import { Card } from '../Card/Card';
import './TaskCard.css';

interface TaskCardProps {
  title: string;
  status: 'In Progress' | 'Completed' | 'Pending';
  dueDate: string;
  assignee: string;
}

export const TaskCard = ({ title, status, dueDate, assignee }: TaskCardProps) => {
  const getStatusColor = () => {
    switch (status) {
      case 'In Progress':
        return 'status-progress';
      case 'Completed':
        return 'status-completed';
      case 'Pending':
        return 'status-pending';
      default:
        return '';
    }
  };

  return (
    <Card className="task-card">
      <div className="task-card-header">
        <h3 className="task-title">{title}</h3>
        <span className={`task-status ${getStatusColor()}`}>{status}</span>
      </div>
      <div className="task-card-body">
        <div className="task-assignee">Owner: {assignee}</div>
        <div className="task-due-date">Due {dueDate}</div>
      </div>
    </Card>
  );
};
