import { NextResponse } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { getPublicBanner } from '@/lib/server/promo/publicBanner';

// Public, unauthenticated — the site-wide banner the marketing pages render.
// Visibility is resolved here, at read time, from each campaign's dates —
// so campaigns activate and expire on schedule with no job needing to run,
// and an expired campaign can never reappear after downtime. When several
// are eligible, the overlap rules in src/lib/promo/selection.ts pick one.
export const GET = withErrorHandling(async () => {
  // Cached (see publicBanner.ts). On failure withErrorHandling answers ok:false
  // and the browser keeps the server-rendered banner.
  const banner = await getPublicBanner();
  return NextResponse.json({
    ok: true,
    banner: banner
      ? {
          id: banner.id,
          theme: banner.theme,
          title: banner.title,
          message: banner.message,
          emoji: banner.emoji,
          colorFrom: banner.colorFrom,
          colorTo: banner.colorTo,
          ctaText: banner.ctaText,
          ctaLink: banner.ctaLink,
        }
      : null,
  });
});
