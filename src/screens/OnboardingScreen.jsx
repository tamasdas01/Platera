import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './OnboardingScreen.css';

const STEPS = [
  {
    id: 'welcome',
    title: 'Welcome to Platera',
    subtitle: 'Snap ingredients, plan meals, save time.',
    illustration: '🍳',
  },
  {
    id: 'mode',
    title: 'Pick Your Vibe',
    subtitle: 'Choose how you want to experience Platera',
  },
  {
    id: 'diet',
    title: 'Tell us what you like',
    subtitle: "We'll do the planning",
  },
  {
    id: 'permissions',
    title: 'Ready to cook?',
    subtitle: 'Let\'s get started!',
  },
];

const AGE_MODES = [
  { id: 'kid', label: 'Kids', emoji: '🎨', age: '6-12', color: '#FF6B6B' },
  { id: 'teen', label: 'Teens', emoji: '🎮', age: '13-18', color: '#00E5B4' },
  { id: 'adult', label: 'Adults', emoji: '💼', age: '19-54', color: '#5B21B6' },
  { id: 'senior', label: 'Seniors', emoji: '🌟', age: '55+', color: '#0B5394' },
];

const DIET_OPTIONS = [
  { id: 'none', label: 'No Restrictions', icon: '🍽️' },
  { id: 'vegetarian', label: 'Vegetarian', icon: '🥗' },
  { id: 'vegan', label: 'Vegan', icon: '🌱' },
  { id: 'keto', label: 'Keto', icon: '🥑' },
  { id: 'gluten-free', label: 'Gluten-Free', icon: '🌾' },
  { id: 'dairy-free', label: 'Dairy-Free', icon: '🥛' },
];

const OnboardingScreen = ({ onComplete }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedMode, setSelectedMode] = useState(null);
  const [selectedDiets, setSelectedDiets] = useState([]);

  const step = STEPS[currentStep];
  const isLastStep = currentStep === STEPS.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      const data = {
        mode: selectedMode,
        diet: selectedDiets,
      };
      localStorage.setItem('onboarded', 'true');
      localStorage.setItem('ageMode', selectedMode);
      if (onComplete) onComplete(data);
      navigate('/');
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const toggleDiet = (dietId) => {
    if (selectedDiets.includes(dietId)) {
      setSelectedDiets(selectedDiets.filter((id) => id !== dietId));
    } else {
      setSelectedDiets([...selectedDiets, dietId]);
    }
  };

  const canProceed = () => {
    if (step.id === 'mode') return selectedMode !== null;
    return true;
  };

  return (
    <div className="onboarding-screen">
      <div className="onboarding-content">
        {/* Progress Indicator */}
        <div className="progress-bar">
          {STEPS.map((_, index) => (
            <div
              key={index}
              className={`progress-dot ${index <= currentStep ? 'active' : ''}`}
            />
          ))}
        </div>

        {/* Step Content */}
        {step.id === 'welcome' && (
          <div className="step-content">
            <div className="illustration">{step.illustration}</div>
            <h1 className="title">{step.title}</h1>
            <p className="subtitle">{step.subtitle}</p>
          </div>
        )}

        {step.id === 'mode' && (
          <div className="step-content">
            <h1 className="title">{step.title}</h1>
            <p className="subtitle">{step.subtitle}</p>
            
            <div className="modes-grid">
              {AGE_MODES.map((mode) => (
                <button
                  key={mode.id}
                  className={`mode-card ${selectedMode === mode.id ? 'selected' : ''}`}
                  style={selectedMode === mode.id ? { borderColor: mode.color, borderWidth: '2px' } : {}}
                  onClick={() => setSelectedMode(mode.id)}
                >
                  <div className="mode-emoji">{mode.emoji}</div>
                  <div className="mode-label">{mode.label}</div>
                  <div className="mode-age">{mode.age}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step.id === 'diet' && (
          <div className="step-content">
            <h1 className="title">{step.title}</h1>
            <p className="subtitle">{step.subtitle}</p>
            
            <div className="diet-grid">
              {DIET_OPTIONS.map((diet) => (
                <button
                  key={diet.id}
                  className={`diet-card ${selectedDiets.includes(diet.id) ? 'selected' : ''}`}
                  onClick={() => toggleDiet(diet.id)}
                >
                  <div className="diet-icon">{diet.icon}</div>
                  <div className="diet-label">{diet.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step.id === 'permissions' && (
          <div className="step-content">
            <div className="illustration">✨</div>
            <h1 className="title">{step.title}</h1>
            <p className="subtitle">{step.subtitle}</p>
            <div className="permissions-note">
              <p>📸 Camera access for ingredient scanning</p>
              <p>🔔 Notifications for meal reminders</p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="button-container">
          {currentStep > 0 && (
            <button className="button-secondary" onClick={() => setCurrentStep(currentStep - 1)}>
              Back
            </button>
          )}
          <button 
            className="button-primary" 
            onClick={handleNext}
            disabled={!canProceed()}
          >
            {isLastStep ? "Get Started" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingScreen;
