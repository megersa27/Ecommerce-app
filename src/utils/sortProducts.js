/**
 * sortProducts.js - Product sorting utilities.
 * Pure functions that return sorted copies of product arrays.
 * We always create a new array (using spread) to avoid mutating the original.
 */

/**
 * Sorts products based on a sort option string.
 * 
 * @param {Array} products - Array of product objects
 * @param {string} sortBy - One of: 'price-asc', 'price-desc', 'name-asc', 'name-desc', 'rating'
 * @returns {Array} - New sorted array (original is not mutated)
 */
export function sortProducts(products, sortBy) {
  // Create a shallow copy so we don't modify the original array
  const sorted = [...products];

  switch (sortBy) {
    case 'price-asc':
      // Cheapest first
      return sorted.sort((a, b) => a.price - b.price);

    case 'price-desc':
      // Most expensive first
      return sorted.sort((a, b) => b.price - a.price);

    case 'name-asc':
      // A to Z
      return sorted.sort((a, b) => a.title.localeCompare(b.title));

    case 'name-desc':
      // Z to A
      return sorted.sort((a, b) => b.title.localeCompare(a.title));

    case 'rating':
      // Highest rated first
      return sorted.sort((a, b) => {
        const ratingA = a.rating ? a.rating.rate : 0;
        const ratingB = b.rating ? b.rating.rate : 0;
        return ratingB - ratingA;
      });

    default:
      // No sorting, return as-is
      return sorted;
  }
}

/**
 * The available sort options used to populate sort dropdowns.
 * Each has a value (used in code) and a label (shown to the user).
 */
export const SORT_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' },
  { value: 'rating', label: 'Highest Rated' },
];
