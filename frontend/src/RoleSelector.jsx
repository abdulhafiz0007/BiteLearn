import React, { useState } from 'react';

export const RoleSelector = ({ onSelectRole }) => {
  const [hovering, setHovering] = useState(null);

  return (
    <div className="role-selector">
      <div className="role-selector-content">
        <h1>BiteLearn</h1>
        <p>Learn from experts. Share your knowledge.</p>

        <div className="role-cards">
          <div
            className={`role-card ${hovering === 'student' ? 'hover' : ''}`}
            onMouseEnter={() => setHovering('student')}
            onMouseLeave={() => setHovering(null)}
            onClick={() => onSelectRole('student')}
          >
            <div className="role-icon">👨‍🎓</div>
            <h3>I'm Learning</h3>
            <p>Discover video lessons and expand your skills</p>
            <button>Enter as Student</button>
          </div>

          <div
            className={`role-card ${hovering === 'teacher' ? 'hover' : ''}`}
            onMouseEnter={() => setHovering('teacher')}
            onMouseLeave={() => setHovering(null)}
            onClick={() => onSelectRole('teacher')}
          >
            <div className="role-icon">👨‍🏫</div>
            <h3>I'm Teaching</h3>
            <p>Upload lessons and inspire learners worldwide</p>
            <button>Enter as Teacher</button>
          </div>
        </div>
      </div>
    </div>
  );
};
