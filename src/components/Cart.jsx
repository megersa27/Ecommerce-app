/**
 * Cart.jsx - A slide-in cart sidebar component.
 * Displays current cart items with quantity controls.
 * Used as a quick-view cart accessible from the Navbar.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

/**
 * @param {boolean} isOpen - Whether the cart sidebar is visible
 * @param {Function} onClose - Called when the cart should close
 */
function Cart({ isOpen, onClose }) {
  const navigate = useNavigate();
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    cartTotal,
    itemCount,
  } = useCart();

  /**
   * Navigate to full cart page and close the sidebar.
   */
  function goToCart() {
    onClose();
    navigate('/cart');
  }

  /**
   * Navigate to checkout and close the sidebar.
   */
  function goToCheckout() {
    onClose();
    navigate('/checkout');
  }

  return (
    <>
      {/* Overlay - clicking it closes the cart */}
      {isOpen && (
        <div className="cart-overlay" onClick={onClose} aria-hidden="true" />
      )}

      {/* Cart sidebar panel */}
      <aside className={`cart-sidebar ${isOpen ? 'open' : ''}`} aria-label="Shopping cart">

        {/* Header */}
        <div className="cart-header">
          <h2 className="cart-heading">
            🛒 Cart <span className="cart-count-badge">({itemCount})</span>
          </h2>
          <button className="cart-close-btn" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        {/* Cart items list */}
        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <p>🛒 Your cart is empty</p>
              <button className="btn btn-primary" onClick={() => { onClose(); navigate('/products'); }}>
                Shop Now
              </button>
            </div>
          ) : (
            <>
              {/* Clear cart button */}
              <button className="btn btn-outline clear-cart-btn" onClick={clearCart}>
                Clear All
              </button>

              {/* List of cart items */}
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  {/* Product image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="cart-item-image"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/80x80?text=?'; }}
                  />

                  {/* Product info */}
                  <div className="cart-item-info">
                    <p className="cart-item-title">{item.title}</p>
                    <p className="cart-item-price">{formatPrice(item.price)}</p>

                    {/* Quantity controls */}
                    <div className="quantity-controls">
                      <button
                        className="quantity-btn"
                        onClick={() => decreaseQuantity(item.id)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button
                        className="quantity-btn"
                        onClick={() => increaseQuantity(item.id)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Item total + remove */}
                  <div className="cart-item-right">
                    <p className="cart-item-total">{formatPrice(item.price * item.quantity)}</p>
                    <button
                      className="cart-item-remove"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.title}`}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Footer with total and checkout button */}
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Subtotal:</span>
              <strong>{formatPrice(cartTotal)}</strong>
            </div>
            <button className="btn btn-primary full-width" onClick={goToCheckout}>
              Checkout
            </button>
            <button className="btn btn-outline full-width" onClick={goToCart}>
              View Full Cart
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

export default Cart;
