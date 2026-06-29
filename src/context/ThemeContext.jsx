/**
 * ThemeContext.jsx - Manages the dark/light theme for the entire app.
 * Any component can read and toggle the theme using this context.
 */

import React, { createContext, useState, useEffect } from 'react';

// Create the context object - this is what components will consume
export const ThemeContext = createContext(null);

/**
 * ThemeProvider wraps the app and provides theme state to all children.
 * The current theme is persisted in localStorage so it survives page refresh.
 */
export function ThemeProvider({ children }) {
  // Load saved theme from localStorage, default to 'light'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('shopReact_theme') || 'light';
  });

  // Whenever theme changes, save it and update the <html> element's class
  useEffect(() => {
    localStorage.setItem('shopReact_theme', theme);
    // Add/remove 'dark' class on the document for global CSS targeting
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  /**
   * Toggles between 'light' and 'dark' modes.
   */
  function toggleTheme() {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  }

  // The value object is what consuming components receive
  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
