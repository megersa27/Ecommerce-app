/**
 * CartPage.jsx - The full shopping cart page.
 * Shows all cart items with quantity controls and order total.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import { calculateOrderSummary } from '../utils/calculateTotal';

function CartPage() {
  const navigate = useNavigate();
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    cartTotal,
  } = useCart();

  const summary = calculateOrderSummary(cartItems);

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <div className="cart-page-empty">
        <div className="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything to your cart yet.</p>
        <button className="btn btn-primary btn-large" onClick={() => navigate('/products')}>
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1 className="cart-page-title">Shopping Cart ({cartItems.length} items)</h1>

      <div className="cart-page-layout">
        {/* ─── Cart Items Table ─────────────────────────────────────── */}
        <div className="cart-items-section">
          {/* Header row */}
          <div className="cart-table-header">
            <span>Product</span>
            <span>Price</span>
            <span>Quantity</span>
            <span>Total</span>
            <span>Remove</span>
          </div>

          {/* Cart item rows */}
          {cartItems.map(item => (
            <div key={item.id} className="cart-table-row">
              {/* Product info */}
              <div
                className="cart-product-cell"
                onClick={() => navigate(`/products/details/${item.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="cart-product-image"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/80x80'; }}
                />
                <div className="cart-product-info">
                  <p className="cart-product-title">{item.title}</p>
                  <span className="product-category-badge">{item.category}</span>
                </div>
              </div>

              {/* Unit price */}
              <div className="cart-price-cell">
                {formatPrice(item.price)}
              </div>

              {/* Quantity controls */}
              <div className="cart-qty-cell">
                <div className="quantity-controls">
                  <button
                    className="quantity-btn"
                    onClick={() => decreaseQuantity(item.id)}
                    aria-label="Decrease"
                  >
                    −
                  </button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => increaseQuantity(item.id)}
                    aria-label="Increase"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Line total */}
              <div className="cart-total-cell">
                <strong>{formatPrice(item.price * item.quantity)}</strong>
              </div>

              {/* Remove button */}
              <div className="cart-remove-cell">
                <button
                  className="cart-remove-btn"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.title}`}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}

          {/* Cart actions below the table */}
          <div className="cart-table-footer">
            <button className="btn btn-outline" onClick={clearCart}>
              🗑️ Clear Cart
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/products')}>
              ← Continue Shopping
            </button>
          </div>
        </div>

        {/* ─── Order Summary ─────────────────────────────────────────── */}
        <div className="cart-summary-box">
          <h2 className="cart-summary-title">Order Summary</h2>

          <div className="cart-summary-rows">
            <div className="total-row">
              <span>Subtotal</span>
              <span>{formatPrice(summary.subtotal)}</span>
            </div>
            <div className="total-row">
              <span>Shipping</span>
              <span>{summary.shipping === 0 ? '🚚 FREE' : formatPrice(summary.shipping)}</span>
            </div>
            <div className="total-row">
              <span>Tax (8%)</span>
              <span>{formatPrice(summary.tax)}</span>
            </div>
            <div className="total-row grand-total">
              <span>Grand Total</span>
              <strong>{formatPrice(summary.total)}</strong>
            </div>
          </div>

          {/* Free shipping notice */}
          {summary.shipping > 0 && (
            <div className="free-shipping-notice">
              🚚 Add {formatPrice(50 - summary.subtotal)} more for free shipping!
            </div>
          )}

          <button
            className="btn btn-primary full-width btn-large"
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout →
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
