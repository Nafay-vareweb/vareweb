import { revalidateTag } from 'next/cache';

/** Cache tag on the server-rendered site banner (see publicBanner.ts). */
export const PROMO_BANNER_TAG = 'promo-banner';

/**
 * Call after any change to banners or the automation settings, so the
 * server-rendered banner (and the pages that include it) refresh on the
 * next visit instead of after the 5-minute cache. Safe outside a request
 * (e.g. the background scheduler), where there is nothing to invalidate.
 */
export function refreshPublicBanner(): void {
  try {
    revalidateTag(PROMO_BANNER_TAG, { expire: 0 });
  } catch {
    // Not inside a request/render context — the 5-minute cache covers it.
  }
}
