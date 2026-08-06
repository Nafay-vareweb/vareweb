/**
 * Meta (Facebook) Pixel helpers.
 * Pixel ID is read from NEXT_PUBLIC_FACEBOOK_PIXEL_ID — set it in .env.local
 * for development and in the hosting provider's env settings for production.
 * Every function here is a safe no-op if the ID isn't configured or fbq
 * hasn't loaded yet (e.g. ad blockers, SSR).
 */

export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID ?? '';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function pageview(): void {
  if (typeof window === 'undefined' || !window.fbq) return;
  window.fbq('track', 'PageView');
}

/**
 * Fires a standard Meta event, e.g. fbqTrack('Lead', { content_name: 'Contact Form' }).
 * Pass the same eventId used on the server-side GHL/Conversions API forward for this
 * submission so Meta dedupes the browser pixel event against the server-side event
 * instead of double-counting the conversion.
 */
export function fbqTrack(eventName: string, params?: Record<string, unknown>, eventId?: string): void {
  if (typeof window === 'undefined' || !window.fbq) return;
  if (eventId) {
    window.fbq('track', eventName, params, { eventID: eventId });
  } else {
    window.fbq('track', eventName, params);
  }
}

/** Unique ID shared between the browser pixel event and the server-side event
 * forwarded to GHL for the same form submission — required for Meta to dedupe
 * the two instead of counting one conversion twice. */
export function generateEventId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/**
 * Reads the `_fbp`/`_fbc` cookies Meta's pixel script sets in the browser —
 * these are the primary match-quality parameters for server-side Conversions
 * API events. Falls back to constructing `_fbc` from a `?fbclid=` URL param
 * for the rare case a form is submitted before the pixel has set the cookie.
 */
export function getFbBrowserIds(): { fbp?: string; fbc?: string } {
  if (typeof document === 'undefined') return {};

  const readCookie = (name: string): string | undefined =>
    document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))?.[1];

  let fbc = readCookie('_fbc');
  if (!fbc && typeof window !== 'undefined') {
    const fbclid = new URLSearchParams(window.location.search).get('fbclid');
    if (fbclid) fbc = `fb.1.${Date.now()}.${fbclid}`;
  }

  return { fbp: readCookie('_fbp'), fbc };
}
