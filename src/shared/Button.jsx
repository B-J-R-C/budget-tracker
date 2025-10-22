import React from 'react';
import { NavLink, Link } from 'react-router-dom';

/**
 * A flexible, reusable button component.
 * It can render as a standard <button>, a global <NavLink>, or a local <Link>.
 * Satisfies: Re-usable component #2 (uses props for dynamic type, variant, and functionality).
 */
export const Button = ({ 
  to,          // If present, renders as a router component
  onClick,     // Standard click handler
  variant = 'primary', 
  type = 'button', // HTML button type (submit, button, reset)
  className = '',
  children 
}) => {
  const baseClasses = `btn btn-${variant} ${className}`;

  // If 'to' is present, we handle routing
  if (to) {
    // Global navigation links should use NavLink (as per requirements)
    if (to === '/' || to === '/add') {
      return (
        <NavLink to={to} className={({ isActive }) => `${baseClasses} ${isActive ? 'active-link' : ''}`}>
          {children}
        </NavLink>
      );
    }
    // Other internal links can use Link (e.g., if you had an 'Edit' button)
    return (
      <Link to={to} className={baseClasses}>
        {children}
      </Link>
    );
  }

  // Default: Render as a standard HTML button
  return (
    <button 
      onClick={onClick} 
      type={type} 
      className={baseClasses}
    >
      {children}
    </button>
  );
};