import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { Login } from './Componants/pages/Login/Login';
import { Register } from './Componants/pages/Register/Register';
import { Dashboard } from './Componants/pages/Dashboard/Dashboard';
import { Project } from './Componants/pages/Projects/Project';
import { Task } from './Componants/pages/Tasks/Task';
import { Calander } from './Componants/pages/Calander/Calander';
import { Team } from './Componants/pages/Team/Team';
import { Report } from './Componants/pages/Reports/Report';
import { Setting } from './Componants/pages/Settings/Setting';
import { Profile } from './Componants/pages/Profile/Profile';
import { NotFound } from './Componants/pages/NotFound/NotFound';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const handleLogout = () => setIsAuthenticated(false);

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login onRegisterClick={() => {}} onLoginSuccess={() => setIsAuthenticated(true)} />} />
        <Route path="/register" element={<Register onLoginClick={() => {}} onRegisterSuccess={() => setIsAuthenticated(true)} />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/dashboard" element={<Dashboard onLogout={handleLogout} />} />
      <Route path="/projects" element={<Project onLogout={handleLogout} />} />
      <Route path="/tasks" element={<Task onLogout={handleLogout} />} />
      <Route path="/calendar" element={<Calander onLogout={handleLogout} />} />
      <Route path="/team" element={<Team onLogout={handleLogout} />} />
      <Route path="/reports" element={<Report onLogout={handleLogout} />} />
      <Route path="/settings" element={<Setting onLogout={handleLogout} />} />
      <Route path="/profile" element={<Profile onLogout={handleLogout} onNavigate={(view) => window.location.href = `/${view}`} />} />
      <Route path="*" element={<NotFound onGoHome={() => window.location.href = '/dashboard'} />} />
    </Routes>
  );
}

export default App;
