import React from 'react';
import './Task.css';
import { Button } from '../../Button/Button';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { kanbanData } from '../../Data/Task';

interface TaskProps {
  onLogout: () => void;
  onNavigate?: (view: string) => void;
}

export const Task: React.FC<TaskProps> = ({ onLogout }) => {
  return (
    <DashboardLayout onLogout={onLogout}>
      <div className="tasks-page-header">
        <h1 className="tasks-page-title">Tasks Board</h1>
        <Button variant="primary" size="sm">+ New Task</Button>
      </div>

      <div className="kanban-board">
        {kanbanData.map(column => (
          <div key={column.id} className="kanban-column" style={{ backgroundColor: column.bgColor }}>
            <div className="kanban-column-header">
              <h3 className="kanban-column-title" style={{ color: column.titleColor }}>{column.title}</h3>
              <span className="kanban-task-count">{column.tasks.length} tasks</span>
            </div>
            
            <div className="kanban-tasks-list">
              {column.tasks.map(task => (
                <div key={task.id} className="kanban-card">
                  <h4 className="kanban-card-title">{task.title}</h4>
                  <p className="kanban-card-project">{task.project}</p>
                  <div className="kanban-card-footer">
                    <div className="kanban-card-date">
                      <span className="kanban-priority-dot" style={{ backgroundColor: task.priorityColor }}></span>
                      {task.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="kanban-add-task-btn">
              + Add Task
            </button>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};
