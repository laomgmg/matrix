/**
 * Form validation rules shared by the auth and profile screens.
 * Each function returns an error message, or `undefined` if the value is valid,
 * so screens can show the message right under the field.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const PASSWORD_MIN_LENGTH = 8;
export const MIN_AGE = 16;
export const MAX_AGE = 40;
export const BIO_LIMIT = 160;
export const MIN_INTERESTS = 3;

export function validateFullName(value: string): string | undefined {
  const name = value.trim();
  if (!name) return 'Enter your full name.';
  if (name.length < 2) return 'Your name looks too short.';
  return undefined;
}

export function validateEmail(value: string): string | undefined {
  const email = value.trim();
  if (!email) return 'Enter your email address.';
  if (!EMAIL_PATTERN.test(email)) return 'Enter a valid email address.';
  return undefined;
}

export function validatePassword(value: string): string | undefined {
  if (!value) return 'Enter a password.';
  if (value.length < PASSWORD_MIN_LENGTH) {
    return `Use at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  return undefined;
}

export function validateAge(age: number): string | undefined {
  if (!Number.isInteger(age) || age < MIN_AGE || age > MAX_AGE) {
    return `Pick an age from ${MIN_AGE} to ${MAX_AGE}.`;
  }
  return undefined;
}

export function validateBio(value: string): string | undefined {
  if (value.length > BIO_LIMIT) return `Keep your bio under ${BIO_LIMIT} characters.`;
  return undefined;
}

/** Emails are compared case-insensitively, so always store and look them up in this form. */
export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}
