import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components';
import './LoginScreen.css';

const LoginScreen = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Firebase auth integration
    localStorage.setItem('onboarded', 'true');
    navigate('/');
  };

  const handleGuestMode = () => {
    localStorage.setItem('onboarded', 'true');
    localStorage.setItem('isGuest', 'true');
    navigate('/onboarding');
  };

  const handleGoogleLogin = () => {
    // TODO: Google OAuth
    alert('Google Sign-In will be implemented in Phase 2');
  };

  return (
    <div className="login-screen">
      <div className="login-content">
        <div className="login-header">
          <h1 className="login-title">🍳 Platera</h1>
          <p className="login-subtitle">Your AI-Powered Meal Planning Assistant</p>
        </div>

        <GlassCard variant="large" className="login-card">
          <div className="auth-tabs">
            <button 
              className={`auth-tab ${isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button 
              className={`auth-tab ${!isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {!isLogin && (
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={!isLogin}
                />
              </div>
            )}

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            <button type="submit" className="btn-primary">
              {isLogin ? 'Login' : 'Create Account'}
            </button>
          </form>

          <div className="divider">
            <span>or</span>
          </div>

          <button onClick={handleGoogleLogin} className="btn-google">
            <span className="google-icon">🔐</span>
            Continue with Google
          </button>

          <button onClick={handleGuestMode} className="btn-guest">
            Continue as Guest
          </button>
        </GlassCard>

        <p className="login-footer">
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;
