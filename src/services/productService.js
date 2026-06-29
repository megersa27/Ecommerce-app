/**
 * productService.js - All product-related API calls.
 * Separating API logic from components keeps components clean and simple.
 */

import { apiFetch } from './api';

/**
 * Fetches all products from the API.
 * @returns {Promise<Array>} - Array of product objects
 */
export async function getAllProducts() {
  return apiFetch('/products');
}

/**
 * Fetches a single product by its ID.
 * @param {number|string} id - The product ID
 * @returns {Promise<object>} - A single product object
 */
export async function getProductById(id) {
  return apiFetch(`/products/${id}`);
}

/**
 * Fetches all products in a specific category.
 * @param {string} category - Category name, e.g. "electronics"
 * @returns {Promise<Array>} - Array of products in that category
 */
export async function getProductsByCategory(category) {
  return apiFetch(`/products/category/${encodeURIComponent(category)}`);
}

/**
 * Fetches all available product categories.
 * @returns {Promise<Array>} - Array of category name strings
 */
export async function getAllCategories() {
  return apiFetch('/products/categories');
}

/**
 * Fetches a limited number of products.
 * @param {number} limit - How many products to return
 * @returns {Promise<Array>} - Array of product objects
 */
export async function getLimitedProducts(limit = 6) {
  return apiFetch(`/products?limit=${limit}`);
}
