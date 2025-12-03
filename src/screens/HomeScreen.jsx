import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlassCard, HeroRecipeCard, GlassBadge } from '../components';
import './HomeScreen.css';

const QUICK_ACTIONS = [
  { id: 'snap', label: 'Snap Ingredients', icon: '📸', color: '#00E5B4' },
  { id: 'plan', label: 'Plan my Week', icon: '🗓️', color: '#5B21B6' },
  { id: 'pantry', label: 'Pantry Scan', icon: '🥫', color: '#C084FC' },
  { id: 'favorites', label: 'Favorites', icon: '⭐', color: '#FFD93D' },
];

const SAMPLE_RECIPES = [
  {
    id: '1',
    title: 'Spinach & Feta Omelette',
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800',
    prepTime: 15,
    tags: ['vegetarian', 'breakfast'],
    difficulty: 'easy',
  },
  {
    id: '2',
    title: 'Grilled Salmon with Asparagus',
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800',
    prepTime: 25,
    tags: ['keto', 'dinner'],
    difficulty: 'medium',
  },
  {
    id: '3',
    title: 'Vegan Buddha Bowl',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',
    prepTime: 20,
    tags: ['vegan', 'lunch'],
    difficulty: 'easy',
  },
];

const HomeScreen = () => {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const filters = ['all', 'breakfast', 'lunch', 'dinner', 'snacks'];
  const userName = localStorage.getItem('userName') || 'Chef';

  const handleQuickAction = (actionId) => {
    switch (actionId) {
      case 'snap':
        navigate('/camera');
        break;
      case 'plan':
        navigate('/planner');
        break;
      case 'pantry':
        navigate('/pantry');
        break;
      case 'favorites':
        alert('Favorites - filter saved recipes');
        break;
      default:
        break;
    }
  };

  return (
    <div className="home-screen">
      {/* Header */}
      <div className="header">
        <div className="header-left">
          <div className="avatar-container">
            <div className="avatar-text">{userName[0]}</div>
          </div>
          <div>
            <div className="greeting">Good morning,</div>
            <div className="user-name">{userName}</div>
          </div>
        </div>
        
        <div className="header-right">
          <button className="icon-button">🔍</button>
          <button className="icon-button">💬</button>
        </div>
      </div>

      {/* Content */}
      <div className="content">
        {/* Quick Actions */}
        <section className="section">
          <div className="quick-actions-grid">
            {QUICK_ACTIONS.map((action) => (
              <button
                key={action.id}
                className="quick-action-card"
                onClick={() => handleQuickAction(action.id)}
              >
                <div 
                  className="quick-action-icon"
                  style={{ backgroundColor: `${action.color}20` }}
                >
                  <span className="quick-action-emoji">{action.icon}</span>
                </div>
                <div className="quick-action-label">{action.label}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Today's Meals */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Today's Meals</h2>
            <button className="see-all-text">See all</button>
          </div>
          
          <GlassCard className="today-meals-card">
            <div className="meal-slot">
              <div className="meal-label">Breakfast</div>
              <div className="meal-empty">Not planned yet</div>
              <button className="add-meal-button">+ Add</button>
            </div>
            
            <div className="divider" />
            
            <div className="meal-slot">
              <div className="meal-label">Lunch</div>
              <div className="meal-empty">Not planned yet</div>
              <button className="add-meal-button">+ Add</button>
            </div>
            
            <div className="divider" />
            
            <div className="meal-slot">
              <div className="meal-label">Dinner</div>
              <div className="meal-empty">Not planned yet</div>
              <button className="add-meal-button">+ Add</button>
            </div>
          </GlassCard>
        </section>

        {/* Filters */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Discover Recipes</h2>
          </div>
          
          <div className="filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-chip ${selectedFilter === filter ? 'active' : ''}`}
                onClick={() => setSelectedFilter(filter)}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </section>

        {/* Recipe Cards */}
        <section className="section">
          <div className="recipes-grid">
            {SAMPLE_RECIPES.map((recipe) => (
              <HeroRecipeCard
                key={recipe.id}
                {...recipe}
                onClick={() => navigate(`/recipe/${recipe.id}`)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomeScreen;
