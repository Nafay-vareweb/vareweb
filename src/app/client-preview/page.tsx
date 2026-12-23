'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useIsClient } from '@/hooks/useStoredValue';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Sun, Moon, Star, Play, Pause, ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight, ChevronDown, CheckCircle2, Mail,
} from 'lucide-react';
import { reviews } from '@/components/homepage/TestimonialsSection';
import { videoTestimonials } from '@/components/homepage/VideoReviewsSection';
import { services, serviceCategories } from '@/app/services/page';
import { portfolioItems, PORTFOLIO_FILTERS } from '@/app/portfolio/data';
import { stats } from '@/app/portfolio/page';
import { BRAND_IMAGES } from '@/lib/brandImages';

gsap.registerPlugin(ScrollTrigger);

// Below: the same client-reviews panel used on the homepage
// (src/components/homepage/TestimonialsSection.tsx), copied in as its own
// local components rather than imported, so its padding/spacing can be
// tuned to this page's rhythm without touching the shared homepage version.
function GoogleColorG() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function GoogleWordmark() {
  return (
    <span className="font-bold text-[28px] leading-none tracking-tight select-none">
      <span style={{ color: '#4285F4' }}>G</span>
      <span style={{ color: '#EA4335' }}>o</span>
      <span style={{ color: '#FBBC05' }}>o</span>
      <span style={{ color: '#4285F4' }}>g</span>
      <span style={{ color: '#34A853' }}>l</span>
      <span style={{ color: '#EA4335' }}>e</span>
    </span>
  );
}

function VerifiedBadge() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="#1a73e8">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
  );
}

function ReviewCard({
  r,
  globalIdx,
  expanded,
  onExpand,
}: {
  r: (typeof reviews)[0];
  globalIdx: number;
  expanded: Set<number>;
  onExpand: (i: number) => void;
}) {
  const isExpanded = expanded.has(globalIdx);
  return (
    <div className="bg-gray-50 dark:bg-white/[0.03] rounded-xl p-4 flex flex-col border border-gray-100 dark:border-white/[0.06] h-full">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={`w-10 h-10 rounded-full ${r.avatarBg} ${r.avatarText} flex items-center justify-center font-bold text-[15px] flex-shrink-0`}
          >
            {r.initial}
          </div>
          <div className="min-w-0">
            <p className="text-black dark:text-white font-bold text-[14px] leading-tight truncate">{r.name}</p>
            <p className="text-black dark:text-white text-[12px]">{r.timeAgo}</p>
          </div>
        </div>
        <GoogleColorG />
      </div>
      <div className="flex items-center gap-0.5 mb-2.5">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star key={s} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
        ))}
        <span className="ml-1.5">
          <VerifiedBadge />
        </span>
      </div>
      <p className="text-gray-700 dark:text-white/60 text-[14px] leading-[1.65] flex-1">
        {isExpanded ? r.fullText : r.text}
      </p>
      {!isExpanded && r.text !== r.fullText && (
        <button
          onClick={() => onExpand(globalIdx)}
          className="text-gray-400 dark:text-white/30 text-[13px] mt-2.5 text-left hover:text-vare-purple dark:hover:text-vare-purple-light transition-colors"
        >
          Read more
        </button>
      )}
    </div>
  );
}

const REVIEWS_PER_PAGE = 3;
const REVIEWS_TOTAL_PAGES = Math.ceil(reviews.length / REVIEWS_PER_PAGE);

function ClientReviewsSection() {
  const [page, setPage] = useState(0);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [expanded, setExpanded] = useState<Set<number>>(new Set());
  const [tipOpen, setTipOpen] = useState(false);

  const onExpand = (i: number) => setExpanded((prev) => new Set([...prev, i]));
  const prevPage = () => setPage((p) => (p - 1 + REVIEWS_TOTAL_PAGES) % REVIEWS_TOTAL_PAGES);
  const nextPage = () => setPage((p) => (p + 1) % REVIEWS_TOTAL_PAGES);
  const prevMobile = () => setMobileIdx((p) => (p - 1 + reviews.length) % reviews.length);
  const nextMobile = () => setMobileIdx((p) => (p + 1) % reviews.length);

  const pageReviews = reviews.slice(page * REVIEWS_PER_PAGE, page * REVIEWS_PER_PAGE + REVIEWS_PER_PAGE);

  return (
    <section
      id="reviews"
      className={`${SECTION_OFFSET} px-4 sm:px-6 py-16 sm:py-24 bg-white dark:bg-[#0a0612] relative overflow-hidden`}
    >
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-vare-pink/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="max-w-6xl mx-auto relative">
        <div className="reveal text-center mb-10">
          <div className="inline-flex items-center px-5 py-2 rounded-md bg-vare-purple/10 mb-6">
            <span className="text-vare-purple font-bold text-[16px]">Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-black dark:text-white leading-tight">
            Customer{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">
              Reviews
            </span>
          </h2>
        </div>

        <div className="reveal rounded-2xl border border-gray-300 shadow-2xl dark:border-white/[0.08] bg-white dark:bg-white/[0.02]">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-[210px] flex-shrink-0 flex flex-col items-center justify-center gap-3 p-8 border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-white/[0.08]">
              <p className="text-black dark:text-white font-black text-[22px] tracking-widest">EXCELLENT</p>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-7 h-7 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-black dark:text-white text-[14px] text-center leading-snug">
                Based on <span className="font-bold text-black dark:text-white">10 reviews</span>
              </p>
              <GoogleWordmark />
            </div>

            <div className="flex-1 relative p-5 sm:p-7">
              <div className="hidden sm:grid grid-cols-3 gap-4">
                {pageReviews.map((r, i) => (
                  <ReviewCard
                    key={page * REVIEWS_PER_PAGE + i}
                    r={r}
                    globalIdx={page * REVIEWS_PER_PAGE + i}
                    expanded={expanded}
                    onExpand={onExpand}
                  />
                ))}
              </div>

              {REVIEWS_TOTAL_PAGES > 1 && (
                <div className="hidden sm:flex justify-center gap-2 mt-4">
                  {Array.from({ length: REVIEWS_TOTAL_PAGES }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === page ? 'w-7 bg-vare-purple' : 'w-2 bg-black dark:bg-white'
                      }`}
                      aria-label={`Page ${i + 1}`}
                    />
                  ))}
                </div>
              )}

              <div className="sm:hidden">
                <ReviewCard r={reviews[mobileIdx]} globalIdx={mobileIdx} expanded={expanded} onExpand={onExpand} />
                <div className="flex justify-center gap-2 mt-4">
                  {reviews.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setMobileIdx(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === mobileIdx ? 'w-7 bg-vare-purple' : 'w-2 bg-black dark:bg-white'
                      }`}
                      aria-label={`Review ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={prevPage}
                className="absolute left-0 top-[45%] -translate-y-1/2 -translate-x-5 w-9 h-9 rounded-full bg-white dark:bg-[#1a1028] border border-gray-200 dark:border-white/10 items-center justify-center shadow-md hover:shadow-lg hover:bg-gray-50 dark:hover:bg-white/10 transition-all hidden sm:flex"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-5 h-5 text-black dark:text-white/60" />
              </button>
              <button
                onClick={nextPage}
                className="absolute right-0 top-[45%] -translate-y-1/2 translate-x-5 w-9 h-9 rounded-full bg-white dark:bg-[#1a1028] border border-gray-200 dark:border-white/10 items-center justify-center shadow-md hover:shadow-lg hover:bg-gray-50 dark:hover:bg-white/10 transition-all hidden sm:flex"
                aria-label="Next page"
              >
                <ChevronRight className="w-5 h-5 text-black dark:text-white/60" />
              </button>

              <div className="flex justify-between mt-4 sm:hidden">
                <button
                  onClick={prevMobile}
                  className="w-9 h-9 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-5 h-5 text-black dark:text-white/60" />
                </button>
                <button
                  onClick={nextMobile}
                  className="w-9 h-9 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center"
                  aria-label="Next"
                >
                  <ChevronRight className="w-5 h-5 text-black dark:text-white/60" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <div className="relative" onMouseEnter={() => setTipOpen(true)} onMouseLeave={() => setTipOpen(false)}>
            <div className="flex items-center gap-2 px-4 py-2 rounded-md bg-[#1a5c3a] text-white cursor-default select-none">
              <span className="text-[14px] font-semibold">Verified by Trustindex</span>
              <svg
                className="w-4 h-4 flex-shrink-0 opacity-80"
                fill="#ffffff"
                version="1.1"
                viewBox="0 0 27.963 27.963"
              >
                <g>
                  <g>
                    <path d="M13.983,0C6.261,0,0.001,6.259,0.001,13.979c0,7.724,6.26,13.984,13.982,13.984s13.98-6.261,13.98-13.984 C27.963,6.259,21.705,0,13.983,0z M13.983,26.531c-6.933,0-12.55-5.62-12.55-12.553c0-6.93,5.617-12.548,12.55-12.548 c6.931,0,12.549,5.618,12.549,12.548C26.531,20.911,20.913,26.531,13.983,26.531z" />
                    <polygon points="15.579,17.158 16.191,4.579 11.804,4.579 12.414,17.158 " />
                    <path d="M13.998,18.546c-1.471,0-2.5,1.029-2.5,2.526c0,1.443,0.999,2.528,2.444,2.528h0.056c1.499,0,2.469-1.085,2.469-2.528 C16.441,19.575,15.468,18.546,13.998,18.546z" />
                  </g>
                </g>
              </svg>
            </div>
            <div
              className={`absolute bottom-full right-0 mb-2 w-72 p-4 rounded-xl bg-white dark:bg-[#1a1028] border border-gray-200 dark:border-white/10 shadow-xl z-50 transition-opacity duration-200 ${
                tipOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <p className="text-gray-700 dark:text-white/70 text-[13px] leading-[1.65] mb-3">
                Trustindex verified badge is the Universal Symbol of Trust. Only the greatest companies can get the
                verified badge who has a review score above 4.5, based on customer reviews over the past 12 months.
              </p>
              <a
                href="https://www.trustindex.io/the-trustindex-verified-badge/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-vare-purple text-[13px] font-bold hover:underline"
              >
                Read more
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
              <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white dark:bg-[#1a1028] border-r border-b border-gray-200 dark:border-white/10 rotate-45" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="reveal text-center mb-8 sm:mb-12">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-vare-purple dark:text-vare-purple-light mb-3">
        {eyebrow}
      </p>
      <h2 className="text-[1.75rem] leading-tight sm:text-4xl font-black text-black dark:text-white">{title}</h2>
      {sub && <p className="mt-3 text-sm sm:text-base text-black/60 dark:text-white/60 max-w-2xl mx-auto">{sub}</p>}
    </div>
  );
}

function Stars({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <span className="flex" aria-hidden>
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} className={`${className} text-amber-400 fill-amber-400`} />
      ))}
    </span>
  );
}

// In-page section links shown in the header, so a client can see at a glance
// what's covered instead of just scrolling blind.
const SECTION_LINKS = [
  { id: 'stories', label: 'Client Stories' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'services', label: 'Services' },
];

// Sections land just under the sticky header (about 95px on phones, 65px from
// md up), which itself sits under the site's promo banner while one is live.
// globals.css already adds `scroll-padding-top: 80px` on top of these margins.
const SECTION_OFFSET =
  'scroll-mt-[calc(var(--vareweb-banner-h,0px)_+_1.5rem)] md:scroll-mt-[var(--vareweb-banner-h,0px)]';

const STORIES = videoTestimonials;
const PROJECTS = stats[0];

function formatDuration(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

/** Splits a result such as "268% organic click growth" into its figure and the rest, so the figure can lead. */
function leadFigure(text: string): [string, string] {
  const m = text.match(/^(\$?\d[\d.,]*(?:%|\+|s|K|M)*(?:-[a-z]+)?)(?=\s)/);
  return m ? [m[1], text.slice(m[1].length)] : ['', text];
}

/* ──────────────────────────────────────────────
   CLIENT STORIES: the video reviews come first, in one big player with
   every story lined up underneath it.
   ────────────────────────────────────────────── */

function StoriesHero({ onSeeWork }: { onSeeWork: () => void }) {
  const [active, setActive] = useState(0);
  // `started`: the player shows the video (with its controls) instead of the cover.
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const current = STORIES[active];

  // One <video> plays every story. Its source is swapped inside the click itself, so the
  // browser counts the tap as permission to play with sound (iOS needs play() in the gesture).
  const playAt = useCallback((i: number) => {
    const v = videoRef.current;
    if (!v) return;
    const url = STORIES[i].videoUrl;
    if (v.dataset.src !== url) {
      v.dataset.src = url;
      v.src = url;
    }
    setActive(i);
    setStarted(true);
    setFinished(false);
    v.play().catch((e: unknown) => {
      // Picking another story while one loads interrupts this play(): not a failure.
      if ((e as { name?: string })?.name !== 'AbortError') setStarted(false);
    });
  }, []);

  // The hero button: pause what's playing, otherwise play (or resume) the current story.
  const togglePlay = () => {
    const v = videoRef.current;
    if (v && started && !v.paused) v.pause();
    else playAt(active);
  };
  const firstName = current.name.split(' ')[0];

  // From the strip: play it, and bring the player into view if it has scrolled away (phones).
  const pick = (i: number) => {
    playAt(i);
    const stage = stageRef.current;
    if (!stage) return;
    const r = stage.getBoundingClientRect();
    const covered = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
    if (r.top < covered || r.bottom > window.innerHeight) stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    // When a story ends, the next one waits on the cover, one tap away.
    const onEnded = () => {
      setPlaying(false);
      setStarted(false);
      setFinished(true);
      setActive((a) => (a + 1) % STORIES.length);
    };
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    v.addEventListener('ended', onEnded);
    return () => {
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
      v.removeEventListener('ended', onEnded);
    };
  }, []);

  return (
    <section id="stories" className={`${SECTION_OFFSET} relative overflow-hidden px-4 sm:px-6 pt-4 pb-14 sm:pt-12 sm:pb-20`}>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-vare-purple/25 dark:bg-vare-purple/20 blur-3xl animate-[float-slow_9s_ease-in-out_infinite]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-vare-pink/20 dark:bg-vare-pink/15 blur-3xl animate-[float_7s_ease-in-out_infinite]"
        style={{ animationDelay: '1.2s' }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Stacked on phones (headline, then the player), side by side from tablets up */}
        <div className="grid md:grid-cols-[minmax(0,1fr)_auto] items-center gap-5 sm:gap-10 lg:gap-16">
          {/* The pitch */}
          <div className="text-center md:text-left">
            <span className="vw-rise inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] border border-black/[0.08] dark:border-white/[0.12] text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-black dark:text-white mb-3 sm:mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-vare-pink animate-pulse" />
              Prepared exclusively for you
            </span>
            <h1
              className="vw-rise text-[1.65rem] min-[380px]:text-[1.85rem] leading-[1.1] sm:text-5xl md:text-[2.6rem] lg:text-6xl font-black text-black dark:text-white tracking-tight"
              style={{ '--vw-rise-delay': '80ms' } as React.CSSProperties}
            >
              Don&apos;t take our word for it.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">
                Hear it from our clients.
              </span>
            </h1>
            <p
              className="vw-rise hidden sm:block mt-5 text-base lg:text-lg text-black/70 dark:text-white/70 max-w-xl mx-auto md:mx-0"
              style={{ '--vw-rise-delay': '160ms' } as React.CSSProperties}
            >
              Business owners we&apos;ve built websites, stores, SEO and automations for, in their own words. Then see
              the results, the work and the reviews behind them.
            </p>

            <div
              className="vw-rise mt-3 sm:mt-6 flex flex-wrap items-center justify-center md:justify-start gap-x-3 sm:gap-x-4 gap-y-2 text-[13px] sm:text-sm text-black/75 dark:text-white/75"
              style={{ '--vw-rise-delay': '220ms' } as React.CSSProperties}
            >
              <span className="inline-flex items-center gap-1.5">
                <GoogleColorG />
                <Stars className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>
                  <b className="text-black dark:text-white">5.0</b> · {reviews.length} reviews
                </span>
              </span>
              <span aria-hidden className="h-4 w-px bg-black/15 dark:bg-white/15" />
              <span className="inline-flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5 text-vare-purple dark:text-vare-purple-light fill-current" />
                {STORIES.length} video stories
              </span>
              {/* Too long for phones and for the narrow tablet column */}
              <span aria-hidden className="hidden sm:block md:hidden lg:block h-4 w-px bg-black/15 dark:bg-white/15" />
              <span className="hidden sm:inline md:hidden lg:inline">
                <b className="text-black dark:text-white">
                  {PROJECTS.value}
                  {PROJECTS.suffix}
                </b>{' '}
                projects delivered
              </span>
            </div>

            <div
              className="vw-rise hidden md:flex flex-wrap items-center gap-3 mt-8"
              style={{ '--vw-rise-delay': '280ms' } as React.CSSProperties}
            >
              <button
                type="button"
                onClick={togglePlay}
                className="group inline-flex items-center gap-2.5 pl-2 pr-6 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-vare-purple to-vare-pink shadow-lg shadow-vare-pink/20 hover:shadow-xl hover:shadow-vare-pink/30 transition-shadow"
              >
                <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                  {playing ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
                </span>
                {playing
                  ? `Pause ${firstName}'s story`
                  : started
                    ? `Resume ${firstName}'s story`
                    : finished
                      ? `Play ${firstName}'s story`
                      : 'Play client stories'}
              </button>
              <button
                type="button"
                onClick={onSeeWork}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-black dark:text-white border border-black/15 dark:border-white/20 hover:border-vare-purple hover:text-vare-purple dark:hover:text-vare-purple-light transition-colors"
              >
                See the results <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* The player */}
          <div ref={stageRef} className="vw-rise relative mx-auto w-fit" style={{ '--vw-rise-delay': '120ms' } as React.CSSProperties}>
            <div aria-hidden className="absolute -inset-5 sm:-inset-8 rounded-[48px] bg-gradient-to-b from-vare-purple/35 to-vare-pink/35 blur-3xl" />
            <div className="relative rounded-[30px] p-[3px] bg-gradient-to-b from-vare-purple via-fuchsia-500 to-vare-pink shadow-2xl shadow-vare-purple/30">
              {/* Phones: short enough that the whole player sits on the first screen */}
              <div className="relative aspect-[9/16] h-[min(54svh,520px)] sm:h-[min(60svh,580px)] md:h-[min(540px,max(420px,calc(100svh_-_14rem)))] lg:h-[min(620px,max(440px,calc(100svh_-_13rem)))] overflow-hidden rounded-[27px] bg-black">
                <video
                  ref={videoRef}
                  playsInline
                  preload="none"
                  controls={started}
                  controlsList="nodownload"
                  aria-label={`Video review from ${current.name}, ${current.role}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {!started && (
                  <button
                    type="button"
                    onClick={() => playAt(active)}
                    aria-label={`Play ${current.name}'s video review, ${formatDuration(current.durationSeconds)}`}
                    className="group absolute inset-0 text-left"
                  >
                    <Image
                      key={current.thumbnailImage}
                      src={current.thumbnailImage}
                      alt=""
                      fill
                      preload={active === 0 && !finished}
                      sizes="(min-width: 1024px) 350px, 340px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/30" />
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-black/50 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-white">
                      {finished ? 'Up next' : `Client story ${active + 1} of ${STORIES.length}`}
                    </span>
                    <span className="absolute top-3.5 right-3.5 rounded-full bg-black/50 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-white tabular-nums">
                      {formatDuration(current.durationSeconds)}
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="relative flex items-center justify-center">
                        <span className="absolute w-20 h-20 rounded-full bg-white/30 animate-ping" />
                        <span className="relative w-[72px] h-[72px] rounded-full bg-white flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                          <Play className="w-7 h-7 text-vare-purple fill-vare-purple ml-1" />
                        </span>
                      </span>
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <Stars className="w-3.5 h-3.5" />
                      <span className="mt-2 block text-lg font-bold leading-tight text-white">{current.name}</span>
                      <span className="mt-0.5 block text-[13px] text-white/80 leading-snug">{current.role}</span>
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Every story, one tap away */}
        <div className="mt-10 sm:mt-14">
          <div className="flex items-end justify-between gap-4 mb-3 sm:mb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-vare-purple dark:text-vare-purple-light">
                More client stories
              </p>
              <p className="text-sm text-black/60 dark:text-white/60 mt-1">
                {STORIES.length} business owners · tap any story to play it
              </p>
            </div>
          </div>
          <ul className="-mx-4 px-4 sm:-mx-6 sm:px-6 xl:mx-0 xl:px-0 scroll-px-4 sm:scroll-px-6 flex xl:grid xl:grid-cols-8 gap-3 sm:gap-4 overflow-x-auto xl:overflow-visible snap-x snap-mandatory hide-scrollbar py-2">
            {STORIES.map((s, i) => {
              const isActive = i === active;
              return (
                <li key={s.name} className="flex-none w-[118px] sm:w-[140px] xl:w-auto snap-start">
                  <button
                    type="button"
                    // The story that's playing pauses on a second tap, like the hero button.
                    onClick={() => (isActive && playing ? videoRef.current?.pause() : pick(i))}
                    aria-current={isActive ? 'true' : undefined}
                    aria-label={`${isActive && playing ? 'Pause' : 'Play'} ${s.name}'s video review, ${formatDuration(s.durationSeconds)}`}
                    className={`group relative block w-full aspect-[9/16] rounded-2xl overflow-hidden text-left ring-offset-2 ring-offset-white dark:ring-offset-[#0a0612] transition-all duration-300 hover:-translate-y-1 ${
                      isActive
                        ? 'ring-2 ring-vare-purple dark:ring-vare-purple-light'
                        : 'ring-1 ring-black/10 dark:ring-white/10 hover:ring-vare-purple/60'
                    }`}
                  >
                    <span className={`absolute inset-0 bg-gradient-to-br ${s.gradient}`} />
                    <Image
                      src={s.thumbnailImage}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 140px, 140px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                    <span className="absolute top-2 right-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-white tabular-nums">
                      {formatDuration(s.durationSeconds)}
                    </span>
                    {isActive && (
                      <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-vare-purple px-2 py-0.5 text-[10px] font-bold text-white">
                        <span className={`w-1.5 h-1.5 rounded-full bg-white ${playing ? 'animate-pulse' : ''}`} />
                        {playing ? 'Playing' : started ? 'Paused' : finished ? 'Up next' : 'Selected'}
                      </span>
                    )}
                    <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="w-10 h-10 rounded-full bg-white/95 flex items-center justify-center shadow-lg">
                        {isActive && playing ? (
                          <Pause className="w-4 h-4 text-black fill-black" />
                        ) : (
                          <Play className="w-4 h-4 text-black fill-black ml-0.5" />
                        )}
                      </span>
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-2.5">
                      <span className="block text-[13px] font-bold text-white leading-tight truncate">{s.name}</span>
                      <span className="block text-[11px] text-white/75 leading-snug line-clamp-2">{s.role}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   CASE STUDIES: cover photo, the headline result, a link to the full story.
   ────────────────────────────────────────────── */

const CASE_FILTERS = ['All', ...PORTFOLIO_FILTERS.filter((f) => f !== 'All' && portfolioItems.some((p) => p.categories.includes(f)))];
const CASES_SHOWN = 6;

function CaseStudies() {
  const [filter, setFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const list = filter === 'All' ? portfolioItems : portfolioItems.filter((p) => p.categories.includes(filter));
  const shown = showAll ? list : list.slice(0, CASES_SHOWN);

  const toggleAll = () => {
    // Collapsing from far down the list: return to the top of the section.
    if (showAll) sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setShowAll((v) => !v);
  };

  return (
    <section ref={sectionRef} id="case-studies" className={`${SECTION_OFFSET} px-4 sm:px-6 py-16 sm:py-24 bg-black/[0.02] dark:bg-white/[0.03]`}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Case Studies"
          title="Proven results for real businesses"
          sub={`${portfolioItems.length} projects across eCommerce, SEO, web design and automation: what we built and what it changed.`}
        />
        <div className="reveal -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:flex-wrap sm:justify-center gap-2 mb-8 sm:mb-10 overflow-x-auto hide-scrollbar">
          {CASE_FILTERS.map((f) => {
            const count = f === 'All' ? portfolioItems.length : portfolioItems.filter((p) => p.categories.includes(f)).length;
            return (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setFilter(f);
                  setShowAll(false);
                }}
                aria-pressed={filter === f}
                className={`flex-none px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors ${
                  filter === f
                    ? 'bg-gradient-to-r from-vare-purple to-vare-pink text-white'
                    : 'bg-black/[0.04] dark:bg-white/[0.08] text-black dark:text-white hover:bg-black/[0.08] dark:hover:bg-white/[0.14]'
                }`}
              >
                {f}
                <span className={`ml-1.5 ${filter === f ? 'text-white/75' : 'text-black/40 dark:text-white/40'}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="reveal">
          <div key={filter} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {shown.map((item, i) => (
              <Link
                key={item.slug}
                href={`/portfolio/${item.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`vw-rise group flex flex-col rounded-2xl overflow-hidden border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-white/[0.02] ${CARD_HOVER}`}
                style={{ '--vw-rise-delay': `${Math.min(i, 8) * 50}ms` } as React.CSSProperties}
              >
                <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${item.gradient}`}>
                  {item.coverImage && (
                    <Image
                      src={item.coverImage}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {item.categories.map((c) => (
                      <span key={c} className="rounded-full bg-black/55 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-white">
                        {c}
                      </span>
                    ))}
                  </span>
                </div>
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-vare-purple dark:text-vare-purple-light mb-1.5 truncate">
                    {item.client}
                  </p>
                  <h3 className="text-lg font-bold leading-snug text-black dark:text-white mb-4">{item.title}</h3>
                  <ul className="space-y-2.5 mb-5">
                    {item.results.slice(0, 2).map((r) => {
                      const [figure, rest] = leadFigure(r);
                      return (
                        <li key={r} className="flex items-start gap-2.5 text-sm leading-snug text-black/75 dark:text-white/70">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 flex-none text-vare-purple dark:text-vare-purple-light" />
                          <span>
                            {figure && (
                              <b className="font-black text-[15px] text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">
                                {figure}
                              </b>
                            )}
                            {rest}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-black dark:text-white group-hover:text-vare-purple dark:group-hover:text-vare-purple-light transition-colors">
                    Read the case study
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {list.length > CASES_SHOWN && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-black dark:text-white border border-black/15 dark:border-white/20 hover:border-vare-purple hover:text-vare-purple dark:hover:text-vare-purple-light transition-colors"
            >
              {showAll ? 'Show fewer' : `Show all ${list.length} case studies`}
              <ChevronDown className={`w-4 h-4 transition-transform ${showAll ? 'rotate-180' : ''}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   SERVICES: compact, each one linking to its full page.
   ────────────────────────────────────────────── */

function ServicesSection() {
  const [category, setCategory] = useState('All');
  const list = category === 'All' ? services : services.filter((s) => s.category === category);

  return (
    <section id="services" className={`${SECTION_OFFSET} px-4 sm:px-6 py-16 sm:py-24`}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="What We Do"
          title="Services built around your goals"
          sub="Everything under one roof, from the first design to the automations that keep leads coming in."
        />
        <div className="reveal -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:flex-wrap sm:justify-center gap-2 mb-8 sm:mb-10 overflow-x-auto hide-scrollbar">
          {serviceCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`flex-none px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors ${
                category === cat
                  ? 'bg-gradient-to-r from-vare-purple to-vare-pink text-white'
                  : 'bg-black/[0.04] dark:bg-white/[0.08] text-black dark:text-white hover:bg-black/[0.08] dark:hover:bg-white/[0.14]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="reveal">
          <div key={category} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {list.map((service, i) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`vw-rise group flex items-start gap-4 rounded-2xl border border-black/[0.08] dark:border-white/[0.1] p-5 ${CARD_HOVER}`}
                  style={{ '--vw-rise-delay': `${Math.min(i, 8) * 40}ms` } as React.CSSProperties}
                >
                  <span className={`w-11 h-11 flex-none rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-2">
                      <span className="text-base font-bold text-black dark:text-white leading-snug">{service.title}</span>
                      <ArrowUpRight className="w-4 h-4 mt-0.5 flex-none text-black/30 dark:text-white/30 group-hover:text-vare-purple dark:group-hover:text-vare-purple-light transition-colors" />
                    </span>
                    <span className="mt-1 block text-sm text-black/65 dark:text-white/60 line-clamp-2">{service.desc}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const CARD_HOVER =
  'transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-none hover:border-vare-purple/40 dark:hover:border-vare-purple-light/40';

export default function ClientPreviewPage() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsClient();
  const isDark = mounted && resolvedTheme === 'dark';

  const containerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLElement>(null);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [activeSection, setActiveSection] = useState(SECTION_LINKS[0].id);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Sticky header tucks itself away once the closing CTA scrolls into view,
  // so it doesn't sit on top of the "Get in touch" button at the very end.
  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;
    const observer = new IntersectionObserver(([entry]) => setHeaderHidden(entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(cta);
    return () => observer.disconnect();
  }, []);

  // Highlight the section in the middle of the screen in the header links.
  useEffect(() => {
    const els = SECTION_LINKS.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActiveSection(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Section fade-ups and the count-up stats, scroll triggered, mirroring the
  // reveal style already used on the main site. Skipped for reduced motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }
        );
      });

      gsap.utils.toArray<HTMLElement>('.stat-number').forEach((el) => {
        const target = parseFloat(el.dataset.value || '0');
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(counter.val)}${suffix}`;
          },
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-white dark:bg-[#0a0612]">
      {/* Header: the site's hover-swap logo, in-page section links so a client can
          see what's covered, and a way to reach out. */}
      <header
        className={`sticky top-0 z-40 border-b border-black/[0.06] dark:border-white/[0.08] bg-white/90 dark:bg-[#0a0612]/90 backdrop-blur-md transition-transform duration-300 ease-in-out ${
          headerHidden ? '-translate-y-full' : 'translate-y-0'
        }`}
        // Stick below the site's fixed promo banner, as the main Navigation does.
        style={{ top: 'var(--vareweb-banner-h, 0px)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Vareweb home"
            className="flex-shrink-0 group relative flex items-center overflow-hidden"
            style={{ width: 122, height: 48 }}
          >
            {/* Icon: exits left on hover */}
            <div className="absolute inset-0 flex items-center transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:-translate-x-full">
              <Image
                src={BRAND_IMAGES.hoverLogoDark}
                alt="Vareweb"
                width={62}
                height={62}
                style={{ width: 'auto', height: 'auto' }}
                className="dark:hidden"
                priority
              />
              <Image
                src={BRAND_IMAGES.hoverLogo}
                alt="Vareweb"
                width={62}
                height={62}
                style={{ width: 'auto', height: 'auto' }}
                className="object-cover hidden dark:block"
                priority
              />
            </div>
            {/* Wordmark: enters from right on hover */}
            <div className="absolute inset-0 flex items-center translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-0">
              <span className="text-2xl font-black whitespace-nowrap select-none">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">V</span>
                <span className="text-black dark:text-white">areweb</span>
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Sections">
            {SECTION_LINKS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollToSection(s.id)}
                aria-current={activeSection === s.id ? 'true' : undefined}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeSection === s.id
                    ? 'bg-vare-purple/10 text-vare-purple dark:bg-white/10 dark:text-white'
                    : 'text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white'
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              aria-label="Toggle theme"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-black/10 dark:border-white/15 text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex-shrink-0"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-vare-purple to-vare-pink hover:shadow-lg hover:shadow-vare-pink/25 transition-shadow whitespace-nowrap"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Phones: the same section links, as a row of chips */}
        <nav className="md:hidden flex gap-2 overflow-x-auto hide-scrollbar px-4 pb-2.5" aria-label="Sections">
          {SECTION_LINKS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollToSection(s.id)}
              aria-current={activeSection === s.id ? 'true' : undefined}
              className={`flex-none px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                activeSection === s.id
                  ? 'bg-gradient-to-r from-vare-purple to-vare-pink text-white'
                  : 'bg-black/[0.04] dark:bg-white/[0.08] text-black/80 dark:text-white/80'
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>
      </header>

      <StoriesHero onSeeWork={() => scrollToSection('case-studies')} />

      {/* The numbers */}
      <section className="px-4 sm:px-6 pb-16 sm:pb-20">
        <div className="reveal max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-3xl border border-black/[0.08] dark:border-white/[0.1] bg-black/[0.08] dark:bg-white/[0.1]">
          {stats.map((s) => (
            <div key={s.label} className="bg-white dark:bg-[#0f0a18] px-4 py-6 sm:py-8 text-center">
              <div className="flex justify-center text-vare-purple dark:text-vare-purple-light mb-2.5">{s.icon}</div>
              <p
                className="stat-number text-3xl sm:text-4xl font-black text-black dark:text-white tabular-nums"
                data-value={s.value}
                data-prefix={s.prefix ?? ''}
                data-suffix={s.suffix ?? ''}
              >
                {s.prefix}
                {s.value}
                {s.suffix}
              </p>
              <p className="text-xs sm:text-sm text-black/65 dark:text-white/65 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <CaseStudies />

      <ClientReviewsSection />

      <ServicesSection />

      {/* Closing */}
      <section ref={ctaRef} className="px-4 sm:px-6 pb-12 sm:pb-16">
        <div
          className="reveal relative max-w-5xl mx-auto overflow-hidden rounded-3xl px-6 py-12 sm:px-12 sm:py-16 text-center text-white"
          style={{ background: 'linear-gradient(135deg, #633585 0%, #8a2be2 50%, #EC008C 100%)' }}
        >
          <div aria-hidden className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full bg-white/15 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-10 w-72 h-72 rounded-full bg-black/20 blur-3xl" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80 mb-3">Your project could be next</p>
            <h2 className="text-[1.75rem] leading-tight sm:text-5xl font-black">Ready to be our next success story?</h2>
            <p className="mt-4 text-base sm:text-lg text-white/85 max-w-xl mx-auto">
              Tell us about your business and what you want to build. We&apos;ll take it from there.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-vare-purple bg-white hover:shadow-2xl hover:shadow-black/20 hover:-translate-y-0.5 transition-all"
              >
                Get in touch <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/mockup"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white border border-white/50 hover:bg-white/10 transition-colors"
              >
                Request a free mockup
              </Link>
            </div>
            <a
              href="mailto:contact@vareweb.com"
              className="mt-6 inline-flex items-center gap-2 text-sm text-white/85 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" /> contact@vareweb.com
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-black/60 dark:text-white/60">
          Thank you for taking the time to review our work. ·{' '}
          <span className="font-semibold text-black dark:text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">V</span>areweb
          </span>
        </p>
      </section>
    </div>
  );
}
