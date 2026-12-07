import { AuthError } from '@/lib/authService';

/** Turns any thrown value into a message that's safe to show. Logs unexpected errors in dev. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof AuthError) return error.message;
  if (__DEV__ && error instanceof Error) {
    console.warn('Unexpected auth error:', error);
    return error.message || 'Something went wrong. Please try again.';
  }
  return 'Something went wrong. Please try again.';
}
