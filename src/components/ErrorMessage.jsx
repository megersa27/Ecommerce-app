/**
 * ErrorMessage.jsx - Displays an error message with a retry button.
 * Used when API calls fail or something goes wrong.
 */

import React from 'react';

/**
 * @param {string} message - The error message to display
 * @param {Function} onRetry - Optional function to call when user clicks "Try Again"
 */
function ErrorMessage({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="error-container">
      {/* Error icon */}
      <div className="error-icon">⚠️</div>

      <h3 className="error-title">Oops!</h3>
      <p className="error-message">{message}</p>

      {/* Only show the retry button if a retry function was provided */}
      {onRetry && (
        <button className="btn btn-primary" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
