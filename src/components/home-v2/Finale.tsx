'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import Magnetic from '@/components/homepage/Magnetic';

export default function Finale() {
  return (
    <section className="hv-finale hv-night py-28 lg:py-40">
      <div className="hv-grid-bg" aria-hidden />
      {/* The signal arrives and spreads out in waves. */}
      <div className="hv-finale-beam" aria-hidden />
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="hv-finale-ring" style={{ animationDelay: `${i * 1.875}s` }} aria-hidden />
      ))}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(236,0,140,0.28),rgba(99,53,133,0.18)_55%,transparent)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
        <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-white/80" />
          Start Your Journey
        </div>
        <h2 className="hv-display">
          <span className="block text-[clamp(2.2rem,5.4vw,4.6rem)] leading-none">Ready to Build Something</span>
          <span className="hv-serif hv-grad-text hv-finale-word mt-2 block">Extraordinary?</span>
        </h2>
        <p className="mx-auto mb-12 mt-8 max-w-2xl text-lg leading-relaxed text-white/65 sm:text-xl">
          Join hundreds of businesses that have transformed their digital presence with us. Your success story is just
          one conversation away.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Magnetic strength={0.3}>
            <Link href="/contact" className="hv-btn-light">
              Start Your Project
              <span className="hv-btn-orb">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </Magnetic>
          <Magnetic strength={0.3}>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-[17px] text-[15px] font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
            >
              View Our Work <ArrowRight className="h-4 w-4" />
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
