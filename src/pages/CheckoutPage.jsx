/**
 * CheckoutPage.jsx - Page wrapper for the Checkout component.
 * If user is not logged in, they can still checkout as a guest.
 */

import React from 'react';
import Checkout from '../components/Checkout';

function CheckoutPage() {
  return (
    <div className="checkout-page">
      <Checkout />
    </div>
  );
}

export default CheckoutPage;
