/**
 * Pagination.jsx - Page navigation for the products grid.
 * Shows Previous/Next buttons and the current page indicator.
 */

import React from 'react';

/**
 * @param {number} currentPage - The currently active page (1-based)
 * @param {number} totalPages - Total number of pages
 * @param {Function} onPageChange - Called with the new page number when navigating
 */
function Pagination({ currentPage, totalPages, onPageChange }) {
  // Don't render if there's only one page or less
  if (totalPages <= 1) return null;

  /**
   * Generates an array of page numbers to display.
   * Shows at most 5 page buttons at a time.
   */
  function getPageNumbers() {
    const pages = [];
    const maxVisible = 5; // Maximum page buttons to show

    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    // Adjust start if we're near the end
    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  }

  return (
    <nav className="pagination" aria-label="Product pages">
      {/* Previous button */}
      <button
        className="pagination-btn"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        ← Prev
      </button>

      {/* Show first page + ellipsis if not visible */}
      {getPageNumbers()[0] > 1 && (
        <>
          <button className="pagination-btn" onClick={() => onPageChange(1)}>1</button>
          {getPageNumbers()[0] > 2 && <span className="pagination-ellipsis">…</span>}
        </>
      )}

      {/* Page number buttons */}
      {getPageNumbers().map(page => (
        <button
          key={page}
          className={`pagination-btn ${page === currentPage ? 'active' : ''}`}
          onClick={() => onPageChange(page)}
          aria-label={`Page ${page}`}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </button>
      ))}

      {/* Show last page + ellipsis if not visible */}
      {getPageNumbers()[getPageNumbers().length - 1] < totalPages && (
        <>
          {getPageNumbers()[getPageNumbers().length - 1] < totalPages - 1 && (
            <span className="pagination-ellipsis">…</span>
          )}
          <button
            className="pagination-btn"
            onClick={() => onPageChange(totalPages)}
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Next button */}
      <button
        className="pagination-btn"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        Next →
      </button>

      {/* Page info text */}
      <span className="pagination-info">
        Page {currentPage} of {totalPages}
      </span>
    </nav>
  );
}

export default Pagination;
