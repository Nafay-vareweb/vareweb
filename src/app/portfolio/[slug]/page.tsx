'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/Navigation';
import PageDecorations from '@/components/PageDecorations';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Zap,
  Target,
  Lightbulb,
  Award,
  Globe,
  Briefcase,
  Code2,
  Camera,
  Quote,
  Layers,
  Sparkles
} from 'lucide-react';
import { portfolioItems } from '../data';

gsap.registerPlugin(ScrollTrigger);

const chartData = [
  {v:'1.1K',n:1100,h:12},{v:'1.2K',n:1200,h:14},{v:'1.1K',n:1100,h:12},{v:'1.3K',n:1300,h:16},
  {v:'1.6K',n:1600,h:20},{v:'2.4K',n:2400,h:30},{v:'3.3K',n:3300,h:42},{v:'4.2K',n:4200,h:52},
  {v:'5.0K',n:5000,h:62},{v:'5.9K',n:5900,h:72,g:true},{v:'6.5K',n:6500,h:80,g:true},{v:'6.8K',n:6800,h:85,g:true},
];

function TrafficChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (!barsRef.current) return;
    const bars = barsRef.current.querySelectorAll<HTMLElement>('.chart-bar');
    const ctx = gsap.context(() => {
      gsap.fromTo(bars, { height: '0%' }, {
        height: (i: number) => `${chartData[i].h}%`,
        duration: 1.2,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: barsRef.current, start: 'top 85%', once: true },
        onStart: () => setAnimated(true),
      });
      gsap.fromTo(barsRef.current!.querySelectorAll('.chart-label'), { opacity: 0, y: 10 }, {
        opacity: 1, y: 0, duration: 0.5, stagger: 0.06, delay: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: barsRef.current, start: 'top 85%', once: true },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div ref={chartRef} className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6 sm:p-8">
      <div className="flex items-center justify-between mb-8">
        <p className="text-black/40 dark:text-white/40 text-sm">Organic Search Traffic — Trailing 12 Months</p>
        <span className="text-emerald-500 text-sm font-bold">↑ 312% YoY</span>
      </div>
      <div ref={barsRef} className="flex items-end gap-1.5 sm:gap-3 h-[220px] sm:h-[280px] relative">
        {chartData.map((bar,i) => (
          <div
            key={i}
            className="flex-1 flex flex-col items-center justify-end h-full relative group cursor-pointer"
            onMouseEnter={() => setHoveredBar(i)}
            onMouseLeave={() => setHoveredBar(null)}
          >
            {/* Tooltip */}
            {hoveredBar === i && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-20 px-3 py-1.5 rounded-lg bg-black dark:bg-white text-white dark:text-black text-[11px] font-bold whitespace-nowrap shadow-lg">
                {bar.n.toLocaleString()} visits
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-black dark:bg-white rotate-45" />
              </div>
            )}
            {/* Label */}
            <span className={`chart-label text-[8px] sm:text-[10px] font-bold mb-1.5 transition-colors duration-200 opacity-0 ${hoveredBar === i ? 'text-black dark:text-white' : 'text-black/30 dark:text-white/30'}`}>{bar.v}</span>
            {/* Bar */}
            <div
              className={`chart-bar w-full rounded-t-md transition-all duration-300 ${
                bar.g
                  ? 'bg-gradient-to-t from-vare-purple via-vare-purple-light to-cyan-400'
                  : 'bg-gray-300 dark:bg-white/[0.08]'
              } ${hoveredBar === i ? 'opacity-100 scale-x-110 shadow-lg shadow-vare-purple/20' : hoveredBar !== null ? 'opacity-60' : 'opacity-100'}`}
              style={{ height: animated ? undefined : '0%' }}
            />
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-4 border-t border-gray-200 dark:border-white/[0.06] pt-3">
        <span className="text-[10px] text-black/25 dark:text-white/20">Month 1</span>
        <span className="text-[10px] text-black/25 dark:text-white/20">Month 4</span>
        <span className="text-[10px] text-black/25 dark:text-white/20">Month 8</span>
        <span className="text-[10px] text-black/25 dark:text-white/20">Month 12</span>
      </div>
      <div className="flex items-center gap-6 mt-4">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-gray-300 dark:bg-white/[0.08]" /><span className="text-[10px] text-black/30 dark:text-white/25">Strategy &amp; technical phase</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-gradient-to-t from-vare-purple to-cyan-400" /><span className="text-[10px] text-black/30 dark:text-white/25">Compounding growth phase</span></div>
      </div>
    </div>
  );
}

export default function CaseStudyPage() {
  const params = useParams();
  const slug = params.slug as string;
  const project = portfolioItems.find((p) => p.slug === slug);

  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!project) return;

    const ctx = gsap.context(() => {
      // Hero Animation
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.querySelectorAll('.hero-anim'),
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
        );
      }

      // Content Sections Animation
      const sections = document.querySelectorAll('.content-section');
      sections.forEach((section) => {
        gsap.fromTo(
          section.querySelectorAll('.anim-item'),
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [project]);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navigation />
      <PageDecorations />
      <main className="min-h-screen bg-white dark:bg-[#0a0e1a] overflow-hidden">

        {/* ═══ Custom Case Study Hero (Aurelio / Pulse Fit) ═══ */}
        {slug === 'aurelio-home' ? (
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
                  Aurelio Home, a Dallas-based furniture and interior design brand, came to us with a five-year-old WordPress site that no longer matched the quality of their showroom — or their prices. Here&apos;s how we rebuilt it from the ground up.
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

            {/* Interactive Browser Mockup — aureliohome.com */}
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
          </>
        ) : slug !== 'pulse-fit' && slug !== 'solstice-dental' && slug !== 'ghl-automation-meridian-roofing' ? (
          /* ═══ Default Hero for all other case studies ═══ */
          <section ref={heroRef} className="relative pt-36 pb-16 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]">
            <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.06] rounded-full blur-[150px]" />
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="hero-anim flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4 opacity-0">
                <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
                <span>{project.categories[0]}</span><span>/</span>
                <span className="text-black dark:text-white">{project.title}</span>
              </nav>
              <div className="hero-anim mb-8 opacity-0">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-widest">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-vare-purple">Case Study · {project.categories[0]}</span>
                </span>
              </div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0 max-w-3xl">{project.title}</h1>
              <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-12 opacity-0 max-w-2xl">{project.challenge}</p>
              <div className="hero-anim flex flex-wrap gap-8 sm:gap-12 pt-8 border-t border-gray-200 dark:border-white/[0.06] opacity-0">
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Client</p><p className="text-black dark:text-white text-sm font-bold">{project.client}</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Industry</p><p className="text-black dark:text-white text-sm font-bold">{project.categories.join(' & ')}</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Services</p><p className="text-black dark:text-white text-sm font-bold">Design &amp; Development</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Platform</p><p className="text-black dark:text-white text-sm font-bold">{project.techStack.slice(0,2).join(' + ')}</p></div>
              </div>
            </div>
          </section>
        ) : null}

        {/* ═══ Aurelio Home — Custom Sections ═══ */}
        {slug === 'aurelio-home' && (
          <>
            {/* The Challenge */}
            <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-vare-purple text-sm font-black">01</span>
                  <span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">The Challenge</span>
                </div>
                <div className="space-y-6 text-[15px] leading-[1.85]">
                  <p className="text-black/60 dark:text-white/55">
                    Aurelio Home had built a loyal following through their physical showroom and word of mouth, but their existing website was actively working against the brand. It ran on an outdated WordPress theme with mismatched fonts, low-resolution product photography, and a checkout flow that — according to their own analytics — <strong className="text-black dark:text-white">73% of visitors abandoned before completing</strong>.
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
                    <p className="text-[10px] font-bold text-vare-purple uppercase tracking-[0.15em] mb-5">The Build — Vareweb</p>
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
                    We started with the brand, not the build. Working from Aurelio&apos;s in-showroom materials and lighting, we developed a refined visual system — a warm, neutral palette, an editorial serif paired with a clean grotesk, and a photography direction that let the furniture breathe instead of competing with busy backgrounds.
                  </p>
                  <p className="text-black/50 dark:text-white/45">
                    The new site was built on Webflow with a structured CMS, so Aurelio&apos;s team could publish new collections and lookbook content themselves without filing a support ticket every time. Category pages were rebuilt around how customers actually browse — by room and by material — rather than the flat, alphabetical product list the old site used.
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
                  {/* Left — Category page mockup */}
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

                  {/* Right — Two stacked cards */}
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
                    { week: 'Weeks 2–3', title: 'UX Architecture & Wireframes', desc: 'Full sitemap restructure around how customers actually shop — by room and material — validated with Aurelio\'s sales team before moving to visual design.' },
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
                  Vareweb understood that our website needed to feel like walking into the showroom. They didn&apos;t just redesign a website — they translated our brand into something that finally sells the way our furniture deserves to be sold.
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
        )}

        {/* ═══ Solstice Dental — Custom Case Study ═══ */}
        {slug === 'solstice-dental' && (<>
          {/* Hero */}
          <section ref={heroRef} className="relative pt-36 pb-16 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]">
            <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-cyan-500/[0.04] dark:bg-cyan-500/[0.06] rounded-full blur-[150px]" />
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="hero-anim flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4 opacity-0">
                <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
                <span>SEO</span><span>/</span>
                <span className="text-black dark:text-white">Solstice Dental</span>
              </nav>
              <div className="hero-anim mb-8 opacity-0">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-vare-purple">Case Study · SEO</span>
                </span>
              </div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0 max-w-3xl">
                From Page 3 to{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">#1, in Eight Months</span>
              </h1>
              <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-12 opacity-0 max-w-2xl">
                Solstice Dental had a strong practice and an invisible website. Here&apos;s the technical audit, content strategy, and link program that took their highest-value keywords from page three to the top of page one — and what it did to new patient bookings.
              </p>
              <div className="hero-anim flex flex-wrap gap-8 sm:gap-12 pt-8 border-t border-gray-200 dark:border-white/[0.06] opacity-0">
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Client</p><p className="text-black dark:text-white text-sm font-bold">Solstice Dental</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Industry</p><p className="text-black dark:text-white text-sm font-bold">Healthcare · Dental</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Services</p><p className="text-black dark:text-white text-sm font-bold">Technical SEO, Content, Link Building</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Timeline</p><p className="text-black dark:text-white text-sm font-bold">8 Months</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Market</p><p className="text-black dark:text-white text-sm font-bold">Dallas–Fort Worth, TX</p></div>
              </div>
            </div>
          </section>

          {/* Traffic Chart — Interactive */}
          <section className="pb-20 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <TrafficChart />
            </div>
          </section>

          {/* 01 The Challenge */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-8"><span className="text-vare-purple text-sm font-black">01</span><span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">The Challenge</span></div>
              <div className="space-y-6 text-[15px] leading-[1.85]">
                <p className="text-black/60 dark:text-white/55">Solstice Dental ranked on page three or worse for nearly every keyword that actually drives new patients — &ldquo;dentist near me,&rdquo; &ldquo;emergency dental Dallas,&rdquo; &ldquo;Invisalign Fort Worth.&rdquo; Their competitors weren&apos;t better dentists. <strong className="text-black dark:text-white">They just had better-built websites and far more authoritative backlink profiles.</strong></p>
                <p className="text-black/50 dark:text-white/45">A technical audit surfaced the real blocker fast: duplicate service pages cannibalizing each other in search results, no structured data, and a site architecture that buried their highest-intent pages three clicks deep. No amount of content was going to fix rankings until the foundation was rebuilt first.</p>
              </div>
            </div>
          </section>

          {/* 02 The Rankings */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12"><span className="text-vare-purple text-sm font-black">02</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">The Rankings<br /><span className="text-black/60 dark:text-white/60">Where They Started,</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Where They Landed</span></h2>
              </div>
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                {/* Desktop table header */}
                <div className="hidden sm:grid grid-cols-[1fr_80px_80px_110px] md:grid-cols-[1fr_100px_100px_140px] gap-0 px-4 sm:px-6 py-4 border-b border-gray-200 dark:border-white/[0.06]">
                  <span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">Keyword</span>
                  <span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest text-center">Before</span>
                  <span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest text-center">After</span>
                  <span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest text-center">Result</span>
                </div>
                {[
                  {kw:'Emergency Dentist Dallas',vol:'1,900 monthly searches',b:'#34',a:'#1',r:'+33'},
                  {kw:'Invisalign Fort Worth',vol:'880 monthly searches',b:'#41',a:'#2',r:'+39'},
                  {kw:'Dentist Near Me (Dallas geo)',vol:'3,200 monthly searches',b:'#28',a:'#3',r:'+25'},
                  {kw:'Cosmetic Dentist Dallas TX',vol:'1,400 monthly searches',b:'#22',a:'#1',r:'+21'},
                  {kw:'Pediatric Dentist Near Me',vol:'2,100 monthly searches',b:'#37',a:'#4',r:'+33'},
                ].map((row,i) => (
                  <div key={i} className="border-b border-gray-100 dark:border-white/[0.04] last:border-0">
                    {/* Desktop row */}
                    <div className="hidden sm:grid grid-cols-[1fr_80px_80px_110px] md:grid-cols-[1fr_100px_100px_140px] gap-0 px-4 sm:px-6 py-5 items-center">
                      <div><p className="text-black dark:text-white text-sm font-bold">{row.kw}</p><p className="text-black/30 dark:text-white/20 text-[11px] mt-0.5">{row.vol}</p></div>
                      <p className="text-black/40 dark:text-white/30 text-sm text-center">{row.b}</p>
                      <p className="text-vare-purple text-lg font-black text-center">{row.a}</p>
                      <div className="flex justify-center"><span className="inline-flex px-3 md:px-4 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold">{row.r}</span></div>
                    </div>
                    {/* Mobile card */}
                    <div className="sm:hidden px-5 py-4">
                      <p className="text-black dark:text-white text-sm font-bold mb-0.5">{row.kw}</p>
                      <p className="text-black/30 dark:text-white/20 text-[11px] mb-3">{row.vol}</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2"><span className="text-[9px] font-bold text-black/25 dark:text-white/20 uppercase tracking-wider">Before</span><span className="text-black/50 dark:text-white/40 text-sm font-bold">{row.b}</span></div>
                        <span className="text-black/15 dark:text-white/10">→</span>
                        <div className="flex items-center gap-2"><span className="text-[9px] font-bold text-black/25 dark:text-white/20 uppercase tracking-wider">After</span><span className="text-vare-purple text-lg font-black">{row.a}</span></div>
                        <span className="inline-flex px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold ml-auto">{row.r}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 03 The Strategy */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-8"><span className="text-vare-purple text-sm font-black">03</span><span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">The Strategy</span></div>
              <p className="text-black/60 dark:text-white/55 text-[15px] leading-[1.85] mb-12">Rankings this competitive don&apos;t move from content volume alone. We built a topical authority map across every service Solstice offers, fixed the technical issues actively suppressing their existing pages, and ran a disciplined link-building program targeting genuine dental and local authority sites — not link farms that put the domain at risk.</p>
              <div className="flex flex-wrap gap-10 mb-14">
                {[{v:'47',l:'Keywords ranking page 1'},{v:'89',l:'Referring domains acquired'},{v:'312%',l:'Organic traffic growth'}].map((s,i)=>(
                  <div key={i}><div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {n:'01 / Technical',t:'Fixed the Foundation First',d:'Resolved keyword cannibalization across 14 service pages, implemented schema markup for every location and service, and cut average page load time from 4.1s to 1.4s.'},
                  {n:'02 / Content',t:'Built Topical Authority',d:'Restructured site architecture around topic clusters — general, cosmetic, pediatric, emergency — so Google could understand Solstice as a genuine authority on each, not a single flat page per service.'},
                  {n:'03 / Authority',t:'Earned Real Backlinks',d:'A targeted outreach program to dental associations, local Dallas publications, and healthcare directories — building the kind of link profile competitors couldn\'t easily replicate.'},
                ].map((c,i) => (
                  <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                    <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3 block">{c.n}</span>
                    <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">{c.t}</h3>
                    <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{c.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 04 How We Got There */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-16"><span className="text-vare-purple text-sm font-black">04</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">How We Got There<br /><span className="text-black/60 dark:text-white/60">An 8-Month</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Path to Page One</span></h2>
              </div>
              <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                {[
                  {w:'Month 1',t:'Technical & Competitive Audit',d:'Full-site crawl, keyword cannibalization mapping, and a competitor gap analysis against the top 5 ranking practices in the Dallas–Fort Worth market.'},
                  {w:'Months 2–3',t:'Technical Fixes & Site Restructure',d:'301 redirect mapping to resolve cannibalization, schema implementation, and a full site architecture rebuild around topic clusters.'},
                  {w:'Months 3–6',t:'Content Production & Internal Linking',d:'Service and location pages rewritten around real search intent, supported by a continuous internal linking pass connecting every cluster.'},
                  {w:'Months 4–8',t:'Link Building & Authority Growth',d:'Ongoing outreach campaign building 89 referring domains from genuinely relevant dental, healthcare, and local Dallas sources.'},
                  {w:'Month 8',t:'Compounding Results',d:'Rankings and traffic entered a compounding growth phase, climbing faster per month than the technical and content phases alone predicted.'},
                ].map((s,i)=>(
                  <div key={i} className="grid grid-cols-[120px_1fr] sm:grid-cols-[150px_1fr] gap-6 py-8">
                    <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.15em] pt-1">{s.w}</div>
                    <div><h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{s.t}</h3><p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{s.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 05 The Results */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-16"><span className="text-vare-purple text-sm font-black">05</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">The Results<br /><span className="text-black/60 dark:text-white/60">Eight Months</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">In</span></h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[{v:'312%',l:'Organic Traffic Growth'},{v:'47',l:'Page 1 Keyword Rankings'},{v:'+185%',l:'New Patient Inquiries'},{v:'89',l:'Referring Domains Earned'}].map((s,i)=>(
                  <div key={i} className="text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.l}</div></div>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonial */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="text-vare-purple text-4xl mb-8">&ldquo;&rdquo;</div>
              <p className="text-black/80 dark:text-white/80 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium mb-10">We&apos;d spent years assuming patients just weren&apos;t searching for dentists in our area. The truth was they were searching constantly — they just couldn&apos;t find us. Vareweb didn&apos;t just fix our rankings, they fixed a blind spot in how we understood our own business.</p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-sm font-bold">P</div>
                <div className="text-left"><p className="text-black dark:text-white font-bold text-sm">Dr. Priya Nair</p><p className="text-black/40 dark:text-white/40 text-xs">Owner, Solstice Dental</p></div>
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
                <Link href="/portfolio/pulse-fit" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
                  <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
                  <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">Mobile App</span>
                  <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Pulse Fit</h3>
                  <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-4">120K Downloads</div>
                  <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A mobile app built from scratch that reached 120,000 downloads and a 4.8-star rating in six months.</p>
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                    View Case Study <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link href="/portfolio/aurelio-home" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
                  <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
                  <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">Web Design</span>
                  <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Aurelio Home</h3>
                  <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-pink to-vare-purple-light leading-none mb-4">+178% Conversions</div>
                  <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A web design overhaul that lifted conversion rate by 178% for a luxury furniture and interior design brand.</p>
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
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Ranking</span></span>
                  <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">Ready to Find Out{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Where You&apos;re Losing Search Traffic?</span></h2>
                  <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">Get a free SEO audit and see exactly which keywords, pages, and technical issues are costing you rankings — and revenue.</p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free SEO Audit</Link>
                    <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">View More Case Studies</Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>)}

        {/* ═══ Pulse Fit — Custom Case Study ═══ */}
        {slug === 'pulse-fit' && (<>
          {/* Hero */}
          <section ref={heroRef} className="relative pt-36 pb-16 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]">
            <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-blue-500/[0.04] dark:bg-blue-500/[0.06] rounded-full blur-[150px]" />
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="hero-anim flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4 opacity-0">
                <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
                <span>Mobile App</span><span>/</span>
                <span className="text-black dark:text-white">Pulse Fit</span>
              </nav>
              <div className="hero-anim mb-8 opacity-0">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-vare-purple">Case Study · Mobile App Development</span>
                </span>
              </div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0 max-w-3xl">
                From a Sketch on a Napkin to{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">120,000 Downloads</span>
              </h1>
              <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-12 opacity-0 max-w-2xl">
                Pulse Fit came to us with a business plan and a vision for a smarter way to track strength training — but no app, no backend, and no existing user base. Here&apos;s how we built it from a blank screen to a top-rated fitness app.
              </p>
              <div className="hero-anim flex flex-wrap gap-8 sm:gap-12 pt-8 border-t border-gray-200 dark:border-white/[0.06] opacity-0">
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Client</p><p className="text-black dark:text-white text-sm font-bold">Pulse Fit</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Industry</p><p className="text-black dark:text-white text-sm font-bold">Fitness &amp; Wellness</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Services</p><p className="text-black dark:text-white text-sm font-bold">Mobile App Development</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Timeline</p><p className="text-black dark:text-white text-sm font-bold">16 Weeks</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Platform</p><p className="text-black dark:text-white text-sm font-bold">iOS + Android, React Native</p></div>
              </div>
            </div>
          </section>

          {/* App Mockup — 3 phones */}
          <section className="pb-20 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative flex items-end justify-center gap-4 sm:gap-6">
                <div className="absolute -left-10 top-4 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#0d1225] shadow-md text-[10px]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /><span className="text-black dark:text-white font-bold">4.8★ on App Store</span>
                </div>
                {/* Side phone — Progress */}
                <div className="hidden sm:block w-[160px] h-[300px] rounded-[2rem] border-2 border-gray-300 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225] overflow-hidden shadow-lg opacity-70">
                  <div className="flex items-center justify-between px-4 pt-2 pb-1"><span className="text-[7px] text-black/30 dark:text-white/25">9:41</span><span className="text-[7px] text-black/25 dark:text-white/20">••• 100%</span></div>
                  <div className="px-3 pt-3 pb-4 space-y-2">
                    <div className="flex items-center justify-between"><span className="text-black dark:text-white text-[11px] font-black">Progress</span><div className="w-5 h-5 rounded-full bg-blue-500" /></div>
                    {[1,2,3].map(n => <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2 flex items-center gap-2"><div className="w-5 h-5 rounded bg-vare-purple/15" /><div className="flex-1 space-y-1"><div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" /><div className="h-1 bg-black/4 dark:bg-white/6 rounded w-2/3" /></div></div>)}
                    <div className="flex gap-1.5 pt-2">{[1,2,3,4].map(n => <div key={n} className={`w-4 h-4 rounded ${n===2 ? 'bg-blue-500' : 'bg-gray-200 dark:bg-white/[0.06]'}`} />)}</div>
                  </div>
                </div>
                {/* Center phone — Today's Workout */}
                <div className="w-[200px]  sm:w-[220px] h-[400px] rounded-[2.5rem] border-[3px] border-gray-300 dark:border-white/[0.1] bg-gray-50 dark:bg-[#0d1225] overflow-hidden shadow-2xl z-10">
                  <div className="relative flex items-center justify-between px-5 pt-2.5 pb-1"><span className="text-[8px] text-black/30 dark:text-white/25">9:41</span><div className="absolute left-1/2 -translate-x-1/2 top-1 w-20 h-[18px] bg-black dark:bg-white/10 rounded-full" /><span className="text-[8px] text-black/25 dark:text-white/20">••• 100%</span></div>
                  <div className="px-4 pt-4 pb-5 space-y-3">
                    <div className="flex items-center justify-between"><span className="text-black dark:text-white text-sm font-black">Today&apos;s Workout</span><div className="w-6 h-6 rounded-full bg-blue-500" /></div>
                    <div className="grid grid-cols-3 gap-2">{[{v:'42',l:'MIN'},{v:'310',l:'CAL'},{v:'6/6',l:'SETS'}].map((s,i) => <div key={i} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2 text-center"><div className="text-sm font-black text-vare-purple">{s.v}</div><div className="text-[6px] text-black/25 dark:text-white/20">{s.l}</div></div>)}</div>
                    {[1,2].map(n => <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2.5 flex items-center gap-2"><div className="w-5 h-5 rounded bg-vare-purple/15" /><div className="flex-1 space-y-1"><div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" /><div className="h-1 bg-black/4 dark:bg-white/6 rounded w-2/3" /></div></div>)}
                    <div className="flex gap-2 pt-1">{[1,2,3,4].map(n => <div key={n} className={`w-5 h-5 rounded-md ${n===1 ? 'bg-blue-500' : 'bg-gray-200 dark:bg-white/[0.06]'}`} />)}</div>
                  </div>
                </div>
                {/* Side phone — Community */}
                <div className="hidden sm:block w-[160px] h-[300px] rounded-[2rem] border-2 border-gray-300 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225] overflow-hidden shadow-lg opacity-70">
                  <div className="flex items-center justify-between px-4 pt-2 pb-1"><span className="text-[7px] text-black/30 dark:text-white/25">9:41</span><span className="text-[7px] text-black/25 dark:text-white/20">••• 100%</span></div>
                  <div className="px-3 pt-3 pb-4 space-y-2">
                    <div className="flex items-center justify-between"><span className="text-black dark:text-white text-[11px] font-black">Community</span><div className="w-5 h-5 rounded-full bg-emerald-500" /></div>
                    {[1,2,3].map(n => <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2 flex items-center gap-2"><div className="w-5 h-5 rounded bg-vare-purple/15" /><div className="flex-1 space-y-1"><div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" /><div className="h-1 bg-black/4 dark:bg-white/6 rounded w-2/3" /></div></div>)}
                    <div className="flex gap-1.5 pt-2">{[1,2,3,4].map(n => <div key={n} className={`w-4 h-4 rounded ${n===3 ? 'bg-blue-500' : 'bg-gray-200 dark:bg-white/[0.06]'}`} />)}</div>
                  </div>
                </div>
                <div className="absolute -right-10 bottom-4 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#0d1225] shadow-md text-[10px]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-black dark:text-white font-bold">120K+ downloads</span>
                </div>
              </div>
            </div>
          </section>

          {/* 01 The Challenge */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-8"><span className="text-vare-purple text-sm font-black">01</span><span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">The Challenge</span></div>
              <div className="space-y-6 text-[15px] leading-[1.85]">
                <p className="text-black/60 dark:text-white/55">Pulse Fit&apos;s founders had spent a year coaching strength training clients in person before deciding to build an app — but they were starting from genuinely nothing. No backend, no designs, no existing codebase, and no in-house technical team to build one. What they did have was a clear, well-validated idea: most fitness apps either oversimplify strength training into generic templates, or overwhelm beginners with spreadsheet-style logging that nobody actually keeps up with.</p>
                <p className="text-black/50 dark:text-white/45">The brief wasn&apos;t to copy an existing app&apos;s UI. It was to design a logging experience fast enough to use mid-set at the gym, smart enough to auto-suggest weight progression based on past performance, and social enough that users would actually want to share their progress — without it feeling like a vanity-metrics treadmill.</p>
                <p className="text-black/50 dark:text-white/45">And because this was a brand-new product with no existing users, <strong className="text-black dark:text-white">everything had to be validated through real user testing before a single line of production code was written</strong> — there was no existing app to learn from, and no room to guess wrong on the core workout-logging flow.</p>
              </div>
            </div>
          </section>

          {/* 02 Brief vs Build */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12"><span className="text-vare-purple text-sm font-black">02</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">The Brief vs. The Build<br /><span className="text-black/60 dark:text-white/60">What Pulse Fit Needed,</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">and What We Shipped</span></h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {/* THE BRIEF card */}
                <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200 dark:border-white/[0.06]">
                    <p className="text-[10px] font-bold text-black/40 dark:text-white/30 uppercase tracking-[0.15em]">The Brief</p>
                  </div>
                  <div className="px-6 py-8 flex justify-center">
                    <div className="w-[180px] h-[300px]">
                      <div className="rounded-[1.25rem] border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden">
                        <div className="relative flex items-center justify-between px-4 pt-2 pb-1">
                          <span className="text-[7px] font-medium text-black/30 dark:text-white/25">9:41</span>
                          <div className="absolute left-1/2 -translate-x-1/2 top-1 w-16 h-[14px] bg-black dark:bg-white/10 rounded-full" />
                          <span className="text-[7px] text-black/20 dark:text-white/15">•••</span>
                        </div>
                        <div className="px-4 pt-3 pb-5">
                          <p className="text-[11px] text-black dark:text-white font-black mb-4">Log Workout</p>
                          {[1,2,3].map(n => (
                            <div key={n} className="rounded-lg bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-3 mb-2.5">
                              <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-3/4 mb-1" />
                              <div className="h-1 bg-black/5 dark:bg-white/6 rounded w-1/2" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* THE BUILD — Vareweb card */}
                <div className="rounded-2xl border-2 border-vare-purple/30 dark:border-vare-purple/20 bg-white dark:bg-white/[0.02] overflow-hidden">
                  <div className="px-6 py-4 border-b border-vare-purple/15 dark:border-vare-purple/10 bg-gradient-to-r from-vare-purple/5 to-transparent dark:from-vare-purple/10">
                    <p className="text-[10px] font-bold text-vare-purple uppercase tracking-[0.15em]">The Build — Vareweb</p>
                  </div>
                  <div className="px-6 py-8 flex justify-center">
                    <div className="w-[180px]">
                      <div className="rounded-[1.25rem] border border-vare-purple/15 dark:border-vare-purple/20 bg-gray-50 dark:bg-white/[0.03] overflow-hidden">
                        <div className="relative flex items-center justify-between px-4 pt-2 pb-1">
                          <span className="text-[7px] font-medium text-black/30 dark:text-white/25">9:41</span>
                          <div className="absolute left-1/2 -translate-x-1/2 top-1 w-16 h-[14px] bg-black dark:bg-white/10 rounded-full" />
                          <span className="text-[7px] text-black/20 dark:text-white/15">•••</span>
                        </div>
                        <div className="px-4 pt-3 pb-5">
                          <div className="flex items-center justify-between mb-4">
                            <p className="text-[11px] text-black dark:text-white font-black">Log Workout</p>
                            <div className="w-5 h-5 rounded-full bg-blue-500" />
                          </div>
                          <div className="rounded-lg bg-vare-purple/10 border border-vare-purple/20 p-3 text-center mb-3">
                            <span className="text-vare-purple text-sm font-black">+5lb</span>
                            <div className="text-[7px] text-black/25 dark:text-white/20 mt-0.5 uppercase tracking-wider">Suggested</div>
                          </div>
                          {[1,2].map(n => (
                            <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-3 mb-2.5 flex items-center gap-2.5">
                              <div className="w-5 h-5 rounded bg-vare-purple/15 flex-shrink-0" />
                              <div className="flex-1 space-y-1">
                                <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" />
                                <div className="h-1 bg-black/5 dark:bg-white/6 rounded w-2/3" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200 dark:border-white/[0.06]">
                {[{l:'Onboarding Completion Goal',g:'Goal: 60%+',v:'78%'},{l:'Day-30 Retention Goal',g:'Goal: 25%+',v:'41%'},{l:'App Store Rating Goal',g:'Goal: 4.3+',v:'4.8★'}].map((k,i)=>(
                  <div key={i} className="text-center"><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-2">{k.l}</p><p className="text-black/40 dark:text-white/30 text-xs">{k.g} <span className="mx-1">→</span> <span className="text-vare-purple text-xl font-black">{k.v}</span></p></div>
                ))}
              </div>
            </div>
          </section>

          {/* 03 The Solution */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-8"><span className="text-vare-purple text-sm font-black">03</span><span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">The Solution</span></div>
              <div className="space-y-6 text-[15px] leading-[1.85]">
                <p className="text-black/60 dark:text-white/55">We started with clickable prototypes, not code — testing the core logging flow with real lifters before committing to a single screen of production work. The breakthrough came from a small detail: auto-suggesting the next set&apos;s weight based on the user&apos;s last few sessions, so logging a set became a single tap instead of typing in numbers between reps.</p>
                <p className="text-black/50 dark:text-white/45">We built Pulse Fit in React Native, sharing one codebase across iOS and Android while still hitting native performance on the screens that mattered most — the live workout logger needed to feel instant, with zero input lag between sets. The backend was built on Firebase, giving Pulse Fit real-time sync across devices and a foundation that scaled cleanly as the user base grew from zero.</p>
                <p className="text-black/50 dark:text-white/45">Social features — progress sharing, friend leaderboards, community challenges — were deliberately built as an opt-in layer rather than a core requirement, so the app stayed usable for people who just wanted a fast, smart logging tool and nothing else.</p>
              </div>
              <div className="flex flex-wrap gap-10 mt-12 pt-8 border-t border-gray-200 dark:border-white/[0.06]">
                {[{v:'120K+',l:'Downloads in 6 months'},{v:'4.8★',l:'Average App Store rating'},{v:'41%',l:'Day-30 user retention'}].map((s,i)=>(
                  <div key={i}><div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
          </section>

          {/* 04 A Closer Look */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12"><span className="text-vare-purple text-sm font-black">04</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">A Closer Look<br /><span className="text-black/60 dark:text-white/60">Built for the Gym Floor,</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Not Just the App Store Screenshot</span></h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6">
                {/* Left — Bench Press phone */}
                <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                  <div className="px-6 sm:px-10 py-8 sm:py-10 flex justify-center">
                    <div className="w-[200px] h-[400px]">
                      <div className="rounded-[2rem] border-[3px] border-gray-300 dark:border-white/[0.1] bg-gray-50 dark:bg-[#0d1225] overflow-hidden shadow-lg">
                        <div className="relative flex items-center justify-between px-5 pt-2.5 pb-1">
                          <span className="text-[7px] font-medium text-black/30 dark:text-white/25">9:41</span>
                          <div className="absolute left-1/2 -translate-x-1/2 top-1 w-20 h-[18px] bg-black dark:bg-white/10 rounded-full" />
                          <span className="text-[7px] text-black/20 dark:text-white/15">••• 100%</span>
                        </div>
                        <div className="px-4 pt-3 pb-5">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-black dark:text-white text-[12px] font-black">Bench Press</span>
                            <div className="w-5 h-5 rounded-full bg-blue-500" />
                          </div>
                          <div className="grid grid-cols-3 gap-2 mb-4">
                            {[{v:'185',l:'LBS'},{v:'5',l:'REPS'},{v:'+5',l:'VS LAST'}].map((s,i)=>(
                              <div key={i} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2.5 text-center">
                                <div className="text-sm font-black text-vare-purple leading-none">{s.v}</div>
                                <div className="text-[6px] text-black/25 dark:text-white/20 mt-1 uppercase">{s.l}</div>
                              </div>
                            ))}
                          </div>
                          {[1,2].map(n=>(
                            <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-3 mb-2.5 flex items-center gap-2.5">
                              <div className="w-5 h-5 rounded bg-vare-purple/15 flex-shrink-0" />
                              <div className="flex-1 space-y-1">
                                <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" />
                                <div className="h-1 bg-black/5 dark:bg-white/6 rounded w-2/3" />
                              </div>
                            </div>
                          ))}
                          <div className="flex gap-2 pt-3">
                            {[1,2,3,4].map(n=><div key={n} className={`w-5 h-5 rounded-md ${n===1?'bg-blue-500':'bg-gray-200 dark:bg-white/[0.06]'}`} />)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-6 pb-5 -mt-2">
                    <p className="text-[11px] text-black/30 dark:text-white/25">Live workout logger — one-tap set entry</p>
                  </div>
                </div>
                {/* Right — Progress + Friends */}
                <div className="space-y-6">
                  <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                    <div className="px-5 py-6 flex justify-center">
                      <div className="w-full max-w-[160px]">
                        <div className="rounded-[1.25rem] border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden">
                          <div className="relative flex items-center justify-between px-4 pt-2 pb-1">
                            <span className="text-[7px] font-medium text-black/30 dark:text-white/25">9:41</span>
                            <div className="absolute left-1/2 -translate-x-1/2 top-0.5 w-14 h-[12px] bg-black dark:bg-white/10 rounded-full" />
                            <span className="text-[6px] text-black/20 dark:text-white/15">•••</span>
                          </div>
                          <div className="px-3.5 pt-2 pb-4">
                            <p className="text-black dark:text-white text-[11px] font-black mb-3">Progress</p>
                            {[1,2].map(n=>(
                              <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2.5 mb-2 flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-vare-purple/15 flex-shrink-0" />
                                <div className="flex-1 space-y-1">
                                  <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" />
                                  <div className="h-1 bg-black/5 dark:bg-white/6 rounded w-2/3" />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="px-5 pb-4 -mt-1">
                      <p className="text-[11px] text-black/30 dark:text-white/25">Progress &amp; strength trend charts</p>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                    <div className="px-5 py-6 flex justify-center">
                      <div className="w-full max-w-[160px]">
                        <div className="rounded-[1.25rem] border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden">
                          <div className="relative flex items-center justify-between px-4 pt-2 pb-1">
                            <span className="text-[7px] font-medium text-black/30 dark:text-white/25">9:41</span>
                            <div className="absolute left-1/2 -translate-x-1/2 top-0.5 w-14 h-[12px] bg-black dark:bg-white/10 rounded-full" />
                            <span className="text-[6px] text-black/20 dark:text-white/15">•••</span>
                          </div>
                          <div className="px-3.5 pt-2 pb-4">
                            <p className="text-vare-pink text-[11px] font-black mb-3">Friends</p>
                            {[1,2].map(n=>(
                              <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2.5 mb-2 flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-vare-purple/15 flex-shrink-0" />
                                <div className="flex-1 space-y-1">
                                  <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" />
                                  <div className="h-1 bg-black/5 dark:bg-white/6 rounded w-2/3" />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="px-5 pb-4 -mt-1">
                      <p className="text-[11px] text-black/30 dark:text-white/25">Opt-in friend leaderboard</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 05 How We Got There */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-16"><span className="text-vare-purple text-sm font-black">05</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">How We Got There<br /><span className="text-black/60 dark:text-white/60">A 16-Week</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Path From Idea to App Store</span></h2>
              </div>
              <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                {[
                  {w:'Weeks 1–2',t:'Discovery & Product Strategy',d:'Founder workshops, competitor teardown, and technical feasibility scoping landed on React Native as the right platform call for budget and timeline.'},
                  {w:'Weeks 3–5',t:'Prototyping & User Testing',d:'Clickable prototypes tested with real gym-goers, refining the core logging flow three times before any production code was written.'},
                  {w:'Weeks 5–8',t:'UI Design & Design System',d:'A full design system built for both platforms, with the live workout logger getting disproportionate design attention since it\'s used most.'},
                  {w:'Weeks 8–14',t:'Development & Backend Build',d:'React Native build alongside a Firebase backend, with weekly TestFlight and Play Console beta builds for founder and early-tester feedback.'},
                  {w:'Weeks 14–16',t:'QA, Submission & Launch',d:'Device testing across a wide range of iOS and Android hardware, App Store and Play Store submission, and a coordinated public launch.'},
                ].map((s,i)=>(
                  <div key={i} className="grid grid-cols-[120px_1fr] sm:grid-cols-[150px_1fr] gap-6 py-8">
                    <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.15em] pt-1">{s.w}</div>
                    <div><h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{s.t}</h3><p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{s.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 06 The Results */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-16"><span className="text-vare-purple text-sm font-black">06</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">The Results<br /><span className="text-black/60 dark:text-white/60">Six Months</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Post-Launch</span></h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[{v:'120K+',l:'Total Downloads'},{v:'4.8★',l:'App Store Rating'},{v:'41%',l:'Day-30 Retention'},{v:'99.8%',l:'Crash-Free Sessions'}].map((s,i)=>(
                  <div key={i} className="text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.l}</div></div>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonial */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="text-vare-purple text-4xl mb-8">&ldquo;&rdquo;</div>
              <p className="text-black/80 dark:text-white/80 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium mb-10">We came to Vareweb with a notebook full of ideas and no app at all. Six months later we had something that felt genuinely better than the apps we used to recommend to our own clients.</p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-sm font-bold">M</div>
                <div className="text-left"><p className="text-black dark:text-white font-bold text-sm">Marcus Webb</p><p className="text-black/40 dark:text-white/40 text-xs">Co-Founder, Pulse Fit</p></div>
              </div>
            </div>
          </section>

          {/* Prev/Next */}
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
                  <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A HIPAA-aware patient portal app that grew active monthly patients past 85,000.</p>
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                    View Case Study <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link href="/portfolio/aurelio-home" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
                  <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
                  <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">Web Design</span>
                  <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Aurelio Home</h3>
                  <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-pink to-vare-purple-light leading-none mb-4">+178% Conversions</div>
                  <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A web design overhaul that lifted conversion rate by 178% for a luxury furniture and interior design brand.</p>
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
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Your Project</span></span>
                  <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">Have an App Idea{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Worth Building Properly?</span></h2>
                  <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">Get a free app consultation and find out what your product would actually take to build — platform, timeline, and a realistic budget.</p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free App Consultation</Link>
                    <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">View More Case Studies</Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>)}

        {/* ═══ GHL Automation — Meridian Roofing — Custom Case Study ═══ */}
        {slug === 'ghl-automation-meridian-roofing' && (<>
          {/* Hero */}
          <section ref={heroRef} className="relative pt-36 pb-16 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]">
            <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-vare-purple/[0.05] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="hero-anim flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4 opacity-0">
                <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
                <span>GHL Automation</span><span>/</span>
                <span className="text-black dark:text-white">Meridian Roofing</span>
              </nav>
              <div className="hero-anim mb-8 opacity-0">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-vare-purple">GHL Automation Case Study</span>
                </span>
              </div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0 max-w-3xl">
                From Missed Calls to a{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Fully Automated Lead Machine</span>
              </h1>
              <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-12 opacity-0 max-w-2xl">
                Meridian Roofing was paying to generate leads and losing them before anyone picked up the phone. Here&apos;s how we built a GHL automation system that responds to every lead in under a minute — and what it did to their monthly close rate.
              </p>
              <div className="hero-anim flex flex-wrap gap-8 sm:gap-12 pt-8 border-t border-gray-200 dark:border-white/[0.06] opacity-0">
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Client</p><p className="text-black dark:text-white text-sm font-bold">Meridian Roofing</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Industry</p><p className="text-black dark:text-white text-sm font-bold">Home Services / Roofing</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Location</p><p className="text-black dark:text-white text-sm font-bold">Dallas–Fort Worth, TX</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Timeline</p><p className="text-black dark:text-white text-sm font-bold">6 Weeks to Go-Live</p></div>
                <div>
                  <p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Services</p>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {['GHL Setup','CRM Pipeline','Automation','Funnel Build','Reputation'].map(s=>(
                      <span key={s} className="px-2 py-0.5 rounded-full bg-vare-purple/8 dark:bg-vare-purple/15 text-vare-purple text-[10px] font-bold border border-vare-purple/15 dark:border-vare-purple/25">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Bar */}
          <section className="py-14 bg-white dark:bg-[#0a0e1a] border-b border-gray-100 dark:border-white/[0.04]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  {v:'312%',l:'More booked appointments',sub:'in 90 days'},
                  {v:'47s',l:'Average lead response time',sub:'vs. 4–6 hour industry avg'},
                  {v:'$284K',l:'Revenue tracked through',sub:'GHL pipelines'},
                  {v:'89',l:'New Google reviews',sub:'in 6 months'},
                ].map((s,i)=>(
                  <div key={i} className="text-center">
                    <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-1">{s.v}</div>
                    <div className="text-black dark:text-white text-[11px] font-bold mb-0.5">{s.l}</div>
                    <div className="text-black/35 dark:text-white/30 text-[10px]">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 01 The Problem */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered header */}
              <div className="text-center mb-14">
                <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-5">The Problem</p>
                <h2 className="text-3xl md:text-[2.6rem] font-black text-black dark:text-white leading-[1.15] mb-5">
                  Good Leads Were Dying Before<br />Anyone Called Them Back
                </h2>
                <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mx-auto">
                  Meridian had real inbound volume — Google Ads running, calls coming in, form fills happening. The problem was everything that happened after that.
                </p>
              </div>

              {/* Three cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    label: 'PROBLEM 01',
                    title: 'Leads Went Cold Before a Human Replied',
                    desc: 'The average response time to a new inbound lead was 4 hours and 20 minutes. By then, the homeowner had already called two other roofers. Speed-to-lead is everything in home services — and they were losing every race.',
                    quote: '"We\'d get 15 form fills on a Monday morning and by the time we called them back, half had already booked someone else."',
                    isQuote: true,
                  },
                  {
                    label: 'PROBLEM 02',
                    title: 'No Follow-Up System Beyond One Phone Call',
                    desc: 'If the first call went unanswered, the lead was essentially dead. No SMS follow-up, no email nurture, no reminder to the sales rep. The entire follow-up process relied on individual reps remembering to try again — which they didn\'t.',
                    quote: 'Data showed 68% of booked jobs required 3+ touchpoints before the customer committed. They were doing one.',
                    isQuote: false,
                  },
                  {
                    label: 'PROBLEM 03',
                    title: 'Zero Pipeline Visibility or Revenue Forecasting',
                    desc: 'There was no CRM. Leads lived in Gmail, sticky notes, and a shared spreadsheet that was 3 weeks out of date. The owner had no idea how many active leads were in play, where they were stuck, or what the next month\'s revenue looked like.',
                    quote: '12 Google reviews after 4 years in business — reputation was invisible to anyone searching online.',
                    isQuote: false,
                  },
                ].map((card, i) => (
                  <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                    <div className="h-[3px] w-full bg-gradient-to-r from-vare-purple to-vare-pink flex-shrink-0" />
                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-vare-purple mb-4">{card.label}</p>
                      <h3 className="text-black dark:text-white font-bold text-[15px] leading-[1.45] mb-4">{card.title}</h3>
                      <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.72] mb-5 flex-1">{card.desc}</p>
                      {/* Quote / stat box */}
                      <div className="rounded-xl bg-gray-100 dark:bg-black/20 border border-gray-200 dark:border-white/[0.06] px-4 py-3.5">
                        <p className={`text-[12px] leading-[1.65] text-black/55 dark:text-white/50 ${card.isQuote ? 'italic' : ''}`}>{card.quote}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* GHL Explainer */}
          <section className="py-16 bg-gradient-to-r from-vare-purple/5 via-vare-pink/3 to-vare-purple/5 dark:from-vare-purple/10 dark:via-vare-pink/5 dark:to-vare-purple/10 border-y border-vare-purple/10 dark:border-vare-purple/15">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center text-lg">⚡</div>
                <div>
                  <h3 className="text-black dark:text-white font-black text-[15px] mb-2">What is GoHighLevel Automation?</h3>
                  <p className="text-black/55 dark:text-white/50 text-[14px] leading-[1.75]">
                    GHL (GoHighLevel) is an all-in-one CRM and automation platform built for service businesses. It handles lead capture, follow-up sequences, appointment booking, pipeline management, reputation management, and client communication — all from one dashboard. For home service companies like Meridian, it replaces 5–7 separate tools with a single connected system.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 02 Five Systems */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-14">
                <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">THE GHL STACK WE BUILT</p>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">
                  Five Systems.{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">One Platform.</span>
                </h2>
                <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-xl mx-auto">
                  Every piece of the Meridian automation system was built inside GoHighLevel — no third-party patchwork, no Zapier duct tape. One login. One source of truth.
                </p>
              </div>

              {/* 3+2 grid */}
              <div className="grid grid-cols-6 gap-4">
                {/* Card 1 */}
                <div className="col-span-6 md:col-span-2 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 flex flex-col">
                  <div className="w-9 h-9 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center text-lg mb-5">📱</div>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">Missed Call Text-Back</h3>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-5">Any missed call triggers an instant personalized SMS within 60 seconds — keeping the conversation open before the lead ever considers calling a competitor.</p>
                  <div className="space-y-2 mb-6 flex-1">
                    {['Fires in under 60 seconds, 24/7','Personalized with caller\'s name via GHL dynamic values','Direct link to booking calendar embedded in SMS','Separate flows for first-time vs. returning callers'].map((b,i)=>(
                      <div key={i} className="flex gap-2 items-start">
                        <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                        <span className="text-black/45 dark:text-white/40 text-[12px] leading-[1.5]">{b}</span>
                      </div>
                    ))}
                  </div>
                  <span className="inline-block self-start px-3 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold">↑ 47s avg response time</span>
                </div>

                {/* Card 2 */}
                <div className="col-span-6 md:col-span-2 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 flex flex-col">
                  <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-white/[0.06] border border-gray-200 dark:border-white/[0.1] flex items-center justify-center text-lg mb-5">📋</div>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">6-Touch Lead Nurture Sequence</h3>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-5">If a lead doesn&apos;t book on first contact, they enter a 5-day sequence of SMS and email touchpoints — educational, non-salesy, timed to match typical decision windows for roofing jobs.</p>
                  <div className="space-y-2 mb-6 flex-1">
                    {['Day 0: Instant SMS + email with estimate link','Day 1: "How to spot storm damage" educational SMS','Day 2: Follow-up email with social proof','Day 3: Final offer SMS with urgency framing','Day 5: Manual task created for rep if still unbooked'].map((b,i)=>(
                      <div key={i} className="flex gap-2 items-start">
                        <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                        <span className="text-black/45 dark:text-white/40 text-[12px] leading-[1.5]">{b}</span>
                      </div>
                    ))}
                  </div>
                  <span className="inline-block self-start px-3 py-1.5 rounded-full bg-vare-purple/10 dark:bg-vare-purple/15 border border-vare-purple/20 dark:border-vare-purple/25 text-vare-purple text-[11px] font-bold">68% sequence open rate</span>
                </div>

                {/* Card 3 */}
                <div className="col-span-6 md:col-span-2 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 flex flex-col">
                  <div className="w-9 h-9 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center text-lg mb-5">📅</div>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">Appointment Booking Calendar</h3>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-5">Replaced Calendly. Native GHL calendar with round-robin assignment, buffer times, and automatic confirmation + reminder sequences — no manual scheduling required.</p>
                  <div className="space-y-2 mb-6 flex-1">
                    {['Embedded in landing page, SMS links, and email CTAs','Auto-confirmation SMS + email on booking','24hr and 2hr reminder sequences pre-appointment','No-show re-booking automation'].map((b,i)=>(
                      <div key={i} className="flex gap-2 items-start">
                        <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                        <span className="text-black/45 dark:text-white/40 text-[12px] leading-[1.5]">{b}</span>
                      </div>
                    ))}
                  </div>
                  <span className="inline-block self-start px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold">No-show rate dropped 41%</span>
                </div>

                {/* Card 4 */}
                <div className="col-span-6 md:col-span-3 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 flex flex-col">
                  <div className="w-9 h-9 rounded-lg bg-orange-500/10 dark:bg-orange-500/15 border border-orange-500/20 dark:border-orange-500/25 flex items-center justify-center text-lg mb-5">📊</div>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">3-Stage CRM Pipeline</h3>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-5">Built a clean visual pipeline with three core stages — New Lead, Estimate Booked, Job Closed — with opportunity values attached to every contact so the owner could see real revenue potential at a glance.</p>
                  <div className="space-y-2 mb-6 flex-1">
                    {['Automated stage movement on SMS reply or calendar booking','Opportunity values pulled through to revenue reporting','Stale lead alerts if a contact hasn\'t moved in 5 days','Rep assignment rules based on job type and zip code'].map((b,i)=>(
                      <div key={i} className="flex gap-2 items-start">
                        <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                        <span className="text-black/45 dark:text-white/40 text-[12px] leading-[1.5]">{b}</span>
                      </div>
                    ))}
                  </div>
                  <span className="inline-block self-start px-3 py-1.5 rounded-full border border-gray-300 dark:border-white/20 text-black/50 dark:text-white/60 text-[11px] font-bold">First real pipeline visibility ever</span>
                </div>

                {/* Card 5 */}
                <div className="col-span-6 md:col-span-3 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 flex flex-col">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/20 dark:border-amber-500/25 flex items-center justify-center text-lg mb-5">⭐</div>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">Post-Job Review Request Automation</h3>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-5">When a job is marked complete in the pipeline, a review request SMS fires 48 hours later — friendly, one-tap, with a direct Google review link. No manual asking. No forgetting.</p>
                  <div className="space-y-2 mb-6 flex-1">
                    {['Triggers automatically on pipeline stage change to "Job Closed"','SMS first, email follow-up 3 days later if no review','Personalised with client name + job address','Negative sentiment filter (rating question before review link)'].map((b,i)=>(
                      <div key={i} className="flex gap-2 items-start">
                        <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                        <span className="text-black/45 dark:text-white/40 text-[12px] leading-[1.5]">{b}</span>
                      </div>
                    ))}
                  </div>
                  <span className="inline-block self-start px-3 py-1.5 rounded-full bg-vare-purple/8 dark:bg-gradient-to-r dark:from-vare-purple/20 dark:to-vare-pink/15 border border-vare-purple/20 dark:border-vare-purple/25 text-vare-purple dark:text-vare-purple-light text-[11px] font-bold">12 → 89 Google reviews in 6 months</span>
                </div>
              </div>
            </div>
          </section>

          {/* 03 Lead Journey */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0c0f1e]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Header */}
              <div className="text-center mb-14">
                <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">HOW THE AUTOMATION WORKS</p>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">
                  The Full Lead Journey,{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Mapped</span>
                </h2>
                <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-xl mx-auto">
                  From the moment a lead comes in to the moment a Google review lands — every step is automated, tracked, and logged inside GHL.
                </p>
              </div>

              {/* Trigger source buttons */}
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {[
                  {icon:'📞', label:'Missed Call'},
                  {icon:'📋', label:'Form Submit'},
                  {icon:'💬', label:'Ad Lead Form'},
                ].map((s,i)=>(
                  <div key={i} className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.04] text-black dark:text-white shadow-sm dark:shadow-none text-sm font-bold">
                    <span className="text-base">{s.icon}</span>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>

              {/* Arrow down */}
              <div className="flex justify-center mb-8">
                <div className="flex flex-col items-center">
                  <div className="w-px h-8 bg-gradient-to-b from-vare-purple/60 to-vare-purple/20" />
                  <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-vare-purple" />
                </div>
              </div>

              {(() => {
                const steps = [
                  {n:'1',label:'INSTANT',icon:'⚡',title:'Instant SMS Response',desc:'Fires within 60 seconds. Personalized, with booking link.',pill:'< 60 seconds',pillLight:'bg-emerald-50 border-emerald-200 text-emerald-700',pillDark:'dark:bg-emerald-500/15 dark:border-emerald-500/25 dark:text-emerald-400',active:true},
                  {n:'2',label:'BOOK',icon:'📅',title:'Calendar Booking',desc:'Lead clicks link → selects time → auto-confirmed instantly.',pill:'Auto-assign rep',pillLight:'bg-purple-50 border-purple-200 text-vare-purple',pillDark:'dark:bg-vare-purple/15 dark:border-vare-purple/25 dark:text-vare-purple-light',active:false},
                  {n:'3',label:'NURTURE',icon:'🔄',title:'Nurture Sequence',desc:'If no book, 6-touch SMS + email sequence over 5 days.',pill:'5-day drip',pillLight:'bg-blue-50 border-blue-200 text-blue-700',pillDark:'dark:bg-blue-500/15 dark:border-blue-500/25 dark:text-blue-400',active:true},
                  {n:'4',label:'PIPELINE',icon:'📊',title:'Job Closed → Pipeline',desc:'Stage updates auto-trigger on booking confirmation or rep action.',pill:'Revenue tracked',pillLight:'bg-pink-50 border-pink-200 text-pink-700',pillDark:'dark:bg-vare-pink/15 dark:border-vare-pink/25 dark:text-vare-pink',active:false},
                  {n:'5',label:'REVIEW',icon:'⭐',title:'Review Request',desc:'48hr post-job SMS review request. One tap → Google review.',pill:'48hr delay',pillLight:'bg-amber-50 border-amber-200 text-amber-700',pillDark:'dark:bg-amber-500/15 dark:border-amber-500/25 dark:text-amber-400',active:false},
                ];
                return (<>
                  {/* Mobile — vertical stack (< sm) */}
                  <div className="flex flex-col sm:hidden">
                    {steps.map((step,i,arr)=>(
                      <div key={i} className="flex items-start gap-4">
                        {/* Left column: circle + connector line */}
                        <div className="flex flex-col items-center flex-shrink-0">
                          {/* Top padding so badge doesn't clip */}
                          <div className="pt-3 relative">
                            <div className={`relative w-16 h-16 rounded-full flex flex-col items-center justify-center ${step.active ? 'border-2 border-vare-purple bg-vare-purple/8 dark:bg-vare-purple/15 shadow-[0_0_18px_rgba(99,53,133,0.2)]' : 'border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04]'}`}>
                              {/* Badge number — top-right of circle */}
                              <span className="absolute -top-2.5 -right-2.5 z-10 w-6 h-6 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink text-white text-[10px] font-black flex items-center justify-center shadow-md border-2 border-white dark:border-[#0c0f1e]">{step.n}</span>
                              <span className="text-xl leading-none">{step.icon}</span>
                              <span className={`text-[7px] font-black uppercase tracking-wider mt-1 ${step.active ? 'text-vare-purple' : 'text-black/30 dark:text-white/30'}`}>{step.label}</span>
                            </div>
                          </div>
                          {/* Connector line — only between circles, not through text */}
                          {i < arr.length - 1 && (
                            <div className="w-px h-8 bg-gradient-to-b from-vare-purple/35 to-vare-purple/10 my-1 flex-shrink-0" />
                          )}
                        </div>
                        {/* Right column: text */}
                        <div className="pt-3 pb-6">
                          <h4 className="text-black dark:text-white font-bold text-[14px] leading-snug mb-1">{step.title}</h4>
                          <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.55] mb-2.5">{step.desc}</p>
                          <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold border ${step.pillLight} ${step.pillDark}`}>{step.pill}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tablet / Desktop — horizontal flow (sm+) */}
                  <div className="hidden sm:block relative pt-4 pb-2">
                    {/* Connector line behind all circles */}
                    <div className="absolute top-[calc(1rem+42px)] left-[10%] right-[10%] h-px bg-gradient-to-r from-vare-purple/20 via-vare-purple/40 to-vare-purple/20 dark:from-vare-purple/30 dark:via-vare-purple/50 dark:to-vare-purple/30 pointer-events-none" />
                    <div className="flex items-start">
                      {steps.map((step,i)=>(
                        <div key={i} className="flex-1 flex flex-col items-center relative z-10 px-2">
                          {/* Top padding so badge clears the line above */}
                          <div className="relative mt-2 mb-5">
                            <div className={`w-[5.5rem] h-[5.5rem] rounded-full flex flex-col items-center justify-center transition-all ${step.active ? 'border-2 border-vare-purple bg-vare-purple/8 dark:bg-vare-purple/15 shadow-[0_0_22px_rgba(99,53,133,0.22)] dark:shadow-[0_0_28px_rgba(99,53,133,0.38)]' : 'border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04]'}`}>
                              <span className="text-2xl leading-none">{step.icon}</span>
                              <span className={`text-[7px] font-black uppercase tracking-wider mt-1.5 ${step.active ? 'text-vare-purple' : 'text-black/30 dark:text-white/30'}`}>{step.label}</span>
                            </div>
                            {/* Badge positioned at top-right, fully outside overflow clip */}
                            <span className="absolute -top-3 -right-3 z-20 w-6 h-6 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink text-white text-[10px] font-black flex items-center justify-center shadow-md border-2 border-white dark:border-[#0c0f1e]">{step.n}</span>
                          </div>
                          <h4 className="text-black dark:text-white font-bold text-[13px] text-center leading-snug mb-2">{step.title}</h4>
                          <p className="text-black/45 dark:text-white/40 text-[11px] text-center leading-[1.55] mb-3">{step.desc}</p>
                          <span className={`inline-block px-3 py-1.5 rounded-full text-[10px] font-bold border ${step.pillLight} ${step.pillDark}`}>{step.pill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>);
              })()}

              {/* Fallback section */}
              <div className="mt-14 pt-10 border-t border-gray-200 dark:border-white/[0.06]">
                <p className="text-black/35 dark:text-white/35 text-[11px] font-bold uppercase tracking-[0.15em] text-center mb-8">IF THEY DON&apos;T BOOK ON STEP 1:</p>
                <div className="flex flex-col sm:flex-row items-stretch gap-0 max-w-3xl mx-auto">
                  {/* Card 1 */}
                  <div className="flex-1 rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6">
                    <p className="text-amber-600 dark:text-amber-400 text-[10px] font-bold uppercase tracking-[0.15em] mb-3">NO REPLY WITHIN 2 HOURS</p>
                    <h4 className="text-black dark:text-white font-bold text-[15px] mb-3">Follow-up Email + SMS Fires</h4>
                    <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.65]">Educational message — &ldquo;Here&apos;s how to know if your roof needs replacing&rdquo; — keeps Vareweb&apos;s client top of mind without being pushy. Soft CTA with booking link.</p>
                  </div>
                  {/* OR divider */}
                  <div className="flex sm:flex-col items-center justify-center px-4 py-3 sm:py-0">
                    <span className="text-black/25 dark:text-white/25 text-xs font-bold uppercase tracking-wider">OR</span>
                  </div>
                  {/* Card 2 */}
                  <div className="flex-1 rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6">
                    <p className="text-amber-600 dark:text-amber-400 text-[10px] font-bold uppercase tracking-[0.15em] mb-3">NO RESPONSE AFTER DAY 3</p>
                    <h4 className="text-black dark:text-white font-bold text-[15px] mb-3">Manual Task Created for Sales Rep</h4>
                    <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.65]">GHL creates a task in the pipeline: &ldquo;Call [Name] — day 3, no response.&rdquo; Rep sees it in their dashboard, makes a human call. Best of both worlds.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 04 Before / After */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-vare-purple text-sm font-black">04</span>
                <span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">Before vs. After</span>
              </div>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-12">
                The Same Business.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">A Completely Different Operation.</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Before */}
                <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 sm:p-8">
                  <p className="text-[10px] font-bold text-black/35 dark:text-white/30 uppercase tracking-[0.15em] mb-5">Before GHL</p>
                  <div className="space-y-4">
                    {[
                      {label:'Avg lead response time',val:'4–6 hours'},
                      {label:'Booked appointments / month',val:'~12'},
                      {label:'Google review count',val:'23'},
                      {label:'Pipeline visibility',val:'None'},
                      {label:'Follow-up consistency',val:'Manual, unreliable'},
                      {label:'Review request process',val:'Non-existent'},
                    ].map((row,i)=>(
                      <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-white/[0.04] last:border-0">
                        <span className="text-black/50 dark:text-white/45 text-[13px]">{row.label}</span>
                        <span className="text-black/35 dark:text-white/30 text-[13px] font-bold">{row.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* After */}
                <div className="rounded-2xl border-2 border-vare-purple/25 dark:border-vare-purple/30 bg-white dark:bg-white/[0.02] p-6 sm:p-8">
                  <p className="text-[10px] font-bold text-vare-purple uppercase tracking-[0.15em] mb-5">After GHL — Vareweb Build</p>
                  <div className="space-y-4">
                    {[
                      {label:'Avg lead response time',val:'47 seconds'},
                      {label:'Booked appointments / month',val:'49'},
                      {label:'Google review count',val:'112'},
                      {label:'Pipeline visibility',val:'Full (7-stage)'},
                      {label:'Follow-up consistency',val:'100% automated'},
                      {label:'Review request process',val:'Automated 3-touch'},
                    ].map((row,i)=>(
                      <div key={i} className="flex items-center justify-between py-2 border-b border-vare-purple/8 dark:border-vare-purple/12 last:border-0">
                        <span className="text-black/60 dark:text-white/55 text-[13px]">{row.label}</span>
                        <span className="text-vare-purple text-[13px] font-black">{row.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 05 Build Timeline */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered header */}
              <div className="text-center mb-16">
                <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-5">The Build Timeline</p>
                <h2 className="text-3xl md:text-[2.6rem] font-black text-black dark:text-white leading-[1.15] mb-5">
                  6 Weeks.{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Zero Downtime.</span>
                </h2>
                <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-xl mx-auto">
                  The entire GHL system was built, tested, and launched in parallel with Meridian&apos;s existing operations — no disruption, no migration headaches.
                </p>
              </div>

              {/* Vertical timeline */}
              <div className="relative">
                {/* Connecting line — centered in the circle column */}
                <div className="absolute left-[6.25rem] sm:left-[7.75rem] top-[18px] bottom-[18px] w-px bg-gradient-to-b from-vare-purple/20 via-vare-purple/45 to-vare-purple/20 dark:from-vare-purple/25 dark:via-vare-purple/55 dark:to-vare-purple/25" />

                <div className="space-y-5">
                  {[
                    {
                      w:'Week 1',
                      t:'Account Setup & Sub-Account Configuration',
                      d:"GHL sub-account provisioned with Meridian's branding. Custom values set up (business name, phone, address, review link). Phone number acquired and verified. Email sending domain authenticated (SPF, DKIM, DMARC). Twilio integration for SMS delivery.",
                      tags:['Sub-Account','Custom Values','Twilio SMS','Email Auth'],
                    },
                    {
                      w:'Week 2',
                      t:'CRM Pipeline + Lead Source Setup',
                      d:"Three-stage pipeline built: New Lead → Estimate Booked → Job Closed. Opportunity templates created with average job value pre-filled. Lead sources connected — Google Ads form, website contact form, and manual input. Round-robin rep assignment rules configured.",
                      tags:['Pipeline Build','Opportunity Values','Lead Sources','Rep Assignment'],
                    },
                    {
                      w:'Week 3',
                      t:'Automation Sequences Built & Tested',
                      d:"Missed call text-back workflow built and tested across 20+ scenarios. 6-touch lead nurture sequence written, scheduled, and tested in GHL's workflow builder. Confirmation and reminder sequences for booked appointments. All SMS copy reviewed for spam compliance.",
                      tags:['Missed Call Text-Back','Lead Nurture','Confirmation Sequence','Compliance Review'],
                    },
                    {
                      w:'Week 4',
                      t:'Booking Calendar + Funnel Pages Live',
                      d:"Native GHL calendar configured with availability windows, buffer times, and 3 rep calendars in round-robin mode. Landing page built in GHL Funnels (opt-in → thank you) with the calendar embed. Old Calendly subscription cancelled — one less tool to pay for.",
                      tags:['GHL Calendar','Round-Robin','Funnel Pages','Calendly Replaced'],
                    },
                    {
                      w:'Week 5',
                      t:'Review Automation + Reputation Workflow',
                      d:"Post-job review request workflow built: triggers on pipeline stage change to 'Job Closed.' Fires 48hr delay SMS, then email follow-up 3 days later. Negative sentiment filter built — clients who rate under 4 stars get a private feedback form instead of a public review link.",
                      tags:['Review Request','48hr Delay','Sentiment Filter','Google Review Link'],
                    },
                    {
                      w:'Week 6',
                      t:'Full QA, Go-Live & Team Training',
                      d:"End-to-end QA across all 5 automation workflows — real test leads put through every path. Two training sessions with Meridian's 3 sales reps (mobile GHL app walkthrough, pipeline management, how to action tasks). Owner trained on dashboard reporting and revenue view. Live with monitoring for 7 days post-launch.",
                      tags:['End-to-End QA','Team Training','Mobile App','Go-Live'],
                    },
                  ].map((week, i) => (
                    <div key={i} className="grid grid-cols-[5rem_2.5rem_1fr] sm:grid-cols-[6.5rem_2.5rem_1fr] items-start">
                      {/* Week label — right-aligned */}
                      <div className="text-right pr-3 pt-2">
                        <span className="text-black/35 dark:text-white/30 text-[10px] font-bold uppercase tracking-[0.15em] leading-tight whitespace-nowrap">{week.w}</span>
                      </div>
                      {/* Numbered circle — sits on the line */}
                      <div className="flex justify-center relative z-10 pt-0.5">
                        <div className="w-9 h-9 rounded-full border-2 border-vare-purple/50 dark:border-vare-purple/65 bg-white dark:bg-[#0a0e1a] flex items-center justify-center shadow-[0_0_14px_rgba(99,53,133,0.18)] dark:shadow-[0_0_16px_rgba(99,53,133,0.28)]">
                          <span className="text-vare-purple text-[12px] font-black leading-none">{i + 1}</span>
                        </div>
                      </div>
                      {/* Card */}
                      <div className="pl-4 pb-5">
                        <div className="rounded-xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.03] p-5">
                          <h3 className="text-black dark:text-white font-bold text-[15px] leading-snug mb-3">{week.t}</h3>
                          <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.72] mb-4">{week.d}</p>
                          <div className="flex flex-wrap gap-2">
                            {week.tags.map((tag, j) => (
                              <span key={j} className="px-2.5 py-1 rounded-md border border-vare-purple/30 dark:border-vare-purple/40 text-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10 text-[10px] font-bold">{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 47-second Highlight */}
          <section className="py-24 sm:py-28 bg-gradient-to-br from-vare-purple via-purple-700 to-vare-pink relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{backgroundImage:'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 50%)'}} />
            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <p className="text-white/60 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The number that changed everything</p>
              <div className="text-7xl sm:text-8xl md:text-9xl font-black text-white leading-none mb-6">47s</div>
              <h2 className="text-xl sm:text-2xl font-black text-white mb-4">The new average time for a Meridian lead to get a response.</h2>
              <p className="text-white/65 text-[15px] leading-[1.75] max-w-xl mx-auto">
                The national average lead response time for home service companies is 47 minutes. Meridian now responds in 47 seconds. That gap is the difference between winning the job and losing it to whoever answered first.
              </p>
            </div>
          </section>

          {/* 06 Results */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-16">
                <span className="text-vare-purple text-sm font-black">06</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">
                  Numbers That{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Speak for Themselves</span>
                </h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                {[
                  {v:'312%',l:'More Booked Appointments',sub:'90-day comparison'},
                  {v:'47s',l:'Avg Lead Response Time',sub:'Down from 4–6 hours'},
                  {v:'$284K',l:'Revenue Tracked via GHL',sub:'Single pipeline view'},
                  {v:'89',l:'New Google Reviews',sub:'In first 6 months'},
                ].map((s,i)=>(
                  <div key={i} className="text-center">
                    <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">{s.v}</div>
                    <div className="text-black dark:text-white text-[12px] font-bold mt-2 mb-0.5">{s.l}</div>
                    <div className="text-black/35 dark:text-white/30 text-[10px]">{s.sub}</div>
                  </div>
                ))}
              </div>

              {/* Additional metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-10 border-t border-gray-100 dark:border-white/[0.05]">
                {[
                  {label:'Appointment show rate',before:'~60%',after:'88%'},
                  {label:'Lead-to-appointment conversion',before:'14%',after:'41%'},
                  {label:'Avg response time',before:'4–6 hrs',after:'47 sec'},
                ].map((m,i)=>(
                  <div key={i} className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-5">
                    <p className="text-black/40 dark:text-white/35 text-[11px] font-bold uppercase tracking-[0.12em] mb-3">{m.label}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-black/30 dark:text-white/25 text-sm line-through">{m.before}</span>
                      <span className="text-black/20 dark:text-white/15 text-xs">→</span>
                      <span className="text-vare-purple text-xl font-black">{m.after}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonial */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="text-vare-purple text-4xl mb-8">&ldquo;&rdquo;</div>
              <p className="text-black/80 dark:text-white/80 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium mb-10">
                Before Vareweb set up our GHL system, we were losing jobs we didn&apos;t even know we&apos;d lost. Now every lead gets a response in under a minute, our team knows exactly what stage every deal is in, and the reviews just come in automatically. It&apos;s a completely different business.
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink flex items-center justify-center text-white text-sm font-bold">M</div>
                <div className="text-left">
                  <p className="text-black dark:text-white font-bold text-sm">Marcus Reid</p>
                  <p className="text-black/40 dark:text-white/40 text-xs">Owner, Meridian Roofing</p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-12">
                <span className="text-vare-purple text-sm font-black">07</span>
                <h2 className="text-2xl font-black text-black dark:text-white">Common Questions</h2>
              </div>
              <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.05]">
                {[
                  {
                    q:'Do we need to cancel our existing CRM?',
                    a:'Probably. GHL replaces most CRM tools, email marketing platforms, and review request tools in one subscription. We audit what you\'re currently paying for and identify exactly what can be consolidated — typically clients save $300–800/month on tool costs alone.'
                  },
                  {
                    q:'How long does it take to see results?',
                    a:'Meridian saw an increase in booked appointments within the first 2 weeks of the system going live. The review count took about 6 weeks to compound meaningfully. Lead response time improvement is immediate — from day one.'
                  },
                  {
                    q:'Does GHL work for businesses outside of home services?',
                    a:'Yes — we\'ve implemented GHL for real estate teams, dental practices, law firms, and service franchises. The automation logic is the same; the pipeline stage names and message sequences change to match your sales cycle.'
                  },
                  {
                    q:'Will our team need training?',
                    a:'Yes, and we include it. Week 6 of our build process is dedicated to team onboarding and training. We also record walkthroughs your team can reference later, so new hires get up to speed without a separate call.'
                  },
                  {
                    q:'What does GHL cost after Vareweb sets it up?',
                    a:'GHL is approximately $97–$297/month depending on the plan, billed directly to you. Our setup fee is a one-time project cost. Most clients cover the GHL subscription cost within days from the leads they would have otherwise lost.'
                  },
                ].map((item,i)=>(
                  <details key={i} className="group py-6 cursor-pointer list-none">
                    <summary className="flex items-center justify-between gap-4 list-none [&::-webkit-details-marker]:hidden">
                      <span className="text-black dark:text-white font-bold text-[15px] leading-snug">{item.q}</span>
                      <span className="flex-shrink-0 w-5 h-5 rounded-full border border-gray-300 dark:border-white/20 flex items-center justify-center text-black/40 dark:text-white/35 text-xs transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="text-black/50 dark:text-white/45 text-[14px] leading-[1.75] mt-4">{item.a}</p>
                  </details>
                ))}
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
                <Link href="/portfolio/solstice-dental" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
                  <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
                  <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">SEO</span>
                  <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Solstice Dental</h3>
                  <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-4">+312% Traffic</div>
                  <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">From page 3 to #1 in eight months. 312% organic traffic growth and 185% more new patient inquiries.</p>
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                    View Case Study <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link href="/portfolio/aurelio-home" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
                  <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
                  <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">Web Design</span>
                  <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Aurelio Home</h3>
                  <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-pink to-vare-purple-light leading-none mb-4">+178% Conversions</div>
                  <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A dated storefront became Aurelio&apos;s best salesperson. 178% increase in conversion rate.</p>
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
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
                <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                    <span className="w-2 h-2 rounded-full bg-vare-purple" />
                    <span className="text-vare-purple">Start Your GHL Build</span>
                  </span>
                  <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                    Want a Lead System That{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Never Sleeps?</span>
                  </h2>
                  <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                    Get a free GHL audit and see exactly which leads your current setup is losing — and what a properly configured automation system would do for your monthly close rate.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                      Get a Free GHL Audit
                    </Link>
                    <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                      View More Case Studies
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>)}

        {/* ─── Default Case Study Content (skip for custom pages) ─── */}
        {slug !== 'aurelio-home' && slug !== 'pulse-fit' && slug !== 'solstice-dental' && slug !== 'ghl-automation-meridian-roofing' && (<>
        <section ref={contentRef} className="py-24 md:py-32 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-24">
                {/* Challenge */}
                <div className="content-section">
                  <div className="anim-item flex items-center gap-3 mb-8 opacity-0">
                    <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500">
                      <Target className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl font-bold text-black dark:text-white">The Challenge</h2>
                  </div>
                  <p className="anim-item text-gray-600 dark:text-white/60 text-lg leading-loose opacity-0">
                    {project.challenge}
                  </p>
                </div>

                {/* Solution */}
                <div className="content-section">
                  <div className="anim-item flex items-center gap-3 mb-8 opacity-0">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                      <Lightbulb className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl font-bold text-black dark:text-white">The Solution</h2>
                  </div>
                  <p className="anim-item text-gray-600 dark:text-white/60 text-lg leading-loose opacity-0">
                    {project.solution}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="content-section">
                  <div className="anim-item flex items-center gap-3 mb-8 opacity-0">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl font-bold text-black dark:text-white">Tech Stack</h2>
                  </div>
                  <div className="anim-item flex flex-wrap gap-3 opacity-0">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="px-5 py-2.5 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] text-gray-700 dark:text-white/80 font-medium hover:border-blue-500/30 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar: Results */}
              <div className="content-section">
                <div className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] rounded-3xl p-8 sticky top-32">
                  <div className="anim-item flex items-center gap-3 mb-8 opacity-0">
                    <div className="w-10 h-10 rounded-lg bg-vare-purple/10 flex items-center justify-center text-vare-purple">
                      <Zap className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-black dark:text-white">Key Results</h3>
                  </div>

                  <ul className="space-y-6">
                    {project.results.map((result, i) => (
                      <li key={i} className="anim-item flex items-start gap-4 opacity-0">
                        <div className="mt-1 w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 flex-shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-gray-700 dark:text-white/80 font-medium leading-relaxed">
                          {result}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <hr className="anim-item my-8 border-gray-200 dark:border-white/[0.08] opacity-0" />

                  <div className="anim-item opacity-0">
                    <button className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-vare-purple-dark font-bold rounded-xl hover:shadow-xl hover:shadow-white/10 transition-all duration-300">
                      View Live Project <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Image Gallery ─── */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="py-24 bg-gray-50/50 dark:bg-[#0f0820]/50 content-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-12 anim-item opacity-0">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500">
                  <Camera className="w-5 h-5" />
                </div>
                <h2 className="text-3xl font-bold text-black dark:text-white">Project Showcase</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.gallery.map((img, idx) => (
                  <div key={idx} className={`anim-item opacity-0 relative overflow-hidden rounded-3xl group ${idx === 0 ? 'md:col-span-2 aspect-[21/9]' : 'aspect-square'}`}>
                    <img
                      src={img}
                      alt={`Showcase ${idx}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0a0612] via-transparent to-transparent opacity-60" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ─── The Process ─── */}
        <section className="py-24 relative overflow-hidden content-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-16 justify-center anim-item opacity-0">
              <div className="w-10 h-10 rounded-lg bg-vare-purple/10 flex items-center justify-center text-vare-purple">
                <Layers className="w-5 h-5" />
              </div>
              <h2 className="text-3xl font-bold text-black dark:text-white">The Process</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {project.process.map((step, idx) => (
                <div key={idx} className="anim-item opacity-0 relative p-8 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] hover:border-vare-purple/20 transition-all duration-500 group">
                  <span className="absolute top-6 right-8 text-5xl font-black text-gray-100 dark:text-white/[0.08] group-hover:text-vare-purple/10 transition-colors">
                    {step.step}
                  </span>
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-vare-purple/10 flex items-center justify-center text-vare-purple mb-6 border border-vare-purple/20">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-black dark:text-white mb-3">{step.title}</h3>
                    <p className="text-gray-500 dark:text-white/50 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Testimonial ─── */}
        {project.testimonial && (
          <section className="py-24 mesh-gradient-dark content-section">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <Quote className="anim-item opacity-0 w-16 h-16 text-vare-purple/20 mx-auto mb-8" />
              <h3 className="anim-item opacity-0 text-3xl md:text-4xl font-medium text-black dark:text-white  leading-snug mb-10">
                &quot;{project.testimonial.quote}&quot;
              </h3>
              <div className="anim-item opacity-0">
                <p className="text-xl font-bold text-black dark:text-white">{project.testimonial.author}</p>
                <p className="text-vare-purple/60 font-medium">{project.testimonial.role}</p>
              </div>
            </div>
          </section>
        )}

        {/* ─── Next Project Preview ─── */}
        <section className="py-32 relative overflow-hidden content-section">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(123,77,187,0.3),transparent_70%)]" />
          <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
            <p className="anim-item opacity-0 text-vare-purple font-bold uppercase tracking-widest text-sm mb-6">Discover More</p>

            {(() => {
              const nextIndex = (portfolioItems.findIndex(p => p.slug === slug) + 1) % portfolioItems.length;
              const nextProject = portfolioItems[nextIndex];
              return (
                <div className="anim-item opacity-0 group cursor-pointer">
                  <Link href={`/portfolio/${nextProject.slug}`}>
                    <h2 className="text-5xl md:text-7xl font-bold text-black dark:text-white mb-12 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-vare-purple hover:to-vare-purple-light transition-all duration-500">
                      Next: {nextProject.title}
                    </h2>
                    <div className="inline-flex items-center gap-3 px-10 py-5 text-lg font-bold text-black dark:text-white bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] rounded-2xl hover:bg-gray-100 dark:hover:bg-white/[0.08] hover:border-gray-300 dark:hover:border-white/10 transition-all duration-300">
                      View Next Project <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </Link>
                </div>
              );
            })()}
          </div>
        </section>
        </> )}
      </main>
    </>
  );
}
