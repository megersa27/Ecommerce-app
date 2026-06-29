/**
 * Home.jsx - The main landing page.
 * Shows hero, category previews, featured products, and newsletter.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import useProducts from '../hooks/useProducts';

function Home() {
  const navigate = useNavigate();
  const { products, categories, loading, error, refetch } = useProducts();

  // The 4 main store categories for the category preview section
  const mainCategories = [
    { name: "electronics", icon: "📱", label: "Electronics" },
    { name: "jewelery", icon: "💍", label: "Jewelery" },
    { name: "men's clothing", icon: "👔", label: "Men's Fashion" },
    { name: "women's clothing", icon: "👗", label: "Women's Fashion" },
  ];

  // Show the first 8 products as "featured"
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="home-page">
      {/* Hero section */}
      <Hero />

      {/* Category preview section */}
      <section className="home-section categories-section">
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Find exactly what you're looking for</p>
        </div>

        <div className="categories-grid">
          {mainCategories.map(cat => (
            <div
              key={cat.name}
              className="category-card"
              onClick={() => navigate(`/products/${encodeURIComponent(cat.name)}`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/products/${encodeURIComponent(cat.name)}`)}
              aria-label={`Browse ${cat.label}`}
            >
              <span className="category-card-icon">{cat.icon}</span>
              <h3 className="category-card-name">{cat.label}</h3>
              <span className="category-card-link">Shop Now →</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products section */}
      <section className="home-section featured-section">
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">Hand-picked products just for you</p>
        </div>

        {loading && <Loading message="Loading products..." />}
        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {!loading && !error && (
          <>
            <div className="products-grid">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="section-cta">
              <button className="btn btn-primary btn-large" onClick={() => navigate('/products')}>
                View All Products →
              </button>
            </div>
          </>
        )}
      </section>

      {/* Why choose us section */}
      <section className="home-section features-section">
        <div className="section-header">
          <h2 className="section-title">Why ShopReact?</h2>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🚚</span>
            <h3>Free Shipping</h3>
            <p>On all orders over $50. Fast and reliable delivery to your door.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🔒</span>
            <h3>Secure Checkout</h3>
            <p>Your payment and personal information is always protected.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">↩️</span>
            <h3>Easy Returns</h3>
            <p>Not satisfied? Return within 30 days, no questions asked.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🎧</span>
            <h3>24/7 Support</h3>
            <p>Our team is here to help you anytime you need us.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
