/**
 * ProductCard.jsx - Displays a single product in a card format.
 * Used in the products grid on the home and products pages.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/formatPrice';

/**
 * @param {object} product - The product data to display
 */
function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, removeFromCompare, isInCompare } = useStore();

  // Is this product already in the wishlist or compare list?
  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);
  const inCart = isInCart(product.id);

  /**
   * Navigate to the full product detail page.
   */
  function handleViewDetails() {
    navigate(`/products/details/${product.id}`);
  }

  /**
   * Add to cart without navigating away.
   * stopPropagation prevents the card click from firing too.
   */
  function handleAddToCart(e) {
    e.stopPropagation();
    addToCart(product, 1);
  }

  /**
   * Toggle wishlist status.
   */
  function handleWishlistToggle(e) {
    e.stopPropagation();
    toggleWishlist(product);
  }

  /**
   * Toggle compare status.
   */
  function handleCompareToggle(e) {
    e.stopPropagation();
    if (inCompare) {
      removeFromCompare(product.id);
    } else {
      addToCompare(product);
    }
  }

  // Render star icons based on rating
  function renderStars(rate) {
    const stars = [];
    const fullStars = Math.floor(rate);
    for (let i = 0; i < 5; i++) {
      stars.push(
        <span key={i} className={i < fullStars ? 'star filled' : 'star empty'}>
          ★
        </span>
      );
    }
    return stars;
  }

  return (
    <div className="product-card" onClick={handleViewDetails} role="button" tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleViewDetails()}
      aria-label={`View details for ${product.title}`}
    >
      {/* Product image */}
      <div className="product-card-image-wrapper">
        <img
          src={product.image}
          alt={product.title}
          className="product-card-image"
          loading="lazy"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/300x300?text=No+Image'; }}
        />

        {/* Wishlist toggle button */}
        <button
          className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
          onClick={handleWishlistToggle}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {inWishlist ? '❤️' : '🤍'}
        </button>
      </div>

      {/* Product info */}
      <div className="product-card-body">
        {/* Category badge */}
        <span className="product-category-badge">{product.category}</span>

        {/* Product title - truncated to 2 lines */}
        <h3 className="product-title">{product.title}</h3>

        {/* Rating */}
        {product.rating && (
          <div className="product-rating">
            <div className="stars">{renderStars(product.rating.rate)}</div>
            <span className="rating-text">
              {product.rating.rate} ({product.rating.count})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="product-price">{formatPrice(product.price)}</div>

        {/* Action buttons */}
        <div className="product-card-actions">
          <button
            className={`btn ${inCart ? 'btn-secondary' : 'btn-primary'}`}
            onClick={handleAddToCart}
          >
            {inCart ? '✓ In Cart' : 'Add to Cart'}
          </button>

          <button
            className={`btn btn-outline compare-btn ${inCompare ? 'active' : ''}`}
            onClick={handleCompareToggle}
            title={inCompare ? 'Remove from compare' : 'Compare'}
          >
            ⚖️
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
