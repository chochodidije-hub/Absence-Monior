/**
 * Security Utility for Input Sanitization
 * Helps prevent Cross-Site Scripting (XSS) by stripping HTML tags and trimming whitespace.
 */
export const sanitizeInput = (input: string): string => {
  if (!input) return '';
  // Strip HTML tags
  const sanitized = input.replace(/<[^>]*>?/gm, '');
  // Trim leading/trailing whitespace
  return sanitized.trim();
};

/**
 * Validates if an input only contains alphanumeric characters and basic punctuation
 * Useful for usernames or IDs
 */
export const isAlphanumeric = (input: string): boolean => {
  return /^[a-zA-Z0-9_.\-]+$/.test(input);
};
