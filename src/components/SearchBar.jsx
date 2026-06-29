/**
 * SearchBar.jsx - A search input component.
 * Allows users to type a search term to filter products.
 */

import React from 'react';

/**
 * @param {string} value - The current search input value
 * @param {Function} onChange - Called whenever the input changes
 * @param {string} placeholder - Placeholder text in the input
 */
function SearchBar({ value, onChange, placeholder = 'Search products...' }) {
  return (
    <div className="search-bar-container">
      {/* Search icon */}
      <span className="search-icon">🔍</span>

      <input
        type="text"
        className="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
      />

      {/* Show a clear button when there is text */}
      {value && (
        <button
          className="search-clear-btn"
          onClick={() => onChange('')}
          aria-label="Clear search"
          title="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
