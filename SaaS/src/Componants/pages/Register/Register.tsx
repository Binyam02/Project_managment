import React, { useState } from 'react';
import './Register.css';
import { Input } from '../../Input/Input';
import { Button } from '../../Button/Button';
import loginIllustration from '../../../assets/login-illustration.png';

interface RegisterProps {
  onLoginClick?: () => void;
  onRegisterSuccess?: () => void;
}

export const Register: React.FC<RegisterProps> = ({ onLoginClick, onRegisterSuccess }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Register attempt', { fullName, email, password });
    if (onRegisterSuccess) onRegisterSuccess();
  };

  return (
    <div className="register-page-container">
      <div className="register-card">
        {/* Left Side - Illustration */}
        <div className="register-illustration-side">
          <div className="illustration-wrapper">
            <img src={loginIllustration} alt="Register Illustration" className="illustration-image" />
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="register-form-side">
          <div className="register-logo-container">
            <div className="logo-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="logo-text">TaskFlow</span>
          </div>

          <div className="register-header">
            <h1 className="register-title">Create an account</h1>
            <p className="register-subtitle">Sign up to get started with TaskFlow</p>
          </div>

          <form className="register-form" onSubmit={handleRegister}>
            <div className="form-group">
              <Input 
                label="Full Name"
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                fullWidth
                required
              />
            </div>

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
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                fullWidth
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '8px' }}>
              <Input 
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                fullWidth
                required
              />
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth>
              Sign Up
            </Button>
          </form>

          <div className="register-footer">
            <p className="signin-text">
              Already have an account? <span className="signin-link" onClick={onLoginClick}>Sign in</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
