/**
 * WishlistContext.jsx - Manages the wishlist (saved/favorite products).
 * Persisted in localStorage so wishlist survives page refresh.
 */

import React, { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

// Create the context
export const WishlistContext = createContext(null);

/**
 * WishlistProvider wraps the app and provides wishlist state.
 */
export function WishlistProvider({ children }) {
  // Wishlist stored in localStorage
  const [wishlistItems, setWishlistItems] = useLocalStorage('shopReact_wishlist', []);

  /**
   * Adds a product to the wishlist (if not already there).
   * @param {object} product
   */
  function addToWishlist(product) {
    setWishlistItems(prev => {
      // Don't add duplicates
      if (prev.find(item => item.id === product.id)) {
        return prev;
      }
      return [...prev, product];
    });
  }

  /**
   * Removes a product from the wishlist.
   * @param {number} productId
   */
  function removeFromWishlist(productId) {
    setWishlistItems(prev => prev.filter(item => item.id !== productId));
  }

  /**
   * Toggles a product in/out of the wishlist.
   * @param {object} product
   */
  function toggleWishlist(product) {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  }

  /**
   * Checks if a product is in the wishlist.
   * @param {number} productId
   * @returns {boolean}
   */
  function isInWishlist(productId) {
    return wishlistItems.some(item => item.id === productId);
  }

  /**
   * Clears the entire wishlist.
   */
  function clearWishlist() {
    setWishlistItems([]);
  }

  const value = {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
    clearWishlist,
    wishlistCount: wishlistItems.length,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

/**
 * Custom hook to use the WishlistContext.
 * Usage: const { wishlistItems, toggleWishlist } = useWishlist();
 */
export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
