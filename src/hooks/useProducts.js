/**
 * useProducts.js - Custom hook for fetching products.
 * Encapsulates loading state, error handling, and data fetching.
 * Components that need products just call this hook.
 */

import { useState, useEffect, useCallback } from 'react';
import { getAllProducts, getProductsByCategory, getAllCategories } from '../services/productService';

/**
 * Hook to fetch and manage products state.
 * 
 * @param {string} category - Optional category filter. If provided, only fetches that category.
 * @returns {{ products, categories, loading, error, refetch }}
 */
function useProducts(category = null) {
  // The fetched product data
  const [products, setProducts] = useState([]);

  // All available categories
  const [categories, setCategories] = useState([]);

  // Whether we're currently fetching
  const [loading, setLoading] = useState(true);

  // Any error that occurred during fetching
  const [error, setError] = useState(null);

  /**
   * Fetches products from the API.
   * useCallback ensures this function reference stays stable across renders,
   * which prevents the useEffect below from running in an infinite loop.
   */
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Fetch categories and products in parallel for speed
      const [fetchedCategories, fetchedProducts] = await Promise.all([
        getAllCategories(),
        category ? getProductsByCategory(category) : getAllProducts(),
      ]);

      setCategories(fetchedCategories);
      setProducts(fetchedProducts);
    } catch (err) {
      setError(err.message || 'Failed to load products. Please try again.');
    } finally {
      // Always set loading to false when done (success or error)
      setLoading(false);
    }
  }, [category]); // Re-run if category changes

  // Run fetchProducts when the component mounts, or when category changes
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
    products,
    categories,
    loading,
    error,
    refetch: fetchProducts, // Expose a way to manually re-fetch
  };
}

export default useProducts;
