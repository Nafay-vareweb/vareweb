'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import {
  CheckCircle, ArrowRight, ChevronDown, ArrowUpRight,
  Palette, Layout, Zap, Eye, Code, Globe, Search, Rocket,
  Monitor, Smartphone, FileText, Target, Star, Shield,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type DeviceView = 'desktop' | 'tablet' | 'phone';

export default function WebDesignLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [device, setDevice] = useState<DeviceView>('desktop');
  const sectionRef = useRef<HTMLDivElement>(null);

  const blogPosts = [
  { title: 'The Web Design Trends Actually Worth Adopting in 2026', category: 'UI/UX' },
  { title: 'Why Your Homepage Hero Section Is Probably Losing You Customers', category: 'CRO' },
  { title: 'Template vs. Custom Build: What Actually Changes for Your Business', category: 'Technical' },
];

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.wd-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="bg-white dark:bg-[#0a0e1a]">

      {/* ─── Hero ─── */}
      <section className="relative pt-40 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]" />
        <div className="absolute top-1/4 left-1/6 w-[600px] h-[600px] bg-purple-500/[0.04] dark:bg-purple-500/[0.05] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/6 w-[500px] h-[500px] bg-cyan-500/[0.03] dark:bg-cyan-500/[0.04] rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left column */}
            <div>
              <div className="wd-fade mb-10">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span className="text-black/60 dark:text-white/60">Web Design</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/40 dark:text-white/40">2026</span>
                </span>
              </div>
              <h1 className="wd-fade text-[clamp(2.5rem,5vw,4.5rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Websites That Look<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-400">As Good As They Convert</span>
              </h1>
              <p className="wd-fade text-black/60 dark:text-white/45 text-[17px] leading-[1.75] mb-10 max-w-[540px]">
                100% custom, hand-coded web design — no templates, no theme builders. Every site is designed around your brand and built to turn visitors into customers, from the first scroll to the final click.
              </p>
              <div className="wd-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(139,92,246,0.35)] transition-all hover:-translate-y-0.5">
                  Start Your Project
                </Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                  View Our Work
                </Link>
              </div>
              {/* Stats row */}
              <div className="wd-fade flex items-end gap-12">
                <div>
                  <div className="text-[1.5rem] md:text-[2rem] sm:text-[1.5rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-500 leading-none">250+</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">Websites designed &amp; shipped</div>
                </div>
                <div>
                  <div className="text-[1.5rem] md:text-[2rem] sm:text-[1.5rem] font-black text-black dark:text-white leading-none">98%</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">Client satisfaction rate</div>
                </div>
                <div>
                  <div className="text-[1.5rem] md:text-[2rem] sm:text-[1.5rem] font-black text-black dark:text-white leading-none">2–4wk</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">Avg. project turnaround</div>
                </div>
              </div>
            </div>

            {/* Right column — Interactive device preview */}
            <div className="wd-fade flex flex-col items-center">
              {/* Device switcher tabs */}
              <div className="flex items-center gap-1 p-1 rounded-full bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] mb-6">
                {([
                  { key: 'desktop' as DeviceView, icon: Monitor, label: 'Desktop' },
                  { key: 'tablet' as DeviceView, icon: Layout, label: 'Tablet' },
                  { key: 'phone' as DeviceView, icon: Smartphone, label: 'Phone' },
                ]).map((d) => (
                  <button
                    key={d.key}
                    onClick={() => setDevice(d.key)}
                    className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all ${
                      device === d.key
                        ? 'bg-white dark:bg-white/10 text-violet-500 shadow-sm dark:shadow-none'
                        : 'text-black/40 dark:text-white/40 hover:text-black/60 dark:hover:text-white/60'
                    }`}
                  >
                    <d.icon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{d.label}</span>
                  </button>
                ))}
              </div>

              {/* Device frame wrapper */}
              <div className={`mx-auto transition-all duration-500 ease-in-out ${
                device === 'desktop' ? 'w-full max-w-[460px]' :
                device === 'tablet' ? 'w-[300px] sm:w-[340px]' :
                'w-[190px] sm:w-[210px]'
              }`}>
                <div className={`border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225]/80 backdrop-blur-sm overflow-hidden shadow-2xl dark:shadow-none transition-all duration-500 ${
                  device === 'phone' ? 'rounded-[2rem] ring-4 ring-gray-200 dark:ring-white/[0.06]' :
                  device === 'tablet' ? 'rounded-[1.25rem]' : 'rounded-2xl'
                }`}>

                  {/* ── Phone: Status bar ── */}
                  {device === 'phone' && (
                    <div className="flex items-center justify-between px-5 pt-2.5 pb-1">
                      <span className="text-[8px] font-semibold text-black/40 dark:text-white/30">9:41</span>
                      <div className="absolute left-1/2 -translate-x-1/2 w-20 h-[18px] bg-black dark:bg-white/10 rounded-full" />
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-2 rounded-sm border border-black/20 dark:border-white/20"><div className="w-1.5 h-full bg-black/30 dark:bg-white/30 rounded-sm" /></div>
                      </div>
                    </div>
                  )}

                  {/* ── Desktop/Tablet: Browser bar ── */}
                  {device !== 'phone' && (
                    <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                      </div>
                      <div className="flex-1 flex items-center gap-2 mx-2">
                        <div className="flex-1 flex items-center gap-1.5 px-3 py-1 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/[0.06] rounded-md">
                          <Search className="w-2.5 h-2.5 text-black/20 dark:text-white/20" />
                          <span className="text-[9px] text-black/35 dark:text-white/25 font-mono">yourbrand.com</span>
                          <Shield className="w-2.5 h-2.5 text-emerald-500/60 ml-auto" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ── Page content ── */}
                  <div className={`transition-all duration-500 ${
                    device === 'phone' ? 'p-2.5 space-y-2' :
                    device === 'tablet' ? 'p-3.5 space-y-3' : 'p-5 space-y-4'
                  }`}>

                    {/* Navigation bar */}
                    <div className={`flex items-center justify-between ${device === 'phone' ? 'mb-1' : 'mb-1'}`}>
                      <div className={`rounded bg-violet-500/20 ${device === 'phone' ? 'w-4 h-4' : 'w-5 h-5'}`} />
                      {device === 'phone' ? (
                        <div className="flex flex-col gap-[2px]">
                          <div className="w-3.5 h-[1.5px] bg-black/20 dark:bg-white/25 rounded" />
                          <div className="w-2.5 h-[1.5px] bg-black/20 dark:bg-white/25 rounded" />
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          {(device === 'tablet' ? [1,2,3] : [1,2,3,4,5]).map(n => (
                            <div key={n} className="h-1.5 w-6 bg-black/8 dark:bg-white/10 rounded" />
                          ))}
                          <div className="h-4 px-2 rounded-full bg-violet-500/80 flex items-center">
                            <span className="text-[6px] text-white font-bold">CTA</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Hero banner */}
                    <div className={`rounded-xl bg-gradient-to-br from-violet-500/10 via-purple-500/5 to-cyan-500/5 dark:from-violet-500/20 dark:via-purple-500/10 dark:to-cyan-500/10 border border-gray-200 dark:border-white/[0.06] relative overflow-hidden ${
                      device === 'phone' ? 'p-3' : device === 'tablet' ? 'p-4' : 'p-5'
                    }`}>
                      <div className={`bg-black/12 dark:bg-white/20 rounded mb-1.5 ${device === 'phone' ? 'h-2 w-3/4' : 'h-2.5 w-2/3'}`} />
                      <div className={`bg-black/6 dark:bg-white/10 rounded mb-1 ${device === 'phone' ? 'h-1.5' : 'h-2'} w-full`} />
                      <div className={`bg-black/6 dark:bg-white/10 rounded mb-3 ${device === 'phone' ? 'h-1.5 w-2/3' : 'h-2 w-4/5'}`} />
                      <div className="flex items-center gap-2">
                        <div className={`rounded-full bg-gradient-to-r from-violet-500 to-purple-600 text-white font-bold ${
                          device === 'phone' ? 'px-2.5 py-1 text-[7px]' : 'px-3.5 py-1.5 text-[8px]'
                        }`}>Get Started</div>
                        <div className={`rounded-full border border-black/10 dark:border-white/10 text-black/30 dark:text-white/30 font-bold ${
                          device === 'phone' ? 'px-2.5 py-1 text-[7px]' : 'px-3.5 py-1.5 text-[8px]'
                        }`}>Learn More</div>
                      </div>
                      {device !== 'phone' && (
                        <div className="absolute top-2 right-2 w-16 h-12 rounded-lg bg-gradient-to-br from-violet-500/8 to-cyan-400/5 dark:from-violet-500/15 dark:to-cyan-400/10 border border-gray-200/50 dark:border-white/[0.04]" />
                      )}
                    </div>

                    {/* Stats row */}
                    <div className={`grid gap-1.5 ${device === 'phone' ? 'grid-cols-2' : device === 'tablet' ? 'grid-cols-3' : 'grid-cols-4'}`}>
                      {(device === 'phone' ? ['250+','98%'] : device === 'tablet' ? ['250+','98%','4.9★'] : ['250+','98%','<2s','4.9★']).map((v, i) => (
                        <div key={i} className="rounded-lg bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] p-2 text-center">
                          <div className={`font-black text-violet-500 ${device === 'phone' ? 'text-[9px]' : 'text-[10px]'}`}>{v}</div>
                          <div className="h-1 bg-black/5 dark:bg-white/6 rounded w-3/4 mx-auto mt-1" />
                        </div>
                      ))}
                    </div>

                    {/* Feature cards */}
                    <div className={`grid gap-2 ${
                      device === 'phone' ? 'grid-cols-1' :
                      device === 'tablet' ? 'grid-cols-2' : 'grid-cols-3'
                    }`}>
                      {(device === 'phone' ? ['Design','Dev'] : device === 'tablet' ? ['Design','Dev','SEO'] : ['Design','Dev','SEO']).map((label, n) => (
                        <div key={n} className={`rounded-lg bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] ${
                          device === 'phone' ? 'p-2 flex items-center gap-2' : 'p-2.5'
                        }`}>
                          {device === 'phone' ? (
                            <>
                              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-violet-500/15 to-purple-500/10 flex items-center justify-center flex-shrink-0">
                                <div className="w-3 h-3 rounded-sm bg-violet-500/30" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-[8px] font-bold text-black/50 dark:text-white/40">{label}</div>
                                <div className="h-1 bg-black/5 dark:bg-white/8 rounded w-full mt-1" />
                              </div>
                            </>
                          ) : (
                            <>
                              <div className={`bg-gradient-to-br from-violet-500/10 to-purple-500/5 dark:from-violet-500/15 dark:to-purple-500/10 rounded-md mb-2 flex items-center justify-center ${device === 'tablet' ? 'h-8' : 'h-10'}`}>
                                <div className={`rounded bg-violet-500/25 ${device === 'tablet' ? 'w-4 h-4' : 'w-5 h-5'}`} />
                              </div>
                              <div className="text-[8px] font-bold text-black/50 dark:text-white/40 mb-1">{label}</div>
                              <div className="h-1 bg-black/8 dark:bg-white/10 rounded w-full mb-0.5" />
                              <div className="h-1 bg-black/4 dark:bg-white/6 rounded w-3/4" />
                            </>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Testimonial bar */}
                    {device !== 'phone' && (
                      <div className="rounded-lg bg-gradient-to-r from-violet-500/5 to-purple-500/3 dark:from-violet-500/10 dark:to-purple-500/5 border border-gray-200 dark:border-white/[0.06] p-3 flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-full bg-violet-500/20 flex-shrink-0 flex items-center justify-center">
                          <Star className="w-3 h-3 text-violet-500/60" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="h-1.5 bg-black/8 dark:bg-white/12 rounded w-full mb-1" />
                          <div className="h-1 bg-black/4 dark:bg-white/6 rounded w-2/3" />
                        </div>
                        <div className="flex gap-0.5">
                          {[1,2,3,4,5].map(s => <div key={s} className="w-1.5 h-1.5 rounded-full bg-amber-400/70" />)}
                        </div>
                      </div>
                    )}

                    {/* Footer bar */}
                    <div className={`border-t border-gray-200 dark:border-white/[0.06] pt-2 flex items-center ${device === 'phone' ? 'justify-around' : 'justify-between'}`}>
                      {device === 'phone' ? (
                        <>
                          {[Palette, Search, Star, Smartphone].map((Icon, n) => (
                            <div key={n} className={`w-6 h-6 rounded-lg flex items-center justify-center ${n === 0 ? 'bg-violet-500/15' : 'bg-transparent'}`}>
                              <Icon className={`w-3 h-3 ${n === 0 ? 'text-violet-500/70' : 'text-black/15 dark:text-white/15'}`} />
                            </div>
                          ))}
                        </>
                      ) : (
                        <>
                          <div className="h-1.5 w-10 bg-black/6 dark:bg-white/8 rounded" />
                          <div className="flex gap-1.5">
                            {[1,2,3].map(n => <div key={n} className="h-1.5 w-6 bg-black/4 dark:bg-white/5 rounded" />)}
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Phone home indicator */}
                  {device === 'phone' && (
                    <div className="flex justify-center pb-2 pt-1">
                      <div className="w-24 h-1 rounded-full bg-black/15 dark:bg-white/15" />
                    </div>
                  )}
                </div>
              </div>

              {/* Resolution label */}
              <p className="text-black/30 dark:text-white/25 text-[10px] mt-4 uppercase tracking-widest font-bold">
                {device === 'desktop' ? 'Desktop · 1440px' : device === 'tablet' ? 'Tablet · 768px' : 'Mobile · 390px'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Tracking Bar ─── */}
      <section className="py-5 border-y border-gray-200 dark:border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <span className="text-black/20 dark:text-white/20 text-[11px] font-bold uppercase tracking-[0.2em] whitespace-nowrap">Built With</span>
            <div className="flex sm:flex items-center gap-1 md:gap-8">
              {['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Figma'].map((name, i) => (
                <span key={i} className="text-black/40 dark:text-white/40 text-[7px] md:text-[12px] sm:text-[11px] font-bold uppercase tracking-[0.15em] whitespace-nowrap">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Why Custom Design ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 wd-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-violet-500" />
                <span className="text-violet-500">Our Philosophy</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-8">
                Why Custom Beats{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-500">Templates Every Time</span>
              </h2>
              <div className="space-y-6 text-[15px] leading-[1.85]">
                <p className="text-black/50 dark:text-white/50">Templates promise speed but deliver compromise. Every template site shares its layout with thousands of others, forcing your brand into a box designed for no one in particular. Custom design starts from your goals, your audience, and your competitive position.</p>
                <p className="text-black/40 dark:text-white/40">The result is a website that feels like a natural extension of your brand — not a skin stretched over someone else&apos;s framework. It loads faster because there&apos;s no bloat. It converts better because every element earns its place. And it scales with you because the architecture was designed for your specific growth trajectory.</p>
              </div>
            </div>
            <div className="lg:col-span-5 wd-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06]">
                  <div className="px-6 py-4"><span className="text-black/70 dark:text-white/70 text-xs font-black uppercase tracking-[0.15em]">Template Sites</span></div>
                  <div className="px-6 py-4"><span className="text-violet-500 text-xs font-black uppercase tracking-[0.15em]">Custom by VareWeb</span></div>
                </div>
                {[
                  ['Shared layouts used by thousands', 'One-of-a-kind design, built from scratch'],
                  ['Bloated code, slow load times', 'Lean, optimized code under 2s load'],
                  ['Generic user flows', 'Conversion-engineered journeys'],
                  ['Limited brand expression', 'Full creative freedom & brand alignment'],
                  ['Plugin-dependent functionality', 'Purpose-built features, no bloat'],
                ].map(([old, custom], i) => (
                  <div key={i} className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06] border-t border-gray-200 dark:border-white/[0.06]">
                    <div className="px-6 py-4"><span className="text-black/35 dark:text-white/35 text-[13px] leading-snug">{old}</span></div>
                    <div className="px-6 py-4"><span className="text-black/60 dark:text-white/60 text-[13px] leading-snug">{custom}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Design Specialties ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span className="text-cyan-400">Design Specialties</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              The Right Build{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-400">For How You Sell</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px] leading-relaxed">
              Different business models need different foundations. We match the platform and architecture to how your business actually operates.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                tag: 'CUSTOM DESIGN',
                title: 'Custom Web Design',
                desc: 'A 100% bespoke website designed from a blank canvas around your brand — never a recycled template.',
                bullets: ['Brand-led visual direction', 'Unlimited design revisions', 'Custom illustrations & iconography', 'Unique, ownable layouts'],
                stat: '100%',
                statLabel: 'custom-coded, zero templates',
              },
              {
                tag: 'MOBILE-FIRST',
                title: 'Responsive Web Design',
                desc: 'Pixel-perfect across every screen size, from a 6-inch phone to a 32-inch monitor.',
                bullets: ['Fluid grid & flexible layouts', 'Touch-optimized interactions', 'Breakpoint-specific design review', 'Consistent branding at every size'],
                stat: '60%+',
                statLabel: 'avg. traffic share from mobile',
              },
              {
                tag: 'ECOMMERCE',
                title: 'eCommerce-Ready Builds',
                desc: 'Storefronts designed to sell, with checkout flows engineered to reduce cart abandonment.',
                bullets: ['Shopify & WooCommerce builds', 'Conversion-optimized checkout UX', 'Product page & merchandising design', 'Payment & inventory integration'],
                stat: '+38%',
                statLabel: 'avg. checkout conversion lift',
              },
              {
                tag: 'CMS',
                title: 'CMS & Easy Editing',
                desc: 'A back end built for your marketing team, not just your developer.',
                bullets: ['Intuitive content editor setup', 'No-code page & blog updates', 'Role-based access controls', 'Training & documentation included'],
                stat: 'Zero',
                statLabel: 'code required to update content',
              },
            ].map((item, i) => (
              <div key={i} className="wd-fade group flex flex-col p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-violet-500/30 dark:hover:border-violet-500/15 transition-all">
                <div className="text-[10px] text-cyan-400 uppercase tracking-[0.15em] font-bold mb-2">{item.tag}</div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">{item.title}</h3>
                <p className="text-black/35 dark:text-white/35 text-[13px] leading-[1.7] mb-5">{item.desc}</p>
                <ul className="space-y-2 mb-auto">
                  {item.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-black/40 dark:text-white/40 text-[12px]">
                      <span className="text-cyan-500/60 mt-px">→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                  <span className="text-violet-500 text-lg font-black">{item.stat}</span>
                  <span className="text-black/30 dark:text-white/30 text-[11px] ml-1.5">{item.statLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── What You Get ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-violet-500" />
              <span className="text-violet-500">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              End-to-End Web Design,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-500">No Gaps</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px] leading-relaxed">
              Every engagement covers strategy, design, development, and launch — a complete pipeline from first conversation to live site.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.features.map((f, i) => (
              <div key={i} className="wd-fade group p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-violet-500/30 dark:hover:border-violet-500/15 hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#1a1f35] border border-gray-200 dark:border-white/[0.08] flex items-center justify-center mb-5 group-hover:bg-violet-500 group-hover:border-violet-500 transition-colors">
                  <f.icon className="w-5 h-5 text-violet-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2.5">{f.title}</h3>
                <p className="text-black/40 dark:text-white/40 text-[13px] leading-[1.7]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Selected Work ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span className="text-cyan-400">Selected Work</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              Designed, Built,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-400">and Shipped</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px] leading-relaxed">
              A sample of recent web design engagements across eCommerce, SaaS, and service-based brands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {[
              {
                tag: 'ECOMMERCE · REDESIGN',
                name: 'GlobalTech Retail',
                stats: [{ value: '+150%', label: 'Revenue' }, { value: '-60%', label: 'Bounce Rate' }],
                quote: 'The new site finally looks and performs like the brand we actually are.',
                author: 'GlobalTech Retail Inc.',
              },
              {
                tag: 'SAAS · DASHBOARD',
                name: 'InsightFlow Analytics',
                stats: [{ value: '+90%', label: 'Trial Signups' }, { value: '4.8/5', label: 'Usability Rating' }],
                quote: 'Our product finally has a front end that matches how powerful it actually is.',
                author: 'InsightFlow Analytics',
              },
              {
                tag: 'HOSPITALITY · BRAND SITE',
                name: 'Epicurean Group',
                stats: [{ value: '+120%', label: 'Online Reservations' }, { value: '-45%', label: 'Page Load Time' }],
                quote: 'Reservations through the site doubled within the first quarter post-launch.',
                author: 'Epicurean Group',
              },
            ].map((cs, i) => (
              <div key={i} className="wd-fade flex flex-col p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                {/* Browser mockup thumbnail */}
                <div className="rounded-xl bg-gray-100 dark:bg-[#0d1225] border border-gray-200 dark:border-white/[0.06] p-4 mb-6 overflow-hidden">
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className="w-2 h-2 rounded-full bg-black/10 dark:bg-white/15" />
                    <div className="w-2 h-2 rounded-full bg-black/10 dark:bg-white/15" />
                    <div className="w-2 h-2 rounded-full bg-black/10 dark:bg-white/15" />
                  </div>
                  <div className="h-2.5 bg-black/10 dark:bg-white/15 rounded w-2/3 mb-2" />
                  <div className="h-2 bg-black/5 dark:bg-white/8 rounded w-full mb-1.5" />
                  <div className="h-2 bg-black/5 dark:bg-white/8 rounded w-5/6" />
                </div>
                {/* Tag */}
                <div className="text-[10px] text-cyan-400 uppercase tracking-[0.15em] font-bold mb-2">{cs.tag}</div>
                {/* Name */}
                <h3 className="text-black dark:text-white font-bold text-[17px] mb-6">{cs.name}</h3>
                {/* Stats */}
                <div className="flex items-end gap-6 mb-6">
                  {cs.stats.map((s, j) => (
                    <div key={j}>
                      <div className="text-2xl font-black text-violet-500 leading-none">{s.value}</div>
                      <div className="text-black/25 dark:text-white/25 text-[10px] mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
                {/* Quote */}
                <div className="mt-auto pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                  <p className="text-black/40 dark:text-white/40 text-[12px] leading-[1.7] italic mb-2">&ldquo;{cs.quote}&rdquo;</p>
                  <p className="text-black/25 dark:text-white/25 text-[11px]">— {cs.author}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="wd-fade text-center">
            <Link href="/portfolio" className="inline-flex items-center px-8 py-3.5 rounded-full border border-gray-200 dark:border-white/[0.1] text-black/80 dark:text-white/80 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all">
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Built To Be Found ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left column */}
            <div className="lg:col-span-7 wd-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span className="text-cyan-400">Built To Be Found</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-6">
                Beautiful Design{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-400">Search Engines Can Read</span>
              </h2>
              <p className="text-black/45 dark:text-white/45 text-[15px] leading-[1.8] mb-10 max-w-[540px]">
                A stunning website that Google can&apos;t crawl is invisible the moment it launches. We build SEO into the design process itself — semantic structure, fast load times, and clean markup — so the site is discoverable from day one, not retrofitted months later.
              </p>
              <ul className="space-y-4">
                {[
                  'Semantic HTML & clean URL structures',
                  'Core Web Vitals optimized at build time',
                  'Image compression & lazy-loading by default',
                  'Schema markup for rich search results',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-black/45 dark:text-white/45 text-[13px]">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column — status card */}
            <div className="lg:col-span-5 wd-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { label: 'Core Web Vitals', value: 'All green ✓', color: 'text-emerald-400' },
                    { label: 'Mobile usability', value: 'Passed ✓', color: 'text-emerald-400' },
                    { label: 'Avg. page load time', value: '< 1.2s', color: 'text-cyan-400' },
                    { label: 'Lighthouse performance score', value: '96 / 100', color: 'text-emerald-400' },
                    { label: 'Indexable on launch day', value: 'Yes', color: 'text-emerald-400', dot: true },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm">{row.label}</span>
                      <span className={`${row.color} text-sm font-bold flex items-center gap-1.5`}>
                        {row.value}
                        {row.dot && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Our Process ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-violet-500" />
              <span className="text-violet-500">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15]">
              From Concept to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-500">Launch</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {service.process.map((step, i) => (
              <div key={i} className="wd-fade p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                <div className="text-violet-500 text-[11px] font-black uppercase tracking-[0.12em] mb-5">
                  {step.num} / {step.title.split(' ')[0].toUpperCase()}
                </div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3 leading-snug">{step.title}</h3>
                <p className="text-black/35 dark:text-white/35 text-[13px] leading-[1.7]">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="wd-fade border-t border-gray-200 dark:border-white/[0.06] pt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '250+', label: 'Websites Delivered' },
                { value: '98%', label: 'Client Satisfaction' },
                { value: '<2s', label: 'Avg. Load Time' },
                { value: '2–4wk', label: 'Delivery Timeline' },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-500">{s.value}</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Technologies ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-fade text-center mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-violet-500" />
              <span className="text-violet-500">Tech Stack</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15]">
              Built With{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-500">Modern Tools</span>
            </h2>
          </div>
          <div className="wd-fade flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {service.technologies.map((tech, i) => (
              <span key={i} className="px-5 py-2.5 rounded-full bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] text-black/50 dark:text-white/50 text-xs font-bold uppercase tracking-wider hover:border-violet-500/30 dark:hover:border-violet-500/20 hover:text-violet-500 transition-all cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>

      </section>
       {/* ─── Latest SEO Insights (Blog) ─── */}
            <section className="py-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="seo-fade flex items-center justify-between mb-12">
                  <div>
                    <span className="text-cyan-400 text-[10px] font-bold uppercase tracking-widest mb-4 block">• From Our Blog</span>
                    <h2 className="text-3xl md:text-4xl font-black text-black dark:text-white leading-tight">
                      Web Design <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Insights</span>
                    </h2>
                  </div>
                  <Link href="/blog" className="hidden sm:inline-flex items-center gap-2 text-cyan-400 text-sm font-bold hover:text-cyan-300 transition-colors">
                    View All Articles <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {blogPosts.map((post, i) => (
                    <Link key={i} href="/blog" className="seo-fade group p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-cyan-500/20 transition-all">
                      <div className="w-full h-40 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/5 border border-gray-100 dark:border-white/[0.04] mb-5 flex items-center justify-center">
                        <FileText className="w-8 h-8 text-cyan-400/30" />
                      </div>
                      <span className="text-cyan-400/60 text-[9px] font-bold uppercase tracking-widest">{post.category}</span>
                      <h3 className="text-black dark:text-white font-bold mt-2 leading-snug group-hover:text-cyan-400 transition-colors">{post.title}</h3>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
      

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-fade text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-violet-500" />
              <span className="text-violet-500">Questions &amp; Answers</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-tight">
              Web Design{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-500">FAQ</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 mt-4 text-[15px]">Everything you need to know before starting a project with us.</p>
          </div>
          <div className="space-y-0 divide-y divide-gray-200 dark:divide-white/[0.06]">
            {service.faqs.map((faq, i) => (
              <div key={i} className="wd-fade py-2">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                >
                  <h3 className={`font-bold text-[14px] transition-colors ${openFaq === i ? 'text-violet-500' : 'text-black/80 dark:text-white/80 group-hover:text-violet-500'}`}>{faq.question}</h3>
                  <span className={`text-violet-500 text-xl leading-none flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-[300px] opacity-100 pb-5' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black/40 dark:text-white/40 text-[13px] leading-[1.8] max-w-2xl">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="wd-fade p-12 md:p-20 rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#0d1225] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden shadow-sm dark:shadow-none">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-violet-500/5 rounded-full blur-[120px]" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-black text-black dark:text-white mb-6 leading-tight">
                Ready to Build Something{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-500">Beautiful?</span>
              </h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 leading-relaxed">
                Let&apos;s discuss your project and show you what a custom-designed website can do for your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-bold text-sm rounded-xl hover:shadow-[0_10px_40px_rgba(139,92,246,0.3)] transition-all hover:-translate-y-0.5">
                  Start Your Project
                </Link>
                <Link href="/pricing" className="px-10 py-4 bg-gray-100 dark:bg-white/5 text-black/80 dark:text-white/80 font-bold text-sm rounded-xl border border-gray-200 dark:border-white/10 hover:bg-gray-200 dark:hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                  View Pricing <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
