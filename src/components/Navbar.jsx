/**
 * Navbar.jsx - The top navigation bar shown on every page.
 * Includes logo, search, cart/wishlist counters, theme toggle, and user menu.
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';
import Cart from './Cart';

function Navbar() {
  const navigate = useNavigate();
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isLoggedIn, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  // Controls the slide-in cart sidebar
  const [cartOpen, setCartOpen] = useState(false);

  // Controls mobile hamburger menu
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Search input value
  const [searchTerm, setSearchTerm] = useState('');

  /**
   * Handles search form submission.
   * Navigates to products page with the search query as a URL param.
   */
  function handleSearch(e) {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
      setMobileMenuOpen(false);
    }
  }

  /**
   * Logs out and navigates home.
   */
  function handleLogout() {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  }

  return (
    <>
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <div className="navbar-container">

          {/* Logo */}
          <Link to="/" className="navbar-logo" onClick={() => setMobileMenuOpen(false)}>
            🛍️ <span>ShopReact</span>
          </Link>

          {/* Search bar - hidden on mobile, shown in menu */}
          <form className="navbar-search" onSubmit={handleSearch} role="search">
            <input
              type="text"
              className="navbar-search-input"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search products"
            />
            <button type="submit" className="navbar-search-btn" aria-label="Submit search">
              🔍
            </button>
          </form>

          {/* Right-side icons */}
          <div className="navbar-actions">
            {/* Dark mode toggle */}
            <button
              className="navbar-icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            {/* Wishlist button with counter */}
            <Link to="/wishlist" className="navbar-icon-btn" aria-label={`Wishlist (${wishlistCount} items)`}>
              🤍
              {wishlistCount > 0 && (
                <span className="navbar-badge">{wishlistCount}</span>
              )}
            </Link>

            {/* Cart button with counter */}
            <button
              className="navbar-icon-btn"
              onClick={() => setCartOpen(true)}
              aria-label={`Cart (${itemCount} items)`}
            >
              🛒
              {itemCount > 0 && (
                <span className="navbar-badge">{itemCount}</span>
              )}
            </button>

            {/* User auth section */}
            {isLoggedIn ? (
              <div className="navbar-user-menu">
                <button className="navbar-user-btn">
                  👤 {user.name.split(' ')[0]}
                </button>
                <div className="user-dropdown">
                  <Link to="/orders" className="dropdown-item">My Orders</Link>
                  <Link to="/admin" className="dropdown-item">Admin Panel</Link>
                  <button className="dropdown-item" onClick={handleLogout}>Sign Out</button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn btn-outline navbar-login-btn">
                Sign In
              </Link>
            )}

            {/* Hamburger button for mobile */}
            <button
              className="navbar-hamburger"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile navigation menu */}
        {mobileMenuOpen && (
          <div className="mobile-menu">
            {/* Mobile search */}
            <form className="mobile-search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Mobile search"
              />
              <button type="submit">🔍</button>
            </form>

            {/* Navigation links */}
            <Link to="/" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/products" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Products</Link>
            <Link to="/featured" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Featured</Link>
            <Link to="/cart" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Cart ({itemCount})</Link>
            <Link to="/wishlist" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Wishlist ({wishlistCount})</Link>

            {isLoggedIn ? (
              <>
                <Link to="/orders" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Orders</Link>
                <Link to="/admin" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Admin</Link>
                <button className="mobile-menu-link mobile-logout" onClick={handleLogout}>Sign Out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
                <Link to="/register" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Register</Link>
              </>
            )}
          </div>
        )}
      </nav>

      {/* Cart sidebar - rendered here so it overlays the whole page */}
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}

export default Navbar;
