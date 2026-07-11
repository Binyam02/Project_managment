import React, { useState } from 'react';
import './Login.css';
import { Input } from '../../Input/Input';
import { Button } from '../../Button/Button';
import loginIllustration from '../../../assets/login-illustration.png';

interface LoginProps {
  onRegisterClick?: () => void;
  onLoginSuccess?: () => void;
}

export const Login: React.FC<LoginProps> = ({ onRegisterClick, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt', { email, password });
    if (onLoginSuccess) onLoginSuccess();
  };

  return (
    <div className="login-page-container">
      <div className="login-card">
        {/* Left Side - Illustration */}
        <div className="login-illustration-side">
          <div className="illustration-wrapper">
            <img src={loginIllustration} alt="Login Illustration" className="illustration-image" />
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="login-form-side">
          <div className="login-logo-container">
            <div className="logo-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="logo-text">TaskFlow</span>
          </div>

          <div className="login-header">
            <h1 className="login-title">Welcome back!</h1>
            <p className="login-subtitle">Sign in to your account to continue</p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="form-group">
              <Input 
                label="Email address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                fullWidth
                required
              />
            </div>
            
            <div className="form-group">
              <Input 
                label="Password"
                type="password"
                placeholder="123456"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                fullWidth
                required
              />
            </div>

            <div className="form-actions-row">
              <label className="remember-me-label">
                <input type="checkbox" className="remember-checkbox" />
                <span className="remember-text">Remember me</span>
              </label>
              <a href="#" className="forgot-password-link">Forgot password?</a>
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth>
              Sign In
            </Button>
          </form>

          <div className="login-footer">
            <p className="signup-text">
              Don't have an account? <span className="signup-link" onClick={onRegisterClick} style={{ cursor: 'pointer' }}>Sign up</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
