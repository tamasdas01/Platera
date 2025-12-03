import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components';
import './PhotoCaptureScreen.css';

const PhotoCaptureScreen = () => {
  const navigate = useNavigate();

  const handleCapture = () => {
    alert('Camera functionality would be implemented here!\n\nIn a real app, this would:\n- Access device camera\n- Capture photo\n- Send to AI for ingredient recognition\n- Suggest recipes');
  };

  return (
    <div className="photo-capture-screen">
      <div className="capture-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1 className="capture-title">Snap Ingredients</h1>
        <div style={{ width: '60px' }} />
      </div>

      <div className="capture-content">
        <GlassCard variant="large" className="camera-preview">
          <div className="camera-placeholder">
            <div className="camera-icon">📸</div>
            <p className="camera-text">Camera Preview</p>
            <p className="camera-subtext">Point at ingredients to scan</p>
          </div>
        </GlassCard>

        <div className="capture-instructions">
          <h3>How it works:</h3>
          <ol>
            <li>Point your camera at ingredients</li>
            <li>Tap capture to scan</li>
            <li>AI recognizes items instantly</li>
            <li>Get recipe suggestions</li>
          </ol>
        </div>

        <button className="capture-button" onClick={handleCapture}>
          <span className="capture-button-icon">📷</span>
          <span>Capture</span>
        </button>
      </div>
    </div>
  );
};

export default PhotoCaptureScreen;
