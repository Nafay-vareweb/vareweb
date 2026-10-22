'use client';

import { useEffect, useRef, useState } from 'react';
import { useIsClient } from '@/hooks/useStoredValue';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sun, Moon, Star, Play, ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { reviews } from '@/components/homepage/TestimonialsSection';
import { videoTestimonials } from '@/components/homepage/VideoReviewsSection';
import { services, serviceCategories } from '@/app/services/page';
import { portfolioItems } from '@/app/portfolio/data';
import { stats } from '@/app/portfolio/page';
import VideoPopup from '@/components/VideoPopup';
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
      className="scroll-mt-20 px-4 sm:px-6 py-16 sm:py-24 bg-white dark:bg-[#0a0612] relative overflow-hidden"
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

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="reveal text-center mb-10 sm:mb-14">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-vare-purple dark:text-vare-purple-light mb-3">
        {eyebrow}
      </p>
      <h2 className="text-3xl sm:text-4xl font-black text-black dark:text-white">{title}</h2>
    </div>
  );
}

const CARD_HOVER =
  'transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-none hover:border-vare-purple/40 dark:hover:border-vare-purple-light/40';

// In-page section links shown in the header, so a client can see at a glance
// what's covered instead of just scrolling blind.
const SECTION_LINKS = [
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'services', label: 'Services' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'video-reviews', label: 'Video Reviews' },
];

export default function ClientPreviewPage() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsClient();
  const isDark = mounted && resolvedTheme === 'dark';

  const [selectedVideo, setSelectedVideo] = useState<(typeof videoTestimonials)[0] | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const containerRef = useRef<HTMLDivElement>(null);
  const serviceGridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLElement>(null);
  const [headerHidden, setHeaderHidden] = useState(false);

  const openVideo = (video: (typeof videoTestimonials)[0]) => {
    setSelectedVideo(video);
    setVideoOpen(true);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Sticky header tucks itself away once the closing CTA scrolls into view,
  // so it doesn't sit on top of the "Get in Touch" button at the very end.
  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;
    const observer = new IntersectionObserver(([entry]) => setHeaderHidden(entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(cta);
    return () => observer.disconnect();
  }, []);

  const filteredServices =
    activeCategory === 'All' ? services : services.filter((s) => s.category === activeCategory);

  // Section fade-ups, card stagger-ins, and the count-up stats — all scroll
  // triggered, mirroring the reveal style already used on the main site's
  // homepage sections instead of inventing a different motion language.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }
        );
      });

      gsap.utils.toArray<HTMLElement>('.reveal-grid').forEach((grid) => {
        const cards = grid.querySelectorAll('.reveal-card');
        gsap.fromTo(
          cards,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: grid, start: 'top 85%' },
          }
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

  // Filtering the services grid re-triggers its own fade-in stagger (not
  // scroll-tied) so clicking a category feels responsive right away instead
  // of relying on the one-time scroll reveal above.
  useEffect(() => {
    if (!serviceGridRef.current) return;
    const cards = serviceGridRef.current.querySelectorAll('.reveal-card');
    const ctx = gsap.context(() => {
      gsap.fromTo(cards, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: 'power2.out' });
    });
    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <div ref={containerRef} className="min-h-screen bg-white dark:bg-[#0a0612]">
      {/* Header — same hover-swap logo as the main site nav, in-page section
          links so a client can see what's covered, and a way to reach out. */}
      <header
        className={`sticky top-0 z-40 border-b border-black/[0.06] dark:border-white/[0.08] bg-white/90 dark:bg-[#0a0612]/90 backdrop-blur-md transition-transform duration-300 ease-in-out ${
          headerHidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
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

          <nav className="hidden md:flex items-center gap-6">
            {SECTION_LINKS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollToSection(s.id)}
                className="text-sm font-medium text-black dark:text-white hover:text-vare-purple dark:hover:text-vare-purple-light transition-colors"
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
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-4 sm:px-6 pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-vare-purple/25 dark:bg-vare-purple/20 blur-3xl animate-[float-slow_9s_ease-in-out_infinite]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-10 -right-16 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-vare-pink/25 dark:bg-vare-pink/20 blur-3xl animate-[float_7s_ease-in-out_infinite]"
          style={{ animationDelay: '1.2s' }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full bg-vare-gold/20 blur-3xl animate-[glow-pulse_5s_ease-in-out_infinite]"
          style={{ animationDelay: '0.6s' }}
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="reveal inline-flex items-center px-4 py-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] border border-black/[0.08] dark:border-white/[0.12] text-xs font-semibold uppercase tracking-wider text-black dark:text-white mb-6">
            Prepared exclusively for you
          </span>
          <h1 className="reveal text-4xl sm:text-5xl md:text-6xl font-black text-black dark:text-white leading-tight mb-6">
            A closer look at Vareweb
          </h1>
          <p className="reveal text-base sm:text-lg text-black dark:text-white max-w-2xl mx-auto">
            Real projects, real clients, and the results we&apos;ve delivered — our services, case
            studies, and reviews, all in one place.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 sm:px-6 pb-16 sm:pb-24">
        <div className="reveal-grid max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((s) => (
            <div
              key={s.label}
              className={`reveal-card rounded-2xl border border-black/[0.08] dark:border-white/[0.1] p-5 sm:p-6 text-center ${CARD_HOVER}`}
            >
              <div className="flex justify-center text-vare-purple dark:text-vare-purple-light mb-3">{s.icon}</div>
              <p
                className="stat-number text-2xl sm:text-3xl font-black text-black dark:text-white"
                data-value={s.value}
                data-prefix={s.prefix ?? ''}
                data-suffix={s.suffix ?? ''}
              >
                {s.prefix}0{s.suffix}
              </p>
              <p className="text-xs sm:text-sm text-black dark:text-white mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>


        {/* Video reviews */}
      <section id="video-reviews" className="scroll-mt-20 px-4 sm:px-6 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow="Video Reviews" title="Hear it straight from our clients" />
          <div className="reveal-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {videoTestimonials.map((video) => (
              <button
                key={video.name}
                type="button"
                onClick={() => openVideo(video)}
                className={`reveal-card group relative aspect-[9/12] rounded-2xl overflow-hidden text-left border border-black/10 dark:border-white/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/20 hover:border-vare-purple/50 dark:hover:border-vare-purple-light/50`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${video.gradient}`} />
                <Image
                  src={video.thumbnailImage}
                  alt={video.name}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
                  className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-vare-pink/40 transition-all duration-300">
                    <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3.5">
                  <p className="text-sm font-semibold text-white leading-tight">{video.name}</p>
                  <p className="text-xs text-white/80 mt-0.5">{video.role}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section id="case-studies" className="scroll-mt-20 px-4 sm:px-6 py-16 sm:py-24 bg-black/[0.02] dark:bg-white/[0.03]">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow="Case Studies" title="Proven results for real businesses" />
          <div className="reveal-grid grid sm:grid-cols-2 gap-6">
            {portfolioItems.map((item) => (
              <div
                key={item.slug}
                className={`reveal-card rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-white/[0.02] p-6 sm:p-7 flex flex-col ${CARD_HOVER}`}
              >
                <p className="text-xs font-bold uppercase tracking-wider text-vare-purple dark:text-vare-purple-light mb-2">
                  {item.client}
                </p>
                <h3 className="text-xl font-bold text-black dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-black dark:text-white mb-4">{item.description}</p>
                <ul className="space-y-1.5 mb-5">
                  {item.results.slice(0, 3).map((r) => (
                    <li key={r} className="flex items-start gap-2 text-sm text-black dark:text-white">
                      <ArrowUpRight className="w-4 h-4 text-vare-purple dark:text-vare-purple-light flex-shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
                {item.testimonial && (
                  <div className="mt-auto pt-5 border-t border-black/[0.06] dark:border-white/[0.08]">
                    <p className="text-sm italic text-black dark:text-white mb-2">
                      &ldquo;{item.testimonial.quote}&rdquo;
                    </p>
                    <p className="text-xs font-semibold text-black dark:text-white">
                      {item.testimonial.author} <span className="font-normal">— {item.testimonial.role}</span>
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-20 px-4 sm:px-6 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow="What We Do" title="Services built around your goals" />
          <div className="reveal flex flex-wrap justify-center gap-2 mb-10">
            {serviceCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-vare-purple to-vare-pink text-white'
                    : 'bg-black/[0.04] dark:bg-white/[0.08] text-black dark:text-white hover:bg-black/[0.08] dark:hover:bg-white/[0.14]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div ref={serviceGridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredServices.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.slug}
                  className={`reveal-card rounded-2xl border border-black/[0.08] dark:border-white/[0.1] p-6 ${CARD_HOVER}`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-base font-bold text-black dark:text-white mb-1.5">{service.title}</h3>
                  <p className="text-sm text-black dark:text-white">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ClientReviewsSection />

      {/* Closing */}
      <footer
        ref={ctaRef}
        className="px-4 sm:px-6 py-16 border-t border-black/[0.06] dark:border-white/[0.08] text-center"
      >
        <p className="text-sm text-black dark:text-white mb-6">
          Thank you for taking the time to review our work.
        </p>
        <Link
          href="/contact"
          className="group inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold text-white rounded-xl hover:shadow-2xl hover:shadow-vare-pink/25 transform hover:-translate-y-1 transition-all duration-300"
          style={{ background: 'linear-gradient(135deg, #EC008C, #633585)' }}
        >
          Get in Touch <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
        <p className="text-sm font-semibold text-black dark:text-white mt-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">V</span>areweb
          {' '}· contact@vareweb.com
        </p>
      </footer>

      {selectedVideo && (
        <VideoPopup isOpen={videoOpen} onClose={() => setVideoOpen(false)} video={selectedVideo} />
      )}
    </div>
  );
}
