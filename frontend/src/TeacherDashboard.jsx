import React, { useState, useEffect } from 'react';
import { IconUpload, IconVideo, IconTrendingUp, IconStar } from './icons';

export const TeacherDashboard = ({ user, onLogout }) => {
  const [videos, setVideos] = useState([]);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: 'IT',
    description: '',
    duration: '',
    level: 'Beginner',
    videoFile: null
  });
  const [uploading, setUploading] = useState(false);

  // Load videos on mount
  useEffect(() => {
    const loadVideos = async () => {
      try {
        const response = await fetch('/api/videos', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        if (response.ok) {
          const data = await response.json();
          setVideos(data.videos || []);
        }
      } catch (err) {
        console.error('Error loading videos:', err);
      }
    };
    loadVideos();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'videoFile') {
      setFormData(prev => ({ ...prev, videoFile: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmitVideo = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.duration || !formData.videoFile) {
      alert('Please fill all required fields and select a video file');
      return;
    }
    setUploading(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('category', formData.category);
      formDataToSend.append('duration', formData.duration);
      formDataToSend.append('level', formData.level);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('videoFile', formData.videoFile);

      const token = localStorage.getItem('token');
      const response = await fetch('/api/videos', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Upload failed');
      }

      const result = await response.json();
      setVideos([result.video, ...videos]);
      setFormData({ title: '', category: 'IT', description: '', duration: '', level: 'Beginner', videoFile: null });
      setShowUploadForm(false);
      alert('Video uploaded successfully!');
    } catch (err) {
      alert('Upload error: ' + err.message);
    }
    setUploading(false);
  };

  const totalViews = videos.reduce((sum, v) => sum + (v.views || 0), 0);
  const totalVideos = videos.length;
  const avgRating = 4.8;

  return (
    <div className="teacher-dashboard-container">
      {/* Header */}
      <header className="teacher-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="logo">BiteLearn</h1>
            <span className="role-badge">Instructor</span>
          </div>
          <div className="header-right">
            <div className="user-info">
              <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
              <div>
                <p className="user-name">{user.name}</p>
                <p className="user-email">{user.email}</p>
              </div>
            </div>
            <button className="logout-btn" onClick={onLogout}>Sign out</button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="teacher-main">
        {/* Top Stats */}
        <div className="stats-container">
          <div className="stat-box">
            <div className="stat-icon-wrapper video-icon">
              <IconVideo />
            </div>
            <div className="stat-info">
              <h3>{totalVideos}</h3>
              <p>Videos Created</p>
            </div>
          </div>
          
          <div className="stat-box">
            <div className="stat-icon-wrapper views-icon">
              <IconTrendingUp />
            </div>
            <div className="stat-info">
              <h3>{totalViews.toLocaleString()}</h3>
              <p>Total Views</p>
            </div>
          </div>
          
          <div className="stat-box">
            <div className="stat-icon-wrapper rating-icon">
              <IconStar />
            </div>
            <div className="stat-info">
              <h3>{avgRating}</h3>
              <p>Average Rating</p>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="teacher-content-area">
          {/* Upload Form Card */}
          <section className="upload-section">
            <div className="section-header">
              <h2>Create New Lesson</h2>
              <button 
                className="toggle-form-btn"
                onClick={() => setShowUploadForm(!showUploadForm)}
              >
                {showUploadForm ? '✕ Cancel' : '+ Add Lesson'}
              </button>
            </div>

            {showUploadForm && (
              <form className="upload-form" onSubmit={handleSubmitVideo}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Lesson Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="e.g., Introduction to JavaScript"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select name="category" value={formData.category} onChange={handleInputChange}>
                      <option>IT</option>
                      <option>Business</option>
                      <option>Design</option>
                      <option>Marketing</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Level</label>
                    <select name="level" value={formData.level} onChange={handleInputChange}>
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Duration (minutes) *</label>
                    <input
                      type="number"
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                      placeholder="e.g., 15"
                      min="1"
                      max="300"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group full-width">
                    <label>Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="What will students learn in this course?"
                      rows="4"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group full-width">
                    <label>Video File * (MP4, WebM, MOV)</label>
                    <input
                      type="file"
                      name="videoFile"
                      onChange={handleInputChange}
                      accept="video/*"
                      required
                    />
                    {formData.videoFile && (
                      <p className="file-info">Selected: {formData.videoFile.name}</p>
                    )}
                  </div>
                </div>

                <div className="form-actions">
                  <button 
                    type="submit" 
                    className="submit-btn"
                    disabled={uploading}
                  >
                    {uploading ? 'Uploading...' : 'Upload Lesson'}
                  </button>
                </div>
              </form>
            )}
          </section>

          {/* Videos List */}
          <section className="videos-section">
            <h2>Your Lessons</h2>
            {videos && videos.length > 0 ? (
              <div className="videos-grid">
                {videos.map((video) => (
                  <div key={video.id} className="video-card">
                    <div className="video-thumbnail">
                      <div className="placeholder-thumbnail">
                        <IconVideo />
                      </div>
                      <span className="status-badge">{video.status || 'published'}</span>
                    </div>
                    <div className="video-info">
                      <h3>{video.title}</h3>
                      <p className="video-instructor">{video.instructor || user.name}</p>
                      <div className="badges">
                        <span className="category-badge">{video.category}</span>
                        <span className="level-badge">{video.level}</span>
                      </div>
                      <div className="video-meta">
                        <span><strong>Level:</strong> {video.level}</span>
                        <span><strong>Duration:</strong> {video.duration}m</span>
                      </div>
                      <div className="video-stats">
                        <div className="stat">
                          <span className="label">Views</span>
                          <span className="value">{(video.views || 0).toLocaleString()}</span>
                        </div>
                        <div className="stat">
                          <span className="label">Uploaded</span>
                          <span className="value">{new Date(video.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No lessons yet. Create your first course to get started!</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
