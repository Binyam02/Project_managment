import React from 'react';
import './Loader.css';

/**
 * A tiny, premium‑looking spinner that can be dropped anywhere in the UI.
 *
 * The component is deliberately lightweight – it only renders the HTML
 * structure and relies on CSS for the animation and visual style.
 *
 * @param message Optional label shown beneath the spinner.
 * @param size    Controls the diameter of the spinner. Defaults to "md".
 */
export interface LoaderProps {
  /** Optional text displayed below the spinner */
  message?: string;
  /** Size of the spinner: 'sm' | 'md' | 'lg' */
  size?: 'sm' | 'md' | 'lg';
}

export const Loader: React.FC<LoaderProps> = ({ message, size = 'md' }) => {
  const sizeClass = {
    sm: 'loader--sm',
    md: 'loader--md',
    lg: 'loader--lg',
  }[size];

  return (
    <div className="loader-wrapper" data-testid="loader">
      <div className={`loader ${sizeClass}`} />
      {message && <p className="loader-message">{message}</p>}
    </div>
  );
};
