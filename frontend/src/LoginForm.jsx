import React, { useState } from 'react';
import { register as apiRegister, login as apiLogin, setAuthToken } from './api';

export const LoginForm = ({ role, onLogin, onBack }) => {
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password || (mode === 'register' && !name)) {
      alert('Please fill required fields');
      return;
    }
    setLoading(true);
    try {
      if (mode === 'register') {
        const res = await apiRegister(name, email, password, role);
        const { token, user } = res.data;
        setAuthToken(token);
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        onLogin(user);
      } else {
        const res = await apiLogin(email, password);
        const { token, user } = res.data;
        setAuthToken(token);
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        onLogin(user);
      }
    } catch (err) {
      const msg = err?.response?.data?.error || err.message || 'Error';
      alert(msg);
    }
    setLoading(false);
  };

  const title = mode === 'register' ? (role === 'teacher' ? 'Create Instructor Account' : 'Create Learner Account') : (role === 'teacher' ? 'Instructor Login' : 'Learner Login');
  const subtitle = mode === 'register' ? (role === 'teacher' ? 'Share your expertise' : 'Get started today') : (role === 'teacher' ? 'Share your expertise' : 'Start learning today');

  return (
    <div className="login-form-container">
      <div className="login-form">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <h2>{title}</h2>
        <p className="subtitle">{subtitle}</p>

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === 'register' ? 'Choose a secure password' : 'Your password'}
            />
          </div>

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Working...' : mode === 'login' ? 'Login' : 'Create account'}
          </button>

          <div className="auth-toggle">
            {mode === 'login' ? (
              <p>
                Don't have an account?{' '}
                <button type="button" className="link-btn" onClick={() => setMode('register')}>
                  Register
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button type="button" className="link-btn" onClick={() => setMode('login')}>
                  Login
                </button>
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
