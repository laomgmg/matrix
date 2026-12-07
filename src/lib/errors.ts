import { AuthError } from '@/lib/authService';

/** Turns any thrown value into a message that's safe to show. Unexpected errors get a generic message. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof AuthError) return error.message;
  return 'Something went wrong. Please try again.';
}
