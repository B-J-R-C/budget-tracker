import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../shared/Button';


export const NotFoundPage = () => {
  return (
    <div className="not-found-container">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>
        The financial data you are looking for doesn't exist. Maybe check your budget?
      </p>
      <p>
        Click below to return to your dashboard.
      </p>
      
      {/* Uses shared Button component for internal nav */}
      <Button to="/" variant="secondary">
        Go to Dashboard
      </Button>
    </div>
  );
};

