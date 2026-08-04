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

/** Fires a standard Meta event, e.g. fbqTrack('Lead', { content_name: 'Contact Form' }) */
export function fbqTrack(eventName: string, params?: Record<string, unknown>): void {
  if (typeof window === 'undefined' || !window.fbq) return;
  window.fbq('track', eventName, params);
}
