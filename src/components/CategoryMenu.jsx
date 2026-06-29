/**
 * CategoryMenu.jsx - Horizontal category filter buttons.
 * Clicking a category filters the products list.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * @param {Array} categories - List of category name strings
 * @param {string} activeCategory - Currently selected category
 * @param {Function} onSelect - Called when user clicks a category
 */
function CategoryMenu({ categories = [], activeCategory = 'all', onSelect }) {
  const navigate = useNavigate();

  /**
   * Handles category click.
   * Updates the URL and calls the onSelect callback.
   */
  function handleSelect(category) {
    if (onSelect) {
      onSelect(category);
    }

    // Navigate to the filtered products page
    if (category === 'all') {
      navigate('/products');
    } else {
      navigate(`/products/${encodeURIComponent(category)}`);
    }
  }

  return (
    <div className="category-menu">
      {/* "All" button always shown first */}
      <button
        className={`category-btn ${activeCategory === 'all' ? 'active' : ''}`}
        onClick={() => handleSelect('all')}
      >
        All
      </button>

      {/* Render a button for each category from the API */}
      {categories.map(category => (
        <button
          key={category}
          className={`category-btn ${activeCategory === category ? 'active' : ''}`}
          onClick={() => handleSelect(category)}
        >
          {/* Capitalize the first letter for display */}
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default CategoryMenu;
