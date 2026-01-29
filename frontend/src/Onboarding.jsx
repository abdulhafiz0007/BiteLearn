import React, { useState } from 'react';
import { onboarding } from './api';

export const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [userId, setUserId] = useState('');
  const [interests, setInterests] = useState([]);
  const [level, setLevel] = useState('beginner');
  const [loading, setLoading] = useState(false);

  const subjects = ['Mathematics', 'Physics', 'IT'];

  const toggleSubject = (subject) => {
    setInterests((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
  };

  const handleSubmit = async () => {
    if (!userId || interests.length === 0) {
      alert('Please enter ID and select at least one subject');
      return;
    }
    setLoading(true);
    try {
      await onboarding(userId, interests, level);
      onComplete({ userId, interests, level });
    } catch (err) {
      alert('Error: ' + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="onboarding-container">
      <h1>Welcome to BiteLearn</h1>
      <p>Personalized micro-learning for Math, Physics & IT</p>
      
      <div className="form-group">
        <label>Your ID:</label>
        <input
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="student123"
        />
      </div>

      <div className="form-group">
        <label>Select Your Interests:</label>
        <div className="checkboxes">
          {subjects.map((subject) => (
            <label key={subject}>
              <input
                type="checkbox"
                checked={interests.includes(subject)}
                onChange={() => toggleSubject(subject)}
              />
              {subject}
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>Current Level:</label>
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? 'Loading...' : 'Continue'}
      </button>
    </div>
  );
};
