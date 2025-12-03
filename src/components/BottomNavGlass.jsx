import React from 'react';
import './BottomNavGlass.css';

/**
 * BottomNavGlass Component
 * Bottom navigation with glassmorphism effect
 */

const BottomNavGlass = ({ tabs, onTabPress, mode = 'adult' }) => {
  return (
    <nav className="bottom-nav-glass">
      <div className="nav-content">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`nav-tab ${tab.isActive ? 'active' : ''}`}
            onClick={() => onTabPress(tab.id)}
          >
            <span className="nav-icon">{tab.icon}</span>
            <span className="nav-label">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavGlass;
