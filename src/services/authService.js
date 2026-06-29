/**
 * authService.js - Authentication helpers.
 * This is frontend-only auth (no real backend).
 * User data is stored in localStorage.
 */

// The key used to store users in localStorage
const USERS_KEY = 'shopReact_users';
// The key used to store the currently logged-in user
const CURRENT_USER_KEY = 'shopReact_currentUser';

/**
 * Gets all registered users from localStorage.
 * @returns {Array} - Array of user objects
 */
export function getStoredUsers() {
  const stored = localStorage.getItem(USERS_KEY);
  return stored ? JSON.parse(stored) : [];
}

/**
 * Saves the users array back to localStorage.
 * @param {Array} users - Array of user objects
 */
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/**
 * Registers a new user.
 * Checks for duplicate email before saving.
 * 
 * @param {string} name - Full name
 * @param {string} email - Email address
 * @param {string} password - Password (stored as plain text for demo purposes)
 * @returns {{ success: boolean, message: string, user?: object }}
 */
export function registerUser(name, email, password) {
  const users = getStoredUsers();

  // Check if email is already taken
  const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existingUser) {
    return { success: false, message: 'An account with this email already exists.' };
  }

  // Create new user object
  const newUser = {
    id: Date.now(), // Simple unique ID based on timestamp
    name,
    email,
    password, // In a real app, NEVER store plain text passwords!
    createdAt: new Date().toISOString(),
    isAdmin: false,
  };

  // Save to localStorage
  users.push(newUser);
  saveUsers(users);

  // Return the user without the password
  const { password: _, ...safeUser } = newUser;
  return { success: true, message: 'Account created successfully!', user: safeUser };
}

/**
 * Logs in a user by checking email and password.
 * 
 * @param {string} email
 * @param {string} password
 * @returns {{ success: boolean, message: string, user?: object }}
 */
export function loginUser(email, password) {
  const users = getStoredUsers();

  const user = users.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user) {
    return { success: false, message: 'Invalid email or password.' };
  }

  // Store current user in localStorage (without password)
  const { password: _, ...safeUser } = user;
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));

  return { success: true, message: 'Logged in successfully!', user: safeUser };
}

/**
 * Logs out the current user by removing from localStorage.
 */
export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

/**
 * Gets the currently logged-in user from localStorage.
 * @returns {object|null} - User object or null if not logged in
 */
export function getCurrentUser() {
  const stored = localStorage.getItem(CURRENT_USER_KEY);
  return stored ? JSON.parse(stored) : null;
}
