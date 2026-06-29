/**
 * useTheme.js - Custom hook for accessing the theme context.
 * Components use this hook to get/set the current theme.
 * 
 * Usage:
 *   const { theme, toggleTheme } = useTheme();
 */

import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

/**
 * Returns the theme context value.
 * Throws an error if used outside of ThemeProvider (helps catch bugs).
 */
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
}

export default useTheme;
