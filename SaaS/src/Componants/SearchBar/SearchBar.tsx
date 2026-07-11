import { type InputHTMLAttributes } from 'react';
import { Input } from '../Input/Input';
import './SearchBar.css';

interface SearchBarProps extends InputHTMLAttributes<HTMLInputElement> {}

export const SearchBar = (props: SearchBarProps) => {
  return (
    <div className="search-bar-component">
      <Input
        type="search"
        placeholder="Search anything..."
        fullWidth
        className="search-input-override"
        icon={
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        }
        {...props}
      />
    </div>
  );
};
