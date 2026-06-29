/**
 * StoreContext.jsx - Manages global product state, compare products,
 * order history, and product reviews.
 * Centralizes the store-wide data so it doesn't need to be re-fetched.
 */

import React, { createContext, useContext, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

// Create the context
export const StoreContext = createContext(null);

// Maximum number of products you can compare at once
const MAX_COMPARE = 4;

/**
 * StoreProvider wraps the app and provides global store state.
 */
export function StoreProvider({ children }) {
  // Products selected for comparison
  const [compareList, setCompareList] = useLocalStorage('shopReact_compare', []);

  // Order history - saved after successful checkout
  const [orders, setOrders] = useLocalStorage('shopReact_orders', []);

  // Product reviews - keyed by product ID
  const [reviews, setReviews] = useLocalStorage('shopReact_reviews', {});

  // Admin-created/updated products stored locally
  const [adminProducts, setAdminProducts] = useLocalStorage('shopReact_adminProducts', []);

  // ─── Compare Products ─────────────────────────────────────────────────────

  /**
   * Adds a product to the compare list (max 4).
   */
  function addToCompare(product) {
    setCompareList(prev => {
      if (prev.find(p => p.id === product.id)) return prev; // already in list
      if (prev.length >= MAX_COMPARE) {
        alert(`You can only compare up to ${MAX_COMPARE} products.`);
        return prev;
      }
      return [...prev, product];
    });
  }

  /**
   * Removes a product from the compare list.
   */
  function removeFromCompare(productId) {
    setCompareList(prev => prev.filter(p => p.id !== productId));
  }

  /**
   * Clears the entire compare list.
   */
  function clearCompare() {
    setCompareList([]);
  }

  /**
   * Checks if a product is in the compare list.
   */
  function isInCompare(productId) {
    return compareList.some(p => p.id === productId);
  }

  // ─── Orders ──────────────────────────────────────────────────────────────

  /**
   * Saves a new order to the order history.
   * @param {Array} cartItems - Products that were ordered
   * @param {object} customerInfo - Customer's shipping info
   * @param {object} totals - Subtotal, tax, shipping, grand total
   */
  function saveOrder(cartItems, customerInfo, totals) {
    const newOrder = {
      id: `ORD-${Date.now()}`,             // Unique order ID
      date: new Date().toISOString(),       // Current date/time
      items: cartItems,
      customer: customerInfo,
      totals,
      status: 'Confirmed',
    };
    setOrders(prev => [newOrder, ...prev]); // Newest first
    return newOrder;
  }

  // ─── Reviews ─────────────────────────────────────────────────────────────

  /**
   * Gets all reviews for a specific product.
   * @param {number} productId
   * @returns {Array}
   */
  function getProductReviews(productId) {
    return reviews[productId] || [];
  }

  /**
   * Adds a review for a product.
   * @param {number} productId
   * @param {object} review - { author, rating, comment }
   */
  function addReview(productId, review) {
    const newReview = {
      id: Date.now(),
      ...review,
      date: new Date().toLocaleDateString(),
    };

    setReviews(prev => ({
      ...prev,
      [productId]: [...(prev[productId] || []), newReview],
    }));
  }

  /**
   * Deletes a review.
   * @param {number} productId
   * @param {number} reviewId
   */
  function deleteReview(productId, reviewId) {
    setReviews(prev => ({
      ...prev,
      [productId]: (prev[productId] || []).filter(r => r.id !== reviewId),
    }));
  }

  // ─── Admin Products ───────────────────────────────────────────────────────

  /**
   * Creates a new admin-managed product.
   */
  function createAdminProduct(product) {
    const newProduct = {
      ...product,
      id: `admin-${Date.now()}`, // Prefix to distinguish from API products
      isAdmin: true,
      rating: { rate: 0, count: 0 },
    };
    setAdminProducts(prev => [newProduct, ...prev]);
  }

  /**
   * Updates an existing admin product.
   */
  function updateAdminProduct(productId, updates) {
    setAdminProducts(prev =>
      prev.map(p => p.id === productId ? { ...p, ...updates } : p)
    );
  }

  /**
   * Deletes an admin product.
   */
  function deleteAdminProduct(productId) {
    setAdminProducts(prev => prev.filter(p => p.id !== productId));
  }

  const value = {
    // Compare
    compareList,
    addToCompare,
    removeFromCompare,
    clearCompare,
    isInCompare,

    // Orders
    orders,
    saveOrder,

    // Reviews
    getProductReviews,
    addReview,
    deleteReview,

    // Admin products
    adminProducts,
    createAdminProduct,
    updateAdminProduct,
    deleteAdminProduct,
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
}

/**
 * Custom hook to use the StoreContext.
 */
export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
