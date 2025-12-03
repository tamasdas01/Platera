import React from 'react';
import './GlassBadge.css';

/**
 * GlassBadge Component
 * Pill-shaped badge with glassmorphism effect
 */

const GlassBadge = ({ 
  children, 
  variant = 'default',
  color,
  className = '',
  ...props 
}) => {
  const variantClass = `badge-${variant}`;
  const style = color ? { borderColor: color, color } : {};

  return (
    <span className={`glass-badge ${variantClass} ${className}`} style={style} {...props}>
      {children}
    </span>
  );
};

export default GlassBadge;
