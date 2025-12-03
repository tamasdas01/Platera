import React from 'react';
import {  useNavigate, useParams } from 'react-router-dom';
import { GlassCard, GlassBadge } from '../components';
import './RecipeDetailScreen.css';

const RecipeDetailScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock recipe data - will be replaced with Firebase in Phase 2
  const recipe = {
    id,
    title: 'Spinach & Feta Omelette',
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800',
    prepTime: 15,
    cookTime: 10,
    servings: 2,
    difficulty: 'easy',
    tags: ['vegetarian', 'breakfast', 'high-protein'],
    ingredients: [
      { name: 'Eggs', amount: '4', unit: '' },
      { name: 'Fresh spinach', amount: '2', unit: 'cups' },
      { name: 'Feta cheese', amount: '100', unit: 'g' },
      { name: 'Butter', amount: '2', unit: 'tbsp' },
      { name: 'Salt & pepper', amount: 'to taste', unit: '' },
    ],
    steps: [
      'Beat eggs in a bowl with salt and pepper',
      'Heat butter in a non-stick pan over medium heat',
      'Add spinach and cook until wilted',
      'Pour in eggs and cook until edges set',
      'Add feta cheese on one half',
      'Fold omelette and cook for 1 more minute',
      'Serve hot with toast'
    ],
    nutrition: {
      calories: 320,
      protein: 24,
      carbs: 6,
      fat: 22
    }
  };

  return (
    <div className="recipe-detail-screen">
      <div className="recipe-header">
        <button className="back-button" onClick={() => navigate(-1)}>←</button>
        <button className="share-button">↗</button>
      </div>

      <div className="recipe-content">
        <div className="recipe-image" style={{ backgroundImage: `url(${recipe.imageUrl})` }} />
        
        <div className="recipe-info">
          <h1 className="recipe-title">{recipe.title}</h1>
          
          <div className="recipe-tags">
            {recipe.tags.map(tag => (
              <GlassBadge key={tag}>{tag}</GlassBadge>
            ))}
          </div>

          <div className="recipe-meta">
            <div className="meta-item">
              <span className="meta-icon">⏱️</span>
              <span>{recipe.prepTime + recipe.cookTime} min</span>
            </div>
            <div className="meta-item">
              <span className="meta-icon">👥</span>
              <span>{recipe.servings} servings</span>
            </div>
            <div className="meta-item">
              <span className="meta-icon">⭐</span>
              <span>{recipe.difficulty}</span>
            </div>
          </div>
        </div>

        <div className="action-buttons">
          <button className="btn-action btn-primary">
            <span>🗓️</span> Add to Planner
          </button>
          <button className="btn-action btn-secondary">
            <span>🛒</span> Add to Shopping
          </button>
          <button className="btn-action btn-secondary">
            <span>⭐</span> Save
          </button>
        </div>

        <GlassCard>
          <h2 className="section-title">Ingredients</h2>
          <ul className="ingredients-list">
            {recipe.ingredients.map((ing, idx) => (
              <li key={idx} className="ingredient-item">
                <input type="checkbox" />
                <span>{ing.amount} {ing.unit} {ing.name}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard>
          <h2 className="section-title">Instructions</h2>
          <ol className="steps-list">
            {recipe.steps.map((step, idx) => (
              <li key={idx} className="step-item">
                <span className="step-number">{idx + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </GlassCard>

        <GlassCard>
          <h2 className="section-title">Nutrition</h2>
          <div className="nutrition-grid">
            <div className="nutrition-item">
              <span className="nutrition-value">{recipe.nutrition.calories}</span>
              <span className="nutrition-label">Calories</span>
            </div>
            <div className="nutrition-item">
              <span className="nutrition-value">{recipe.nutrition.protein}g</span>
              <span className="nutrition-label">Protein</span>
            </div>
            <div className="nutrition-item">
              <span className="nutrition-value">{recipe.nutrition.carbs}g</span>
              <span className="nutrition-label">Carbs</span>
            </div>
            <div className="nutrition-item">
              <span className="nutrition-value">{recipe.nutrition.fat}g</span>
              <span className="nutrition-label">Fat</span>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default RecipeDetailScreen;
