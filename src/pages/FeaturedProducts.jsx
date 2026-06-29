/**
 * FeaturedProducts.jsx - A curated page of featured/top-rated products.
 * Displays the highest-rated products from the API.
 */

import React from 'react';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import useProducts from '../hooks/useProducts';

function FeaturedProducts() {
  const { products, loading, error, refetch } = useProducts();

  // Sort by rating to get the best products, take top 12
  const featuredProducts = [...products]
    .sort((a, b) => {
      const ratingA = a.rating ? a.rating.rate : 0;
      const ratingB = b.rating ? b.rating.rate : 0;
      return ratingB - ratingA;
    })
    .slice(0, 12);

  return (
    <div className="featured-page">
      {/* Page header */}
      <div className="featured-header">
        <h1 className="featured-title">⭐ Featured Products</h1>
        <p className="featured-subtitle">
          Our highest-rated and most popular items, hand-picked for you.
        </p>
      </div>

      {/* Loading state */}
      {loading && <Loading message="Loading featured products..." />}

      {/* Error state */}
      {error && <ErrorMessage message={error} onRetry={refetch} />}

      {/* Products grid */}
      {!loading && !error && (
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default FeaturedProducts;
