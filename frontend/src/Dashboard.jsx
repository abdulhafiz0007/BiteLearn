import React, { useState, useEffect } from 'react';
import { getStudyPlan } from './api';

export const Dashboard = ({ userId, interests, level, onLogout }) => {
  const [plan, setPlan] = useState(null);
  const [streak, setStreak] = useState(3); // Demo: 3-day streak
  const [xp, setXp] = useState(240);
  const [levelNum, setLevelNum] = useState(2);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userId) {
      loadPlan();
    }
  }, [userId]);

  const loadPlan = async () => {
    setLoading(true);
    try {
      const res = await getStudyPlan(userId);
      setPlan(res.data.plan);
    } catch (err) {
      console.error('Failed to load plan:', err);
    }
    setLoading(false);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>BiteLearn Dashboard</h1>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </header>

      <div className="user-info">
        <p>Welcome, <strong>{userId}</strong></p>
        <p>Interests: {interests.join(', ')}</p>
        <p>Level: <strong>{level}</strong></p>
      </div>

      <div className="gamification-bar">
        <div className="stat">
          <span className="icon">🔥</span>
          <div>Streak: <strong>{streak} days</strong></div>
        </div>
        <div className="stat">
          <span className="icon">⭐</span>
          <div>XP: <strong>{xp}</strong></div>
        </div>
        <div className="stat">
          <span className="icon">📊</span>
          <div>Level: <strong>{levelNum}</strong></div>
        </div>
      </div>

      <div className="study-plan-section">
        <h2>📅 Today's Study Plan</h2>
        {loading ? (
          <p>Loading...</p>
        ) : plan && plan.length > 0 ? (
          <div className="plan-list">
            {plan.slice(0, 3).map((item) => (
              <div key={item.day} className="plan-item">
                <div className="plan-topic">{item.topic}</div>
                <div className="plan-duration">{item.durationMinutes} min</div>
                <button className="start-btn">Start</button>
              </div>
            ))}
          </div>
        ) : (
          <p>No plan yet. Generate one below.</p>
        )}
        <button className="reload-btn" onClick={loadPlan}>Refresh Plan</button>
      </div>

      <div className="progress-section">
        <h2>📊 Overall Progress</h2>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '65%' }}></div>
        </div>
        <p>65% complete</p>
      </div>

      <div className="analytics-section">
        <h2>💡 Strengths & Weaknesses</h2>
        <div className="analytics">
          <div className="strength">
            <strong>Strong:</strong> Physics (85%)
          </div>
          <div className="weakness">
            <strong>Needs Work:</strong> IT (35%)
          </div>
        </div>
      </div>
    </div>
  );
};
