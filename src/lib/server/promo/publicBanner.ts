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

async function loadPublicBanner(): Promise<PublicBanner | null> {
  try {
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
  } catch (err) {
    // No banner is better than a failed page render (e.g. DB unreachable).
    console.error('[promo] could not load the public banner', err);
    return null;
  }
}

/**
 * The live site banner for server rendering, cached for 5 minutes. Rendering
 * it into the HTML (instead of only fetching it in the browser) means the
 * page never shifts down when it appears; the browser still re-checks
 * /api/promo-banner after load, so a just-changed campaign shows up anyway.
 */
export const getPublicBannerForRender = unstable_cache(loadPublicBanner, ['public-promo-banner'], {
  revalidate: 300,
  tags: [PROMO_BANNER_TAG],
});

