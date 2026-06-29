/**
 * Footer.jsx - The site footer shown at the bottom of every page.
 * Contains company info, navigation links, and copyright.
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  // Newsletter email state
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e) {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  }

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">

        {/* ─── Column 1: Brand ─────────────────────────────────────────── */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">🛍️ ShopReact</Link>
          <p className="footer-tagline">
            Your one-stop shop for the best products at amazing prices.
            Built with React & love.
          </p>
          {/* Social icons */}
          <div className="footer-social">
            <a href="#" aria-label="Twitter" className="social-link">🐦</a>
            <a href="#" aria-label="Facebook" className="social-link">📘</a>
            <a href="#" aria-label="Instagram" className="social-link">📸</a>
            <a href="#" aria-label="GitHub" className="social-link">🐙</a>
          </div>
        </div>

        {/* ─── Column 2: Shop Links ─────────────────────────────────────── */}
        <div className="footer-links-col">
          <h3 className="footer-col-title">Shop</h3>
          <ul className="footer-links">
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/products/electronics">Electronics</Link></li>
            <li><Link to="/products/jewelery">Jewelery</Link></li>
            <li><Link to="/products/men's clothing">Men's Clothing</Link></li>
            <li><Link to="/products/women's clothing">Women's Clothing</Link></li>
            <li><Link to="/featured">Featured</Link></li>
          </ul>
        </div>

        {/* ─── Column 3: Account Links ──────────────────────────────────── */}
        <div className="footer-links-col">
          <h3 className="footer-col-title">Account</h3>
          <ul className="footer-links">
            <li><Link to="/login">Sign In</Link></li>
            <li><Link to="/register">Create Account</Link></li>
            <li><Link to="/orders">Order History</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
            <li><Link to="/cart">Cart</Link></li>
          </ul>
        </div>

        {/* ─── Column 4: Contact ────────────────────────────────────────── */}
        <div className="footer-links-col">
          <h3 className="footer-col-title">Contact</h3>
          <ul className="footer-contact">
            <li>📧 support@shopreact.com</li>
            <li>📞 +1 (555) 123-4567</li>
            <li>📍 123 React Ave, JS City</li>
            <li>⏰ Mon–Fri: 9am – 6pm EST</li>
          </ul>
        </div>

        {/* ─── Newsletter ───────────────────────────────────────────────── */}
        <div className="footer-newsletter">
          <h3 className="footer-col-title">Newsletter</h3>
          <p>Get the latest deals and updates in your inbox.</p>

          {subscribed ? (
            <p className="newsletter-success">✅ Thanks for subscribing!</p>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Newsletter email"
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ShopReact. Built with ❤️ using React & Vite.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
