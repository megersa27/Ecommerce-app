/**
 * main.jsx - The entry point of the React application.
 * This file mounts the React app to the HTML root element.
 * All global providers (Context) wrap the App component here.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Context Providers - these share state across the whole app
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ThemeProvider } from './context/ThemeContext';
import { StoreProvider } from './context/StoreContext';

import App from './App';

// Global styles - imported once here so they apply everywhere
import './styles/global.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/product.css';
import './styles/cart.css';
import './styles/checkout.css';
import './styles/auth.css';
import './styles/admin.css';
import './styles/responsive.css';

// Find the <div id="root"> in index.html and render our app inside it
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* BrowserRouter enables URL-based navigation (react-router-dom) */}
    <BrowserRouter>
      {/* ThemeProvider manages dark/light mode */}
      <ThemeProvider>
        {/* AuthProvider manages user login/logout state */}
        <AuthProvider>
          {/* StoreProvider manages product data */}
          <StoreProvider>
            {/* CartProvider manages shopping cart */}
            <CartProvider>
              {/* WishlistProvider manages saved/wished products */}
              <WishlistProvider>
                <App />
              </WishlistProvider>
            </CartProvider>
          </StoreProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
