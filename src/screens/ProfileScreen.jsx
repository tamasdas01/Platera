import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAgeMode } from '../contexts/AgeModeContext';
import { GlassCard } from '../components';
import './ProfileScreen.css';

const ProfileScreen = () => {
  const navigate = useNavigate();
  const { mode, changeMode, accessibility, updateAccessibility } = useAgeMode();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/onboarding');
  };

  return (
    <div className="settings-screen">
      <div className="settings-header">
        <h1 className="settings-title">Settings</h1>
      </div>

      <div className="settings-content">
        {/* Profile Name */}
        <section className="settings-section">
          <h2 className="section-title">Profile</h2>
          <GlassCard>
            <div className="setting-item">
              <div className="setting-label">Name</div>
              <div className="setting-value">Guest User</div>
            </div>
          </GlassCard>
        </section>

        {/* Age Mode */}
        <section className="settings-section">
          <h2 className="section-title">Age Mode</h2>
          <GlassCard>
            <div className="setting-item">
              <div className="setting-label">Current Mode</div>
              <select 
                className="setting-select"
                value={mode}
                onChange={(e) => changeMode(e.target.value)}
              >
                <option value="kid">Kids (6-12)</option>
                <option value="teen">Teens (13-18)</option>
                <option value="adult">Adults (19-54)</option>
                <option value="senior">Seniors (55+)</option>
              </select>
            </div>
          </GlassCard>
        </section>

        {/* Accessibility */}
        <section className="settings-section">
          <h2 className="section-title">Accessibility</h2>
          <GlassCard>
            <div className="setting-item">
              <div className="setting-info">
                <div className="setting-label">High Contrast</div>
                <div className="setting-description">Increase contrast for better visibility</div>
              </div>
              <label className="toggle">
                <input 
                  type="checkbox"
                  checked={accessibility.highContrast}
                  onChange={(e) => updateAccessibility({ highContrast: e.target.checked })}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="divider" />

            <div className="setting-item">
              <div className="setting-info">
                <div className="setting-label">Reduced Motion</div>
                <div className="setting-description">Minimize animations</div>
              </div>
              <label className="toggle">
                <input 
                  type="checkbox"
                  checked={accessibility.reducedMotion}
                  onChange={(e) => updateAccessibility({ reducedMotion: e.target.checked })}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="divider" />

            <div className="setting-item">
              <div className="setting-info">
                <div className="setting-label">Voice Guidance</div>
                <div className="setting-description">Enable audio instructions</div>
              </div>
              <label className="toggle">
                <input 
                  type="checkbox"
                  checked={accessibility.voiceGuidance}
                  onChange={(e) => updateAccessibility({ voiceGuidance: e.target.checked })}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </GlassCard>
        </section>

        {/* Account */}
        <section className="settings-section">
          <h2 className="section-title">Account</h2>
          <GlassCard>
            <button className="setting-button">Edit Profile</button>
            <div className="divider" />
            <button className="setting-button">Privacy Settings</button>
            <div className="divider" />
            <button className="setting-button danger" onClick={handleLogout}>Sign Out</button>
          </GlassCard>
        </section>

        {/* About */}
        <section className="settings-section">
          <h2 className="section-title">About</h2>
          <GlassCard>
            <div className="about-info">
              <div className="about-label">Version</div>
              <div className="about-value">1.0.0</div>
            </div>
            <div className="divider" />
            <div className="about-info">
              <div className="about-label">Made with ❤️ by JNC</div>
            </div>
          </GlassCard>
        </section>
      </div>
    </div>
  );
};

export default ProfileScreen;
