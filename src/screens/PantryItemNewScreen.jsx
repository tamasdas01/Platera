import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../PlaceholderScreens.css';

const PantryItemNewScreen = () => {
  const navigate = useNavigate();
  
  return (
    <div className="pantry-item-new-screen">
      <div className="header">
        <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
        <h1>Add Pantry Item</h1>
      </div>
      <div className="content">
        <p className="placeholder-text">Add/edit pantry item form - Coming soon</p>
      </div>
    </div>
  );
};

export default PantryItemNewScreen;
