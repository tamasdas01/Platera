import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../PlaceholderScreens.css';

const PantryScreen = () => {
  const navigate = useNavigate();
  
  return (
    <div className="pantry-screen">
      <div className="header">
        <h1>🥫 Pantry</h1>
      </div>
      <div className="content">
        <p className="placeholder-text">Pantry inventory management - Coming soon</p>
        <p className="info-text">• Track fridge & pantry items<br/>• Expiry alerts<br/>• Barcode scanning<br/>• Auto-suggest recipes</p>
      </div>
    </div>
  );
};

export default PantryScreen;
