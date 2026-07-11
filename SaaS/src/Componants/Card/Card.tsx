import { type ReactNode } from 'react';
import './Card.css';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div className={`card-component ${className}`}>
      {children}
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendDirection?: 'up' | 'down';
  titleColor?: 'blue' | 'green' | 'orange' | 'red' | 'default';
}

export const StatCard = ({ 
  title, 
  value, 
  trend, 
  trendDirection, 
  titleColor = 'default' 
}: StatCardProps) => {
  return (
    <Card className="stat-card">
      <h3 className={`stat-title color-${titleColor}`}>{title}</h3>
      <div className="stat-value">{value}</div>
      {trend && (
        <div className={`stat-trend trend-${trendDirection}`}>
          <span className="trend-icon">{trendDirection === 'up' ? '↑' : '↓'}</span>
          <span className="trend-text">{trend}</span>
        </div>
      )}
    </Card>
  );
};
