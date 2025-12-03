import React from 'react';
import GlassCard from './GlassCard';
import GlassBadge from './GlassBadge';
import './HeroRecipeCard.css';

/**
 * HeroRecipeCard Component
 * Large featured recipe card with image
 */

const HeroRecipeCard = ({ 
  title, 
  imageUrl, 
  prepTime, 
  tags = [], 
  difficulty,
  onClick 
}) => {
  return (
    <GlassCard className="hero-recipe-card" variant="large" onClick={onClick}>
      <div className="hero-image-container">
        <img src={imageUrl} alt={title} className="hero-image" />
        <div className="hero-overlay">
          <div className="hero-badges">
            {tags.map((tag) => (
              <GlassBadge key={tag}>{tag}</GlassBadge>
            ))}
          </div>
        </div>
      </div>
      <div className="hero-content">
        <h3 className="hero-title">{title}</h3>
        <div className="hero-meta">
          <span className="meta-item">🕐 {prepTime} min</span>
          {difficulty && (
            <span className="meta-item">
              {difficulty === 'easy' && '⭐ Easy'}
              {difficulty === 'medium' && '⭐⭐ Medium'}
              {difficulty === 'hard' && '⭐⭐⭐ Hard'}
            </span>
          )}
        </div>
      </div>
    </GlassCard>
  );
};

export default HeroRecipeCard;
