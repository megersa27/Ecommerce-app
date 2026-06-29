/**
 * calculateTotal.js - Cart calculation utilities.
 * Pure functions for computing cart totals.
 */

/**
 * Calculates the total price of all items in the cart.
 * Each cart item has a `price` and a `quantity`.
 * 
 * @param {Array} cartItems - Array of cart item objects
 * @returns {number} - Total price as a number
 */
export function calculateCartTotal(cartItems) {
  if (!cartItems || cartItems.length === 0) return 0;

  return cartItems.reduce((total, item) => {
    // Multiply item price by its quantity, add to running total
    return total + item.price * item.quantity;
  }, 0);
}

/**
 * Calculates the total number of items in the cart.
 * Counts quantities, not just unique products.
 * Example: 2 shirts + 3 shoes = 5 total items
 * 
 * @param {Array} cartItems
 * @returns {number} - Total item count
 */
export function calculateItemCount(cartItems) {
  if (!cartItems || cartItems.length === 0) return 0;

  return cartItems.reduce((count, item) => count + item.quantity, 0);
}

/**
 * Calculates the shipping cost based on the order total.
 * Free shipping over $50.
 * 
 * @param {number} subtotal
 * @returns {number} - Shipping cost
 */
export function calculateShipping(subtotal) {
  if (subtotal >= 50) return 0;  // Free shipping over $50
  return 5.99;
}

/**
 * Calculates the tax amount (8% tax rate).
 * 
 * @param {number} subtotal
 * @returns {number} - Tax amount
 */
export function calculateTax(subtotal) {
  return subtotal * 0.08; // 8% tax
}

/**
 * Calculates the full order total including shipping and tax.
 * 
 * @param {Array} cartItems
 * @returns {{ subtotal, shipping, tax, total }} - Order breakdown
 */
export function calculateOrderSummary(cartItems) {
  const subtotal = calculateCartTotal(cartItems);
  const shipping = calculateShipping(subtotal);
  const tax = calculateTax(subtotal);
  const total = subtotal + shipping + tax;

  return {
    subtotal: parseFloat(subtotal.toFixed(2)),
    shipping: parseFloat(shipping.toFixed(2)),
    tax: parseFloat(tax.toFixed(2)),
    total: parseFloat(total.toFixed(2)),
  };
}
