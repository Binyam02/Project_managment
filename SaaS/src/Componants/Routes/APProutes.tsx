import React, { useState } from 'react';
import { Login } from '../pages/Login/Login';
import { Register } from '../pages/Register/Register';
import { Dashboard } from '../pages/Dashboard/Dashboard';
import { Project } from '../pages/Projects/Project';
import { Task } from '../pages/Tasks/Task';
import { Calander } from '../pages/Calander/Calander';
import { Team } from '../pages/Team/Team';
import { Report } from '../pages/Reports/Report';
import { Setting } from '../pages/Settings/Setting';
import { Profile } from '../pages/Profile/Profile';
import { NotFound } from '../pages/NotFound/NotFound';

export const APProutes: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [appView, setAppView] = useState<string>('Dashboard');

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAppView('Dashboard'); // Reset view on logout
  };
  const handleNavigate = (view: string) => setAppView(view);

  if (!isAuthenticated) {
    if (authView === 'register') {
      return <Register onLoginClick={() => setAuthView('login')} onRegisterSuccess={() => setIsAuthenticated(true)} />;
    }
    return <Login onRegisterClick={() => setAuthView('register')} onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  switch (appView) {
    case 'Dashboard':
      return <Dashboard onLogout={handleLogout} onNavigate={handleNavigate} />;
    case 'Projects':
      return <Project onLogout={handleLogout} onNavigate={handleNavigate} />;
    case 'Tasks':
      return <Task onLogout={handleLogout} onNavigate={handleNavigate} />;
    case 'Calendar':
      return <Calander onLogout={handleLogout} onNavigate={handleNavigate} />;
    case 'Team':
      return <Team onLogout={handleLogout} onNavigate={handleNavigate} />;
    case 'Reports':
      return <Report onLogout={handleLogout} onNavigate={handleNavigate} />;
    case 'Settings':
      return <Setting onLogout={handleLogout} onNavigate={handleNavigate} />;
    case 'Profile':
      return <Profile onLogout={handleLogout} onNavigate={handleNavigate} />;
    default:
      return <NotFound onGoHome={() => setAppView('Dashboard')} />;
  }
};
