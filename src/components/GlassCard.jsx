import React from 'react';
import './GlassCard.css';

/**
 * GlassCard Component
 * Reusable translucent card with glassmorphism effect
 */

const GlassCard = ({ 
  children, 
  className = '', 
  variant = 'default',
  style,
  ...props 
}) => {
  const variantClass = variant === 'strong' ? 'glass-card-strong' : 
                       variant === 'large' ? 'glass-card-large' : 
                       'glass-card';

  return (
    <div className={`${variantClass} ${className}`} style={style} {...props}>
      {children}
    </div>
  );
};

export default GlassCard;
