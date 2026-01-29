import React, { useState, useRef, useEffect } from 'react';

export const VideoPlayer = ({ videoUrl, title, onComplete }) => {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioOnly, setAudioOnly] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);
    const updateDuration = () => setDuration(video.duration);
    const handleEnd = () => {
      setPlaying(false);
      onComplete?.();
    };

    video.addEventListener('timeupdate', updateTime);
    video.addEventListener('loadedmetadata', updateDuration);
    video.addEventListener('ended', handleEnd);
    return () => {
      video.removeEventListener('timeupdate', updateTime);
      video.removeEventListener('loadedmetadata', updateDuration);
      video.removeEventListener('ended', handleEnd);
    };
  }, [onComplete]);

  const togglePlay = () => {
    if (videoRef.current) {
      videoRef.current[playing ? 'pause' : 'play']();
      setPlaying(!playing);
    }
  };

  const changeSpeed = (newSpeed) => {
    setSpeed(newSpeed);
    if (videoRef.current) videoRef.current.playbackRate = newSpeed;
  };

  const rewind10s = () => {
    if (videoRef.current) videoRef.current.currentTime = Math.max(0, currentTime - 10);
  };

  const formatTime = (time) => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="video-player-container">
      <h2>{title}</h2>
      <div className={`video-player ${audioOnly ? 'audio-only' : ''}`}>
        <video
          ref={videoRef}
          src={videoUrl}
          style={{ display: audioOnly ? 'none' : 'block', width: '100%' }}
        />
      </div>

      <div className="video-controls">
        <button onClick={togglePlay}>{playing ? '⏸ Pause' : '▶ Play'}</button>
        <button onClick={rewind10s}>⏪ Rewind 10s</button>
        
        <select value={speed} onChange={(e) => changeSpeed(parseFloat(e.target.value))}>
          <option value={0.75}>0.75x</option>
          <option value={1}>1x (Normal)</option>
          <option value={1.25}>1.25x</option>
          <option value={1.5}>1.5x</option>
          <option value={2}>2x</option>
        </select>

        <label className="toggle-audio">
          <input
            type="checkbox"
            checked={audioOnly}
            onChange={(e) => setAudioOnly(e.target.checked)}
          />
          Audio Only (Low Bandwidth)
        </label>
      </div>

      <div className="video-timeline">
        <input
          type="range"
          min="0"
          max={duration}
          value={currentTime}
          onChange={(e) => {
            if (videoRef.current) videoRef.current.currentTime = e.target.value;
          }}
          style={{ width: '100%' }}
        />
        <span>
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>
    </div>
  );
};
