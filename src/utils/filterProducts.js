/**
 * filterProducts.js - Product filtering utilities.
 * These pure functions filter product arrays based on search or category.
 */

/**
 * Filters products by search term (case-insensitive title match).
 * 
 * @param {Array} products - Full array of product objects
 * @param {string} searchTerm - The text to search for
 * @returns {Array} - Filtered products whose title matches the search term
 */
export function filterBySearch(products, searchTerm) {
  if (!searchTerm || searchTerm.trim() === '') {
    return products; // Return all products if no search term
  }

  const lowerSearch = searchTerm.toLowerCase().trim();

  return products.filter(product =>
    product.title.toLowerCase().includes(lowerSearch)
  );
}

/**
 * Filters products by category name (case-insensitive).
 * 
 * @param {Array} products
 * @param {string} category - Category name to filter by
 * @returns {Array} - Products in the specified category
 */
export function filterByCategory(products, category) {
  if (!category || category === 'all') {
    return products; // Return all products if no category filter
  }

  return products.filter(
    product => product.category.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Filters products by both search term and category.
 * Combines filterBySearch and filterByCategory.
 * 
 * @param {Array} products
 * @param {string} searchTerm
 * @param {string} category
 * @returns {Array} - Products matching both filters
 */
export function filterProducts(products, searchTerm, category) {
  let filtered = products;

  // Apply category filter first (faster narrowing)
  filtered = filterByCategory(filtered, category);

  // Then apply search filter
  filtered = filterBySearch(filtered, searchTerm);

  return filtered;
}

/**
 * Returns products with a rating above the minimum.
 * 
 * @param {Array} products
 * @param {number} minRating - Minimum rating (0-5)
 * @returns {Array}
 */
export function filterByMinRating(products, minRating) {
  if (!minRating || minRating <= 0) return products;
  return products.filter(p => p.rating && p.rating.rate >= minRating);
}
