import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../PlaceholderScreens.css';

const ShoppingScreen = () => {
  const navigate = useNavigate();
  
  return (
    <div className="shopping-screen">
      <div className="header">
        <h1>🛒 Shopping Lists</h1>
      </div>
      <div className="content">
        <p className="placeholder-text">Shopping list management - Coming soon</p>
        <p className="info-text">• Create multiple lists<br/>• Share with family<br/>• Real-time sync<br/>• Group by aisle</p>
      </div>
    </div>
  );
};

export default ShoppingScreen;
