'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, Globe, Smartphone, CreditCard, Image, Mail, ShoppingBag } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceBlogSection from '../ServiceBlogSection';

gsap.registerPlugin(ScrollTrigger);

const brandContexts = [
  { id: 'favicon', label: 'Favicon', size: 'w-8 h-8', shape: 'rounded-md', accent: 'from-vare-purple to-vare-pink' },
  { id: 'avatar', label: 'Social Avatar', size: 'w-16 h-16', shape: 'rounded-full', accent: 'from-vare-purple via-vare-pink to-cyan-400' },
  { id: 'card', label: 'Business Card', size: 'w-6 h-6', shape: 'rounded-sm', accent: 'from-vare-purple to-vare-purple-light' },
  { id: 'sign', label: 'Signage', size: 'w-7 h-7', shape: 'rounded-sm', accent: 'from-vare-purple to-vare-pink' },
];

function HeroBrandGrid() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-2 gap-4">
      {[
        { id: 'favicon', label: 'Social Avatar', size: 'w-8 h-8', shape: 'rounded-md', desc: '@yourbrand · 2,400 followers', mark: 'w-8 h-8 rounded-md' },
        { id: 'avatar', label: 'Business Card', size: 'w-16 h-16', shape: 'rounded-full', desc: 'hello@yourbrand.com · Dallas, TX', mark: 'w-16 h-16 rounded-full' },
        { id: 'card', label: 'Signage', size: 'w-6 h-6', shape: 'rounded-sm', desc: 'Storefront and event signage', mark: 'w-6 h-6 rounded-sm' },
        { id: 'sign', label: 'Brand Systems', size: 'w-7 h-7', shape: 'rounded-sm', desc: 'Founder-Led · Retail · Services · Healthcare', mark: 'w-7 h-7 rounded-sm' },
      ].map((ctx, i) => (
        <button
          key={ctx.id}
          onClick={() => setActiveId(activeId === ctx.id ? null : ctx.id)}
          className={`rounded-xl border p-5 text-left transition-all duration-300 ${activeId === ctx.id ? 'border-vare-purple/40 bg-vare-purple/5 dark:bg-vare-purple/10 shadow-[0_0_20px_rgba(99,53,133,0.15)]' : 'border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] hover:border-vare-purple/20'}`}
        >
          <p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-[0.15em] mb-4">{ctx.label}</p>
          <div className={`flex items-center justify-center mb-4 ${i % 2 === 0 ? 'h-[80px]' : 'h-[100px]'}`}>
            <div className={`${ctx.mark} bg-gradient-to-br from-vare-purple to-vare-pink opacity-80`} />
          </div>
          {activeId === ctx.id && (
            <p className="text-[10px] text-vare-purple leading-[1.5] mt-2 font-medium">{ctx.desc}</p>
          )}
        </button>
      ))}
    </div>
  );
}

const touchpoints = [
  { id: 'website', label: 'Website', icon: Globe },
  { id: 'social', label: 'Social Media', icon: Smartphone },
  { id: 'card', label: 'Business Card', icon: CreditCard },
  { id: 'email', label: 'Email Signature', icon: Mail },
  { id: 'merch', label: 'Packaging / Print', icon: ShoppingBag },
];

function BrandConsistencyChecker() {
  const [states, setStates] = useState<Record<string, 'consistent' | 'inconsistent' | null>>({});
  const [checking, setChecking] = useState<string | null>(null);

  const check = (id: string, verdict: 'consistent' | 'inconsistent') => {
    if (states[id] || checking) return;
    setChecking(id);
    setTimeout(() => { setStates(prev => ({ ...prev, [id]: verdict })); setChecking(null); }, 700);
  };
  const resetAll = () => { setStates({}); setChecking(null); };
  const done = Object.keys(states).length;
  const consistent = Object.values(states).filter(v => v === 'consistent').length;
  const score = done === 0 ? 0 : Math.round((consistent / touchpoints.length) * 100);
  const allDone = done === touchpoints.length;

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">Brand Consistency Checker</span></div>
        <div className="flex items-center gap-3">
          {done > 0 && <div className="flex items-center gap-2"><div className="w-16 h-1.5 rounded-full bg-gray-200 dark:bg-white/[0.06] overflow-hidden"><div className="h-full bg-gradient-to-r from-vare-purple to-vare-pink rounded-full transition-all duration-500" style={{ width: `${score}%` }} /></div><span className="text-xs text-black/55 dark:text-white/50 font-bold">{score}%</span></div>}
          {done > 0 && <button onClick={resetAll} className="text-[10px] text-vare-purple font-bold hover:underline">Reset</button>}
        </div>
      </div>
      <div className="p-6">
        <p className="text-xs text-black/55 dark:text-white/50 mb-5">For each touchpoint, mark whether your brand looks consistent or not. Be honest.</p>
        <div className="space-y-3">
          {touchpoints.map((tp) => {
            const Icon = tp.icon;
            const state = states[tp.id];
            const isChecking = checking === tp.id;
            return (
              <div key={tp.id} className={`rounded-xl border p-4 transition-all duration-500 ${state === 'consistent' ? 'border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/10' : state === 'inconsistent' ? 'border-red-500/20 bg-red-500/5 dark:bg-red-500/10' : 'border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02]'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${state === 'consistent' ? 'bg-emerald-500/10' : state === 'inconsistent' ? 'bg-red-500/10' : 'bg-gray-100 dark:bg-white/[0.06]'}`}>
                      {isChecking ? <div className="w-4 h-4 rounded-full border-2 border-vare-purple border-t-transparent animate-spin" /> : <Icon className={`w-4 h-4 ${state === 'consistent' ? 'text-emerald-500' : state === 'inconsistent' ? 'text-red-400' : 'text-black/25 dark:text-white/20'}`} />}
                    </div>
                    <span className="text-black dark:text-white text-sm font-bold">{tp.label}</span>
                  </div>
                  {!state && !isChecking && (
                    <div className="flex gap-2">
                      <button onClick={() => check(tp.id, 'consistent')} className="px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all">Consistent</button>
                      <button onClick={() => check(tp.id, 'inconsistent')} className="px-3 py-1 rounded-full text-[10px] font-bold bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20 transition-all">Inconsistent</button>
                    </div>
                  )}
                  {state === 'consistent' && <span className="text-[10px] text-emerald-500 font-bold">Consistent ✓</span>}
                  {state === 'inconsistent' && <span className="text-[10px] text-red-400 font-bold">Needs fixing</span>}
                </div>
              </div>
            );
          })}
        </div>
        {allDone && (
          <div className="mt-5 p-5 rounded-xl bg-gradient-to-r from-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/10 dark:to-vare-pink/10 border border-vare-purple/15 text-center">
            <p className="text-black dark:text-white font-bold text-sm mb-1">Brand consistency score: {score}%</p>
            <p className="text-black/60 dark:text-white/55 text-xs mb-4">{score === 100 ? 'Your brand is working as a system everywhere.' : score >= 60 ? 'A few touchpoints are letting the system down.' : 'Your brand needs a documented system behind it.'}</p>
            <Link href="/contact" className="inline-flex px-6 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-xs font-bold rounded-full hover:shadow-lg transition-all">Get a Free Brand Consultation</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BrandIdentityLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.bi-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="bg-white dark:bg-[#0a0e1a]">

      {/* Hero */}
      <section className="relative pt-40 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]" />
        <div className="absolute top-1/4 left-1/6 w-[600px] h-[600px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.05] rounded-full blur-[150px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <nav className="bi-fade flex items-center gap-2 text-[13px] text-black/60 dark:text-white/60 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span><span>Web Design</span><span>/</span>
                <span className="text-black dark:text-white">Brand Identity</span>
              </nav>
              <div className="bi-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">Brand Identity Design Services</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">Dallas, TX</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">2026</span>
                </span>
              </div>
              <h1 className="bi-fade text-[clamp(2rem,4vw,3rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Brand Identity Design Services - <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">A Logo Isn&apos;t a Brand. A System Is.</span>
              </h1>
              <p className="bi-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[520px]">
                Complete brand identity services built as a usable system - logo, color, typography, and documented rules to apply them consistently across every touchpoint. Vareweb is a branding agency texas businesses and USA clients rely on for brand identity development that holds up everywhere: website, social presence, business cards, flyers, signage, and everything in between.
              </p>
              <div className="bi-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Start Your Brand Project</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">See Our Work</Link>
              </div>
              <div className="bi-fade flex flex-wrap items-end gap-8 sm:gap-12">
                {[{v:'95+',l:'Brand identities designed'},{v:'100%',l:'Original, ownable design'},{v:'Print + Digital',l:'One consistent system'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[1.6rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            <div className="bi-fade hidden lg:block">
              <HeroBrandGrid />
            </div>
          </div>
        </div>
      </section>

      {/* Platform bar */}
      <section className="py-5 sm:py-6 border-y border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 sm:justify-between">
          <span className="text-xs font-bold text-black/75 dark:text-white/75 uppercase tracking-[0.15em] flex-shrink-0">Brand Systems Built For</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['Founder-Led Brands','Retail and Hospitality','Professional Services','Healthcare and Wellness','Agencies'].map(p => (
              <span key={p} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive: Brand Consistency Checker */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              Does Your Brand <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Actually Look Like One Brand?</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 mt-4 max-w-xl mx-auto">Check each touchpoint honestly. A brand system exists to make every answer &ldquo;Consistent&rdquo; - without having to think about it. Most businesses discover they have more &ldquo;Inconsistent&rdquo; answers than expected, which is exactly the gap that brand identity design services fix.</p>
          </div>
          <div className="bi-fade"><BrandConsistencyChecker /></div>
        </div>
      </section>

      {/* Six Ways */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Brand Identity Quietly Falls Apart</span></h2>
          </div>
          <div className="bi-fade rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">Most brand problems aren&apos;t about the logo being bad - they&apos;re about there being no real system behind it, so every new piece of collateral gets improvised separately and the brand looks like five different businesses depending on where someone encounters it.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'A Logo With No System Around It',d:'A single logo file - often provided as a JPEG or low-resolution PNG - with no defined color palette (just approximate hex codes the designer used), no typography specification, and no usage rules. Every new piece of design starts from scratch using a different designer\'s judgment, which is how a brand ends up with six slightly different shades of the same color across different materials.',fix:'Build the complete system alongside the logo',fixd:' - a documented color palette with CMYK, RGB, and Pantone values; a defined type system; spacing and usage rules; and vector source files in every format needed. This is the foundation of brand identity design services that actually produce consistency.'},
              {n:'Pain Point 02',t:'Looks Like a Different Business in Every Place',d:'The website, Instagram, business card, and storefront sign all feel like they belong to unrelated companies - because they were designed by different people at different times, each making independent decisions with no shared system to follow. Customers encountering the brand across touchpoints don\'t get a cumulative recognition effect. They get confusion.',fix:'Apply one documented brand system everywhere',fixd:', so the visual identity is instantly recognizable whether someone encounters it on a product label, an Instagram story, or a billboard. Branding and identity design services produce this consistency - a collection of logo files doesn\'t.'},
              {n:'Pain Point 03',t:'A Logo That Breaks Down at Small Sizes',d:'Looks fine at 300px wide on a homepage hero. Turns into an illegible cluster of detail as a 32x32px favicon or a 200x200px social avatar, because fine detail and wordmarks crammed into a tight space simply don\'t survive scaling. A mark that wasn\'t designed at actual small sizes was never really designed for real-world use.',fix:'Design and test the mark at every real size it will appear at',fixd:' - favicon, social avatar, business card, banner, signage - and produce an icon-only variant and simplified version for contexts where the full wordmark doesn\'t hold. Good logo design and brand identity services always include scale-specific variants.'},
              {n:'Pain Point 04',t:'Every New Freelancer Reinvents the Brand',d:'With no documented guidelines, every new designer, printer, or contractor makes their own interpretation of the brand. One uses the wrong shade of blue. Another uses a different font. A third crops the logo in a way it was never designed to be cropped. There\'s no source of truth, so no one can apply the brand correctly even if they want to.',fix:'Deliver a real brand guidelines document',fixd:' - not a PDF with three slides, but a comprehensive reference covering every usage rule, color value, type size relationship, spacing minimum, and what not to do. Anyone working on the brand should be able to open this and apply the identity correctly without asking for clarification.'},
              {n:'Pain Point 05',t:'The Brand Doesn\'t Match What You Actually Charge',d:'A premium service or product, priced accordingly, presented with a visual identity that reads as generic, budget, or amateur - actively working against the pricing rather than reinforcing it. Visual identity is a trust signal before a single word of copy gets read, and a brand that looks like a free logo maker template doesn\'t build the trust a premium-priced service requires.',fix:'Design the visual identity specifically to reflect the actual positioning and pricing tier',fixd:' - because the visual language of a luxury hospitality brand, a premium professional services firm, and a budget retail brand should communicate their market position before the price tag is ever mentioned. This is what brand identity development services are for.'},
              {n:'Pain Point 06',t:'Print and Digital Designed as Two Separate Problems',d:'The website brand and the flyer, business card, or storefront brand came from completely different design processes - different designers, different tools, different color profiles (RGB vs CMYK), different typography choices - so they never quite match when placed side by side. When a customer sees both, the visual inconsistency reads as a brand that doesn\'t have its act together.',fix:'Design print and digital from one system',fixd:', with color values specified for both RGB screen use and CMYK print production, so the colors that appear on the website are as close as physically possible to the colors that come off the printer. Branding services texas businesses need should cover both without treating them as separate projects.'},
            ].map((p,i) => (
              <div key={i} className="bi-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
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

      {/* Our Approach */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bi-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">A Brand Is What People Recognize <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Without Reading Your Name</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">A genuinely strong visual identity is recognizable from color and shape alone, before anyone reads the business name - which only happens when every touchpoint consistently uses the same system, not just the same logo. Most brand identity services stop at the logo, treating everything else as separate design problems to solve later: the website with one designer, the flyers with another, the social presence with an in-house marketing manager improvising with Canva. That&apos;s how brands end up inconsistent - not from one bad decision, but from dozens of disconnected ones made without a shared reference to follow.</p>
              </div>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75]">As a brand identity design agency with 95+ identity engagements delivered across Texas and the USA, we design the full system from the start - logo, color palette with correct CMYK and Pantone values, typography system, imagery direction, and documented usage rules - so every future piece of collateral, whether it&apos;s a homepage or a flyer for a local event, comes from the same source instead of being reinvented. Our branding and identity design services deliver the single source of truth that makes consistent application possible, even when five different people are working on five different materials at the same time.</p>
            </div>
            <div className="bi-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">Logo-Only Branding</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">Vareweb Brand System</span></div>
                </div>
                {[
                  ['A single logo file, nothing else','Full visual system: logo, color, type, imagery direction'],
                  ['No documented usage guidelines','Documented brand guidelines delivered as a real reference'],
                  ['Print and digital designed separately','Print and digital from one consistent system'],
                  ['Every freelancer interprets it differently','Consistent no matter who applies it, or when'],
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

      {/* Proof It Works As A System */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Proof It Actually Works As a System</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Same Mark, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Holding Up Everywhere It Appears</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Not just a logo on a white background - the same brand identity development system tested across every real context it actually needs to work in. A mark that looks right in a Figma file and breaks down as a favicon or a 2-inch business card corner is a mark that was never fully designed.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {label:'Browser Tab',desc:'16x16px favicon - readable, not a blur',badge:'Tested at real size',size:'w-12 h-12 rounded-md',bg:'from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent'},
              {label:'Social Profile',desc:'Circular avatar crop - icon variant designed for it',badge:'System variant included',size:'w-14 h-14 rounded-full',bg:'from-gray-100/80 to-transparent dark:from-white/[0.03] dark:to-transparent'},
              {label:'Merch / Packaging',desc:'Applied to surface - CMYK calibrated color',badge:'Print-ready files',size:'w-12 h-12 rounded-full',bg:'from-vare-purple/5 to-transparent dark:from-vare-purple/10 dark:to-transparent'},
              {label:'Event Flyer',desc:'Used in context with type - system guided layout',badge:'Guideline-consistent',size:'w-10 h-10 rounded-sm',bg:'from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent'},
            ].map((ctx,i) => (
              <div key={i} className="bi-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] overflow-hidden bg-gradient-to-br">
                <div className={`bg-gradient-to-br ${ctx.bg} p-3 border-b border-gray-200 dark:border-white/[0.06]`}>
                  <span className="text-[9px] font-bold text-black dark:text-white uppercase tracking-[0.15em]">{ctx.label}</span>
                </div>
                <div className="h-[120px] flex flex-col items-center justify-center gap-2 bg-gray-50 dark:bg-white/[0.01] px-3">
                  <div className={`${ctx.size} bg-gradient-to-br from-vare-purple to-vare-pink opacity-75`} />
                  <p className="text-[11px] text-black dark:text-white text-center leading-[1.4]">{ctx.desc}</p>
                  <span className="text-[10px] font-bold text-vare-purple">{ctx.badge}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Logo Design and Brand Identity Services Package</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Logo, system, guidelines, and the print and digital collateral that brings it to life everywhere it needs to appear - not a logo file and a &ldquo;good luck&rdquo; exit handoff.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'LGO',t:'Logo Design',d:'An original mark designed at every real size it needs to work at - primary horizontal lockup, stacked variant, and icon-only version for small-size contexts. Delivered in vector formats (AI, EPS, SVG) with reverse/knockout and single-color black versions included. No stock mark, no template customization - 100% original.'},
              {code:'SYS',t:'Color and Typography System',d:'A defined primary and secondary color palette with correct CMYK, RGB, and Pantone (PMS) values for precise print matching and consistent screen rendering. A typography system covering heading and body typefaces with a clear hierarchy - all specified for both print production and web use, including font licensing guidance.'},
              {code:'GDL',t:'Brand Guidelines Document',d:'A documented brand reference covering logo usage rules, clear space and minimum size specifications, color palette with exact values, type system, imagery direction, and a "what not to do" section. The single source of truth that makes the brand system usable by anyone working on it - a designer, a printer, a developer, or a junior marketer making a social post.'},
              {code:'DIG',t:'Digital Brand Assets',d:'Website-ready brand asset exports, social media profile and cover templates for primary platforms, email signature design, and favicon files - so the digital brand presence is immediately deployable without a separate production step after the identity system is finalized.'},
              {code:'PRT',t:'Print Collateral',d:'Business cards, flyers, and signage designed from the same brand system as the digital assets - using the same color palette, type system, and layout principles, with CMYK color profiles and correct bleed specifications for production. Physical materials that look like they belong to the same brand as the website, not the same city.'},
              {code:'FIL',t:'Full Production File Delivery',d:'Every vector source file, every format variant, every color version, and every print-ready PDF organized and delivered so the brand is yours to use anywhere - printing, embroidery, digital ads, merchandise - without ever needing to come back for a re-export or an AI file you weren\'t given the first time.'},
            ].map((c,i) => (
              <div key={i} className="bi-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built For Your Stage */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Stage</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Scope <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">For Where Your Brand Is Now</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">A new business building a brand from scratch and an established business whose identity needs modernizing have different starting points, different risks, and different scopes. Every branding services texas engagement is scoped to match the actual situation, not a standard package applied identically to every client.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {tag:'New Brand',t:'Brand Identity From Scratch',d:'Starting with nothing - building the full identity for a new business, product launch, or founder-led brand that needs a complete visual system and not just a logo to run with.',bullets:['Logo design and full visual system','Brand guidelines document','Core digital and print collateral','Naming and positioning support available'],stat:'4-6 wks',statl:'avg. timeline'},
              {tag:'Refresh',t:'Brand Refresh',d:'The core identity still works and has earned real brand recognition - but it needs modernizing, documenting, and systematizing without losing what people already associate with the business.',bullets:['Logo refinement, not reinvention','Updated color and type system','Refreshed brand guidelines document','Existing collateral re-aligned to the new system'],stat:'2-4 wks',statl:'avg. timeline'},
              {tag:'Rebrand',t:'Full Rebrand',d:'A genuine repositioning - new name, new identity, new system, replacing the brand entirely because the existing one is actively working against where the business needs to go.',bullets:['Complete identity built from scratch','Full digital and print collateral suite','Brand rollout and transition plan','Comprehensive guidelines document'],stat:'6-10 wks',statl:'avg. timeline'},
            ].map((c,i) => (
              <div key={i} className="bi-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 flex flex-col">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3">{c.tag}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6] mb-5">{c.d}</p>
                <ul className="space-y-2 mb-6 flex-1">{c.bullets.map((b,j) => <li key={j} className="flex items-start gap-2 text-xs text-black/70 dark:text-white/60"><span className="mt-1 text-black/20 dark:text-white/15">-&gt;</span>{b}</li>)}</ul>
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/[0.04]"><span className="text-vare-purple text-lg font-black">{c.stat}</span><span className="text-black/55 dark:text-white/50 text-xs ml-1.5">{c.statl}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process + Stats */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Discovery <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">to a Complete System</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Discover',t:'Brand Strategy and Positioning',d:'Understanding your business, audience, competitors, and market position before any visual direction gets explored - because brand identity development services that skip the strategy step produce marks that look professional but communicate nothing specific. For branding agency texas clients, this includes regional competitive research and local market context.'},
              {n:'02 / Design',t:'Logo and Visual System',d:'Logo concepts developed alongside the broader color, type, and imagery system - never the logo in isolation, because a mark designed without its supporting system is a mark designed for the best-case context, not for every real-world application it will be needed in.'},
              {n:'03 / Document',t:'Guidelines and Collateral',d:'Brand guidelines documented with enough specificity to actually be usable, then applied across core digital and print collateral to prove the system works in real contexts - because a brand identity that looks right in a presentation and falls apart when applied to an actual business card isn\'t a finished system yet.'},
              {n:'04 / Deliver',t:'Full File Delivery',d:'Every production file, every format, every color variant delivered - organized so you can find what you need and hand it to any designer, printer, or fabricator without having to translate anything. The brand is yours, fully portable, from day one.'},
            ].map((s,i) => (
              <div key={i} className="bi-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{s.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'95+',l:'Brand Identities Designed'},{v:'100%',l:'Original, Ownable Design'},{v:'2-10',l:'Week Project Range'},{v:'4.9/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="bi-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/55 dark:text-white/50 text-xs mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* Results In The Wild */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Brands, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Consistent Everywhere</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">A sample of brand identity engagements across hospitality, fragrance, and professional services clients. Numbers are post-launch, measured against verified baselines before the new brand rolled out.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {tag:'Hospitality · Full Rebrand',client:'Epicurean Group',s1:'+120%',s1l:'Online Reservations',s2:'4.9/5',s2l:'Customer Rating',q:'"Customers recognize us now before they even read the name."',qa:'Epicurean Group'},
              {tag:'Fragrance · New Brand',client:'Amazing Creation Perfumes',s1:'+125%',s1l:'Online Revenue',s2:'0',s2l:'Inconsistent Touchpoints',q:'"Our packaging, site, and social all finally look like one brand."',qa:'Amazing Creation Perfumes'},
              {tag:'Agency · Refresh',client:'Right Media',s1:'+65%',s1l:'Qualified Inquiries',s2:'1',s2l:'Documented Brand Guide',q:'"Every new team member just opens the brand guide instead of guessing."',qa:'Right Media'},
            ].map((cs,i) => (
              <div key={i} className="bi-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-br from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent h-[100px] flex items-center justify-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-vare-purple to-vare-pink opacity-70" />
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-vare-purple via-vare-pink to-cyan-400 opacity-70" />
                  <div className="w-6 h-6 rounded bg-gradient-to-br from-vare-purple to-vare-purple-light opacity-70" />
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

      {/* FAQ */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">Brand Identity <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-3 text-sm">Straight answers to the questions we hear most often from new clients.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'Do I just need a logo, or do I need a full brand identity?',a:'If you only ever need one image in one context, a logo alone might be enough. But almost every business eventually needs a website, social presence, business cards, and other materials - and without a system behind the logo, each of those gets designed inconsistently. Full brand identity design services cost more upfront but prevent the fragmentation that makes a growing brand look like five different businesses depending on where someone encounters it.'},
              {q:'Can you design flyers and business cards, or just digital assets?',a:'Both. Print collateral like flyers, business cards, and signage is designed from the same brand system as your digital assets, using CMYK-calibrated color values and print-ready file specifications - so everything matches whether someone encounters your brand online or in person. A brand where the flyer and the website look like they came from different agencies is a brand system that hasn\'t been built yet.'},
              {q:'We already have a logo we like - can you build the system around it?',a:'Often, yes. If the existing mark is fundamentally sound - vector-native, readable at small sizes, workable across light and dark backgrounds - we can build the color system, typography, brand guidelines, and collateral around it rather than redesigning the mark itself. If the logo has real structural problems (raster-only files, illegible details at favicon size, or a visual language that can\'t carry the brand forward), we\'ll tell you directly before recommending a rebuild.'},
              {q:'What file formats do we actually get?',a:'Vector source files in AI, EPS, and SVG formats; web-ready PNG exports at multiple sizes; print-ready PDFs; and a CMYK color variant for physical print production. Pantone (PMS) color specifications are included where applicable for precise print matching. All color variants are included - primary, reversed/knockout, and single-color black - so you\'re never stuck in a format a printer, platform, or fabricator requires.'},
              {q:'How is a brand refresh different from a full rebrand?',a:'A refresh modernizes and tightens an identity that\'s fundamentally working - updating proportions, refining color values, improving typography, documenting the system more rigorously - while preserving the brand recognition already built. A full rebrand replaces the identity entirely, usually alongside a genuine business repositioning. That\'s a more disruptive undertaking, worth it only when the existing brand is actively working against where the business needs to go.'},
              {q:'Do you handle printing the physical materials too?',a:'We deliver print-ready files built to production specifications - correct bleed, CMYK color profiles, embedded fonts, and the right resolution for each material - and can recommend trusted print partners where helpful. The physical print production itself is typically handled by a local or specialized printer, but the files we hand off are fully production-ready, not just visually finished.'},
              {q:'Are you a brand identity design agency based in Texas?',a:'Yes. Vareweb is a brand identity design agency headquartered in Dallas, Texas, delivering brand identity design services to businesses across Texas and throughout the USA. As a branding agency texas businesses and national clients work with directly, we\'ve completed 95+ brand identity engagements across hospitality, retail, healthcare, professional services, and consumer brands. Reach out for a free brand consultation.'},
              {q:'Do you offer branding and identity design services for startups and small businesses?',a:'Yes. Our branding and identity design services are available at multiple scope levels, starting with a focused new brand package designed specifically for founder-led businesses and early-stage startups. Small business brand identity development services include logo design, core color and type system, brand guidelines, and essential digital and print collateral - delivered in 4 to 6 weeks at pricing that doesn\'t require an enterprise budget to access.'},
              {q:'What\'s included in your brand identity development services?',a:'Our brand identity development services include logo design with primary, secondary, and icon-only variants; a documented color system with CMYK, RGB, and Pantone equivalents; a typography system for screen and print; a brand guidelines document covering all usage rules; core digital assets including social avatars, email signature, and web-ready exports; and print collateral including business cards and flyers. Vector source files in all required formats are included in the full file delivery.'},
              {q:'Do you provide branding services texas-wide and for clients nationwide?',a:'Yes. Vareweb provides branding services texas-wide - for businesses in Dallas-Fort Worth, Houston, Austin, San Antonio, Plano, and across the state - and works with clients throughout the USA. Our brand identity services run entirely remotely for out-of-state clients, with structured discovery sessions, digital review of all design stages, and full digital delivery of every production file. Being a branding agency texas-headquartered doesn\'t mean our work stops at the state line.'},
            ].map((faq,i) => (
              <div key={i} className="bi-fade">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-6 text-left">
                  <span className={`text-base font-bold transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{faq.q}</span>
                  <span className={`text-vare-purple transition-transform duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openFaq === i ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceBlogSection
        keyword="brand identity design"
        heading="Brand Identity"
        accentText="Insights"
        fadeClass="bi-fade"
      />

      {/* CTA */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-300 dark:border-white/[0.1] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Your Brand</span></span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">Build a Brand That&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Actually Recognizable</span></h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">Get a free brand consultation and find out what a real, consistent brand identity system could look like for your business - from a brand identity design agency in Dallas that designs the whole system, not just a logo to run with.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Start Your Brand Project</Link>
                <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">See Our Work</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Consultation','Print and Digital Included','No Long-Term Lock-In'].map((t,i) => (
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
