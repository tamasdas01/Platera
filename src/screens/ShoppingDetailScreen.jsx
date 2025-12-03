import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../PlaceholderScreens.css';

const ShoppingDetailScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  return (
    <div className="shopping-detail-screen">
      <div className="header">
        <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
        <h1>Shopping List #{id}</h1>
      </div>
      <div className="content">
        <p className="placeholder-text">List detail view - Coming soon</p>
      </div>
    </div>
  );
};

export default ShoppingDetailScreen;
