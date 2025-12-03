import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../PlaceholderScreens.css';

const PlannerScreen = () => {
  const navigate = useNavigate();
  
  return (
    <div className="planner-screen">
      <div className="header">
        <h1>📅 Meal Planner</h1>
      </div>
      <div className="content">
        <p className="placeholder-text">Week grid view with drag & drop - Coming soon</p>
        <p className="info-text">• Plan your week's meals<br/>• Drag recipes to meal slots<br/>• AI-powered suggestions<br/>• Auto-generate shopping lists</p>
      </div>
    </div>
  );
};

export default PlannerScreen;
