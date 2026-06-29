/**
 * Hero.jsx - The large banner section shown at the top of the home page.
 * Has a call-to-action button that takes users to the products page.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero" aria-label="Hero banner">
      {/* Background gradient overlay */}
      <div className="hero-overlay"></div>

      <div className="hero-content">
        {/* Badge above the heading */}
        <span className="hero-badge">🔥 New Arrivals</span>

        {/* Main heading */}
        <h1 className="hero-heading">
          Discover Amazing Products
          <br />
          <span className="hero-heading-accent">At Unbeatable Prices</span>
        </h1>

        {/* Subheading */}
        <p className="hero-subtext">
          Shop the latest trends in electronics, fashion, and more.
          Free shipping on orders over $50.
        </p>

        {/* Action buttons */}
        <div className="hero-buttons">
          <button
            className="btn btn-hero-primary"
            onClick={() => navigate('/products')}
          >
            Shop Now →
          </button>
          <button
            className="btn btn-hero-secondary"
            onClick={() => navigate('/featured')}
          >
            View Featured
          </button>
        </div>

        {/* Trust badges */}
        <div className="hero-features">
          <div className="hero-feature">
            <span>🚚</span>
            <span>Free Shipping</span>
          </div>
          <div className="hero-feature">
            <span>🔒</span>
            <span>Secure Payment</span>
          </div>
          <div className="hero-feature">
            <span>↩️</span>
            <span>Easy Returns</span>
          </div>
          <div className="hero-feature">
            <span>⭐</span>
            <span>Top Rated</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
