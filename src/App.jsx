/**
 * App.jsx - The root component of the application.
 * Defines all the routes (URL paths) and what page to show for each.
 */

import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layout components shown on every page
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Page components - each one is a full page
import Home from './pages/Home';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Products from './pages/Products';
import FeaturedProducts from './pages/FeaturedProducts';
import ProductDetails from './pages/ProductDetails';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';

// Theme context to apply dark/light mode class to the app wrapper
import { useTheme } from './hooks/useTheme';

function App() {
  // Get the current theme (light or dark)
  const { theme } = useTheme();

  return (
    // The data-theme attribute lets CSS switch between light and dark styles
    <div className="app-wrapper" data-theme={theme}>
      {/* Navbar appears at the top of every page */}
      <Navbar />

      {/* Main content area - routes determine what shows here */}
      <main className="main-content">
        <Routes>
          {/* Home page - the landing page */}
          <Route path="/" element={<Home />} />

          {/* Products list - shows all products */}
          <Route path="/products" element={<Products />} />

          {/* Products filtered by category - e.g. /products/electronics */}
          <Route path="/products/:category" element={<Products />} />

          {/* Featured products page */}
          <Route path="/featured" element={<FeaturedProducts />} />

          {/* Single product detail page - e.g. /products/details/1 */}
          <Route path="/products/details/:id" element={<ProductDetails />} />

          {/* Shopping cart page */}
          <Route path="/cart" element={<CartPage />} />

          {/* Wishlist page */}
          <Route path="/wishlist" element={<WishlistPage />} />

          {/* Checkout page */}
          <Route path="/checkout" element={<CheckoutPage />} />

          {/* Order history page */}
          <Route path="/orders" element={<OrdersPage />} />

          {/* Login and register pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Admin panel for product management */}
          <Route path="/admin" element={<Admin />} />

          {/* 404 - catches any unknown URLs */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Footer appears at the bottom of every page */}
      <Footer />
    </div>
  );
}

export default App;
