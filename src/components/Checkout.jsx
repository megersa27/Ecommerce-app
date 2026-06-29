/**
 * Checkout.jsx - The checkout form component.
 * Collects customer info, shows order summary, and places the order.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/formatPrice';
import { calculateOrderSummary } from '../utils/calculateTotal';
import { validateCheckoutForm } from '../utils/validation';

function Checkout() {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();
  const { saveOrder } = useStore();
  const { user } = useAuth();

  // Pre-fill form with logged-in user's info if available
  const [formData, setFormData] = useState({
    name: user ? user.name : '',
    email: user ? user.email : '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
  });

  // Validation errors keyed by field name
  const [errors, setErrors] = useState({});

  // Whether the order was successfully placed
  const [orderPlaced, setOrderPlaced] = useState(false);

  // The placed order data (for success screen)
  const [placedOrder, setPlacedOrder] = useState(null);

  // Compute totals from cart
  const summary = calculateOrderSummary(cartItems);

  /**
   * Updates the form field when user types.
   */
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field as user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }

  /**
   * Validates and submits the order.
   */
  function handleSubmit(e) {
    e.preventDefault();

    // Validate form
    const validationErrors = validateCheckoutForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Save order to history
    const order = saveOrder(cartItems, formData, summary);
    setPlacedOrder(order);

    // Clear cart
    clearCart();

    // Show success state
    setOrderPlaced(true);
  }

  // ─── Order Success Screen ─────────────────────────────────────────────────
  if (orderPlaced && placedOrder) {
    return (
      <div className="order-success">
        <div className="order-success-icon">✅</div>
        <h2>Order Placed Successfully!</h2>
        <p className="order-id">Order ID: <strong>{placedOrder.id}</strong></p>
        <p>Thank you for your purchase, {formData.name}!</p>
        <p>A confirmation will be sent to <strong>{formData.email}</strong></p>

        <div className="order-success-actions">
          <button className="btn btn-primary" onClick={() => navigate('/orders')}>
            View Orders
          </button>
          <button className="btn btn-outline" onClick={() => navigate('/products')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  // ─── Empty Cart Guard ─────────────────────────────────────────────────────
  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>
        <p>Add some products before checking out.</p>
        <button className="btn btn-primary" onClick={() => navigate('/products')}>
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h1 className="checkout-title">Checkout</h1>

      <div className="checkout-layout">
        {/* ─── Customer Form ────────────────────────────────────────────── */}
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <h2 className="form-section-title">Customer Information</h2>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'input-error' : ''}
                placeholder="John Doe"
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'input-error' : ''}
                placeholder="john@example.com"
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              className={errors.phone ? 'input-error' : ''}
              placeholder="123-456-7890"
            />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>

          <h2 className="form-section-title">Shipping Address</h2>

          <div className="form-group">
            <label htmlFor="address">Street Address *</label>
            <input
              id="address"
              name="address"
              type="text"
              value={formData.address}
              onChange={handleChange}
              className={errors.address ? 'input-error' : ''}
              placeholder="123 Main St"
            />
            {errors.address && <span className="field-error">{errors.address}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City *</label>
              <input
                id="city"
                name="city"
                type="text"
                value={formData.city}
                onChange={handleChange}
                className={errors.city ? 'input-error' : ''}
                placeholder="New York"
              />
              {errors.city && <span className="field-error">{errors.city}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="state">State</label>
              <input
                id="state"
                name="state"
                type="text"
                value={formData.state}
                onChange={handleChange}
                placeholder="NY"
              />
            </div>

            <div className="form-group">
              <label htmlFor="zip">ZIP Code *</label>
              <input
                id="zip"
                name="zip"
                type="text"
                value={formData.zip}
                onChange={handleChange}
                className={errors.zip ? 'input-error' : ''}
                placeholder="10001"
              />
              {errors.zip && <span className="field-error">{errors.zip}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="country">Country</label>
            <select id="country" name="country" value={formData.country} onChange={handleChange}>
              <option>United States</option>
              <option>Canada</option>
              <option>United Kingdom</option>
              <option>Australia</option>
              <option>Germany</option>
              <option>France</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary full-width checkout-submit-btn">
            Place Order — {formatPrice(summary.total)}
          </button>
        </form>

        {/* ─── Order Summary ────────────────────────────────────────────── */}
        <div className="order-summary">
          <h2>Order Summary</h2>

          {/* List of items */}
          <div className="order-items">
            {cartItems.map(item => (
              <div key={item.id} className="order-item">
                <img
                  src={item.image}
                  alt={item.title}
                  className="order-item-image"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/60x60'; }}
                />
                <div className="order-item-details">
                  <p className="order-item-title">{item.title}</p>
                  <p className="order-item-qty">Qty: {item.quantity}</p>
                </div>
                <p className="order-item-price">{formatPrice(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>

          {/* Price breakdown */}
          <div className="order-totals">
            <div className="total-row">
              <span>Subtotal</span>
              <span>{formatPrice(summary.subtotal)}</span>
            </div>
            <div className="total-row">
              <span>Shipping</span>
              <span>{summary.shipping === 0 ? 'FREE' : formatPrice(summary.shipping)}</span>
            </div>
            <div className="total-row">
              <span>Tax (8%)</span>
              <span>{formatPrice(summary.tax)}</span>
            </div>
            <div className="total-row grand-total">
              <span>Total</span>
              <strong>{formatPrice(summary.total)}</strong>
            </div>
          </div>

          {/* Free shipping notice */}
          {summary.shipping > 0 && (
            <p className="free-shipping-notice">
              🚚 Add {formatPrice(50 - summary.subtotal)} more for free shipping!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Checkout;
