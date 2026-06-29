/**
 * OrderHistory.jsx - Displays the user's past orders.
 * Orders are loaded from localStorage where they were saved at checkout.
 */

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/formatPrice';

function OrderHistory() {
  const { orders } = useStore();

  // Track which order's details are expanded
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  /**
   * Toggles expansion of an order's item list.
   */
  function toggleOrder(orderId) {
    setExpandedOrderId(prev => prev === orderId ? null : orderId);
  }

  if (orders.length === 0) {
    return (
      <div className="orders-empty">
        <div className="empty-icon">📦</div>
        <h2>No orders yet</h2>
        <p>Your order history will appear here after you complete a purchase.</p>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <h1 className="orders-title">Order History ({orders.length} orders)</h1>

      <div className="orders-list">
        {orders.map(order => (
          <div key={order.id} className="order-card">
            {/* Order header row */}
            <div
              className="order-card-header"
              onClick={() => toggleOrder(order.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && toggleOrder(order.id)}
              aria-expanded={expandedOrderId === order.id}
            >
              <div className="order-meta">
                <span className="order-id-label">Order #{order.id}</span>
                <span className="order-date">
                  {new Date(order.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>

              <div className="order-summary-right">
                <span className={`order-status status-${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
                <span className="order-total-label">
                  {formatPrice(order.totals.total)}
                </span>
                <span className="order-expand-icon">
                  {expandedOrderId === order.id ? '▲' : '▼'}
                </span>
              </div>
            </div>

            {/* Expanded order details */}
            {expandedOrderId === order.id && (
              <div className="order-card-details">
                {/* Shipping info */}
                <div className="order-shipping">
                  <h4>Shipped to:</h4>
                  <p>{order.customer.name}</p>
                  <p>{order.customer.address}, {order.customer.city}</p>
                  <p>{order.customer.state} {order.customer.zip}, {order.customer.country}</p>
                </div>

                {/* Items ordered */}
                <div className="order-items-list">
                  <h4>Items ({order.items.length}):</h4>
                  {order.items.map(item => (
                    <div key={item.id} className="order-item-row">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="order-item-thumb"
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/60x60'; }}
                      />
                      <div className="order-item-info">
                        <p className="order-item-name">{item.title}</p>
                        <p className="order-item-qty-price">
                          {item.quantity} × {formatPrice(item.price)}
                        </p>
                      </div>
                      <p className="order-item-subtotal">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Price breakdown */}
                <div className="order-price-breakdown">
                  <div className="total-row">
                    <span>Subtotal</span>
                    <span>{formatPrice(order.totals.subtotal)}</span>
                  </div>
                  <div className="total-row">
                    <span>Shipping</span>
                    <span>{order.totals.shipping === 0 ? 'FREE' : formatPrice(order.totals.shipping)}</span>
                  </div>
                  <div className="total-row">
                    <span>Tax</span>
                    <span>{formatPrice(order.totals.tax)}</span>
                  </div>
                  <div className="total-row grand-total">
                    <span>Grand Total</span>
                    <strong>{formatPrice(order.totals.total)}</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderHistory;
