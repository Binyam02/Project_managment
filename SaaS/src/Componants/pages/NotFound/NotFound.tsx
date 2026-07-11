import React from 'react';
import './NotFound.css';
import { Button } from '../../Button/Button';

interface NotFoundProps {
  onGoHome: () => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onGoHome }) => {
  return (
    <div className="notfound-container">
      <div className="notfound-content">
        <div className="notfound-logo">
          <div className="logo-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="logo-text">TaskFlow</span>
        </div>
        
        <h1 className="notfound-code">404</h1>
        <h2 className="notfound-title">Page not found</h2>
        <p className="notfound-description">
          Oops! The page you are looking for doesn't exist or has been moved.
        </p>

        <div className="notfound-actions">
          <Button variant="primary" size="lg" onClick={onGoHome}>
            Go Back Home
          </Button>
          <Button variant="outline" size="lg" onClick={() => window.history.back()}>
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
};
