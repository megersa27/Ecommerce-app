/**
 * Loading.jsx - A reusable loading spinner component.
 * Shown whenever data is being fetched from the API.
 */

import React from 'react';

/**
 * @param {string} message - Optional message to show below the spinner
 */
function Loading({ message = 'Loading...' }) {
  return (
    <div className="loading-container">
      {/* Animated spinner - animated with CSS */}
      <div className="loading-spinner"></div>
      <p className="loading-text">{message}</p>
    </div>
  );
}

export default Loading;
