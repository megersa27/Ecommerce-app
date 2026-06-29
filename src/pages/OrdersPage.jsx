/**
 * OrdersPage.jsx - Page wrapper for the OrderHistory component.
 */

import React from 'react';
import OrderHistory from '../components/OrderHistory';

function OrdersPage() {
  return (
    <div className="orders-page">
      <OrderHistory />
    </div>
  );
}

export default OrdersPage;
