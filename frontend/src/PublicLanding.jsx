import React from 'react';

export const PublicLanding = ({ onGetStarted, onBrowse }) => {
  return (
    <div className="public-landing" style={{minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40}}>
      <div style={{maxWidth: 1100, width: '100%', display: 'flex', gap: 40, alignItems: 'center'}}>
        <div style={{flex: 1}}>
          <h1 style={{fontSize: 48, color: '#1a1a1a', marginBottom: 20}}>BiteLearn — Master skills, bit by bit</h1>
          <p style={{fontSize: 18, color: '#666', marginBottom: 30}}>Short, practical video lessons for Math, Physics and IT. Learn on the go, at your pace.</p>
          <div style={{display: 'flex', gap: 16}}>
            <button className="primary-btn" onClick={onGetStarted}>Get started</button>
            <button className="secondary-btn" onClick={onBrowse}>Browse lessons</button>
          </div>
        </div>
        <div style={{flex: 1}}>
          <div style={{height: 360, borderRadius: 12, background: 'linear-gradient(135deg,#667eea,#764ba2)'}}></div>
        </div>
      </div>
    </div>
  );
};
