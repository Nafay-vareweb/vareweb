'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, Smartphone, Tablet, Monitor } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const deviceFrames = [
  { id: 'mobile', label: 'Mobile', icon: Smartphone, width: 'w-[110px]', height: 'h-[200px]', cols: 1 },
  { id: 'tablet', label: 'Tablet', icon: Tablet, width: 'w-[170px]', height: 'h-[220px]', cols: 2 },
  { id: 'desktop', label: 'Desktop', icon: Monitor, width: 'w-[300px]', height: 'h-[190px]', cols: 3 },
];

function HeroDeviceSwitcher() {
  const [active, setActive] = useState('desktop');

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-end justify-center gap-6 min-h-[230px]">
        {deviceFrames.map((d) => {
          const Icon = d.icon;
          const isActive = active === d.id;
          return (
            <button key={d.id} onClick={() => setActive(d.id)} className={`relative transition-all duration-500 ${isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-40 hover:opacity-70'}`}>
              <div className={`${d.width} ${d.height} rounded-xl border-2 ${isActive ? 'border-vare-purple shadow-[0_0_30px_rgba(124,77,187,0.25)]' : 'border-gray-300 dark:border-white/15'} bg-gray-50 dark:bg-white/[0.02] overflow-hidden transition-all duration-500`}>
                <div className={`flex items-center gap-1.5 px-2.5 py-1.5 border-b ${isActive ? 'border-vare-purple/20' : 'border-gray-200 dark:border-white/10'}`}>
                  <div className="flex gap-1"><div className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-white/20" /><div className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-white/20" /><div className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-white/20" /></div>
                  <span className={`text-[7px] font-bold uppercase tracking-widest ml-1 ${isActive ? 'text-vare-purple' : 'text-black/30 dark:text-white/30'}`}>{d.label}</span>
                </div>
                <div className="p-2.5 space-y-1.5">
                  <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-2/3" />
                  <div className="h-1 bg-black/5 dark:bg-white/6 rounded w-1/2" />
                  <div className={`grid gap-1.5 pt-1.5`} style={{ gridTemplateColumns: `repeat(${d.cols}, minmax(0, 1fr))` }}>
                    {Array.from({ length: d.cols }).map((_, i) => (
                      <div key={i} className={`rounded-md transition-all duration-500 ${isActive ? 'bg-gradient-to-br from-vare-purple/30 to-vare-pink/20' : 'bg-black/5 dark:bg-white/8'}`} style={{ height: d.id === 'mobile' ? '28px' : '36px' }} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-1.5 mt-3">
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-vare-purple' : 'text-black/30 dark:text-white/30'}`} />
                <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-vare-purple' : 'text-black/30 dark:text-white/30'}`}>{d.label}</span>
              </div>
            </button>
          );
        })}
      </div>
      <p className="text-[11px] text-black/30 dark:text-white/25">Click a device to preview the layout shift</p>
    </div>
  );
}

const breakpointWidths = [
  { id: 'mobile', label: 'Mobile', px: '375px', cols: 1, w: '30%' },
  { id: 'tablet', label: 'Tablet', px: '768px', cols: 2, w: '55%' },
  { id: 'laptop', label: 'Laptop', px: '1280px', cols: 3, w: '80%' },
  { id: 'desktop', label: 'Large Desktop', px: '1920px', cols: 4, w: '100%' },
];

function LiveBreakpointResizer() {
  const [active, setActive] = useState(0);
  const bp = breakpointWidths[active];

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="flex items-center gap-3"><Monitor className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">Live Breakpoint Resizer</span></div>
        <span className="text-[10px] text-black/30 dark:text-white/20 font-mono">{bp.px}</span>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-center gap-2 mb-6">
          {breakpointWidths.map((b, i) => (
            <button key={b.id} onClick={() => setActive(i)} className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${active === i ? 'bg-vare-purple text-white' : 'bg-white dark:bg-white/[0.04] text-black/40 dark:text-white/30 border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30'}`}>{b.label}</button>
          ))}
        </div>
        <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4 overflow-hidden">
          <div className="mx-auto transition-all duration-700 ease-out" style={{ width: bp.w }}>
            <div className="rounded-lg border border-gray-200 dark:border-white/[0.06] overflow-hidden">
              <div className="flex items-center gap-1.5 px-3 py-2 border-b border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
                <div className="flex gap-1"><div className="w-2 h-2 rounded-full bg-red-400/50" /><div className="w-2 h-2 rounded-full bg-amber-400/50" /><div className="w-2 h-2 rounded-full bg-emerald-400/50" /></div>
                <span className="text-[9px] text-black/30 dark:text-white/20 ml-2">yoursite.com</span>
              </div>
              <div className="p-3 space-y-2">
                <div className="h-2.5 bg-vare-purple/30 rounded w-1/3" />
                <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-2/3" />
                <div className="grid gap-2 pt-2 transition-all duration-700" style={{ gridTemplateColumns: `repeat(${bp.cols}, minmax(0, 1fr))` }}>
                  {Array.from({ length: bp.cols }).map((_, i) => (
                    <div key={i} className="rounded-md bg-gradient-to-br from-vare-purple/15 to-vare-pink/10 border border-vare-purple/10 transition-all duration-700" style={{ height: '44px' }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.06] p-3 text-center">
            <p className="text-[9px] text-black/25 dark:text-white/15 uppercase tracking-widest mb-1">Layout Columns</p>
            <p className="text-vare-purple text-lg font-black">{bp.cols}</p>
          </div>
          <div className="rounded-lg bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.06] p-3 text-center">
            <p className="text-[9px] text-black/25 dark:text-white/15 uppercase tracking-widest mb-1">Breakpoint Width</p>
            <p className="text-vare-purple text-lg font-black">{bp.px}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ResponsiveDesignLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.rd-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="bg-white dark:bg-[#0a0e1a]">

      {/* ─── Hero ─── */}
      <section className="relative pt-40 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]" />
        <div className="absolute top-1/4 left-1/6 w-[600px] h-[600px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.05] rounded-full blur-[150px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <nav className="rd-fade flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span><span>Web Design</span><span>/</span>
                <span className="text-black dark:text-white">Responsive Design</span>
              </nav>
              <div className="rd-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">Responsive Design</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/40 dark:text-white/40">2026</span>
                </span>
              </div>
              <h1 className="rd-fade text-[clamp(2.2rem,5vw,4rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Designed for Every Screen.<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Not Just Resized to Fit One.</span>
              </h1>
              <p className="rd-fade text-black/60 dark:text-white/45 text-[16px] leading-[1.75] mb-10 max-w-[520px]">
                Genuinely mobile-first responsive design — real tap targets, real breakpoints, and layouts built for how your site actually gets used, not a desktop design technically squeezed into a smaller window.
              </p>
              <div className="rd-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Mobile Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">See Our Work</Link>
              </div>
              <div className="rd-fade flex flex-wrap items-end gap-8 sm:gap-12">
                {[{v:'60%+',l:'Avg. traffic share from mobile'},{v:'100%',l:'Mobile-first design process'},{v:'+85%',l:'Avg. mobile conversion lift'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            {/* Interactive Device Switcher */}
            <div className="rd-fade hidden lg:flex justify-center">
              <HeroDeviceSwitcher />
            </div>
          </div>
        </div>
      </section>

      {/* Platform bar */}
      <section className="py-5 sm:py-6 border-y border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 sm:justify-between">
          <span className="text-[10px] font-bold text-black/30 dark:text-white/20 uppercase tracking-[0.15em] flex-shrink-0">Designed and Tested Across</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['Phones','Tablets','Foldables','Laptops','Large Desktops'].map(p => (
              <span key={p} className="text-black/60 dark:text-white/50 text-[11px] sm:text-xs lg:text-sm font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Live Breakpoint Resizer ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rd-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              Watch a Layout <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Reflow in Real Time</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 mt-4 max-w-xl mx-auto">Click each breakpoint to see how a genuinely responsive layout adapts — not just shrinking, but restructuring columns and content for that screen.</p>
          </div>
          <div className="rd-fade"><LiveBreakpointResizer /></div>
        </div>
      </section>

      {/* ─── Six Ways ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rd-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">&ldquo;Responsive&rdquo; Sites Still Fail</span></h2>
          </div>
          <div className="rd-fade rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/60 dark:text-white/50 text-[14px] leading-[1.7]">Most sites that technically pass a &ldquo;responsive&rdquo; check still fail in practice — content squeezed rather than redesigned for mobile, tap targets too small for real fingers, and entire features that quietly disappear below a certain screen width.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'Desktop Design, Just Squeezed Smaller',d:'Technically resizes to fit a phone screen, but the layout, content density, and hierarchy were never actually redesigned for how someone uses a site one-handed on the go.',fix:'Design mobile-first from the start',fixd:', so the mobile layout is a genuine design decision, not a fallback the desktop design happens to survive.'},
              {n:'Pain Point 02',t:'Tap Targets Too Small for Real Fingers',d:'Buttons and links sized and spaced for a precise mouse cursor, not a fingertip — leading to mis-taps, frustration, and abandoned forms on the device most visitors actually use.',fix:'Design tap targets to real accessibility standards',fixd:', with spacing that accounts for actual finger size, not just visual aesthetics.'},
              {n:'Pain Point 03',t:'The Awkward Middle Nobody Tested',d:'Looks fine on a phone, looks fine on a desktop, and breaks visibly somewhere in between — the tablet and foldable widths most "responsive" sites never actually get tested against.',fix:'Test real breakpoints, not just two sizes',fixd:', so the layout holds up across the full range of devices people actually use.'},
              {n:'Pain Point 04',t:'Most Traffic Is Mobile. Most Design Effort Isn\'t.',d:'The majority of visitors arrive on a phone, yet design review, stakeholder feedback, and polish overwhelmingly happen on a desktop monitor — meaning most users never see the version that got the most attention.',fix:'Review and approve the mobile version first',fixd:', treating it as the primary design, not an afterthought to sign off on later.'},
              {n:'Pain Point 05',t:'Features That Quietly Disappear on Mobile',d:'Filters, comparison tools, or key content present on desktop but silently dropped on smaller screens — a real feature gap, not just a layout adjustment.',fix:'Adapt features for mobile, don\'t remove them',fixd:' — every core function should exist on every screen size, even if the interaction pattern changes.'},
              {n:'Pain Point 06',t:'Google Is Judging the Mobile Version, Whether You Designed for It or Not',d:'Google\'s mobile-first indexing means the mobile version of your site is what gets crawled and ranked, primarily — a weak mobile experience is now a direct SEO problem, not just a UX complaint.',fix:'Treat mobile performance as an SEO requirement',fixd:', since Google is already evaluating your site that way regardless of design priority.'},
            ].map((p,i) => (
              <div key={i} className="rd-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="inline-flex px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider mb-4">{p.n}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{p.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7] mb-5">{p.d}</p>
                <div className="flex items-start gap-2.5 pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                  <div className="w-6 h-6 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0 mt-0.5"><span className="text-[8px] font-black text-vare-purple">FIX</span></div>
                  <p className="text-black/50 dark:text-white/40 text-[12px] leading-[1.6]"><strong className="text-vare-purple">{p.fix}</strong>{p.fixd}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Approach ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rd-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">&ldquo;Responsive&rdquo; Is a Result. <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Mobile-First Is How You Get There.</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/60 dark:text-white/50 text-[14px] leading-[1.7]">Mobile-first design means designing for the smallest, most constrained screen first, then progressively enhancing the layout for larger screens — the opposite order of how most &ldquo;responsive&rdquo; sites are actually built.</p>
              </div>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-4">A lot of sites that call themselves responsive were designed for desktop and made to &ldquo;work&rdquo; on mobile afterward, by hiding elements, shrinking text, and hoping the layout holds together. That order produces exactly the problems most people associate with bad mobile experiences — because mobile was never the design target, just a constraint to survive.</p>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75]">We design in the opposite direction: starting from the smallest screen, where every design decision has to earn its place, then expanding the layout as more space becomes available. The result is a site that feels designed at every size, not patched at the smaller ones.</p>
            </div>
            <div className="rd-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">Desktop-First, &ldquo;Made Responsive&rdquo;</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">VareWeb Mobile-First Design</span></div>
                </div>
                {[
                  ['Designed for desktop, shrunk for mobile','Designed for mobile, expanded for desktop'],
                  ['Tap targets sized for a mouse cursor','Tap targets sized for real fingers'],
                  ['Tested at two screen sizes','Tested across the full breakpoint range'],
                  ['Features hidden on smaller screens','Features adapted, never silently removed'],
                ].map(([gen,vw],i) => (
                  <div key={i} className="grid grid-cols-2 border-b border-gray-100 dark:border-white/[0.04] last:border-0">
                    <div className="px-5 py-4 border-r border-gray-200 dark:border-white/[0.06]"><p className="text-black/40 dark:text-white/30 text-[12px] leading-[1.6]">{gen}</p></div>
                    <div className="px-5 py-4"><p className="text-black/60 dark:text-white/50 text-[12px] leading-[1.6]">{vw}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Built & Tested Across Every Width ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rd-fade mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Built &amp; Tested Across Every Width</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Same Page, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Designed for Each Screen It Actually Appears On</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Not just a layout that survives resizing — specific design decisions made at each breakpoint.</p>
          </div>
          <div className="rd-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
            <div className="hidden md:grid grid-cols-[140px_1fr_1fr] gap-0 px-6 py-4 border-b border-gray-200 dark:border-white/[0.06]">
              <span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">Breakpoint</span>
              <span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">What Changes</span>
              <span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">Why</span>
            </div>
            {[
              {bp:'Mobile',px:'< 480px',what:'Single-column layout, stacked navigation, largest tap targets, content prioritized by what matters most.',why:'The most constrained screen forces the clearest priorities — what survives here matters most everywhere.'},
              {bp:'Tablet',px:'480–1024px',what:'Two-column layouts where appropriate, expanded navigation, adjusted spacing for a larger touch surface.',why:'Tablets are touch devices with more space — not a phone layout stretched, not a desktop layout shrunk.'},
              {bp:'Laptop',px:'1024–1440px',what:'Multi-column layouts, hover states introduced, full navigation, expanded content density.',why:'The first breakpoint where mouse-and-keyboard interaction patterns genuinely apply.'},
              {bp:'Large Desktop',px:'1440px+',what:'Constrained max-width content with intentional whitespace, not content stretched edge to edge.',why:'More screen space doesn\'t mean more content per view — readability still has a limit.'},
            ].map((row,i) => (
              <div key={i} className="border-b border-gray-100 dark:border-white/[0.04] last:border-0">
                <div className="hidden md:grid grid-cols-[140px_1fr_1fr] gap-0 px-6 py-5 items-start">
                  <div><p className="text-black dark:text-white text-sm font-bold">{row.bp}</p><p className="text-vare-purple text-[11px] mt-0.5">{row.px}</p></div>
                  <p className="text-black/50 dark:text-white/40 text-[13px] leading-[1.6] pr-4">{row.what}</p>
                  <p className="text-black/40 dark:text-white/30 text-[13px] leading-[1.6]">{row.why}</p>
                </div>
                <div className="md:hidden px-5 py-5">
                  <p className="text-black dark:text-white text-sm font-bold mb-0.5">{row.bp} <span className="text-vare-purple text-[11px] font-normal ml-1">{row.px}</span></p>
                  <p className="text-black/50 dark:text-white/40 text-[13px] leading-[1.6] mt-2"><strong className="text-black/70 dark:text-white/60 font-bold">What changes: </strong>{row.what}</p>
                  <p className="text-black/40 dark:text-white/30 text-[13px] leading-[1.6] mt-2"><strong className="text-black/70 dark:text-white/60 font-bold">Why: </strong>{row.why}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Mobile-First Indexing ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rd-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Mobile-First Indexing</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Google Doesn&apos;t See Your Desktop Site. <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">It Sees Your Mobile One.</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">Since Google moved to mobile-first indexing, the mobile version of a site is what gets crawled, evaluated, and ranked for most searches — meaning mobile usability issues that once felt like a UX nice-to-have are now a direct, measurable SEO factor.</p>
              <div className="space-y-5">
                {[
                  {code:'TAP',t:'Tap Target Sizing',d:'Buttons and links sized to accessibility standards, reducing mis-taps and the frustration that drives bounce.'},
                  {code:'CWV',t:'Mobile Core Web Vitals',d:'Load time, interactivity, and layout stability benchmarked specifically on mobile, not just desktop.'},
                  {code:'PAR',t:'Content Parity',d:'The same core content and functionality available on mobile as desktop, since Google indexes what mobile users actually see.'},
                  {code:'VPT',t:'Proper Viewport Configuration',d:'Correct technical setup so mobile rendering is accurate and consistent, not just visually approximate.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/40 dark:text-white/35 text-[12px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rd-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-5">Mobile Experience Health Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Mobile Core Web Vitals',v:'All green ✓',c:'text-emerald-500'},
                    {l:'Tap target compliance',v:'100%',c:'text-emerald-500'},
                    {l:'Content parity (mobile vs. desktop)',v:'100%',c:'text-emerald-500'},
                    {l:'Breakpoints tested',v:'12 widths',c:'text-emerald-500'},
                    {l:'Mobile-first indexing ready',v:'Yes •',c:'text-vare-purple'},
                  ].map((row,i) => (
                    <div key={i} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                      <span className="text-black/60 dark:text-white/50 text-sm">{row.l}</span>
                      <span className={`text-sm font-bold ${row.c}`}>{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── What's Included ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rd-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Responsive Design Engagement</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Mobile-first design, real breakpoint testing, and the technical setup that keeps every screen size genuinely usable.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'MFD',t:'Mobile-First Design Process',d:'Design starting from the smallest screen and expanding outward, so mobile is the primary design, not the afterthought.'},
              {code:'TAP',t:'Touch-Optimized Interactions',d:'Tap targets, spacing, and gestures designed for real fingers on real devices, not a mouse cursor\'s precision.'},
              {code:'BPT',t:'Full Breakpoint Testing',d:'Layouts tested across the full range of real device widths, not just a phone and a desktop monitor.'},
              {code:'PAR',t:'Feature & Content Parity',d:'Every core feature and piece of content available on every screen size, adapted to fit, never silently dropped.'},
              {code:'CWV',t:'Mobile Performance Optimization',d:'Image optimization, lazy loading, and clean code keeping mobile load times fast — the screen most visitors actually use.'},
              {code:'SEO',t:'Mobile-First Indexing Readiness',d:'Technical setup and content parity built around how Google actually crawls and ranks your site in 2026.'},
            ].map((c,i) => (
              <div key={i} className="rd-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{c.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Process + Stats ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rd-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Mobile Screen <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Outward</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Mobile',t:'Mobile-First Design',d:'Design starts at the smallest screen, forcing the clearest content and feature priorities before any larger layout is considered.'},
              {n:'02 / Expand',t:'Tablet & Laptop Layouts',d:'The design expands progressively, with deliberate decisions made at each breakpoint, not just a stretched mobile layout.'},
              {n:'03 / Test',t:'Real Device Testing',d:'Testing across actual phones, tablets, and browsers, not just a browser\'s resize simulator.'},
              {n:'04 / Verify',t:'Mobile Performance Verification',d:'Core Web Vitals and mobile-first indexing readiness checked before launch, not discovered after.'},
            ].map((s,i) => (
              <div key={i} className="rd-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{s.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'60%+',l:'Avg. Traffic Share From Mobile'},{v:'+85%',l:'Avg. Mobile Conversion Lift'},{v:'12',l:'Breakpoint Widths Tested'},{v:'4.9/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="rd-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rd-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Screens, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Real Conversions</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A sample of responsive design engagements across retail, hospitality, and professional services clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {tag:'Furniture & Interior · Redesign',client:'Aurelio Home',s1:'+85%',s1l:'Mobile Conversion Rate',s2:'1.3s',s2l:'Mobile Load Time',q:'"Mobile finally converts as well as desktop, not just gets more traffic."',qa:'Aurelio Home'},
              {tag:'Hospitality · Reservations',client:'Epicurean Group',s1:'+95%',s1l:'Mobile Reservations',s2:'100%',s2l:'Tap Target Compliance',q:'"Booking a table on a phone finally takes seconds, not several frustrated taps."',qa:'Epicurean Group'},
              {tag:'Fashion · Shopify',client:'JacketsHive',s1:'+78%',s1l:'Mobile Revenue',s2:'-45%',s2l:'Mobile Bounce Rate',q:'"We didn\'t realize how many mobile shoppers we were losing at checkout."',qa:'JacketsHive'},
            ].map((cs,i) => (
              <div key={i} className="rd-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-br from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-md bg-gray-200 dark:bg-white/[0.04] border border-gray-300 dark:border-white/[0.06] aspect-[2/3]" />
                    <div className="rounded-md bg-gray-200 dark:bg-white/[0.04] border border-gray-300 dark:border-white/[0.06] aspect-[2/3]" />
                    <div className="rounded-md bg-gray-200 dark:bg-white/[0.04] border border-gray-300 dark:border-white/[0.06] aspect-[2/3]" />
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em]">{cs.tag}</span>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mt-1 mb-4">{cs.client}</h3>
                  <div className="flex gap-6 mb-4">
                    <div><span className="text-vare-purple text-xl font-black">{cs.s1}</span><p className="text-black/25 dark:text-white/20 text-[10px] mt-0.5">{cs.s1l}</p></div>
                    <div><span className="text-vare-purple text-xl font-black">{cs.s2}</span><p className="text-black/25 dark:text-white/20 text-[10px] mt-0.5">{cs.s2l}</p></div>
                  </div>
                  <div className="pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                    <p className="text-black/40 dark:text-white/30 text-[12px] italic leading-[1.6]">{cs.q}</p>
                    <p className="text-black/25 dark:text-white/15 text-[10px] mt-2">— {cs.qa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center"><Link href="/portfolio" className="inline-flex px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">View All Case Studies</Link></div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rd-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">Responsive Design <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-3 text-sm">Straight answers to the questions we hear most often from new clients.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'Isn\'t our site already responsive? It resizes fine.',a:'Resizing without breaking is the bare minimum, not the same as being genuinely well-designed for mobile. Most "responsive" sites still have oversized desktop content squeezed into a smaller layout, small tap targets, or features that quietly disappear — a quick audit usually surfaces these clearly.'},
              {q:'What\'s the actual difference between "responsive" and "mobile-first"?',a:'Responsive describes the result — a layout that adapts across screen sizes. Mobile-first describes the process — designing for the smallest screen first, then expanding. You can build a technically responsive site without ever designing mobile-first, which is exactly how most of the common mobile usability problems happen.'},
              {q:'How does mobile design actually affect our SEO?',a:'Since Google uses mobile-first indexing, the mobile version of your site is primarily what gets crawled and ranked. Slow mobile load times, poor mobile Core Web Vitals, or content missing on mobile all directly affect rankings, not just mobile user experience.'},
              {q:'Do you test on real devices or just browser simulators?',a:'Both — browser simulators catch most layout issues quickly, but real device testing catches things simulators miss, like actual tap accuracy, real-world load times on mobile networks, and OS-specific rendering quirks.'},
              {q:'Can you fix mobile issues on our existing site, or does it need a full rebuild?',a:'It depends on the audit. Some mobile issues are targeted fixes — tap target sizing, content parity, performance. If the underlying structure was never genuinely designed mobile-first, a more substantial rebuild usually delivers better results than patching around the root cause.'},
              {q:'How many breakpoints do you actually design for?',a:'We design and test across the full practical range — mobile, tablet, laptop, and large desktop — rather than just two or three fixed sizes, since real visitors arrive at a much wider range of actual screen widths than most "responsive" testing accounts for.'},
            ].map((faq,i) => (
              <div key={i} className="rd-fade">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-6 text-left">
                  <span className={`text-sm font-bold transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{faq.q}</span>
                  <span className={`text-vare-purple transition-transform duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openFaq === i ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Your Project</span></span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What Mobile Visitors <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Are Actually Experiencing</span></h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">Get a free mobile audit and see exactly where your site breaks down, slows down, or loses visitors on the screen most people actually use.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Mobile Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Mobile Audit','Real Device Testing','No Long-Term Lock-In'].map((t,i) => (
                  <span key={i} className="text-black/25 dark:text-white/20 text-[11px]">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
