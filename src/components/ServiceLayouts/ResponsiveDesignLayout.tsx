'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, Smartphone, Tablet, Monitor } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceBlogSection from '../ServiceBlogSection';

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
            <button key={d.id} onClick={() => setActive(d.id)} className={`relative transition-all duration-500 ${isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-90 hover:opacity-100'}`}>
              <div className={`${d.width} ${d.height} rounded-xl border-2 ${isActive ? 'border-vare-purple shadow-[0_0_30px_rgba(124,77,187,0.25)]' : 'border-black dark:border-white'} bg-gray-50 dark:bg-white/[0.02] overflow-hidden transition-all duration-500`}>
                <div className={`flex items-center gap-1.5 px-2.5 py-1.5 border-b ${isActive ? 'border-vare-purple/20' : 'border-gray-200 dark:border-white/10'}`}>
                  <div className="flex gap-1"><div className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white" /><div className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white" /><div className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white" /></div>
                  <span className={`text-[7px] font-bold uppercase tracking-widest ml-1 ${isActive ? 'text-vare-purple' : 'text-black/30 dark:text-white/30'}`}>{d.label}</span>
                </div>
                <div className="p-2.5 space-y-1.5">
                  <div className="h-1.5 bg-black/10 dark:bg-white/10 rounded w-2/3" />
                  <div className="h-1 bg-black/10 dark:bg-white/10 rounded w-1/2" />
                  <div className={`grid gap-1.5 pt-1.5`} style={{ gridTemplateColumns: `repeat(${d.cols}, minmax(0, 1fr))` }}>
                    {Array.from({ length: d.cols }).map((_, i) => (
                      <div key={i} className={`rounded-md transition-all duration-500 ${isActive ? 'bg-gradient-to-br from-vare-purple/30 to-vare-pink/20' : 'bg-black/10 dark:bg-white/10'}`} style={{ height: d.id === 'mobile' ? '28px' : '36px' }} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-1.5 mt-3">
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-vare-purple' : 'text-black dark:text-white'}`} />
                <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{d.label}</span>
              </div>
            </button>
          );
        })}
      </div>
      <p className="text-xs text-black/55 dark:text-white/50">Click a device to preview the layout shift</p>
    </div>
  );
}

const breakpointWidths = [
  { id: 'mobile', label: '375px', px: '375px', cols: 1, w: '30%' },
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
        <span className="text-xs text-black/55 dark:text-white/50 font-mono">{bp.px}</span>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-center gap-2 mb-6">
          {breakpointWidths.map((b, i) => (
            <button key={b.id} onClick={() => setActive(i)} className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${active === i ? 'bg-vare-purple text-white' : 'bg-white dark:bg-white/[0.04] text-black/60 dark:text-white/55 border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30'}`}>{b.label}</button>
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
              <nav className="rd-fade flex items-center gap-2 text-[13px] text-black/60 dark:text-white/60 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span><span>Web Design</span><span>/</span>
                <span className="text-black dark:text-white">Responsive Design</span>
              </nav>
              <div className="rd-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple animate-pulse" />
                  <span className="text-black/60 dark:text-white/60">Responsive Web Design Services</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">Dallas, TX</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">2026</span>
                </span>
              </div>
              <h1 className="rd-fade text-[clamp(2rem,4vw,3rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Responsive Web Design Services Built for Every Screen &ndash; <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Not Just Resized to Fit One</span>
              </h1>
              <p className="rd-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[520px]">
                Vareweb delivers responsive website design services for businesses in Texas and across the USA &ndash; genuinely mobile-first, with real tap targets, real breakpoints, and layouts designed for how your site actually gets used, not a desktop build technically squeezed into a smaller window.
              </p>
              <div className="rd-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Mobile Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">See Our Work</Link>
              </div>
              <div className="rd-fade flex flex-wrap items-end gap-8 sm:gap-12">
                {[{v:'60%+',l:'Avg. traffic share from mobile'},{v:'100%',l:'Mobile-first design process'},{v:'+85%',l:'Avg. mobile conversion lift'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.l}</div></div>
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
          <span className="text-xs font-bold text-black/75 dark:text-white/75 uppercase tracking-[0.15em] flex-shrink-0">Designed and Tested Across</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['Phones','Tablets','Foldables','Laptops','Large Desktops'].map(p => (
              <span key={p} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Live Breakpoint Resizer ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rd-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              Watch a Layout <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Reflow in Real Time</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 mt-4 max-w-xl mx-auto">Click each breakpoint to see how a genuinely responsive layout adapts &ndash; not just shrinking, but restructuring columns and content for that specific screen. This is the difference between a desktop design that survives mobile and responsive website design services built mobile-first.</p>
          </div>
          <div className="rd-fade"><LiveBreakpointResizer /></div>
        </div>
      </section>

      {/* ─── Six Ways ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rd-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">&ldquo;Responsive&rdquo; Sites Still Fail on Mobile</span></h2>
          </div>
          <div className="rd-fade rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">Most sites that technically pass a &ldquo;responsive&rdquo; check still fail in practice &ndash; content squeezed rather than redesigned for mobile, tap targets too small for real fingers, and entire features that quietly disappear below a certain screen width. These are the six patterns we find most consistently in mobile audits.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'Desktop Design, Just Squeezed Smaller',d:'Technically resizes to fit a phone screen, but the layout, content density, and hierarchy were never actually reconsidered for how someone uses a site one-handed on the go. A three-column feature grid shrunken to a 375px viewport isn\'t a mobile experience - it\'s a desktop experience on a smaller stage.',fix:'Design mobile-first from the start, so the mobile layout is a genuine design decision with its own hierarchy and priority order',fixd:' - not a fallback the desktop layout happens to survive when the viewport narrows.'},
              {n:'Pain Point 02',t:'Tap Targets Too Small for Real Fingers',d:'Buttons and links sized and spaced for a precise mouse cursor, not a fingertip - leading to mis-taps, frustrated form abandonment, and bounce on the device where most visitors arrive. WCAG 2.5.5 recommends a minimum 44x44 CSS pixel touch target. Most "responsive" sites never meet it.',fix:'Design tap targets to real accessibility standards, with spacing that accounts for where most visitors arrive and the real-world variation in how accurately people tap a glass surface',fixd:' - not just visual aesthetics at 1:1 on a desktop monitor.'},
              {n:'Pain Point 03',t:'The Awkward Middle Nobody Tested',d:'Looks fine on a 375px phone, looks fine on a 1440px desktop, and breaks visibly somewhere in the 600px to 1024px range that most "responsive" sites never actually get tested against - the tablet and foldable widths where real users on iPads and Galaxy Folds live.',fix:'Test the full practical breakpoint range, not just two endpoints. Our responsive web design service covers every real-world width from 375px to 1440px+, with specific design decisions made at each breakpoint',fixd:' rather than hoping CSS auto-layout fills the gap correctly.'},
              {n:'Pain Point 04',t:'Most Traffic Is Mobile. Most Design Effort Isn\'t.',d:'The majority of visitors arrive on a phone, yet design reviews, stakeholder feedback, and polish hours overwhelmingly happen on a desktop monitor - meaning the version most users actually see never received the most attention. This structural mismatch is baked into most design processes.',fix:'Review and approve the mobile version first at every design milestone',fixd:' - treating it as the primary design deliverable, not an afterthought to sign off on after the desktop has been pixel-polished for three rounds of revisions.'},
              {n:'Pain Point 05',t:'Features That Quietly Disappear on Smaller Screens',d:'Comparison tables, filter sidebars, product configurators, or key social proof elements present on desktop but silently hidden on mobile via display:none - a real feature gap, not just a layout adjustment. Features hidden from mobile users are also hidden from Google\'s mobile-first crawler.',fix:'Adapt features for every screen size rather than removing them. Every core function should be available on every device, even if the interaction pattern changes from a sidebar panel to a bottom sheet or a collapsible accordion',fixd:'. Responsive website design services built correctly never sacrifice functionality for convenience.'},
              {n:'Pain Point 06',t:'Google Is Judging the Mobile Version Whether You Designed for It or Not',d:'Since Google moved to mobile-first indexing, Googlebot primarily crawls and evaluates the mobile version of every site it encounters - not the desktop version your team spent three months perfecting. A weak mobile experience is now a direct, measurable SEO problem with ranking consequences, not just a UX complaint from a segment of users.',fix:'Treat mobile performance as an SEO requirement from the first day of design, since Google is already evaluating your site that way',fixd:'. Core Web Vitals scores on mobile - LCP, CLS, and INP - affect organic rankings independently of content quality or link authority.'},
            ].map((p,i) => (
              <div key={i} className="rd-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="inline-flex px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider mb-4">{p.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{p.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7] mb-5">{p.d}</p>
                <div className="flex items-start gap-2.5 pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                  <div className="w-6 h-6 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0 mt-0.5"><span className="text-[8px] font-black text-vare-purple">FIX</span></div>
                  <p className="text-black/65 dark:text-white/55 text-[13px] leading-[1.6]"><strong className="text-vare-purple">{p.fix}</strong>{p.fixd}</p>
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
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">&ldquo;Responsive&rdquo; Is a Result. <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Mobile-First Is How You Get There.</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">Mobile-first design means designing for the smallest, most constrained screen first, then progressively enhancing the layout for larger screens &ndash; the opposite order from how most &ldquo;responsive&rdquo; sites are actually built. A lot of sites that call themselves responsive were designed for desktop and made to technically &ldquo;work&rdquo; on mobile afterward, by hiding elements, shrinking type, and hoping the layout held together. That order produces exactly the problems most people associate with bad mobile experiences, because mobile was never the design target. It was a constraint to survive.</p>
              </div>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75]">As a responsive web design company that has built across hundreds of screen configurations, we design in the opposite direction: starting from the smallest screen, where every design decision has to earn its place with no extra space to hide in, then expanding the layout as more space becomes available. The result is a responsive web design service that feels intentionally designed at every breakpoint, not assembled at large and then patched at the smaller ones.</p>
            </div>
            <div className="rd-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">Desktop-First, &ldquo;Made Responsive&rdquo;</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">Vareweb Mobile-First Design</span></div>
                </div>
                {[
                  ['Designed for desktop, shrunk for mobile','Designed for mobile, expanded for desktop'],
                  ['Tap targets sized for a mouse cursor','Tap targets sized for real fingers at 44x44px minimum'],
                  ['Tested at two screen sizes, maybe three','Tested across the full practical breakpoint range'],
                  ['Features hidden on smaller screens with display:none','Features adapted for every screen size, never silently removed'],
                ].map(([gen,vw],i) => (
                  <div key={i} className="grid grid-cols-2 border-b border-gray-100 dark:border-white/[0.04] last:border-0">
                    <div className="px-5 py-4 border-r border-gray-200 dark:border-white/[0.06]"><p className="text-black/60 dark:text-white/55 text-[13px] leading-[1.6]">{gen}</p></div>
                    <div className="px-5 py-4"><p className="text-black/60 dark:text-white/50 text-[13px] leading-[1.6]">{vw}</p></div>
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Built &amp; Tested Across Every Width</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Same Page, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Designed for Each Screen It Actually Appears On</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Not just a layout that survives resizing &ndash; specific design decisions made at each breakpoint. This is what separates a genuine responsive web design agency from a studio that adds a media query at 768px and calls the site responsive.</p>
          </div>
          <div className="rd-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
            <div className="hidden md:grid grid-cols-[140px_1fr_1fr] gap-0 px-6 py-4 border-b border-gray-200 dark:border-white/[0.06]">
              <span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">Breakpoint</span>
              <span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">What Changes</span>
              <span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">Why</span>
            </div>
            {[
              {bp:'Mobile',px:'< 488px',what:'Single-column layout, stacked navigation, largest tap targets, content prioritized by what matters most to a one-handed user making a quick decision.',why:'The most constrained screen forces the clearest priorities - what survives and works well here matters most everywhere else too.'},
              {bp:'Tablet',px:'480–1024px',what:'Two-column layouts where appropriate, expanded navigation, adjusted spacing for a larger touch surface - including foldable states where applicable.',why:'Tablets and foldables are touch devices with more space - not a phone layout stretched, not a desktop layout shrunk. They need specific design consideration.'},
              {bp:'Laptop',px:'1024–1448px',what:'Multi-column layouts, hover states introduced deliberately, full navigation, expanded content density appropriate for a seated reading experience.',why:'The first breakpoint where mouse-and-keyboard interaction patterns genuinely apply - hover states, tooltips, and precise clicking all become available here.'},
              {bp:'Large Desktop',px:'1440px+',what:'Constrained max-width content with intentional whitespace, not content stretched edge-to-edge on a 32-inch monitor.',why:'More screen space doesn\'t mean more content per view - readability still has a limit, and line lengths beyond 70-80 characters reduce comprehension.'},
            ].map((row,i) => (
              <div key={i} className="border-b border-gray-100 dark:border-white/[0.04] last:border-0">
                <div className="hidden md:grid grid-cols-[140px_1fr_1fr] gap-0 px-6 py-5 items-start">
                  <div><p className="text-black dark:text-white text-sm font-bold">{row.bp}</p><p className="text-vare-purple text-[11px] mt-0.5">{row.px}</p></div>
                  <p className="text-black/65 dark:text-white/55 text-base leading-[1.6] pr-4">{row.what}</p>
                  <p className="text-black/60 dark:text-white/55 text-base leading-[1.6]">{row.why}</p>
                </div>
                <div className="md:hidden px-5 py-5">
                  <p className="text-black dark:text-white text-sm font-bold mb-0.5">{row.bp} <span className="text-vare-purple text-[11px] font-normal ml-1">{row.px}</span></p>
                  <p className="text-black/65 dark:text-white/55 text-base leading-[1.6] mt-2"><strong className="text-black/70 dark:text-white/60 font-bold">What changes: </strong>{row.what}</p>
                  <p className="text-black/60 dark:text-white/55 text-base leading-[1.6] mt-2"><strong className="text-black/70 dark:text-white/60 font-bold">Why: </strong>{row.why}</p>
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
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Mobile-First Indexing</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Google Doesn&apos;t See Your Desktop Site. <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">It Sees Your Mobile One.</span></h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-8">Since Google completed its transition to mobile-first indexing, Googlebot primarily crawls and evaluates the mobile version of every site it encounters &ndash; meaning mobile usability issues that once felt like a UX preference are now direct, measurable ranking factors. Strong responsive web design services in Texas and everywhere else must account for this first, not as an optional enhancement.</p>
              <div className="space-y-5">
                {[
                  {code:'TAP',t:'Tap Target Sizing',d:'Buttons, links, and interactive elements sized to WCAG accessibility standards, reducing mis-taps and the bounce that follows when a visitor tries to click a 20px link with a finger and hits something else twice before giving up.'},
                  {code:'CWV',t:'Mobile Core Web Vitals',d:'LCP (Largest Contentful Paint), CLS (Cumulative Layout Shift), and INP (Interaction to Next Paint) benchmarked specifically on mobile - the scores Google\'s ranking algorithm uses, not the desktop Lighthouse number that looks better in a report.'},
                  {code:'PAR',t:'Content Parity',d:'The same core content and functionality available on mobile as on desktop, because Google indexes what the mobile crawler actually sees - content hidden on mobile via display:none doesn\'t just disappear for users, it disappears from the index.'},
                  {code:'VPT',t:'Proper Viewport Configuration',d:'Correct viewport meta tag configuration, font scaling behavior, and CSS rendering setup so Google\'s mobile crawler sees an accurate representation of the experience - not a zoomed-out desktop layout being reported as mobile-compatible.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/60 dark:text-white/55 text-[13px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rd-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest mb-5">Mobile Experience Health Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Mobile Core Web Vitals',v:'All green',c:'text-emerald-500'},
                    {l:'Tap target compliance',v:'100%',c:'text-emerald-500'},
                    {l:'Content parity (mobile vs. desktop)',v:'100%',c:'text-emerald-500'},
                    {l:'Breakpoints tested',v:'12 widths',c:'text-emerald-500'},
                    {l:'Mobile-first indexing ready',v:'Yes',c:'text-vare-purple'},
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Responsive Web Design Service Engagement</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Mobile-first design, real breakpoint testing, and technical mobile SEO setup &ndash; the three components that make responsive website design services produce sites that actually perform for the majority of visitors who arrive on a phone.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'MFD',t:'Mobile-First Design Process',d:'Design starting from the smallest screen and expanding outward - so mobile is the primary design with deliberate choices at every breakpoint, not an afterthought that gets ten minutes of attention after the desktop is signed off and "made responsive" the next day.'},
              {code:'TAP',t:'Touch-Optimized Interactions',d:'Tap targets, spacing, swipe gestures, and interactive patterns designed for how people actually use touchscreens in the real world - not for how those interactions look in a desktop design tool at 100% zoom with a perfectly steady mouse cursor.'},
              {code:'BPT',t:'Full Breakpoint Testing',d:'Layouts tested across 12 real-world widths including foldable device states, not just the two bookend sizes that most testing covers. The layouts that fail are almost always in the middle range - the 480px to 1024px zone that a phone-and-desktop-only test misses entirely.'},
              {code:'PAR',t:'Feature and Content Parity',d:'Every core feature and piece of content available on every screen size - adapted to fit the interaction patterns of each device, never silently dropped because adapting it was harder than hiding it with a CSS rule.'},
              {code:'CWV',t:'Mobile Performance Optimization',d:'Image optimization specifically for mobile bandwidth, aggressive lazy-loading, and clean code architecture keeping load times fast on the screen most of your visitors actually use. Mobile load time isn\'t a nice-to-have metric - it\'s a direct input to both user experience and Google\'s Core Web Vitals ranking signal.'},
              {code:'SEO',t:'Mobile-First Indexing Readiness',d:'Technical setup and content parity built specifically around how Google\'s mobile crawler evaluates and ranks sites in 2026. A site that\'s well-designed on mobile but hasn\'t been set up correctly for mobile-first indexing is still leaving ranking potential on the table.'},
            ].map((c,i) => (
              <div key={i} className="rd-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Process + Stats ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rd-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Mobile Screen <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Outward</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Mobile',t:'Mobile-First Design',d:'Design starts at 375px - the smallest common mobile width - forcing content and feature priorities to be decided before any larger layout is considered. For Texas businesses competing in specific local markets, this step also includes mobile keyword and search intent analysis, since how people search on mobile often differs meaningfully from desktop query patterns.'},
              {n:'02 / Expand',t:'Tablet and Laptop Layouts',d:'The design expands progressively with deliberate decisions made at tablet (480-1024px) and laptop (1024-1440px) widths - not a stretched mobile layout or a shrunk desktop, but specific design thinking for each context where mouse and touch behaviors differ fundamentally.'},
              {n:'03 / Test',t:'Real Device Testing',d:'Testing across 50+ real phone, tablet, and foldable device configurations - not just a browser\'s resize simulator. Real devices catch rendering differences between iOS Safari and Android Chrome, actual tap accuracy on glass surfaces, and real-world load times on 4G and 5G networks that a lab environment never replicates accurately.'},
              {n:'04 / Verify',t:'Mobile Performance Verification',d:'Core Web Vitals benchmarked on mobile specifically, viewport configuration verified, content parity confirmed, and mobile-first indexing readiness checked before any site goes live. The mobile performance report is a deliverable, not a metric discovered after launch when the organic traffic report looks wrong.'},
            ].map((s,i) => (
              <div key={i} className="rd-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{s.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'60%+',l:'Avg. Traffic Share From Mobile'},{v:'+85%',l:'Avg. Mobile Conversion Lift'},{v:'12',l:'Breakpoint Widths Tested'},{v:'4.9/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="rd-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/55 dark:text-white/50 text-xs mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rd-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Screens, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Real Conversions</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">A sample of responsive web design engagements across retail, hospitality, and fashion clients. All numbers are post-launch, measured against verified mobile baselines before the new design went live.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {tag:'Furniture and Interior · Redesign',client:'Aurelio Home',s1:'+85%',s1l:'Mobile Conversion Rate',s2:'1.3s',s2l:'Mobile Load Time',q:'"Mobile finally converts as well as desktop - not just gets more traffic that bounces."',qa:'Aurelio Home'},
              {tag:'Hospitality · Reservations',client:'Epicurean Group',s1:'+95%',s1l:'Mobile Reservations',s2:'100%',s2l:'Tap Target Compliance',q:'"Booking a table on a phone finally takes seconds, not several frustrated taps and a form error."',qa:'Epicurean Group'},
              {tag:'Fashion · Shopify',client:'JacketsHive',s1:'+78%',s1l:'Mobile Revenue',s2:'-45%',s2l:'Mobile Bounce Rate',q:'"We didn\'t realize how many mobile shoppers we were losing at checkout until the audit showed us."',qa:'JacketsHive'},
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
                  <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em]">{cs.tag}</span>
                  <h3 className="text-black dark:text-white font-bold text-base mt-1 mb-4">{cs.client}</h3>
                  <div className="flex gap-6 mb-4">
                    <div><span className="text-vare-purple text-xl font-black">{cs.s1}</span><p className="text-black/55 dark:text-white/50 text-xs mt-0.5">{cs.s1l}</p></div>
                    <div><span className="text-vare-purple text-xl font-black">{cs.s2}</span><p className="text-black/55 dark:text-white/50 text-xs mt-0.5">{cs.s2l}</p></div>
                  </div>
                  <div className="pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                    <p className="text-black/60 dark:text-white/55 text-[13px] italic leading-[1.6]">{cs.q}</p>
                    <p className="text-black/55 dark:text-white/45 text-xs mt-2">- {cs.qa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center"><Link href="/portfolio" className="inline-flex px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">View All Case Studies</Link></div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rd-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">Responsive Design <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-3 text-sm">Straight answers to what we hear most from clients before starting a responsive web design project.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'Isn\'t our site already responsive? It resizes fine.',a:'Resizing without breaking is the bare minimum, not the same as being genuinely well-designed for mobile. Most sites that technically pass a "responsive" check still have oversized desktop content squeezed into a smaller layout, tap targets too small for real fingers, or features that quietly disappear below certain widths. A quick mobile audit usually surfaces these clearly - and they show up directly in your bounce rate on mobile and Google\'s Core Web Vitals score, which affects your organic rankings regardless of how the site looks on a desktop monitor.'},
              {q:'What is the actual difference between responsive and mobile-first?',a:'Responsive describes the result - a layout that adapts across screen sizes. Mobile-first describes the process - designing for the smallest screen first, then expanding. You can build a technically responsive site without ever designing mobile-first, which is exactly how most common mobile usability problems happen. A responsive web design service built mobile-first starts with the most constrained screen, where every element has to earn its place, then progressively enhances the layout for larger screens. The difference shows up in whether mobile feels designed or just survived.'},
              {q:'How does mobile design actually affect our SEO?',a:'Since Google moved to mobile-first indexing, the mobile version of your site is what gets crawled and ranked - not the desktop version most people designed for. Slow mobile load times, poor Core Web Vitals scores (LCP, CLS, INP) on mobile, or content that exists on desktop but is hidden on mobile all directly affect search rankings. Responsive website design services built without mobile SEO in mind produce sites that look fine on a desktop and underperform in organic search.'},
              {q:'Do you test on real devices or just browser simulators?',a:'Both. Browser simulators catch most layout issues quickly and are essential for testing across a broad range of widths efficiently. Real device testing catches what simulators miss - actual tap accuracy on a glass surface, real-world load times on 4G and 5G networks, OS-specific rendering differences between iOS Safari and Android Chrome, and foldable device behavior that a resized browser window cannot replicate. We test across 50+ real device configurations before any responsive web design service project goes live.'},
              {q:'Can you fix mobile issues on our existing site, or does it need a full rebuild?',a:'It depends on the audit. Some mobile issues are targeted fixes - tap target sizing, content parity gaps, Core Web Vitals optimization, viewport configuration. If the underlying structure was never designed mobile-first and the layout breaks at multiple widths, a more substantial rebuild usually delivers better long-term results and lower ongoing maintenance cost than patching around a root cause the codebase was never designed to handle.'},
              {q:'How many breakpoints do you actually design for?',a:'We design and test across the full practical range - mobile (375px), tablet (480-1024px), laptop (1024-1440px), and large desktop (1440px+) - rather than just two fixed sizes. Foldable devices add another dimension that a standard two-breakpoint approach misses entirely. Real visitors arrive at a much wider range of actual screen widths than most responsive web design services account for in testing, particularly in the 600px to 900px range where tablet and large-phone users live.'},
              {q:'Are you a responsive web design company based in Texas?',a:'Yes. Vareweb is a responsive web design company headquartered in Dallas, Texas, delivering responsive web design services to businesses across the state and throughout the USA. We\'ve built and rebuilt responsive sites for clients in Houston, Austin, San Antonio, Fort Worth, and across multiple US markets. If you\'re looking for a responsive web design agency with a real track record and a transparent mobile-first process, reach out for a free mobile audit.'},
              {q:'What should I look for in a responsive web design agency?',a:'A credible responsive web design agency should be able to show you real device test results, not just Chrome DevTools screenshots. They should have a clear mobile-first design process - meaning they start at the smallest screen, not retrofit mobile at the end of a desktop project. They should benchmark Core Web Vitals specifically on mobile. And they should be able to explain what content parity means for Google\'s mobile-first index and why it matters for your rankings. If an agency can only show you desktop mockups in their portfolio, that is worth questioning.'},
              {q:'Do you provide responsive web design services in Texas?',a:'Yes. Vareweb provides responsive web design services in Texas for businesses in Dallas-Fort Worth, Houston, Austin, San Antonio, Plano, and surrounding markets, as well as clients throughout the USA. Our responsive web design services in Texas engagements follow exactly the same mobile-first process and real-device testing standard as our national work - there is no tiered approach based on location. Every client gets the same audit depth, the same breakpoint coverage, and the same Core Web Vitals benchmarking at launch.'},
              {q:'How is a full responsive web design service different from just making a site mobile-friendly?',a:'Making a site mobile-friendly typically means ensuring it doesn\'t break on a phone - a reactive fix applied to an existing design. A full responsive web design service starts from the ground up with mobile as the primary design target. The difference shows up in tap target sizing designed for real fingers, content hierarchy specific to what a mobile user needs first, feature availability across all screen widths, load performance on mobile networks, and Core Web Vitals scores that reflect genuine mobile optimization rather than a desktop site that technically resizes. A mobile-friendly site passes a checkbox. A site built with a proper responsive web design service works well for the majority of your visitors who are actually on a phone.'},
            ].map((faq,i) => (
              <div key={i} className="rd-fade">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-6 text-left">
                  <span className={`text-base font-bold transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{faq.q}</span>
                  <span className={`text-vare-purple transition-transform duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openFaq === i ? 'max-h-[32rem] opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceBlogSection
        keyword="responsive web design"
        heading="Responsive Design"
        accentText="Insights"
        fadeClass="rd-fade"
        className="bg-gray-50 dark:bg-[#0d1225]/50"
      />

      {/* ─── CTA ─── */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Your Project</span></span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What Mobile Visitors Are Actually <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Experiencing on Your Site</span></h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">Get a free mobile audit and see exactly where your site breaks down, slows down, or loses visitors on the screen most people actually use &ndash; from a Texas-based responsive web design agency that tests on real devices, not just a browser window dragged to the left.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Mobile Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Mobile Audit','Real Device Testing','No Long-Term Lock-In'].map((t,i) => (
                  <span key={i} className="text-black/50 dark:text-white/45 text-xs">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
