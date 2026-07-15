'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// On-brand palette the cursor cycles through as each section crosses the
// viewport center. Index is assigned by a section's position on the page,
// so scrolling down steadily walks through the palette in order.
const CURSOR_COLORS = [
  '#EC008C', // vare-pink
  '#633585', // vare-purple
  '#7c4dbb', // vare-purple-light
  '#f59e0b', // vare-gold
];


// Builds a normal arrow-shaped cursor (not a custom dot/ring) as a data-URI
// SVG so the browser renders its native pointer, just recoloured. The
// hotspot (3 1) lines up with the tip of the arrow, matching how a real
// cursor's click point sits at the top-left tip.
function buildCursorUrl(hex: string): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='26' viewBox='0 0 24 26'><path d='M3 1 L3 20.5 L8 16.2 L11.2 23 L14.4 21.5 L11.2 14.8 L18.5 14.8 Z' fill='white' stroke='${hex}' stroke-width='1.6' stroke-linejoin='round'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 3 1, auto`;
}

export default function CustomCursor() {
  const colorIndex = useRef(-1); // -1 = no color applied yet, forces the first match to always paint
  const pathname = usePathname();

  // Scroll-driven color cycling: watch every top-level <section> on the
  // current page and recolor the cursor to match whichever one is crossing
  // the vertical center of the viewport.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    let observer: IntersectionObserver | null = null;
    let sections: Element[] = [];

    const applyColor = (index: number) => {
      document.body.style.cursor = buildCursorUrl(CURSOR_COLORS[index % CURSOR_COLORS.length]);
    };

    const setup = () => {
      sections = Array.from(document.querySelectorAll('section'));
      if (!sections.length) return;

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const idx = sections.indexOf(entry.target);
              if (idx !== -1 && idx !== colorIndex.current) {
                colorIndex.current = idx;
                applyColor(idx);
              }
            }
          }
        },
        { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
      );

      sections.forEach((s) => observer!.observe(s));
    };

    // Wait a tick so the new route's sections are painted before scanning
    const id = window.setTimeout(setup, 60);

    return () => {
      window.clearTimeout(id);
      observer?.disconnect();
      document.body.style.cursor = '';
    };
  }, [pathname]);

  return null;
}
