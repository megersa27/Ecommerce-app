/**
 * AuthContext.jsx - Manages authentication state (login/logout/register).
 * Provides user info and auth functions to all components.
 */

import React, { createContext, useState, useContext } from 'react';
import { loginUser, logoutUser, registerUser, getCurrentUser } from '../services/authService';

// Create the context
export const AuthContext = createContext(null);

/**
 * AuthProvider wraps the app and gives all children access to auth state.
 */
export function AuthProvider({ children }) {
  // Initialize user from localStorage if already logged in
  const [user, setUser] = useState(() => getCurrentUser());

  // Whether an auth action is in progress
  const [authLoading, setAuthLoading] = useState(false);

  // Error message from login/register
  const [authError, setAuthError] = useState('');

  /**
   * Logs in a user with email and password.
   * @returns {boolean} - true if login succeeded
   */
  async function login(email, password) {
    setAuthLoading(true);
    setAuthError('');

    const result = loginUser(email, password);

    if (result.success) {
      setUser(result.user);
      setAuthLoading(false);
      return true;
    } else {
      setAuthError(result.message);
      setAuthLoading(false);
      return false;
    }
  }

  /**
   * Registers a new user.
   * @returns {boolean} - true if registration succeeded
   */
  async function register(name, email, password) {
    setAuthLoading(true);
    setAuthError('');

    const result = registerUser(name, email, password);

    if (result.success) {
      // Auto-login after registration
      setUser(result.user);
      // Save current user to localStorage
      localStorage.setItem('shopReact_currentUser', JSON.stringify(result.user));
      setAuthLoading(false);
      return true;
    } else {
      setAuthError(result.message);
      setAuthLoading(false);
      return false;
    }
  }

  /**
   * Logs out the current user.
   */
  function logout() {
    logoutUser();
    setUser(null);
  }

  /**
   * Clears any auth error messages.
   */
  function clearAuthError() {
    setAuthError('');
  }

  const value = {
    user,
    authLoading,
    authError,
    isLoggedIn: !!user,
    login,
    register,
    logout,
    clearAuthError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Custom hook to use the AuthContext.
 * Usage: const { user, login, logout } = useAuth();
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
