/**
 * CartContext.jsx - Manages the shopping cart state.
 * Cart is persisted in localStorage so items survive page refresh.
 */

import React, { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { calculateItemCount, calculateCartTotal } from '../utils/calculateTotal';

// Create the context
export const CartContext = createContext(null);

/**
 * CartProvider wraps the app and provides cart state to all children.
 */
export function CartProvider({ children }) {
  // Cart items stored in localStorage under 'shopReact_cart'
  const [cartItems, setCartItems] = useLocalStorage('shopReact_cart', []);

  /**
   * Adds a product to the cart.
   * If the product is already in the cart, increases its quantity.
   * 
   * @param {object} product - The product to add
   * @param {number} quantity - How many to add (default 1)
   */
  function addToCart(product, quantity = 1) {
    setCartItems(prev => {
      // Check if product already exists in cart
      const existing = prev.find(item => item.id === product.id);

      if (existing) {
        // Update quantity of existing item
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      // Add new item with quantity
      return [...prev, { ...product, quantity }];
    });
  }

  /**
   * Removes a product completely from the cart.
   * @param {number} productId - The ID of the product to remove
   */
  function removeFromCart(productId) {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  }

  /**
   * Updates the quantity of a cart item.
   * If quantity reaches 0, removes the item.
   * 
   * @param {number} productId
   * @param {number} quantity - New quantity
   */
  function updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }

  /**
   * Increases quantity by 1.
   */
  function increaseQuantity(productId) {
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  /**
   * Decreases quantity by 1. Removes item if quantity would reach 0.
   */
  function decreaseQuantity(productId) {
    setCartItems(prev => {
      const item = prev.find(i => i.id === productId);
      if (item && item.quantity <= 1) {
        return prev.filter(i => i.id !== productId);
      }
      return prev.map(i =>
        i.id === productId ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  }

  /**
   * Empties the entire cart.
   */
  function clearCart() {
    setCartItems([]);
  }

  /**
   * Checks if a product is in the cart.
   * @param {number} productId
   * @returns {boolean}
   */
  function isInCart(productId) {
    return cartItems.some(item => item.id === productId);
  }

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    isInCart,
    itemCount: calculateItemCount(cartItems),   // Total quantity of all items
    cartTotal: calculateCartTotal(cartItems),   // Total price
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

/**
 * Custom hook to use CartContext.
 * Usage: const { cartItems, addToCart } = useCart();
 */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
