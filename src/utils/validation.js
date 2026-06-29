/**
 * validation.js - Form validation helpers.
 * Returns error messages for invalid inputs, or empty string if valid.
 */

/**
 * Validates an email address format.
 * @param {string} email
 * @returns {string} - Error message or empty string
 */
export function validateEmail(email) {
  if (!email || email.trim() === '') return 'Email is required.';

  // Simple regex for email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return 'Please enter a valid email address.';

  return ''; // No error
}

/**
 * Validates a password (minimum 6 characters).
 * @param {string} password
 * @returns {string}
 */
export function validatePassword(password) {
  if (!password || password.trim() === '') return 'Password is required.';
  if (password.length < 6) return 'Password must be at least 6 characters.';
  return '';
}

/**
 * Validates that two passwords match (for registration form).
 * @param {string} password
 * @param {string} confirmPassword
 * @returns {string}
 */
export function validatePasswordMatch(password, confirmPassword) {
  if (password !== confirmPassword) return 'Passwords do not match.';
  return '';
}

/**
 * Validates a required text field.
 * @param {string} value
 * @param {string} fieldName - Used in the error message
 * @returns {string}
 */
export function validateRequired(value, fieldName = 'This field') {
  if (!value || value.trim() === '') return `${fieldName} is required.`;
  return '';
}

/**
 * Validates a phone number (basic format check).
 * @param {string} phone
 * @returns {string}
 */
export function validatePhone(phone) {
  if (!phone || phone.trim() === '') return 'Phone number is required.';

  // Accept formats like: 123-456-7890, (123) 456-7890, 1234567890
  const phoneRegex = /^[\d\s\-\(\)\+]{7,15}$/;
  if (!phoneRegex.test(phone)) return 'Please enter a valid phone number.';

  return '';
}

/**
 * Validates a full checkout form.
 * @param {object} formData - The form values
 * @returns {object} - Key/value pairs of field names to error messages
 */
export function validateCheckoutForm(formData) {
  const errors = {};

  const nameError = validateRequired(formData.name, 'Full name');
  if (nameError) errors.name = nameError;

  const emailError = validateEmail(formData.email);
  if (emailError) errors.email = emailError;

  const phoneError = validatePhone(formData.phone);
  if (phoneError) errors.phone = phoneError;

  const addressError = validateRequired(formData.address, 'Address');
  if (addressError) errors.address = addressError;

  const cityError = validateRequired(formData.city, 'City');
  if (cityError) errors.city = cityError;

  const zipError = validateRequired(formData.zip, 'ZIP code');
  if (zipError) errors.zip = zipError;

  return errors; // Empty object means form is valid
}
