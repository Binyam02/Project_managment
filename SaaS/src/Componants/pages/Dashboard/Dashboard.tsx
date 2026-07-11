import React, { useState } from 'react';
import './Dashboard.css';
import { Button } from '../../Button/Button';
import { StatesCard } from '../../StatesCard/StatesCard';
import { Input } from '../../Input/Input';
import { Modal } from '../../Modal/Modal';
import { Calendar } from '../../Calendar/Calendar';
import { ProjectCard } from '../../ProjectCard/ProjectCard';
import { TaskCard } from '../../TaskCard/TaskCard';
import { Chart } from '../../Chart/Chart';
import type { ChartData } from '../../Chart/Chart';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { createProject, fetchProjects } from '../../Services/api';
import type { Project } from '../../Services/api';

type Status = 'In Progress' | 'Completed' | 'Pending';

interface Task {
  title: string;
  status: Status;
  dueDate: string;
  assignee: string;
}

interface DashboardProps {
  onLogout: () => void;
  onNavigate?: (view: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  
  const [projects, setProjects] = useState<Project[]>([
    { id: 'p1', title: 'Project Alpha', status: 'In Progress', progress: 45, dueDate: '2026-09-30', team: ['Alice', 'Bob'] },
    { id: 'p2', title: 'Project Beta', status: 'Completed', progress: 100, dueDate: '2026-07-15', team: ['Charlie'] },
    { id: 'p3', title: 'Project Gamma', status: 'Pending', progress: 0, dueDate: '2026-10-10', team: ['Dana', 'Eli'] },
  ]);

  React.useEffect(() => {
    fetchProjects().then(data => {
      if (data && data.length > 0) setProjects(data);
    }).catch(() => console.warn('API fetch failed, using mock data'));
  }, []);

  const handleCreateProject = async () => {
    if (!newProjectName.trim()) return;
    
    const newProj: Omit<Project, 'id'> = {
      title: newProjectName,
      status: 'Pending',
      progress: 0,
      dueDate: new Date().toISOString().split('T')[0],
      team: ['Biniyam']
    };
    
    try {
      const created = await createProject(newProj);
      setProjects([...projects, created]);
    } catch (error) {
      console.warn("API failed, simulating success locally", error);
      setProjects([...projects, { ...newProj, id: Math.random().toString() }]);
    }
    
    setIsModalOpen(false);
    setNewProjectName('');
    setNewProjectDesc('');
  };

  const tasks: Task[] = [
    { title: 'Design Landing', status: 'In Progress', dueDate: '2026-08-15', assignee: 'Alice' },
    { title: 'Backend API', status: 'Completed', dueDate: '2026-07-01', assignee: 'Bob' },
    { title: 'User Testing', status: 'Pending', dueDate: '2026-09-10', assignee: 'Charlie' },
  ];

  // Sample data for Chart component
  const chartData: ChartData[] = [
    { label: 'Jan', value: 30 },
    { label: 'Feb', value: 45 },
    { label: 'Mar', value: 35 },
    { label: 'Apr', value: 50 },
    { label: 'May', value: 40 },
    { label: 'Jun', value: 60 },
  ];

  return (
    <DashboardLayout onLogout={onLogout}>
      <div className="dashboard-header-container">
        <div>
          <h1 className="dashboard-title">Welcome back, Biniyam! 👋</h1>
          <p className="dashboard-subtitle">Here's what's happening with your projects today.</p>
        </div>
        <div className="dashboard-actions">
          <Button variant="outline" size="md" onClick={onLogout}>Log Out</Button>
          <Button variant="primary" size="md" onClick={() => setIsModalOpen(true)}>+ New Project</Button>
        </div>
      </div>

      {/* Stats Cards Section */}
      <StatesCard />

      {/* Bottom Section */}
      <div className="dashboard-bottom-section">
        <Calendar />
        <Chart data={chartData} />
        {/* Projects Section */}
        <section className="dashboard-projects-section">
          <h2 className="dashboard-section-title">Projects</h2>
          <div className="dashboard-projects-grid">
            {projects.map((proj, idx) => (
              <ProjectCard
                key={idx}
                title={proj.title}
                status={proj.status}
                progress={proj.progress}
                dueDate={proj.dueDate}
                team={proj.team}
              />
            ))}
          </div>
        </section>
        {/* Tasks Section */}
        <section className="dashboard-tasks-section">
          <h2 className="dashboard-section-title">Tasks</h2>
          <div className="dashboard-tasks-grid">
            {tasks.map((task, idx) => (
              <TaskCard
                key={idx}
                title={task.title}
                status={task.status}
                dueDate={task.dueDate}
                assignee={task.assignee}
              />
            ))}
          </div>
        </section>
      </div>

      {/* New Project Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Create New Project"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleCreateProject}>Create Project</Button>
          </>
        }
      >
        <div className="modal-form-content">
          <Input 
            label="Project Name" 
            placeholder="e.g. Website Redesign" 
            fullWidth 
            value={newProjectName}
            onChange={(e) => setNewProjectName(e.target.value)}
          />
          <Input 
            label="Description" 
            placeholder="Brief description of the project" 
            fullWidth 
            value={newProjectDesc}
            onChange={(e) => setNewProjectDesc(e.target.value)}
          />
        </div>
      </Modal>
    </DashboardLayout>
  );
};
