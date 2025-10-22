import React from 'react';

/**
 * Reusable component for form fields, containing a label and input/select.
 * Satisfies: Re-usable component #2 (uses 2+ html elements/sub-components: label, input, optional error message).
 */
export const InputGroup = ({ 
  label, 
  id, 
  type = 'text', 
  value, 
  onChange, 
  error, 
  children, // Use for <select> elements
  ...props 
}) => {
  const isSelect = type === 'select';

  return (
    <div className="input-group">
      {/* Element 1: Label */}
      <label htmlFor={id} className="input-label">
        {label}
      </label>
      
      {/* Element 2: Input or Select */}
      {isSelect ? (
        <select 
          id={id} 
          name={id} 
          value={value} 
          onChange={onChange}
          className={`input-field ${error ? 'input-error' : ''}`}
          {...props}
        >
          {children}
        </select>
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          className={`input-field ${error ? 'input-error' : ''}`}
          {...props}
        />
      )}
      
      {/* Conditional Element #4: Error message display */}
      {error && <p className="error-message">{error}</p>}
    </div>
  );
};