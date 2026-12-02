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
const loadPublicBannerCached = unstable_cache(loadPublicBanner, ['public-promo-banner'], {
  revalidate: 300,
  tags: [PROMO_BANNER_TAG],
});

/**
 * For /api/promo-banner, which every page view calls from the browser. Shares
 * the cache above, so the database is queried about once per 5 minutes (or
 * right after a banner edit) instead of on every page view. Throws on failure.
 */
export const getPublicBanner = loadPublicBannerCached;

/** For server rendering: no banner is better than a failed page render. */
export async function getPublicBannerForRender(): Promise<PublicBanner | null> {
  try {
    return await loadPublicBannerCached();
  } catch (err) {
    console.error('[promo] could not load the public banner', err);
    return null;
  }
}

