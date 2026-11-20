'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

export const reviews = [
  {
    name: 'Peter Risko',
    initial: 'P',
    avatarBg: 'bg-gray-300 dark:bg-gray-600',
    avatarText: 'text-gray-700 dark:text-white',
    timeAgo: '1 month ago',
    rating: 5,
    text: 'They worked quickly and were very professional. Highly recommended.',
    fullText: 'They worked quickly and were very professional. Highly recommended. The entire team was responsive and delivered exactly what we needed on time and within budget.',
  },
  {
    name: 'Josie Owusu',
    initial: 'J',
    avatarBg: 'bg-orange-500',
    avatarText: 'text-white',
    timeAgo: '3 months ago',
    rating: 5,
    text: 'It was a pleasure working with Jeremy, Daniel, Walter and whole team. They held my hand through the entire process and made...',
    fullText: 'It was a pleasure working with Jeremy, Daniel, Walter and whole team. They held my hand through the entire process and made it incredibly easy. Every question was answered promptly. I highly recommend VareWeb to anyone looking for a professional web partner.',
  },
  {
    name: 'Jeremy Ashley',
    initial: 'J',
    avatarBg: 'bg-emerald-600',
    avatarText: 'text-white',
    timeAgo: '5 months ago',
    rating: 5,
    text: 'I had a good experience working with Daniel updating my website. His communication was clear, timely, and professional. The desig...',
    fullText: 'I had a good experience working with Daniel updating my website. His communication was clear, timely, and professional. The design exceeded my expectations and the results have been outstanding. Our traffic and leads have both increased significantly since the launch.',
  },
  {
    name: 'Lisa Jo Davis',
    initial: 'L',
    avatarBg: 'bg-vare-purple',
    avatarText: 'text-white',
    timeAgo: '6 months ago',
    rating: 5,
    text: 'VareWeb transformed our online presence completely. The team delivered beyond our expectations with a stunning website that drives real...',
    fullText: 'VareWeb transformed our online presence completely. The team delivered beyond our expectations with a stunning website that drives real results for our business. Their attention to detail is unmatched and the support after launch has been exceptional.',
  },
  {
    name: 'Rachel Kennard',
    initial: 'R',
    avatarBg: 'bg-pink-500',
    avatarText: 'text-white',
    timeAgo: '8 months ago',
    rating: 5,
    text: 'Working with VareWeb was an absolute pleasure. Their creative approach helped us stand out in a crowded market. Revenue increased by...',
    fullText: 'Working with VareWeb was an absolute pleasure. Their attention to detail and creative approach helped us stand out in a crowded market. Revenue increased by 200% within three months of launch. Could not recommend them more highly.',
  },
  {
    name: 'Todd Garner',
    initial: 'T',
    avatarBg: 'bg-blue-600',
    avatarText: 'text-white',
    timeAgo: '10 months ago',
    rating: 5,
    text: 'Vareweb definitely delivered. I was very skeptical at first, but Jermey gave me one of the most patient and understanding designer named Daniel...',
    fullText: 'Vareweb definitely delivered. I was very skeptical at first, but Jermey gave me one of the most patient and understanding designer named Daniel. One of the top designers in my opinion. He did a wonderful job. We used several of their services, logo, website design. Let this place be your go to if your looking for a website design. I was shocked when Daniel over exceeded my expectations. My husband and I will continue to use more of their services.',
  },

   {
    name: 'Cooperoutdooradventures',
    initial: 'C',
    avatarBg: 'bg-blue-600',
    avatarText: 'text-white',
    timeAgo: '10 months ago',
    rating: 5,
    text: 'The results speak for themselves. Our conversions increased by 300% after the redesign. Best investment we have made for our digital...',
    fullText: 'The results speak for themselves. Our conversions increased by 300% after the redesign. Best investment we have made for our digital presence. The team was professional, responsive, and genuinely cared about our success throughout the entire process.',
  },

  {
    name: 'Veronica',
    initial: 'VE',
    avatarBg: 'bg-yellow-600',
    avatarText: 'text-white',
    timeAgo: '2 weeks ago',
    rating: 5,
    text: 'Took their seo services for our real estate website, it’s been 3rd month and we are receiving a good number of organic leads now...',
    fullText: 'Took their seo services for our real estate website, it’s been 3rd month and we are receiving a good number of organic leads now. Their team is highly supportive and understanding.',
  },

   {
    name: 'Priyanka',
    initial: 'PR',
    avatarBg: 'bg-purple-600',
    avatarText: 'text-white',
    timeAgo: '3 weeks ago',
    rating: 5,
    text: 'Nothing to complain about. Their SEO team is really helpful and expert, specially their SEO manager...',
    fullText: 'Nothing to complain about. Their SEO team is really helpful and expert, specially their SEO manager, who was always there to help us, its been 6 months, and we still are in contract with them. Overall we are really satisfied with the results.',
  },

   {
    name: 'Kelly Peel Garner',
    initial: 'KG',
    avatarBg: 'bg-pink-600',
    avatarText: 'text-white',
    timeAgo: '3 weeks ago',
    rating: 5,
    text: 'I cannot tell you valuable my team has been...',
    fullText: 'I cannot tell you valuable my team has been. Minhaj especially has been such an asset to my business. I am not tech savvy to say the least. They brought me and my business into the tech world and my business is exploding! Best business decision I have made!',
  },
];

const PER_PAGE = 3;
const TOTAL_PAGES = Math.ceil(reviews.length / PER_PAGE);

export function GoogleColorG() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

export function GoogleWordmark() {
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

export function VerifiedBadge() {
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
  r: typeof reviews[0];
  globalIdx: number;
  expanded: Set<number>;
  onExpand: (i: number) => void;
}) {
  const isExpanded = expanded.has(globalIdx);
  return (
    <div className="bg-gray-50 dark:bg-white/[0.03] rounded-xl p-4 flex flex-col border border-gray-100 dark:border-white/[0.06] h-full">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className={`w-10 h-10 rounded-full ${r.avatarBg} ${r.avatarText} flex items-center justify-center font-bold text-[15px] flex-shrink-0`}>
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
        {[1, 2, 3, 4, 5].map(s => (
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

export default function TestimonialsSection() {
  const [page, setPage] = useState(0);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [expanded, setExpanded] = useState<Set<number>>(new Set());
  const [tipOpen, setTipOpen] = useState(false);

  const onExpand = (i: number) => setExpanded(prev => new Set([...prev, i]));

  const prevPage = () => setPage(p => (p - 1 + TOTAL_PAGES) % TOTAL_PAGES);
  const nextPage = () => setPage(p => (p + 1) % TOTAL_PAGES);

  const prevMobile = () => setMobileIdx(p => (p - 1 + reviews.length) % reviews.length);
  const nextMobile = () => setMobileIdx(p => (p + 1) % reviews.length);

  const pageReviews = reviews.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  return (
    <section className="py-16 sm:py-20 bg-white dark:bg-[#0a0612] relative overflow-hidden">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-vare-pink/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-1 sm:px-6 lg:px-8 relative">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center px-5 py-2 rounded-md bg-vare-purple/10 mb-6">
            <span className="text-vare-purple font-bold text-[16px]">Reviews</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-black dark:text-white leading-tight">
            Customer{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Reviews</span>
          </h2>
        </div>

        {/* Main review panel */}
        <div className="rounded-2xl border border-gray-300 shadow-2xl dark:border-white/[0.08] bg-white dark:bg-white/[0.02]">
          <div className="flex flex-col lg:flex-row">

            {/* Left: EXCELLENT + Google */}
            <div className="lg:w-[210px] flex-shrink-0 flex flex-col items-center justify-center gap-3 p-8 border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-white/[0.08]">
              <p className="text-black dark:text-white font-black text-[22px] tracking-widest">EXCELLENT</p>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} className="w-7 h-7 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-black dark:text-white text-[14px] text-center leading-snug">
                Based on <span className="font-bold text-black dark:text-white">10 reviews</span>
              </p>
              <GoogleWordmark />
            </div>

            {/* Right: cards + arrows */}
            <div className="flex-1 relative p-5 sm:p-7">

              {/* Desktop: 3 per page */}
              <div className="hidden sm:grid grid-cols-3 gap-4">
                {pageReviews.map((r, i) => (
                  <ReviewCard
                    key={page * PER_PAGE + i}
                    r={r}
                    globalIdx={page * PER_PAGE + i}
                    expanded={expanded}
                    onExpand={onExpand}
                  />
                ))}
              </div>

              {/* Desktop page dots */}
              {TOTAL_PAGES > 1 && (
                <div className="hidden sm:flex justify-center gap-2 mt-4">
                  {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${i === page ? 'w-7 bg-vare-purple' : 'w-2 bg-black dark:bg-white'}`}
                      aria-label={`Page ${i + 1}`}
                    />
                  ))}
                </div>
              )}

              {/* Mobile: one at a time */}
              <div className="sm:hidden">
                <ReviewCard
                  r={reviews[mobileIdx]}
                  globalIdx={mobileIdx}
                  expanded={expanded}
                  onExpand={onExpand}
                />
                <div className="flex justify-center gap-2 mt-4">
                  {reviews.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setMobileIdx(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${i === mobileIdx ? 'w-7 bg-vare-purple' : 'w-2 bg-black dark:bg-white'}`}
                      aria-label={`Review ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Desktop prev / next arrows */}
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

              {/* Mobile prev / next arrows */}
              <div className="flex justify-between mt-4 sm:hidden">
                <button onClick={prevMobile} className="w-9 h-9 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center" aria-label="Previous">
                  <ChevronLeft className="w-5 h-5 text-black dark:text-white/60" />
                </button>
                <button onClick={nextMobile} className="w-9 h-9 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center" aria-label="Next">
                  <ChevronRight className="w-5 h-5 text-black dark:text-white/60" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Verified by Trustindex - bottom right, tooltip stays open on hover */}
        <div className="flex justify-end mt-4">
          <div
            className="relative"
            onMouseEnter={() => setTipOpen(true)}
            onMouseLeave={() => setTipOpen(false)}
          >
            {/* Badge trigger */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-md bg-[#1a5c3a] text-white cursor-default select-none">
              <span className="text-[14px] font-semibold">Verified by Trustindex</span>
              <svg className="w-4 h-4 flex-shrink-0 opacity-80" fill="#ffffff" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 27.963 27.963">
                <g>
                  <g id="c129_exclamation">
                    <path d="M13.983,0C6.261,0,0.001,6.259,0.001,13.979c0,7.724,6.26,13.984,13.982,13.984s13.98-6.261,13.98-13.984
			C27.963,6.259,21.705,0,13.983,0z M13.983,26.531c-6.933,0-12.55-5.62-12.55-12.553c0-6.93,5.617-12.548,12.55-12.548
			c6.931,0,12.549,5.618,12.549,12.548C26.531,20.911,20.913,26.531,13.983,26.531z"/>
                    <polygon points="15.579,17.158 16.191,4.579 11.804,4.579 12.414,17.158 		" />
                    <path d="M13.998,18.546c-1.471,0-2.5,1.029-2.5,2.526c0,1.443,0.999,2.528,2.444,2.528h0.056c1.499,0,2.469-1.085,2.469-2.528
			C16.441,19.575,15.468,18.546,13.998,18.546z"/>
                  </g>
                  <g id="Capa_1_207_">
                  </g>
                </g>
              </svg>
            </div>

            {/* Tooltip - pointer events enabled so "Read more" link is clickable */}
            <div
              className={`absolute bottom-full right-0 mb-2 w-72 p-4 rounded-xl bg-white dark:bg-[#1a1028] border border-gray-200 dark:border-white/10 shadow-xl z-50 transition-opacity duration-200 ${tipOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            >
              <p className="text-gray-700 dark:text-white/70 text-[13px] leading-[1.65] mb-3">
                Trustindex verified badge is the Universal Symbol of Trust. Only the greatest companies can get the verified badge who has a review score above 4.5, based on customer reviews over the past 12 months.
              </p>
              <a
                href="https://www.trustindex.io/the-trustindex-verified-badge/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-vare-purple text-[13px] font-bold hover:underline"
              >
                Read more
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
              </a>
              {/* Arrow */}
              <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white dark:bg-[#1a1028] border-r border-b border-gray-200 dark:border-white/10 rotate-45" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
