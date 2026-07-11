import { type InputHTMLAttributes, type ReactNode, useId } from 'react';
import './Input.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: ReactNode;
  fullWidth?: boolean;
}

export const Input = ({ 
  label, 
  icon, 
  fullWidth = false, 
  className = '', 
  id, 
  ...props 
}: InputProps) => {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className={`input-wrapper ${fullWidth ? 'input-full-width' : ''} ${className}`}>
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
        </label>
      )}
      <div className="input-container">
        {icon && <span className="input-icon">{icon}</span>}
        <input 
          id={inputId}
          className={`input-field ${icon ? 'has-icon' : ''}`} 
          {...props} 
        />
      </div>
    </div>
  );
};
