import { NextResponse } from 'next/server';

/**
 * Wraps a Route Handler so a thrown error (most commonly: the database is
 * unreachable) always produces a clean JSON error response instead of an
 * empty/broken one. Without this, an unhandled throw here can reach the
 * client as a response with no body, which then fails client-side with a
 * confusing "Unexpected end of JSON input" on `res.json()` instead of a
 * readable error message.
 */
export function withErrorHandling<Args extends unknown[]>(
  handler: (...args: Args) => Promise<Response>
): (...args: Args) => Promise<Response> {
  return async (...args: Args) => {
    try {
      return await handler(...args);
    } catch (err) {
      console.error('[api] unhandled error:', err);
      return NextResponse.json(
        { ok: false, error: 'Something went wrong on our end. Please try again in a moment.' },
        { status: 500 }
      );
    }
  };
}
