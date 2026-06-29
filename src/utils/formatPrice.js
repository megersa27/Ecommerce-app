/**
 * formatPrice.js - Price formatting helpers.
 * Keeps price display consistent across the whole app.
 */

/**
 * Formats a number as a USD price string.
 * Example: 19.99 → "$19.99"
 * 
 * @param {number} price - The price to format
 * @returns {string} - Formatted price string
 */
export function formatPrice(price) {
  // Handle invalid values gracefully
  if (price === null || price === undefined || isNaN(price)) {
    return '$0.00';
  }

  // Intl.NumberFormat gives us localized currency formatting
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

/**
 * Formats a discount percentage.
 * Example: 0.2 → "20% OFF"
 * 
 * @param {number} originalPrice
 * @param {number} salePrice
 * @returns {string} - Discount string
 */
export function formatDiscount(originalPrice, salePrice) {
  if (!originalPrice || !salePrice || originalPrice <= salePrice) return '';
  const discount = Math.round(((originalPrice - salePrice) / originalPrice) * 100);
  return `${discount}% OFF`;
}
