/**
 * Products.jsx - The main products listing page.
 * Supports search, category filtering, sorting, and pagination.
 * The URL parameter :category filters by category automatically.
 */

import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';

import ProductCard from '../components/ProductCard';
import CategoryMenu from '../components/CategoryMenu';
import SearchBar from '../components/SearchBar';
import SortProducts from '../components/SortProducts';
import Pagination from '../components/Pagination';
import CompareProducts from '../components/CompareProducts';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

import useProducts from '../hooks/useProducts';
import { filterProducts } from '../utils/filterProducts';
import { sortProducts } from '../utils/sortProducts';
import { useStore } from '../context/StoreContext';

// How many products to show per page
const PRODUCTS_PER_PAGE = 6;

function Products() {
  // Get :category from the URL, e.g. /products/electronics → category = "electronics"
  const { category } = useParams();

  // Get ?search= from the URL query string
  const [searchParams] = useSearchParams();
  const urlSearch = searchParams.get('search') || '';

  // Fetch products (filtered by category if category param exists)
  const { products, categories, loading, error, refetch } = useProducts();

  // Local state for search, sort, and pagination
  const [searchTerm, setSearchTerm] = useState(urlSearch);
  const [sortBy, setSortBy] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Show/hide the compare panel
  const { compareList } = useStore();

  // When URL search param changes, update local search state
  useEffect(() => {
    setSearchTerm(urlSearch);
    setCurrentPage(1);
  }, [urlSearch]);

  // Reset page to 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [category]);

  /**
   * Apply filters and sorting to the products array.
   * useMemo prevents recalculating on every render - only recalculates
   * when products, searchTerm, category, or sortBy changes.
   */
  const processedProducts = useMemo(() => {
    let result = filterProducts(products, searchTerm, category || 'all');
    result = sortProducts(result, sortBy);
    return result;
  }, [products, searchTerm, category, sortBy]);

  // Calculate pagination
  const totalPages = Math.ceil(processedProducts.length / PRODUCTS_PER_PAGE);

  // Slice the products array to get only the current page's products
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return processedProducts.slice(start, start + PRODUCTS_PER_PAGE);
  }, [processedProducts, currentPage]);

  /**
   * When search changes, reset to page 1 so user sees the first results.
   */
  function handleSearchChange(value) {
    setSearchTerm(value);
    setCurrentPage(1);
  }

  /**
   * When sort changes, reset to page 1.
   */
  function handleSortChange(value) {
    setSortBy(value);
    setCurrentPage(1);
  }

  return (
    <div className="products-page">
      {/* Page header */}
      <div className="products-page-header">
        <h1 className="products-page-title">
          {category
            ? `${category.charAt(0).toUpperCase() + category.slice(1)}`
            : 'All Products'}
        </h1>
        <p className="products-count">
          {loading ? 'Loading...' : `${processedProducts.length} products found`}
        </p>
      </div>

      {/* Category filter buttons */}
      <CategoryMenu
        categories={categories}
        activeCategory={category || 'all'}
      />

      {/* Search and sort controls */}
      <div className="products-controls">
        <SearchBar
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search products..."
        />
        <SortProducts value={sortBy} onChange={handleSortChange} />
      </div>

      {/* Loading state */}
      {loading && <Loading message="Loading products..." />}

      {/* Error state */}
      {error && <ErrorMessage message={error} onRetry={refetch} />}

      {/* Products grid */}
      {!loading && !error && (
        <>
          {paginatedProducts.length === 0 ? (
            <div className="no-products">
              <p>😕 No products found.</p>
              <p>Try a different search term or category.</p>
            </div>
          ) : (
            <div className="products-grid">
              {paginatedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      {/* Compare products panel - shown when there are items to compare */}
      {compareList.length > 0 && (
        <section className="compare-section">
          <CompareProducts />
        </section>
      )}
    </div>
  );
}

export default Products;
