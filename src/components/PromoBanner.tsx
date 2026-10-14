'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import PromoBannerVisual, { type PromoBannerVisualData } from './PromoBannerVisual';
import { isInternalPath } from '@/lib/internalRoutes';
import { useIsClient } from '@/hooks/useStoredValue';

interface PromoBannerData extends PromoBannerVisualData {
  id: string;
}

// Every page renders its own <Navigation /> pinned with `fixed top-0` (see
// src/components/Navigation.tsx) — this banner sits fixed ABOVE it instead
// of in normal document flow (which the nav would just cover up, z-index or
// not, since it's floated independently per page). Navigation reads this var
// for its own `top` offset so it visually shifts down while a banner shows,
// snapping back to 0 the instant no banner is live.
export const BANNER_HEIGHT_VAR = '--vareweb-banner-h';
const BANNER_ID = 'vw-promo-banner';

// Runs while the HTML is still being parsed — right after the banner and
// before anything below it is painted — so the page and the nav are laid out
// with the banner's real height from the very first frame (no layout shift).
const MEASURE_BEFORE_PAINT = `(function(){var b=document.getElementById('${BANNER_ID}');if(b){document.documentElement.style.setProperty('${BANNER_HEIGHT_VAR}',b.offsetHeight+'px')}})();`;

export default function PromoBanner({ initialBanner }: { initialBanner?: PromoBannerData | null }) {
  const pathname = usePathname();
  // Server-rendered with the banner that was live when the page was built
  // (refreshed at least every 5 minutes); re-checked below after load.
  const [banner, setBanner] = useState<PromoBannerData | null>(initialBanner ?? null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  // The measuring script only belongs in the server HTML (it runs while the
  // page is parsed); React would warn about creating a <script> on the client.
  const hydrated = useIsClient();

  // Portal/admin/client-portal are internal tools, not the marketing site —
  // no promo banner there, matching Footer's own route exclusion.
  const hideOnThisRoute = isInternalPath(pathname);

  useEffect(() => {
    if (hideOnThisRoute) return;
    let cancelled = false;
    fetch('/api/promo-banner')
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && data.ok) setBanner(data.banner);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [hideOnThisRoute]);

  const visible = !hideOnThisRoute && !!banner;

  // Keeps Navigation's offset in sync with the banner's real (wrapping) height
  // rather than a guessed constant — the message can wrap to two lines on
  // narrow screens.
  useEffect(() => {
    if (!visible) {
      document.documentElement.style.setProperty(BANNER_HEIGHT_VAR, '0px');
      return;
    }
    const el = wrapperRef.current;
    if (!el) return;
    const update = () => document.documentElement.style.setProperty(BANNER_HEIGHT_VAR, `${el.offsetHeight}px`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.documentElement.style.setProperty(BANNER_HEIGHT_VAR, '0px');
    };
  }, [visible]);

  if (!visible || !banner) return null;

  return (
    <>
      <div ref={wrapperRef} id={BANNER_ID} className="fixed top-0 left-0 right-0 z-[10000]">
        <PromoBannerVisual banner={banner} />
      </div>
      {!hydrated && <script dangerouslySetInnerHTML={{ __html: MEASURE_BEFORE_PAINT }} />}
    </>
  );
}
