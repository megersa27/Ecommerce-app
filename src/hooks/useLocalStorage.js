/**
 * useLocalStorage.js - Custom hook for persistent state.
 * Works just like useState, but automatically saves/loads from localStorage.
 * This means data survives page refreshes!
 */

import { useState, useEffect } from 'react';

/**
 * A drop-in replacement for useState that persists to localStorage.
 * 
 * Usage:
 *   const [cart, setCart] = useLocalStorage('cart', []);
 * 
 * @param {string} key - The localStorage key to use
 * @param {*} initialValue - The default value if nothing is stored yet
 * @returns {[*, Function]} - [storedValue, setValue] just like useState
 */
function useLocalStorage(key, initialValue) {
  // Initialize state with stored value or the default
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Try to read from localStorage
      const item = localStorage.getItem(key);
      // If found, parse it (it's stored as a JSON string)
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // If parsing fails, just use the default
      console.warn(`useLocalStorage: Could not read key "${key}"`, error);
      return initialValue;
    }
  });

  // Whenever storedValue changes, save it to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`useLocalStorage: Could not save key "${key}"`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default useLocalStorage;
