/**
 * NotFound.jsx - 404 page shown when no route matches.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <h1 className="not-found-code">404</h1>
        <div className="not-found-icon">🔍</div>
        <h2 className="not-found-title">Page Not Found</h2>
        <p className="not-found-message">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="not-found-actions">
          <button className="btn btn-primary btn-large" onClick={() => navigate('/')}>
            🏠 Go Home
          </button>
          <button className="btn btn-outline btn-large" onClick={() => navigate(-1)}>
            ← Go Back
          </button>
          <button className="btn btn-outline" onClick={() => navigate('/products')}>
            Browse Products
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
