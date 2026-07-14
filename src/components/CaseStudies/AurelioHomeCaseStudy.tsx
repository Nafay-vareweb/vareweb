'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AurelioHomeCaseStudy() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.querySelectorAll('.hero-anim'),
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
            <section ref={heroRef} className="relative pt-36 pb-16 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]">
              <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.06] rounded-full blur-[150px]" />
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <nav className="hero-anim flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4 opacity-0">
                  <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
                  <span>Web Design</span><span>/</span>
                  <span className="text-black dark:text-white">Aurelio Home</span>
                </nav>
                <div className="hero-anim mb-8 opacity-0">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                    <span className="w-2 h-2 rounded-full bg-vare-purple" />
                    <span className="text-vare-purple">Case Study · Web Design</span>
                  </span>
                </div>
                <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0 max-w-3xl">
                  A Dated Storefront Became{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Aurelio&apos;s Best Salesperson</span>
                </h1>
                <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-12 opacity-0 max-w-2xl">
                  Aurelio Home, a Dallas-based furniture and interior design brand, came to us with a five-year-old WordPress site that no longer matched the quality of their showroom - or their prices. Here&apos;s how we rebuilt it from the ground up.
                </p>
                <div className="hero-anim flex flex-wrap gap-8 sm:gap-12 pt-8 border-t border-gray-200 dark:border-white/[0.06] opacity-0">
                  <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Client</p><p className="text-black dark:text-white text-sm font-bold">Aurelio Home</p></div>
                  <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Industry</p><p className="text-black dark:text-white text-sm font-bold">Furniture &amp; Interior Design</p></div>
                  <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Services</p><p className="text-black dark:text-white text-sm font-bold">Web Design &amp; Development</p></div>
                  <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Timeline</p><p className="text-black dark:text-white text-sm font-bold">7 Weeks</p></div>
                  <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Platform</p><p className="text-black dark:text-white text-sm font-bold">Webflow + CMS</p></div>
                </div>
              </div>
            </section>

            {/* Interactive Browser Mockup - aureliohome.com */}
            <section className="pb-20 bg-white dark:bg-[#0a0e1a]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225]/80 overflow-hidden shadow-xl dark:shadow-none">
                  <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                    </div>
                    <div className="flex-1 mx-2 px-3 py-1 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/[0.06] rounded-md text-[10px] text-black/35 dark:text-white/25 font-mono text-center">aureliohome.com</div>
                  </div>
                  <div className="p-6 sm:p-10">
                    {/* Nav */}
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-amber-600/20" />
                        <div className="h-2 w-20 bg-black/8 dark:bg-white/10 rounded" />
                      </div>
                      <div className="hidden sm:flex items-center gap-4">
                        {['Collections', 'Rooms', 'Designers', 'About'].map(n => (
                          <span key={n} className="text-[9px] text-black/30 dark:text-white/20 font-medium">{n}</span>
                        ))}
                        <div className="px-3 py-1 rounded-full bg-amber-600/80 text-white text-[8px] font-bold">Book a Visit</div>
                      </div>
                    </div>
                    {/* Hero banner */}
                    <div className="rounded-xl bg-gradient-to-br from-amber-700/10 via-amber-600/5 to-orange-500/5 dark:from-amber-700/20 dark:via-amber-600/10 dark:to-orange-500/10 border border-gray-200 dark:border-white/[0.06] p-6 sm:p-8 mb-6 relative overflow-hidden">
                      <div className="max-w-sm">
                        <div className="h-2 w-16 bg-amber-600/40 rounded mb-4" />
                        <div className="h-3.5 bg-black/12 dark:bg-white/18 rounded w-full mb-2" />
                        <div className="h-3 bg-black/8 dark:bg-white/10 rounded w-4/5 mb-6" />
                        <div className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-amber-600 to-orange-600 text-white text-[10px] font-bold">Explore the Collection</div>
                      </div>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 w-32 h-24 rounded-lg bg-gradient-to-br from-amber-600/8 to-orange-500/5 dark:from-amber-600/15 dark:to-orange-500/10 border border-gray-200/50 dark:border-white/[0.04] hidden sm:block" />
                    </div>
                    {/* Product cards */}
                    <div className="grid grid-cols-3 gap-4">
                      {['Living Room', 'Bedroom', 'Dining'].map((room, n) => (
                        <div key={n} className="group rounded-xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] p-4 hover:border-amber-600/30 dark:hover:border-amber-600/20 transition-all cursor-pointer">
                          <div className="h-24 rounded-lg bg-gradient-to-br from-amber-600/8 via-orange-500/5 to-rose-500/3 dark:from-amber-600/15 dark:via-orange-500/8 dark:to-rose-500/5 mb-3 group-hover:from-amber-600/15 transition-all" />
                          <div className="text-[10px] font-bold text-black/60 dark:text-white/50 mb-1">{room}</div>
                          <div className="h-1.5 bg-black/6 dark:bg-white/8 rounded w-full mb-1" />
                          <div className="h-1.5 bg-black/3 dark:bg-white/5 rounded w-2/3" />
                        </div>
                      ))}
                    </div>
                    {/* Testimonial bar */}
                    <div className="mt-6 rounded-xl bg-gradient-to-r from-amber-600/5 to-orange-500/3 dark:from-amber-600/10 dark:to-orange-500/5 border border-gray-200 dark:border-white/[0.06] p-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-amber-600/20 flex-shrink-0" />
                      <div className="flex-1 space-y-1">
                        <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" />
                        <div className="h-1.5 bg-black/4 dark:bg-white/6 rounded w-3/4" />
                      </div>
                      <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <div key={s} className="w-2 h-2 rounded-full bg-amber-400/60" />)}</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* The Challenge */}
            <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-vare-purple text-sm font-black">01</span>
                  <span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">The Challenge</span>
                </div>
                <div className="space-y-6 text-[15px] leading-[1.85]">
                  <p className="text-black/60 dark:text-white/55">
                    Aurelio Home had built a loyal following through their physical showroom and word of mouth, but their existing website was actively working against the brand. It ran on an outdated WordPress theme with mismatched fonts, low-resolution product photography, and a checkout flow that - according to their own analytics - <strong className="text-black dark:text-white">73% of visitors abandoned before completing</strong>.
                  </p>
                  <p className="text-black/50 dark:text-white/45">
                    The brand itself had also quietly evolved. Aurelio&apos;s in-showroom experience had become warmer and more editorial, leaning into natural materials and soft, considered lighting. Their digital presence hadn&apos;t caught up. The gap between the showroom experience and the website experience was costing them credibility with exactly the higher-spending customers they were trying to attract.
                  </p>
                  <p className="text-black/50 dark:text-white/45">
                    Our brief was direct: <strong className="text-black dark:text-white">make the site feel as considered as the furniture</strong>, fix the technical issues quietly killing conversions, and give Aurelio a foundation they could build on for years, not months.
                  </p>
                </div>
              </div>
            </section>

            {/* The Brief vs. The Build */}
            <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                  <span className="text-vare-purple text-sm font-black">02</span>
                  <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">
                    The Brief vs. The Build<br />
                    <span className="text-black/60 dark:text-white/60">What Aurelio Asked For,</span>{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">and What We Delivered</span>
                  </h2>
                </div>

                {/* Two mockup cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                  {/* The Brief */}
                  <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 overflow-hidden">
                    <p className="text-[10px] font-bold text-black/40 dark:text-white/30 uppercase tracking-[0.15em] mb-5">The Brief</p>
                    <div className="space-y-2 mb-5">
                      <div className="h-3 bg-black/8 dark:bg-white/10 rounded w-2/3" />
                      <div className="h-2.5 bg-black/5 dark:bg-white/6 rounded w-full" />
                      <div className="h-2.5 bg-black/5 dark:bg-white/6 rounded w-4/5" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-20 rounded-xl bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06]" />
                      <div className="h-20 rounded-xl bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06]" />
                    </div>
                  </div>
                  {/* The Build */}
                  <div className="rounded-2xl border-2 border-vare-purple/30 dark:border-vare-purple/20 bg-white dark:bg-white/[0.02] p-6 overflow-hidden">
                    <p className="text-[10px] font-bold text-vare-purple uppercase tracking-[0.15em] mb-5">The Build - Vareweb</p>
                    <div className="space-y-2 mb-5">
                      <div className="h-2.5 bg-vare-purple/30 rounded w-1/3" />
                      <div className="h-3 bg-black/10 dark:bg-white/15 rounded w-full" />
                      <div className="h-2.5 bg-black/6 dark:bg-white/8 rounded w-4/5" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-20 rounded-xl bg-gradient-to-br from-vare-purple/10 to-vare-pink/5 dark:from-vare-purple/15 dark:to-vare-pink/10 border border-vare-purple/15 dark:border-vare-purple/20" />
                      <div className="h-20 rounded-xl bg-gradient-to-br from-vare-purple/8 to-vare-purple-light/5 dark:from-vare-purple/12 dark:to-vare-purple-light/8 border border-vare-purple/15 dark:border-vare-purple/20" />
                    </div>
                  </div>
                </div>

                {/* KPI targets */}
                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200 dark:border-white/[0.06]">
                  {[
                    { label: 'Conversion Rate Target', goal: 'Goal: 2.5%+', arrow: '→', value: '3.9%' },
                    { label: 'Page Load Target', goal: 'Goal: <2s', arrow: '→', value: '1.3s' },
                    { label: 'Cart Abandonment Target', goal: 'Goal: <55%', arrow: '→', value: '41%' },
                  ].map((kpi, i) => (
                    <div key={i} className="text-center">
                      <p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-2">{kpi.label}</p>
                      <p className="text-black/40 dark:text-white/30 text-xs">
                        {kpi.goal} <span className="mx-1">{kpi.arrow}</span>{' '}
                        <span className="text-vare-purple text-xl font-black">{kpi.value}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
            {/* The Solution */}
            <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-vare-purple text-sm font-black">03</span>
                  <span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">The Solution</span>
                </div>
                <div className="space-y-6 text-[15px] leading-[1.85]">
                  <p className="text-black/60 dark:text-white/55">
                    We started with the brand, not the build. Working from Aurelio&apos;s in-showroom materials and lighting, we developed a refined visual system - a warm, neutral palette, an editorial serif paired with a clean grotesk, and a photography direction that let the furniture breathe instead of competing with busy backgrounds.
                  </p>
                  <p className="text-black/50 dark:text-white/45">
                    The new site was built on Webflow with a structured CMS, so Aurelio&apos;s team could publish new collections and lookbook content themselves without filing a support ticket every time. Category pages were rebuilt around how customers actually browse - by room and by material - rather than the flat, alphabetical product list the old site used.
                  </p>
                  <p className="text-black/50 dark:text-white/45">
                    On the technical side, we rebuilt the checkout flow from scratch and compressed and lazy-loaded the entire product photography library. None of this is visible to a customer, but it&apos;s exactly why the new site loads in <strong className="text-vare-purple">under 1.5 seconds</strong> instead of nearly five.
                  </p>
                </div>

                {/* Stats row */}
                <div className="flex flex-wrap gap-10 mt-12 pt-8 border-t border-gray-200 dark:border-white/[0.06]">
                  {[
                    { value: '178%', label: 'Increase in conversion rate' },
                    { value: '71%', label: 'Reduction in page load time' },
                    { value: '+65%', label: 'Avg. time on site' },
                  ].map((stat, i) => (
                    <div key={i}>
                      <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{stat.value}</div>
                      <div className="text-black/30 dark:text-white/25 text-[10px] mt-1.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* A Closer Look */}
            <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                  <span className="text-vare-purple text-sm font-black">04</span>
                  <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">
                    A Closer Look<br />
                    <span className="text-black/60 dark:text-white/60">Designed Down to</span>{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">the Smallest Detail</span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
                  {/* Left - Category page mockup */}
                  <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 sm:p-8 overflow-hidden">
                    <div className="space-y-3 mb-6">
                      <div className="h-2 w-20 bg-vare-purple/30 rounded mx-auto" />
                      <div className="h-3.5 bg-black/10 dark:bg-white/15 rounded w-2/3 mx-auto" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="h-28 rounded-xl bg-gradient-to-br from-vare-purple/8 to-vare-pink/5 dark:from-vare-purple/15 dark:to-vare-pink/10 border border-gray-200 dark:border-white/[0.06]" />
                      <div className="h-28 rounded-xl bg-gradient-to-br from-vare-purple/6 to-vare-purple-light/4 dark:from-vare-purple/12 dark:to-vare-purple-light/8 border border-gray-200 dark:border-white/[0.06]" />
                    </div>
                    <p className="text-[10px] text-black/30 dark:text-white/25">Category page · browse by room</p>
                  </div>

                  {/* Right - Two stacked cards */}
                  <div className="space-y-6">
                    {/* Mobile product page */}
                    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-5 overflow-hidden">
                      <div className="flex justify-center mb-4">
                        <div className="w-20 rounded-xl overflow-hidden border border-gray-200 dark:border-white/[0.06]">
                          <div className="h-14 bg-gradient-to-br from-vare-purple/10 to-vare-pink/5 dark:from-vare-purple/15 dark:to-vare-pink/10" />
                          <div className="p-2 space-y-1">
                            <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" />
                            <div className="h-5 rounded bg-gradient-to-br from-vare-purple/8 to-vare-purple-light/5 dark:from-vare-purple/12 dark:to-vare-purple-light/8 border border-gray-200 dark:border-white/[0.06]" />
                          </div>
                        </div>
                      </div>
                      <p className="text-[10px] text-black/30 dark:text-white/25">Mobile product page</p>
                    </div>

                    {/* Checkout flow */}
                    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-5 overflow-hidden">
                      <div className="space-y-2 mb-4">
                        <div className="h-2.5 bg-black/10 dark:bg-white/12 rounded w-3/4" />
                        <div className="h-2 bg-black/5 dark:bg-white/6 rounded w-1/2" />
                      </div>
                      <div className="w-full py-2.5 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white text-[10px] font-bold text-center">Add to Cart</div>
                      <p className="text-[10px] text-black/30 dark:text-white/25 mt-3">Rebuilt checkout flow</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* How We Got There */}
            <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16">
                  <span className="text-vare-purple text-sm font-black">05</span>
                  <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">
                    How We Got There<br />
                    <span className="text-black/60 dark:text-white/60">A 7-Week</span>{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Path From Brief to Launch</span>
                  </h2>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { week: 'Week 1', title: 'Discovery & Brand Direction', desc: 'On-site visit to Aurelio\'s showroom, stakeholder interviews, and a competitive audit informed a new visual direction before any screens were designed.' },
                    { week: 'Weeks 2–3', title: 'UX Architecture & Wireframes', desc: 'Full sitemap restructure around how customers actually shop - by room and material - validated with Aurelio\'s sales team before moving to visual design.' },
                    { week: 'Weeks 3–5', title: 'Visual Design & Photography Direction', desc: 'High-fidelity designs for every page template, paired with art direction for a new product photography shoot.' },
                    { week: 'Weeks 5–6', title: 'Development & CMS Build', desc: 'Webflow build with a structured CMS, rebuilt checkout flow, and full performance optimization pass.' },
                    { week: 'Week 7', title: 'QA & Launch', desc: 'Cross-device QA, final stakeholder review, and a coordinated launch with zero downtime.' },
                  ].map((step, i) => (
                    <div key={i} className="grid grid-cols-[120px_1fr] sm:grid-cols-[150px_1fr] gap-6 py-8">
                      <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.15em] pt-1">{step.week}</div>
                      <div>
                        <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{step.title}</h3>
                        <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* The Results */}
            <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16">
                  <span className="text-vare-purple text-sm font-black">06</span>
                  <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">
                    The Results<br />
                    <span className="text-black/60 dark:text-white/60">Six Months</span>{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Post-Launch</span>
                  </h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {[
                    { value: '178%', label: 'Conversion Rate Increase' },
                    { value: '65%', label: 'Increase in Time on Site' },
                    { value: '71%', label: 'Faster Page Load Time' },
                    { value: '4.9/5', label: 'Avg. Customer Site Rating' },
                  ].map((s, i) => (
                    <div key={i} className="text-center">
                      <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.value}</div>
                      <div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Testimonial */}
            <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="text-vare-purple text-4xl mb-8">&ldquo;&rdquo;</div>
                <p className="text-black/80 dark:text-white/80 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium mb-10">
                  Vareweb understood that our website needed to feel like walking into the showroom. They didn&apos;t just redesign a website - they translated our brand into something that finally sells the way our furniture deserves to be sold.
                </p>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-sm font-bold">E</div>
                  <div className="text-left">
                    <p className="text-black dark:text-white font-bold text-sm">Elena Marchetti</p>
                    <p className="text-black/40 dark:text-white/40 text-xs">Founder &amp; Creative Director, Aurelio Home</p>
                  </div>
                </div>
              </div>
            </section>

            {/* More Case Studies */}
            <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/40 border-t border-gray-200 dark:border-white/[0.06]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4 mb-10">
                  <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
                  <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.25em]">More Case Studies</span>
                  <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Link href="/portfolio/healthcare-platform" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
                    <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
                    <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">Healthcare</span>
                    <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">CareSync Medical</h3>
                    <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-4">85K+ Users</div>
                    <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A HIPAA-aware patient portal redesign that grew active monthly patients past 85,000.</p>
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                      View Case Study <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                  <Link href="/portfolio/restaurant-chain-website" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
                    <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
                    <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">Hospitality</span>
                    <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Epicurean Group</h3>
                    <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-pink to-vare-purple-light leading-none mb-4">2× Reservations</div>
                    <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A multi-location hospitality brand site that doubled online reservations in one quarter.</p>
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-pink to-vare-purple-light text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-pink/30 transition-all duration-300">
                      View Case Study <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/50">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
                  <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                      <span className="w-2 h-2 rounded-full bg-vare-purple" />
                      <span className="text-vare-purple">Start Your Project</span>
                    </span>
                    <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                      Have a Brand That Deserves{' '}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">a Website Like This?</span>
                    </h2>
                    <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                      Get a free design consultation and see what a considered, conversion-focused redesign could do for your business.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                        Get a Free Consultation
                      </Link>
                      <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                        View More Case Studies
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
    </>
  );
}
