'use client';

import { ArrowRight } from 'lucide-react';

// Pure presentational — no data fetching. Shared by the public PromoBanner
// (src/components/PromoBanner.tsx) and the admin/portal banner form's live
// preview, so what the banner manager sees while editing is pixel-identical
// to what site visitors actually get.
//
// Deliberately no dismiss/close control — while a banner is live, every
// visitor sees it for the whole visit; only the Promo Banners dashboard can
// end it (by date, by deactivating, or by deleting it).
export interface PromoBannerVisualData {
  title: string;
  message: string;
  emoji: string;
  colorFrom: string;
  colorTo: string;
  ctaText?: string | null;
  ctaLink?: string | null;
}

export default function PromoBannerVisual({ banner }: { banner: PromoBannerVisualData }) {
  return (
    <div
      className="relative w-full overflow-hidden shadow-[0_6px_24px_-6px_rgba(0,0,0,0.35)]"
      style={{
        backgroundImage: `linear-gradient(120deg, ${banner.colorFrom}, ${banner.colorTo}, ${banner.colorFrom})`,
        backgroundSize: '200% 200%',
        animation: 'banner-pan 10s ease-in-out infinite, banner-drop-in 0.5s ease-out',
      }}
    >
      {/* Diagonal gleam sweeping across the strip on a loop */}
      <div
        className="absolute inset-y-0 left-0 w-1/3 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)',
          animation: 'banner-sweep 4s linear infinite',
        }}
      />

      {/* Crisp top/bottom edge so the strip reads as one deliberate layer, not a flat fill */}
      <div className="absolute inset-x-0 top-0 h-px bg-white/25" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-black/10" />

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 py-1.5 sm:py-2.5 flex items-center justify-center gap-x-1.5 gap-y-1 sm:gap-x-3.5 text-center flex-wrap">
        <span className="relative flex-shrink-0 inline-flex items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-white/25 blur-[6px] scale-125" aria-hidden="true" />
          <span className="relative text-sm sm:text-xl inline-block animate-banner-wiggle" aria-hidden="true">
            {banner.emoji}
          </span>
        </span>

        <p className="text-white text-[11px] sm:text-sm leading-snug drop-shadow-sm">
          {banner.title && <span className="font-black tracking-tight">{banner.title}</span>}
          {banner.title && banner.message ? <span className="mx-1 sm:mx-2 opacity-50">•</span> : null}
          {banner.message}
        </p>

        {banner.ctaText && banner.ctaLink && (
          <a
            href={banner.ctaLink}
            className="group/cta relative inline-flex items-center gap-1 sm:gap-1.5 flex-shrink-0 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white text-black text-[10px] sm:text-xs font-bold shadow-[0_0_0_0_rgba(255,255,255,0.5)] hover:shadow-[0_0_0_6px_rgba(255,255,255,0.18)] transition-shadow duration-300"
          >
            {banner.ctaText}
            <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 transition-transform duration-300 group-hover/cta:translate-x-0.5" />
          </a>
        )}
      </div>
    </div>
  );
}
