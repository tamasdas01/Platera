/**
 * JNC Glassmorphism Theme - Design Tokens
 */

export const colors = {
  // Base backgrounds
  'jnc-bg-1': '#06060A',
  'jnc-bg-2': '#0B0F14',
  
  // Glass surfaces
  'jnc-card': 'rgba(255,255,255,0.03)',
  'jnc-glass-border': 'rgba(255,255,255,0.06)',
  'jnc-glass-strong': 'rgba(255,255,255,0.08)',
  
  // Primary colors
  'jnc-primary': '#5B21B6',
  'jnc-accent': '#00E5B4',
  'jnc-accent-2': '#C084FC',
  
  // Text colors
  'jnc-text': '#E8EEF8',
  'jnc-muted': '#9AA6C0',
  
  // Age-mode specific accents
  kids: {
    accent: '#FF6B6B',
    secondary: '#FFD93D',
    background: '#0B0F14',
  },
  teen: {
    accent: '#00E5B4',
    secondary: '#C084FC',
    background: '#06060A',
  },
  adult: {
    accent: '#5B21B6',
    secondary: '#00E5B4',
    background: '#0B0F14',
  },
  senior: {
    primary: '#0B5394',
    background: '#FFFFFF',
    text: '#000000',
    border: '#CCCCCC',
  },
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
};

export const borderRadius = {
  sm: '10px',
  md: '16px',
  lg: '28px',
  xl: '36px',
  pill: '9999px',
};

export const shadows = {
  glass: '0 8px 32px rgba(0, 0, 0, 0.18)',
  glow: '0 18px 48px rgba(88, 39, 165, 0.14)',
  card: '0 8px 24px rgba(2, 6, 23, 0.6)',
};

export const typography = {
  fontFamily: 'Inter, sans-serif',
  fontSize: {
    xs: '12px',
    sm: '14px',
    md: '16px',
    lg: '20px',
    xl: '24px',
    xxl: '32px',
    xxxl: '48px',
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const glassEffect = {
  dark: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderColor: 'rgba(255,255,255,0.08)',
    borderWidth: '1px',
  },
  light: {
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderColor: 'rgba(15,23,34,0.06)',
    borderWidth: '1px',
  },
};
