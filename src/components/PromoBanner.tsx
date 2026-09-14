'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import PromoBannerVisual, { type PromoBannerVisualData } from './PromoBannerVisual';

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

export default function PromoBanner() {
  const pathname = usePathname();
  const [banner, setBanner] = useState<PromoBannerData | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Portal/admin/client-portal are internal tools, not the marketing site —
  // no promo banner there, matching Footer's own route exclusion.
  const hideOnThisRoute =
    pathname?.startsWith('/admin') || pathname?.startsWith('/portal') || pathname?.startsWith('/client-portal');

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
    <div ref={wrapperRef} className="fixed top-0 left-0 right-0 z-[10000]">
      <PromoBannerVisual banner={banner} />
    </div>
  );
}
