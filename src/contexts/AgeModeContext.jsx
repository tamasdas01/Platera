import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * AgeModeContext
 * Manages age-mode theming and accessibility preferences
 */

const AgeModeContext = createContext();

export const useAgeMode = () => {
  const context = useContext(AgeModeContext);
  if (!context) {
    throw new Error('useAgeMode must be used within AgeModeProvider');
  }
  return context;
};

export const AgeModeProvider = ({ children }) => {
  const [mode, setMode] = useState('adult');
  const [accessibility, setAccessibility] = useState({
    highContrast: false,
    reducedMotion: false,
    voiceGuidance: false,
    fontSize: 'default',
  });

  // Load saved preferences from localStorage
  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = () => {
    try {
      const savedMode = localStorage.getItem('ageMode');
      const savedAccessibility = localStorage.getItem('accessibility');
      
      if (savedMode) setMode(savedMode);
      if (savedAccessibility) setAccessibility(JSON.parse(savedAccessibility));
    } catch (error) {
      console.error('Failed to load preferences:', error);
    }
  };

  const savePreferences = (newMode, newAccessibility) => {
    try {
      localStorage.setItem('ageMode', newMode);
      localStorage.setItem('accessibility', JSON.stringify(newAccessibility));
    } catch (error) {
      console.error('Failed to save preferences:', error);
    }
  };

  const changeMode = (newMode) => {
    setMode(newMode);
    savePreferences(newMode, accessibility);
  };

  const updateAccessibility = (updates) => {
    const newAccessibility = { ...accessibility, ...updates };
    setAccessibility(newAccessibility);
    savePreferences(mode, newAccessibility);
  };

  const value = {
    mode,
    accessibility,
    changeMode,
    updateAccessibility,
  };

  return (
    <AgeModeContext.Provider value={value}>
      {children}
    </AgeModeContext.Provider>
  );
};
