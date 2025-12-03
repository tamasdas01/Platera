import React from 'react';
import { useNavigate } from 'react-router-dom';
import './RecipeNewScreen.css';

const RecipeNewScreen = () => {
  const navigate = useNavigate();
  
  return (
    <div className="recipe-new-screen">
      <div className="header">
        <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
        <h1>Create Recipe</h1>
      </div>
      <div className="content">
        <p className="placeholder-text">Recipe creation form - Coming in Phase 1 completion</p>
        <p className="info-text">• AI-powered generation from ingredients<br/>• Manual recipe entry<br/>• Edit and save custom recipes</p>
      </div>
    </div>
  );
};

export default RecipeNewScreen;
