/**
 * CompareProducts.jsx - Side-by-side product comparison table.
 * Shows selected products' attributes in columns for easy comparison.
 */

import React from 'react';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

function CompareProducts() {
  const { compareList, removeFromCompare, clearCompare } = useStore();
  const { addToCart } = useCart();

  // Don't render if nothing to compare
  if (compareList.length === 0) {
    return (
      <div className="compare-empty">
        <p>No products selected for comparison.</p>
        <p>Click the ⚖️ button on any product to add it here.</p>
      </div>
    );
  }

  // All attribute rows to compare
  const compareRows = [
    { label: 'Image', key: 'image' },
    { label: 'Name', key: 'title' },
    { label: 'Category', key: 'category' },
    { label: 'Price', key: 'price' },
    { label: 'Rating', key: 'rating' },
    { label: 'Description', key: 'description' },
  ];

  /**
   * Renders a cell value based on the attribute key.
   */
  function renderCell(product, key) {
    switch (key) {
      case 'image':
        return (
          <img
            src={product.image}
            alt={product.title}
            className="compare-product-image"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/120x120'; }}
          />
        );
      case 'price':
        return <strong className="compare-price">{formatPrice(product.price)}</strong>;
      case 'rating':
        return product.rating
          ? <span>⭐ {product.rating.rate} ({product.rating.count})</span>
          : 'N/A';
      case 'description':
        // Truncate long descriptions
        return (
          <span className="compare-description">
            {product.description.length > 120
              ? product.description.substring(0, 120) + '...'
              : product.description}
          </span>
        );
      default:
        return product[key] || '—';
    }
  }

  return (
    <div className="compare-container">
      {/* Header */}
      <div className="compare-header">
        <h2>Compare Products ({compareList.length})</h2>
        <button className="btn btn-outline" onClick={clearCompare}>
          Clear All
        </button>
      </div>

      {/* Comparison table */}
      <div className="compare-table-wrapper">
        <table className="compare-table">
          <thead>
            <tr>
              {/* Row label column */}
              <th className="compare-label-col">Attribute</th>

              {/* One column per product */}
              {compareList.map(product => (
                <th key={product.id} className="compare-product-col">
                  <button
                    className="compare-remove-btn"
                    onClick={() => removeFromCompare(product.id)}
                    aria-label={`Remove ${product.title} from comparison`}
                  >
                    ✕ Remove
                  </button>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {compareRows.map(row => (
              <tr key={row.key} className="compare-row">
                {/* Row label */}
                <td className="compare-row-label">{row.label}</td>

                {/* Cell for each product */}
                {compareList.map(product => (
                  <td key={product.id} className="compare-cell">
                    {renderCell(product, row.key)}
                  </td>
                ))}
              </tr>
            ))}

            {/* Add to Cart row */}
            <tr className="compare-actions-row">
              <td className="compare-row-label">Add to Cart</td>
              {compareList.map(product => (
                <td key={product.id} className="compare-cell">
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart(product, 1)}
                  >
                    Add to Cart
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CompareProducts;
