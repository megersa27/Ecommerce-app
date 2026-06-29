/**
 * api.js - Base API configuration.
 * Centralizes the API URL so it's easy to change later.
 * All API calls use this base URL.
 */

// The base URL for the Fake Store API
export const BASE_URL = 'https://fakestoreapi.com';

/**
 * Generic fetch helper function.
 * Makes an HTTP request and handles errors in one place.
 * 
 * @param {string} endpoint - The API path, e.g. "/products"
 * @param {object} options - Optional fetch options (method, body, headers)
 * @returns {Promise} - Resolves with JSON data or throws an error
 */
export async function apiFetch(endpoint, options = {}) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    // If the server returned an error status code, throw a readable error
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    // Parse and return the JSON response body
    const data = await response.json();
    return data;

  } catch (error) {
    // Re-throw so the calling code can handle it
    console.error(`API fetch failed for ${endpoint}:`, error.message);
    throw error;
  }
}
