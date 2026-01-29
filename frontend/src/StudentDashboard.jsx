import React, { useState, useEffect } from 'react';
import { getVideoLessons, getStudyPlan, setAuthToken } from './api';
import { IconSearch, IconStar, IconUsers, IconClock, IconBook, IconBack, CategoryBadge, LevelBadge } from './icons';

export const StudentDashboard = ({ user, onLogout }) => {
  const [lessons, setLessons] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'IT', 'Mathematics', 'Physics', 'Business', 'Design', 'Marketing', 'Other'];

  useEffect(() => {
    loadLessons();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadLessons = async () => {
    setLoading(true);
    try {
      const res = await getVideoLessons();
      const videos = res.data?.videos || res.data || [];
      if (videos.length > 0) {
        setLessons(videos);
      }
    } catch (err) {
      console.error('Failed to load lessons:', err);
      if (err?.response?.status === 401) {
        alert('Please login to view lessons');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setAuthToken(null);
        window.location.reload();
      }
    } finally {
      setLoading(false);
    }
  };

  const filteredLessons = lessons.filter(lesson => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          lesson.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || lesson.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="student-dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1 className="logo">BiteLearn</h1>
          <p className="subtitle">Master skills at your pace</p>
        </div>
        <div className="header-right">
          <span className="user-name">{user.name}</span>
          <button className="logout-btn" onClick={onLogout}>Sign out</button>
        </div>
      </header>

      {!selectedLesson ? (
        <>
          <div className="search-filter-bar">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search lessons, instructors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="search-icon"><IconSearch /></span>
            </div>

            <div className="category-filter">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`category-btn ${filterCategory === cat ? 'active' : ''}`}
                  onClick={() => setFilterCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="lessons-grid">
            {filteredLessons.length > 0 ? (
              filteredLessons.map(lesson => (
                <div
                  key={lesson.id}
                  className="lesson-card"
                  onClick={() => setSelectedLesson(lesson)}
                >
                  <div className="lesson-thumbnail">
                    {lesson.url ? <IconBook /> : lesson.thumbnail}
                  </div>
                  <div className="lesson-info">
                    <h3>{lesson.title}</h3>
                    <p className="instructor">{lesson.instructor}</p>
                    <div className="lesson-meta">
                      <CategoryBadge category={lesson.category} />
                      <LevelBadge level={lesson.level} />
                    </div>
                    <div className="lesson-stats">
                      <span><IconStar /> {(lesson.rating || 0).toFixed(1)}</span>
                      <span><IconUsers /> {(lesson.students || 0).toLocaleString()}</span>
                      <span><IconClock /> {lesson.duration}m</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 20px', color: '#999' }}>
                <p>No lessons found matching your search</p>
              </div>
            )}
          </div>
        </>
      ) : (
        <LessonView lesson={selectedLesson} onBack={() => setSelectedLesson(null)} />
      )}
    </div>
  );
};

const LessonView = ({ lesson, onBack }) => {
  return (
    <div className="lesson-view">
      <button className="back-btn-large" onClick={onBack}><IconBack /> Back to lessons</button>

      <div className="lesson-header">
        <div className="lesson-thumbnail-large">
          {lesson.url ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px' }}>
              🎬
            </div>
          ) : (
            lesson.thumbnail || '📺'
          )}
        </div>
        <div className="lesson-details">
          <h1>{lesson.title}</h1>
          <p className="instructor-large">Instructor: <strong>{lesson.instructor}</strong></p>
          <div className="lesson-info-bar">
            <span><IconStar /> {(lesson.rating || 0).toFixed(1)} rating</span>
            <span><IconUsers /> {(lesson.students || 0).toLocaleString()} students</span>
            <span><IconClock /> {lesson.duration} minutes</span>
            <span><IconBook /> {lesson.category} • {lesson.level}</span>
          </div>
          <button className="enroll-btn">Enroll Now</button>
        </div>
      </div>

      {lesson.url ? (
        <div className="video-player-section">
          <video 
            controls 
            style={{
              width: '100%',
              borderRadius: '12px',
              backgroundColor: '#000',
              maxHeight: '600px'
            }}
          >
            <source src={lesson.url} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      ) : (
        <div className="video-player-section">
          <div className="video-skeleton">
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>📺</div>
            <div className="skeleton-text">Video Player</div>
            <div className="skeleton-controls">
              <div className="control">Preview only</div>
            </div>
          </div>
        </div>
      )}

      <div className="lesson-description">
        <h2>About this lesson</h2>
        <p>{lesson.description || 'No description available for this lesson.'}</p>
      </div>
    </div>
  );
};
