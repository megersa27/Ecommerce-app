/**
 * Wishlist.jsx - Displays all wishlisted products.
 * Used inside the WishlistPage.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

function Wishlist() {
  const navigate = useNavigate();
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-empty">
        <div className="empty-icon">🤍</div>
        <h2>Your wishlist is empty</h2>
        <p>Save your favorite products to view them later.</p>
        <button className="btn btn-primary" onClick={() => navigate('/products')}>
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="wishlist-container">
      {/* Wishlist header */}
      <div className="wishlist-header">
        <h1>My Wishlist ({wishlistItems.length})</h1>
        <button className="btn btn-outline" onClick={clearWishlist}>
          Clear Wishlist
        </button>
      </div>

      {/* Grid of wishlisted products */}
      <div className="wishlist-grid">
        {wishlistItems.map(item => (
          <div key={item.id} className="wishlist-card">
            {/* Product image - clicking navigates to details */}
            <img
              src={item.image}
              alt={item.title}
              className="wishlist-card-image"
              onClick={() => navigate(`/products/details/${item.id}`)}
              style={{ cursor: 'pointer' }}
              onError={(e) => { e.target.src = 'https://via.placeholder.com/200x200?text=?'; }}
            />

            <div className="wishlist-card-body">
              {/* Category */}
              <span className="product-category-badge">{item.category}</span>

              {/* Title */}
              <h3
                className="wishlist-card-title"
                onClick={() => navigate(`/products/details/${item.id}`)}
                style={{ cursor: 'pointer' }}
              >
                {item.title}
              </h3>

              {/* Price */}
              <p className="wishlist-card-price">{formatPrice(item.price)}</p>

              {/* Actions */}
              <div className="wishlist-card-actions">
                <button
                  className={`btn ${isInCart(item.id) ? 'btn-secondary' : 'btn-primary'}`}
                  onClick={() => addToCart(item, 1)}
                >
                  {isInCart(item.id) ? '✓ In Cart' : 'Add to Cart'}
                </button>

                <button
                  className="btn btn-outline"
                  onClick={() => removeFromWishlist(item.id)}
                  aria-label={`Remove ${item.title} from wishlist`}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;
