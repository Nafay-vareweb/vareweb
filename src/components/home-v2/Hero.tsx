'use client';

import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowRight, Sparkles, Tag } from 'lucide-react';
import Magnetic from '@/components/homepage/Magnetic';

const PhoneMockup = dynamic(() => import('@/components/homepage/PhoneMockup'), { ssr: true });
const AnimatedDiscountModal = dynamic(() => import('@/components/AnimatedDiscountModal'), { ssr: true });

// Same badges, links and alt text as the current hero.
const trustBadges = [
  {
    url: 'https://res.cloudinary.com/dahmphiup/image/upload/v1776812740/01B77B-3-1_aee4u3.webp',
    alt: 'Trustpilot',
    href: 'https://www.trustpilot.com/review/vareweb.com',
  },
  {
    url: 'https://res.cloudinary.com/dahmphiup/image/upload/v1776812740/01B77B-2-1_hkg5v7.webp',
    alt: 'Google',
    href: 'https://www.google.com/search?q=vareweb',
  },
  {
    url: 'https://res.cloudinary.com/dahmphiup/image/upload/v1776812740/01B77B-1_nqirtc.webp',
    alt: 'DesignRush',
    href: 'https://www.designrush.com/agency/profile/vareweb',
  },
  {
    url: 'https://res.cloudinary.com/dahmphiup/image/upload/v1776812740/01B77B_yqigsn.webp',
    alt: 'Clutch',
    href: 'https://www.clutch.co/profile/vareweb',
  },
];

const rise = (ms: number) => ({ '--vw-rise-delay': `${ms}ms` }) as CSSProperties;

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  // The phone leans toward the pointer (mouse only — touch keeps the resting tilt).
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !stageRef.current) return;
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    stageRef.current.style.setProperty('--hv-ry', `${-10 + x * 18}deg`);
    stageRef.current.style.setProperty('--hv-rx', `${4 - y * 12}deg`);
  };
  const onPointerLeave = () => {
    stageRef.current?.style.removeProperty('--hv-ry');
    stageRef.current?.style.removeProperty('--hv-rx');
  };

  return (
    <section id="hero" className="hv-hero" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div className="hv-grid-bg" aria-hidden />
      <div className="hv-hero-aurora" aria-hidden />

      {/* Wide screens: the offer is a ticket stub pinned to the left edge. */}
      <button type="button" onClick={() => setModalOpen(true)} className="hv-offer-tab hidden xl:flex">
        <span className="hv-vertical">Limited Offer</span>
        <span className="hv-vertical">Claim 15% OFF</span>
        <Sparkles className="h-4 w-4 animate-pulse text-amber-300" />
      </button>

      <div className="hv-container pb-16 pt-28 sm:pt-36 lg:pb-20 xl:pl-[124px]">
        <div className="grid grid-cols-1 items-center gap-14 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-10">
          <div className="min-w-0">
            <div className="vw-rise mb-7 flex flex-wrap items-center gap-3">
              <span className="hv-chip">
                <span className="hv-live-dot" aria-hidden />
                <span className="hv-mono text-[10px] sm:text-[11px] hv-ink-2" style={{ letterSpacing: '0.12em' }}>
                  Web Design • Digital Marketing • GoHighLevel Automation - Dallas, TX
                </span>
              </span>
            </div>

            {/* Smaller screens: the offer sits above the heading. */}
            <div className="mb-8 xl:hidden">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/20 bg-gradient-to-r from-[#EC008C] to-[#633585] px-5 py-3 font-black text-white shadow-[0_0_30px_rgba(236,0,140,0.3)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_50px_rgba(236,0,140,0.5)] active:scale-95"
              >
                <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-1000 ease-in-out group-hover:translate-x-full" />
                <Tag className="h-4 w-4" />
                <span className="relative text-[12px] uppercase tracking-[0.1em] sm:text-sm">Limited Offer: Claim 30% OFF</span>
                <Sparkles className="relative h-3.5 w-3.5 animate-pulse text-amber-300" />
              </button>
            </div>

            <h1 className="hv-display hv-hero-title">
              <span className="hv-hero-line vw-rise" style={rise(60)}>
                <span className="hv-hero-idx hv-mono" aria-hidden>01</span>
                Websites That Convert.
              </span>{' '}
              <span className="hv-hero-line vw-rise" style={rise(140)}>
                <span className="hv-hero-idx hv-mono" aria-hidden>02</span>
                Marketing That Ranks.
              </span>{' '}
              <span className="hv-hero-line vw-rise" style={rise(220)}>
                <span className="hv-hero-idx hv-mono" aria-hidden>03</span>
                Automation That
              </span>{' '}
              <span className="hv-hero-line vw-rise" style={rise(300)}>
                <span className="hv-serif hv-grad-text">Never Sleeps.</span>
              </span>
            </h1>

            <div className="mt-10 grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
              <p className="vw-rise hv-lead hv-ink-2 max-w-xl" style={rise(380)}>
                Vareweb is a Dallas based agency that designs websites people trust, runs SEO and digital marketing that
                actually moves rankings, and installs GoHighLevel automation so every lead gets answered in minutes, not
                days. One team, accountable for the whole result, not just one piece of it.
              </p>
              <div className="vw-rise flex flex-wrap items-center gap-3" style={rise(460)}>
                <Magnetic strength={0.25}>
                  <Link href="/contact" className="hv-btn">
                    Book a Call
                    <span className="hv-btn-orb">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                </Magnetic>
                <Link href="/portfolio" className="hv-btn-ghost">
                  View Work
                </Link>
              </div>
            </div>
          </div>

          <div className="hv-phone-stage">
            <div className="hv-halo" aria-hidden />
            <div ref={stageRef} className="hv-phone-tilt">
              <PhoneMockup />
            </div>
          </div>
        </div>

        <div className="vw-rise mt-16 lg:mt-20" style={rise(540)}>
          <div className="grid items-stretch gap-0 overflow-hidden rounded-2xl border border-[var(--hv-line)] md:grid-cols-[200px_minmax(0,1fr)]">
            <p className="hv-mono hv-ink-3 flex items-center border-b border-[var(--hv-line)] px-5 py-4 md:border-b-0 md:border-r">
              Trusted &amp; Recommended
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4">
              {trustBadges.map((b) => (
                <a key={b.alt} href={b.href} target="_blank" rel="noopener noreferrer" className="hv-trust-cell">
                  <img src={b.url} alt={b.alt} className="h-auto w-28 rounded-sm" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AnimatedDiscountModal isOpen={modalOpen} onClose={() => setModalOpen(false)} showDefaultTriggers={false} />
    </section>
  );
}
