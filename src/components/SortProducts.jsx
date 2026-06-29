/**
 * SortProducts.jsx - A dropdown to select how products are sorted.
 */

import React from 'react';
import { SORT_OPTIONS } from '../utils/sortProducts';

/**
 * @param {string} value - Current sort option
 * @param {Function} onChange - Called when user picks a different sort option
 */
function SortProducts({ value, onChange }) {
  return (
    <div className="sort-container">
      <label htmlFor="sort-select" className="sort-label">
        Sort by:
      </label>
      <select
        id="sort-select"
        className="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Sort products"
      >
        {/* Render each sort option from our utility file */}
        {SORT_OPTIONS.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SortProducts;
