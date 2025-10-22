import React from 'react';

/**
 * A reusable container component that takes children and a title.
 * Satisfies: 1 component that takes children props.
 * Satisfies: Re-usable component #1 (2+ html elements: div, h3).
 */
export const Card = ({ title, children, className = '' }) => {
  return (
    <div className={`card ${className}`}>
      {/* Element 1: Header */}
      {title && <h3 className="card-title">{title}</h3>}
      
      {/* Element 2: Content (the children prop) */}
      <div className="card-content">
        {children}
      </div>
    </div>
  );
};