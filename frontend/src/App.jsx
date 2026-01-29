import React, { useState, useEffect } from 'react';
import { RoleSelector } from './RoleSelector';
import { LoginForm } from './LoginForm';
import { StudentDashboard } from './StudentDashboard';
import { TeacherDashboard } from './TeacherDashboard';
import { PublicLanding } from './PublicLanding';
import { setAuthToken } from './api';
import './App.css';

export default function App() {
  const [screen, setScreen] = useState('public'); // public, role, login, student-dash, teacher-dash
  const [selectedRole, setSelectedRole] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (token) setAuthToken(token);
    if (userStr) {
      try { const parsed = JSON.parse(userStr); setUser(parsed); setScreen(parsed.role === 'teacher' ? 'teacher-dash' : 'student-dash'); }
      catch (e) { /* ignore */ }
    }
  }, []);

  const handleSelectRole = (role) => {
    setSelectedRole(role);
    setScreen('login');
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setScreen(userData.role === 'teacher' ? 'teacher-dash' : 'student-dash');
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedRole(null);
    setScreen('public');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthToken(null);
  };

  const handleBackFromLogin = () => {
    setSelectedRole(null);
    setScreen('role');
  };

  return (
    <div className="app">
      {screen === 'public' && (
        <PublicLanding onGetStarted={() => setScreen('role')} onBrowse={() => setScreen('role')} />
      )}
      {screen === 'role' && (
        <RoleSelector onSelectRole={handleSelectRole} />
      )}
      {screen === 'login' && selectedRole && (
        <LoginForm role={selectedRole} onLogin={handleLogin} onBack={handleBackFromLogin} />
      )}
      {screen === 'student-dash' && user && (
        <StudentDashboard user={user} onLogout={handleLogout} />
      )}
      {screen === 'teacher-dash' && user && (
        <TeacherDashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}
