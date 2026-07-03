'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Lisa Jo Davis',
    role: 'Founder, Healing Light With Lisa Jo',
    quote: 'VareWeb transformed our online presence completely. The team delivered beyond our expectations with a stunning website that drives real results for our business. Their attention to detail is unmatched.',
    rating: 5,
  },
  {
    name: 'Rachel Kennard',
    role: 'Co-Founder, Exotic Dent Works',
    quote: 'Working with VareWeb was an absolute pleasure. Their attention to detail and creative approach helped us stand out in a crowded market. Revenue increased by 200% within three months of launch.',
    rating: 5,
  },
  {
    name: 'Todd Garner',
    role: 'Co-Founder, Viara Journeys',
    quote: 'The results speak for themselves. Our conversions increased by 300% after the redesign. Best investment we have made for our digital presence. The team was professional and responsive throughout.',
    rating: 5,
  },
];

const SWIPE_THRESHOLD = 50;

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(() => setActive(p => (p + 1) % testimonials.length), []);
  const prev = useCallback(() => setActive(p => (p - 1 + testimonials.length) % testimonials.length), []);

  const resetInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(next, 4500);
  }, [next]);

  useEffect(() => {
    intervalRef.current = setInterval(next, 4500);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [next]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) >= SWIPE_THRESHOLD) {
      delta > 0 ? next() : prev();
      resetInterval();
    }
    touchStartX.current = null;
  };

  const handleDotClick = (i: number) => {
    setActive(i);
    resetInterval();
  };

  return (
    <section className="py-24 sm:py-32 bg-white dark:bg-[#0a0612] relative overflow-hidden">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-vare-pink/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-8 bg-vare-purple/60" />
            <span className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.25em]">Client Reviews</span>
            <div className="h-px w-8 bg-vare-purple/60" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-black dark:text-white leading-tight">
            What Our Clients Say
          </h2>
        </div>

        <div
          className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-8 sm:p-10 cursor-grab active:cursor-grabbing select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <Quote className="w-8 h-8 text-vare-purple/20 mb-6 pointer-events-none" />
          <div className="min-h-[140px]">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`transition-all duration-500 ${active === i ? 'block opacity-100' : 'hidden opacity-0'}`}
              >
                <p className="text-gray-700 dark:text-white/65 text-[16px] sm:text-[18px] leading-[1.8] italic mb-8">&quot;{t.quote}&quot;</p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink flex items-center justify-center text-white font-black text-base flex-shrink-0">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-black dark:text-white font-bold text-[14px]">{t.name}</p>
                    <p className="text-gray-500 dark:text-white/40 text-[12px]">{t.role}</p>
                  </div>
                  <div className="flex gap-1 sm:ml-auto">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => handleDotClick(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-7 bg-gradient-to-r from-vare-purple to-vare-pink' : 'w-2 bg-gray-300 dark:bg-white/10'}`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 mt-6">
          <div className="flex gap-1">
            {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
          </div>
          <span className="text-gray-500 dark:text-white/40 text-[13px]">
            Rated <span className="text-black dark:text-white font-bold">5.0</span> on Google & Trustpilot
          </span>
        </div>
      </div>
    </section>
  );
}
