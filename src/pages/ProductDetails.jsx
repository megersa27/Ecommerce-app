/**
 * ProductDetails.jsx - Full detail page for a single product.
 * Shows large image, description, rating, quantity selector, and reviews.
 * URL: /products/details/:id
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/productService';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/formatPrice';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

function ProductDetails() {
  const { id } = useParams();           // Get :id from the URL
  const navigate = useNavigate();

  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, isInCompare, getProductReviews, addReview, deleteReview } = useStore();
  const { user, isLoggedIn } = useAuth();

  // Product state
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Quantity selector state
  const [quantity, setQuantity] = useState(1);

  // Review form state
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  // Active tab: 'description' or 'reviews'
  const [activeTab, setActiveTab] = useState('description');

  // Fetch product data when the ID changes
  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      setError(null);
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Could not load product. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
    // Scroll to top when navigating to a new product
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <Loading message="Loading product..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;
  if (!product) return null;

  const reviews = getProductReviews(product.id);
  const inWishlist = isInWishlist(product.id);
  const inCart = isInCart(product.id);
  const inCompare = isInCompare(product.id);

  // Calculate average review rating
  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  function handleAddToCart() {
    addToCart(product, quantity);
  }

  function handleSubmitReview(e) {
    e.preventDefault();
    if (!reviewText.trim()) return;

    addReview(product.id, {
      author: user ? user.name : 'Anonymous',
      rating: reviewRating,
      comment: reviewText,
    });

    // Reset form
    setReviewText('');
    setReviewRating(5);
  }

  // Render star rating visually
  function renderStars(rate, interactive = false, onSet = null) {
    return [1, 2, 3, 4, 5].map(star => (
      <span
        key={star}
        className={`star ${star <= rate ? 'filled' : 'empty'} ${interactive ? 'clickable' : ''}`}
        onClick={interactive && onSet ? () => onSet(star) : undefined}
        style={interactive ? { cursor: 'pointer' } : {}}
      >
        ★
      </span>
    ));
  }

  return (
    <div className="product-details-page">
      {/* Back button */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      {/* Main product section */}
      <div className="product-details-layout">
        {/* Left: Product image */}
        <div className="product-details-image-col">
          <div className="product-details-image-wrapper">
            <img
              src={product.image}
              alt={product.title}
              className="product-details-image"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/500x500?text=No+Image'; }}
            />
          </div>
        </div>

        {/* Right: Product info */}
        <div className="product-details-info-col">
          {/* Category badge */}
          <span className="product-category-badge">{product.category}</span>

          {/* Title */}
          <h1 className="product-details-title">{product.title}</h1>

          {/* Rating summary */}
          {product.rating && (
            <div className="product-rating-row">
              <div className="stars">{renderStars(Math.round(product.rating.rate))}</div>
              <span className="rating-value">{product.rating.rate}</span>
              <span className="rating-count">({product.rating.count} reviews)</span>
              {avgRating && (
                <span className="user-rating-badge">
                  User avg: ⭐ {avgRating}
                </span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="product-details-price">{formatPrice(product.price)}</div>

          {/* Stock indicator */}
          <div className="stock-indicator in-stock">
            ✅ In Stock — Ready to ship
          </div>

          {/* Quantity selector */}
          <div className="quantity-selector">
            <label htmlFor="qty-input">Quantity:</label>
            <div className="quantity-controls">
              <button
                className="quantity-btn"
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <input
                id="qty-input"
                type="number"
                className="quantity-input"
                value={quantity}
                min="1"
                max="99"
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              />
              <button
                className="quantity-btn"
                onClick={() => setQuantity(q => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="product-details-actions">
            <button
              className={`btn ${inCart ? 'btn-secondary' : 'btn-primary'} btn-large`}
              onClick={handleAddToCart}
            >
              {inCart ? '✓ Added to Cart' : '🛒 Add to Cart'}
            </button>

            <button
              className={`btn btn-outline btn-large ${inWishlist ? 'active' : ''}`}
              onClick={() => toggleWishlist(product)}
            >
              {inWishlist ? '❤️ Wishlisted' : '🤍 Add to Wishlist'}
            </button>

            <button
              className={`btn btn-outline ${inCompare ? 'active' : ''}`}
              onClick={() => addToCompare(product)}
              disabled={inCompare}
            >
              ⚖️ {inCompare ? 'In Compare' : 'Compare'}
            </button>
          </div>
        </div>
      </div>

      {/* Tab navigation: Description and Reviews */}
      <div className="product-tabs">
        <div className="tab-buttons">
          <button
            className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            Description
          </button>
          <button
            className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews ({reviews.length})
          </button>
        </div>

        {/* Description tab */}
        {activeTab === 'description' && (
          <div className="tab-content">
            <p className="product-description">{product.description}</p>

            <div className="product-meta-grid">
              <div className="meta-item">
                <span className="meta-label">Category</span>
                <span className="meta-value">{product.category}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Rating</span>
                <span className="meta-value">⭐ {product.rating?.rate} / 5</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Reviews</span>
                <span className="meta-value">{product.rating?.count} customer reviews</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Price</span>
                <span className="meta-value">{formatPrice(product.price)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Reviews tab */}
        {activeTab === 'reviews' && (
          <div className="tab-content reviews-tab">
            {/* Write a review form */}
            <div className="review-form-wrapper">
              <h3>Write a Review</h3>

              {!isLoggedIn && (
                <p className="review-login-notice">
                  Please <a href="/login">sign in</a> to write a review.
                </p>
              )}

              <form onSubmit={handleSubmitReview} className="review-form">
                <div className="review-rating-selector">
                  <label>Your Rating:</label>
                  <div className="stars interactive">
                    {renderStars(reviewRating, true, setReviewRating)}
                  </div>
                  <span>({reviewRating}/5)</span>
                </div>

                <textarea
                  className="review-textarea"
                  placeholder="Share your thoughts about this product..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  rows={4}
                  disabled={!isLoggedIn}
                ></textarea>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={!isLoggedIn || !reviewText.trim()}
                >
                  Submit Review
                </button>
              </form>
            </div>

            {/* Existing reviews list */}
            <div className="reviews-list">
              <h3>Customer Reviews ({reviews.length})</h3>

              {reviews.length === 0 ? (
                <p className="no-reviews">No reviews yet. Be the first to review this product!</p>
              ) : (
                reviews.map(review => (
                  <div key={review.id} className="review-card">
                    <div className="review-header">
                      <div className="review-author-info">
                        <span className="review-author">👤 {review.author}</span>
                        <span className="review-date">{review.date}</span>
                      </div>
                      <div className="review-rating-display">
                        <div className="stars">{renderStars(review.rating)}</div>
                        <span>({review.rating}/5)</span>
                      </div>
                    </div>

                    <p className="review-comment">{review.comment}</p>

                    {/* Allow deletion if the review belongs to the current user */}
                    {user && review.author === user.name && (
                      <button
                        className="review-delete-btn"
                        onClick={() => deleteReview(product.id, review.id)}
                        aria-label="Delete review"
                      >
                        🗑️ Delete
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;
