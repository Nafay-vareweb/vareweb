import { unstable_cache } from 'next/cache';
import { currentPublicBanner } from '@/lib/server/promo/handlers';
import { PROMO_BANNER_TAG } from '@/lib/server/promo/bannerCache';

export interface PublicBanner {
  id: string;
  theme: string | null;
  title: string;
  message: string;
  emoji: string;
  colorFrom: string;
  colorTo: string;
  ctaText: string | null;
  ctaLink: string | null;
}

// Throws on failure so unstable_cache never stores a failed lookup as "no banner".
async function loadPublicBanner(): Promise<PublicBanner | null> {
    const banner = await currentPublicBanner();
    if (!banner) return null;
    return {
      id: banner.id,
      theme: banner.theme,
      title: banner.title,
      message: banner.message,
      emoji: banner.emoji,
      colorFrom: banner.colorFrom,
      colorTo: banner.colorTo,
      ctaText: banner.ctaText,
      ctaLink: banner.ctaLink,
    };
}

/**
 * The live site banner for server rendering, cached for 5 minutes. Rendering
 * it into the HTML (instead of only fetching it in the browser) means the
 * page never shifts down when it appears; the browser still re-checks
 * /api/promo-banner after load, so a just-changed campaign shows up anyway.
 */
/**
 * For /api/promo-banner, which every page view calls from the browser. Cached
 * across visitors, so the database is queried about once per 5 minutes (or
 * right after a banner edit) instead of on every page view, and a campaign's
 * scheduled start/end shows up within 5 minutes. Throws on failure.
 */
export const getPublicBanner = unstable_cache(loadPublicBanner, ['public-promo-banner'], {
  revalidate: 300,
  tags: [PROMO_BANNER_TAG],
});

// The copy baked into page HTML. Its revalidate must not be short: Next caps
// a page's refresh interval at the shortest cache it reads, and this one is
// read by the root layout on every page. Banner edits still clear it at once
// via PROMO_BANNER_TAG, and the browser's re-check above handles schedules.
const loadPublicBannerForRender = unstable_cache(loadPublicBanner, ['public-promo-banner-render'], {
  revalidate: 86400,
  tags: [PROMO_BANNER_TAG],
});

/** For server rendering: no banner is better than a failed page render. */
export async function getPublicBannerForRender(): Promise<PublicBanner | null> {
  try {
    return await loadPublicBannerForRender();
  } catch (err) {
    console.error('[promo] could not load the public banner', err);
    return null;
  }
}

