'use client';

import { useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { GoogleColorG, GoogleWordmark, VerifiedBadge, reviews } from '@/components/homepage/TestimonialsSection';
import { Reveal, SectionNode } from './primitives';

const COUNT = reviews.length;

// Where a card sits, by how far it is behind the top of the deck.
function cardStyle(offset: number): CSSProperties {
  if (offset === 0) return { transform: 'none', opacity: 1, zIndex: 30 };
  if (offset === 1) return { transform: 'translateY(24px) scale(0.95) rotate(2.6deg)', opacity: 0.95, zIndex: 20 };
  if (offset === 2) return { transform: 'translateY(46px) scale(0.9) rotate(-3deg)', opacity: 0.75, zIndex: 10 };
  // The card just swiped away flies off to the right; a card coming back in returns from there.
  if (offset === COUNT - 1) return { transform: 'translate(120%, -30px) rotate(16deg)', opacity: 0, zIndex: 40 };
  return { transform: 'translateY(42px) scale(0.88)', opacity: 0, zIndex: 0 };
}

export default function Reviews() {
  const [current, setCurrent] = useState(0);
  const [expanded, setExpanded] = useState<Set<number>>(new Set());
  const [tipOpen, setTipOpen] = useState(false);
  const dragX = useRef<number | null>(null);

  const next = () => setCurrent((c) => (c + 1) % COUNT);
  const prev = () => setCurrent((c) => (c - 1 + COUNT) % COUNT);

  return (
    <section className="hv-section overflow-hidden">
      <div className="hv-container grid items-center gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <Reveal>
          <SectionNode index="10" label="Reviews" />
          <h2 className="hv-display hv-h2">
            Customer <span className="hv-serif hv-grad-text">Reviews</span>
          </h2>

          <div className="mt-10 inline-flex flex-col items-start gap-3 rounded-3xl border border-[var(--hv-line)] bg-[var(--hv-surface)] p-7 shadow-[var(--hv-shadow)]">
            <p className="hv-display text-[34px] leading-none tracking-[0.08em]">EXCELLENT</p>
            <div className="flex gap-1" aria-hidden>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-7 w-7 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="hv-ink-2 text-[14px]">
              Based on <span className="font-bold text-[var(--hv-ink)]">10 reviews</span>
            </p>
            <GoogleWordmark />
          </div>

          <div className="mt-6">
            <div
              className="relative inline-block"
              onMouseEnter={() => setTipOpen(true)}
              onMouseLeave={() => setTipOpen(false)}
            >
              <button
                type="button"
                onClick={() => setTipOpen((o) => !o)}
                aria-expanded={tipOpen}
                className="flex cursor-default select-none items-center gap-2 rounded-md bg-[#1a5c3a] px-4 py-2 text-white"
              >
                <span className="text-[14px] font-semibold">Verified by Trustindex</span>
                <svg className="h-4 w-4 flex-shrink-0 opacity-80" fill="#ffffff" viewBox="0 0 27.963 27.963" aria-hidden>
                  <path d="M13.983,0C6.261,0,0.001,6.259,0.001,13.979c0,7.724,6.26,13.984,13.982,13.984s13.98-6.261,13.98-13.984C27.963,6.259,21.705,0,13.983,0z M13.983,26.531c-6.933,0-12.55-5.62-12.55-12.553c0-6.93,5.617-12.548,12.55-12.548c6.931,0,12.549,5.618,12.549,12.548C26.531,20.911,20.913,26.531,13.983,26.531z" />
                  <polygon points="15.579,17.158 16.191,4.579 11.804,4.579 12.414,17.158" />
                  <path d="M13.998,18.546c-1.471,0-2.5,1.029-2.5,2.526c0,1.443,0.999,2.528,2.444,2.528h0.056c1.499,0,2.469-1.085,2.469-2.528C16.441,19.575,15.468,18.546,13.998,18.546z" />
                </svg>
              </button>
              <div
                className={`absolute bottom-full left-0 z-50 mb-2 w-72 rounded-xl border border-[var(--hv-line)] bg-white p-4 shadow-xl transition-opacity duration-200 dark:bg-[#1a1028] ${
                  tipOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <p className="mb-3 text-[13px] leading-[1.65] text-gray-700 dark:text-white/70">
                  Trustindex verified badge is the Universal Symbol of Trust. Only the greatest companies can get the
                  verified badge who has a review score above 4.5, based on customer reviews over the past 12 months.
                </p>
                <a
                  href="https://www.trustindex.io/the-trustindex-verified-badge/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] font-bold text-vare-purple hover:underline"
                >
                  Read more
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div
            className="hv-deck"
            onPointerDown={(e) => {
              dragX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (dragX.current === null) return;
              const dx = e.clientX - dragX.current;
              dragX.current = null;
              if (dx < -50) next();
              else if (dx > 50) prev();
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') next();
              if (e.key === 'ArrowLeft') prev();
            }}
          >
            {reviews.map((r, i) => {
              const offset = (i - current + COUNT) % COUNT;
              const isTop = offset === 0;
              const isExpanded = expanded.has(i);
              return (
                <article key={r.name} className="hv-card" style={cardStyle(offset)} aria-hidden={!isTop} inert={!isTop}>
                  {/* Cards further back are blank paper; the content fades in as a card reaches the top. */}
                  <div className={`flex min-h-0 flex-1 flex-col transition-opacity duration-500 ${isTop ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <span className="hv-serif hv-grad-text -mb-6 -ml-1 -mt-3 h-[88px] select-none text-[170px] leading-none" aria-hidden>
                      &ldquo;
                    </span>
                    <GoogleColorG />
                  </div>
                  <div className="mt-2 min-h-0 flex-1 overflow-y-auto pr-1">
                    <p
                      className={
                        isExpanded
                          ? 'text-[17px] leading-[1.7] text-[var(--hv-ink)]'
                          : 'hv-serif not-italic text-[clamp(1.45rem,2.2vw,1.95rem)] leading-[1.24] text-[var(--hv-ink)]'
                      }
                    >
                      {isExpanded ? r.fullText : r.text}
                    </p>
                    {!isExpanded && r.text !== r.fullText && (
                      <button
                        type="button"
                        onClick={() => setExpanded((prevSet) => new Set([...prevSet, i]))}
                        className="hv-ink-3 mt-4 text-[13px] font-semibold transition-colors hover:text-[var(--hv-pink)]"
                      >
                        Read more
                      </button>
                    )}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hv-line)] pt-5">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className={`grid h-11 w-11 flex-none place-items-center rounded-full text-[15px] font-bold ${r.avatarBg} ${r.avatarText}`}>
                        {r.initial}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[15px] font-bold">{r.name}</span>
                        <span className="hv-ink-3 block text-[13px]">{r.timeAgo}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1" aria-label={`${r.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
                      ))}
                      <span className="ml-1.5">
                        <VerifiedBadge />
                      </span>
                    </div>
                  </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-16 flex items-center justify-between gap-6">
            <p className="hv-mono hv-ink-3" aria-live="polite">
              <span className="text-[var(--hv-ink)]">{String(current + 1).padStart(2, '0')}</span> / {String(COUNT).padStart(2, '0')}
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={prev} className="hv-btn-ghost !p-0 grid h-12 w-12 place-items-center" aria-label="Previous review">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button type="button" onClick={next} className="hv-btn grid h-12 w-12 place-items-center !p-0" aria-label="Next review">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
