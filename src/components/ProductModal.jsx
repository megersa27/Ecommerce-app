/**
 * ProductModal.jsx - A popup modal for quick product preview.
 * Shows product details without navigating away from the current page.
 */

import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/formatPrice';

/**
 * @param {object} product - Product to display
 * @param {Function} onClose - Called when modal should close
 */
function ProductModal({ product, onClose }) {
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Close the modal when Escape key is pressed
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);

    // Prevent background scroll while modal is open
    document.body.style.overflow = 'hidden';

    // Cleanup: remove listener and re-enable scroll when modal unmounts
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!product) return null;

  const inWishlist = isInWishlist(product.id);

  function handleAddToCart() {
    addToCart(product, 1);
  }

  return (
    // The dark overlay behind the modal
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      {/* Stop clicks inside the modal from closing it */}
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>

        {/* Close button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="modal-body">
          {/* Product image */}
          <div className="modal-image-wrapper">
            <img
              src={product.image}
              alt={product.title}
              className="modal-image"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/400x400?text=No+Image'; }}
            />
          </div>

          {/* Product details */}
          <div className="modal-details">
            <span className="product-category-badge">{product.category}</span>
            <h2 className="modal-title">{product.title}</h2>

            {/* Rating */}
            {product.rating && (
              <div className="product-rating">
                <span>⭐ {product.rating.rate}</span>
                <span className="rating-count">({product.rating.count} reviews)</span>
              </div>
            )}

            {/* Price */}
            <div className="modal-price">{formatPrice(product.price)}</div>

            {/* Description */}
            <p className="modal-description">{product.description}</p>

            {/* Action buttons */}
            <div className="modal-actions">
              <button
                className={`btn ${isInCart(product.id) ? 'btn-secondary' : 'btn-primary'}`}
                onClick={handleAddToCart}
              >
                {isInCart(product.id) ? '✓ Added to Cart' : 'Add to Cart'}
              </button>

              <button
                className={`btn btn-outline ${inWishlist ? 'active' : ''}`}
                onClick={() => toggleWishlist(product)}
              >
                {inWishlist ? '❤️ Wishlisted' : '🤍 Wishlist'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
