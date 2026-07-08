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
        { id: 'favicon', label: 'Favicon', size: 'w-8 h-8', shape: 'rounded-md', desc: '32×32px - scaled down for browser tab', mark: 'w-8 h-8 rounded-md' },
        { id: 'avatar', label: 'Social Avatar', size: 'w-16 h-16', shape: 'rounded-full', desc: 'Profile image across all platforms', mark: 'w-16 h-16 rounded-full' },
        { id: 'card', label: 'Business Card', size: 'w-6 h-6', shape: 'rounded-sm', desc: 'Print-ready at 3.5×2in, 300dpi', mark: 'w-6 h-6 rounded-sm' },
        { id: 'sign', label: 'Signage', size: 'w-7 h-7', shape: 'rounded-sm', desc: 'Scaled to physical display sizes', mark: 'w-7 h-7 rounded-sm' },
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

      {/* ─── Hero ─── */}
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
                  <span className="text-black/60 dark:text-white/60">Brand Identity Design</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">2026</span>
                </span>
              </div>
              <h1 className="bi-fade text-[clamp(2rem,4vw,3rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                A Logo Isn&apos;t a Brand. <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">A System Is.</span>
              </h1>
              <p className="bi-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[520px]">
                Brand identity built as a complete, usable system - logo, color, typography, and the rules to apply them consistently across your website, social presence, business cards, flyers, and everything in between.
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
            {/* Interactive Brand Context Grid */}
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
            {['Founder-Led Brands','Retail & Hospitality','Professional Services','Healthcare & Wellness','Agencies'].map(p => (
              <span key={p} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Brand Consistency Checker ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              Does Your Brand <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Actually Look Like One Brand?</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 mt-4 max-w-xl mx-auto">Check each touchpoint honestly. A brand system exists to make every answer &ldquo;Consistent&rdquo; - without having to think about it.</p>
          </div>
          <div className="bi-fade"><BrandConsistencyChecker /></div>
        </div>
      </section>

      {/* ─── Six Ways ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Brand Identity Quietly Falls Apart</span></h2>
          </div>
          <div className="bi-fade rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">Most brand problems aren&apos;t about the logo being bad - they&apos;re about there being no real system behind it, so every new piece of collateral gets improvised separately, and the brand looks like five different businesses depending on where you encounter it.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'A Logo With No System Around It',d:'A single logo file with no defined color palette, typography, or usage rules - meaning every new piece of design starts from scratch with no real guidance.',fix:'Build the full system alongside the logo',fixd:' - color, type, spacing, and usage rules - not just a standalone mark.'},
              {n:'Pain Point 02',t:'Looks Like a Different Business in Every Place',d:'The website, Instagram, business card, and storefront sign all feel like they belong to unrelated companies, because no one has ever applied the brand consistently across them.',fix:'Apply one system everywhere',fixd:', so the brand is instantly recognizable whether someone sees it online or in person.'},
              {n:'Pain Point 03',t:'A Logo That Breaks Down at Small Sizes',d:'Looks fine on a homepage hero, but turns into an illegible smudge as a favicon or social avatar - because it was never actually designed with scale in mind.',fix:'Design and test the mark at every real size',fixd:' it will actually appear at, from favicon to building signage.'},
              {n:'Pain Point 04',t:'Every New Freelancer Reinvents the Brand',d:'With no documented guidelines, every new designer, printer, or contractor makes their own interpretation of the brand - and the inconsistency compounds with every new hire.',fix:'Deliver real, documented brand guidelines',fixd:', so anyone working on the brand has a single source of truth to follow.'},
              {n:'Pain Point 05',t:'The Brand Doesn\'t Match What You Actually Charge',d:'A premium service priced accordingly, represented by a visual identity that reads as generic or budget - actively working against the positioning instead of reinforcing it.',fix:'Design the visual identity to match your actual positioning',fixd:', so the brand reinforces what you charge instead of undercutting it.'},
              {n:'Pain Point 06',t:'Print and Digital Designed as Two Separate Problems',d:'The website brand and the flyer, business card, or storefront brand come from completely different design processes, so they never quite match when seen side by side.',fix:'Design print and digital from the same system',fixd:', so a flyer and the homepage are obviously the same brand.'},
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

      {/* ─── Our Approach ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bi-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">A Brand Is What People Recognize <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Without Reading Your Name</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">A genuinely strong brand identity should be recognizable from color and shape alone, before anyone reads the business name - which only happens when every touchpoint consistently uses the same system, not just the logo.</p>
              </div>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-4">Most brand identity work stops at the logo, treating everything else - the website, the social presence, the print materials - as separate design problems to solve later, by whoever happens to be doing that piece of work. That&apos;s how brands end up inconsistent: not from one bad decision, but from dozens of disconnected ones made without a shared system to follow.</p>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75]">We design the full system from the start - logo, color, typography, imagery direction, and documented usage rules - so every future piece of collateral, whether it&apos;s a homepage or a flyer for a local event, comes from the same source instead of being reinvented.</p>
            </div>
            <div className="bi-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">Logo-Only Branding</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">Vareweb Brand System</span></div>
                </div>
                {[
                  ['A single logo file, nothing else','Full visual system: logo, color, type, imagery'],
                  ['No documented usage guidelines','Documented brand guidelines delivered'],
                  ['Print and digital designed separately','Print and digital from one system'],
                  ['Every freelancer interprets it differently','Consistent, no matter who applies it'],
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

      {/* ─── Proof It Works As A System ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Proof It Actually Works As a System</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Same Mark, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Holding Up Everywhere It Appears</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Not just a logo on a white background - the same identity tested across every real context it actually needs to work in.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {label:'Browser Tab',size:'w-7 h-7 rounded-md',bg:'from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent'},
              {label:'Social Profile',size:'w-14 h-14 rounded-full',bg:'from-gray-100/80 to-transparent dark:from-white/[0.03] dark:to-transparent'},
              {label:'Merch / Packaging',size:'w-10 h-10 rounded-full',bg:'from-vare-purple/5 to-transparent dark:from-vare-purple/10 dark:to-transparent'},
              {label:'Event Flyer',size:'w-5 h-5 rounded-sm',bg:'from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent'},
            ].map((ctx,i) => (
              <div key={i} className="bi-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] overflow-hidden bg-gradient-to-br">
                <div className={`bg-gradient-to-br ${ctx.bg} p-3 border-b border-gray-200 dark:border-white/[0.06]`}>
                  <span className="text-[9px] font-bold text-black/55 dark:text-white/55 uppercase tracking-[0.15em]">{ctx.label}</span>
                </div>
                <div className="h-[120px] flex items-center justify-center bg-gray-50 dark:bg-white/[0.01]">
                  <div className={`${ctx.size} bg-gradient-to-br from-vare-purple to-vare-pink opacity-75`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── What's Included ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Brand Identity System</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Logo, system, guidelines, and the print and digital collateral that brings it to life everywhere it needs to appear.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'LGO',t:'Logo Design',d:'An original mark designed at every scale it needs to work at, with primary, secondary, and icon-only variants delivered.'},
              {code:'SYS',t:'Color & Typography System',d:'A defined color palette and type system built for both screen and print, with clear rules for how and where each applies.'},
              {code:'GDL',t:'Brand Guidelines Document',d:'A documented reference covering logo usage, color, type, spacing, and tone - the single source of truth for anyone working on the brand.'},
              {code:'DIG',t:'Digital Brand Assets',d:'Website-ready brand assets, social media templates and avatars, and email signature design - your digital presence covered.'},
              {code:'PRT',t:'Print Collateral',d:'Business cards, flyers, signage, and other print materials designed from the same system as your digital brand.'},
              {code:'FIL',t:'Full Production File Delivery',d:'Vector source files and every format you\'ll actually need, so the brand is yours to use anywhere without coming back for a re-export.'},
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

      {/* ─── Built For Your Stage ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Stage</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Scope <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">For Where Your Brand Is Now</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">A new business and an established brand needing a refresh have different starting points.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {tag:'New Brand',t:'Brand Identity From Scratch',d:'Starting with nothing - building the full identity for a new business or product launch.',bullets:['Logo design & full visual system','Brand guidelines document','Core digital & print collateral','Naming & positioning support available'],stat:'4–6 wks',statl:'avg. timeline'},
              {tag:'Refresh',t:'Brand Refresh',d:'The core identity still works, but it needs modernizing without losing existing brand recognition.',bullets:['Logo refinement, not reinvention','Updated color & type system','Refreshed guidelines document','Existing collateral re-aligned'],stat:'2–4 wks',statl:'avg. timeline'},
              {tag:'Rebrand',t:'Full Rebrand',d:'A genuine repositioning - new name, new identity, new system, replacing the brand entirely.',bullets:['Complete identity from scratch','Full digital & print collateral suite','Brand rollout & transition plan','Comprehensive guidelines document'],stat:'6–10 wks',statl:'avg. timeline'},
            ].map((c,i) => (
              <div key={i} className="bi-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 flex flex-col">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3">{c.tag}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6] mb-5">{c.d}</p>
                <ul className="space-y-2 mb-6 flex-1">{c.bullets.map((b,j) => <li key={j} className="flex items-start gap-2 text-xs text-black/70 dark:text-white/60"><span className="mt-1 text-black/20 dark:text-white/15">→</span>{b}</li>)}</ul>
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/[0.04]"><span className="text-vare-purple text-lg font-black">{c.stat}</span><span className="text-black/55 dark:text-white/50 text-xs ml-1.5">{c.statl}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Process + Stats ─── */}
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
              {n:'01 / Discover',t:'Brand Strategy & Positioning',d:'Understanding your business, audience, and competitors before any visual direction gets explored.'},
              {n:'02 / Design',t:'Logo & Visual System',d:'Logo concepts developed alongside the broader color, type, and visual system - never the logo in isolation.'},
              {n:'03 / Document',t:'Guidelines & Collateral',d:'Brand guidelines documented, then applied across core digital and print collateral to prove the system works.'},
              {n:'04 / Deliver',t:'Full File Delivery',d:'Every production file and format delivered, so the brand is ready to use everywhere it needs to appear.'},
            ].map((s,i) => (
              <div key={i} className="bi-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{s.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'95+',l:'Brand Identities Designed'},{v:'100%',l:'Original, Ownable Design'},{v:'2–10',l:'Week Project Range'},{v:'4.9/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="bi-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/55 dark:text-white/50 text-xs mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bi-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Brands, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Consistent Everywhere</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">A sample of brand identity engagements across hospitality, fragrance, and professional services clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {tag:'Hospitality · Full Rebrand',client:'Epicurean Group',s1:'+120%',s1l:'Online Reservations',s2:'4.9/5',s2l:'Customer Rating',q:'"Customers recognize us now before they even read the name."',qa:'Epicurean Group'},
              {tag:'Fragrance · New Brand',client:'Amazing Creation Perfumes',s1:'+125%',s1l:'Online Revenue',s2:'0',s2l:'Inconsistent Touchpoints',q:'"Our packaging, site, and social all finally look like one brand."',qa:'Amazing Creation Perfumes'},
              {tag:'Agency · Refresh',client:'Right Media',s1:'+65%',s1l:'Qualified Inquiries',s2:'1',s2l:'Documented Guideline Doc',q:'"Every new team member just opens the brand guide instead of guessing."',qa:'Right Media'},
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

      {/* ─── FAQ ─── */}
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
              {q:'Do I just need a logo, or do I need a full brand identity?',a:'If you only ever need one image in one context, a logo alone might be enough. But almost every business eventually needs a website, social presence, business cards, and other materials - and without a system behind the logo, each of those gets designed inconsistently. A full identity costs more upfront but avoids that fragmentation.'},
              {q:'Can you design flyers and business cards, or just digital assets?',a:'Both - print collateral like flyers, business cards, and signage is designed from the same brand system as your digital assets, so everything matches whether someone encounters your brand online or in person.'},
              {q:'We already have a logo we like - can you build the system around it?',a:'Often, yes. If the existing logo is fundamentally sound, we can build the color system, typography, guidelines, and collateral around it rather than redesigning the mark itself. If the logo has real structural issues, we\'ll tell you honestly before recommending that path.'},
              {q:'What file formats do we actually get?',a:'Vector source files (AI, EPS, SVG) along with web-ready PNG and print-ready PDF exports in every color variant you\'ll need - so you\'re never stuck unable to use the logo in a format a printer or platform requires.'},
              {q:'How is a brand refresh different from a full rebrand?',a:'A refresh modernizes and tightens an identity that\'s fundamentally working, preserving existing brand recognition. A full rebrand replaces the identity entirely, usually alongside a genuine business repositioning - a bigger, more disruptive undertaking that\'s only worth it when the existing brand is actively working against you.'},
              {q:'Do you handle printing the physical materials too?',a:'We deliver print-ready files and can recommend trusted printers, but the print production itself is typically handled by a local or specialized printer rather than us directly.'},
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

      {/* ─── CTA ─── */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Your Brand</span></span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">Build a Brand That&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Actually Recognizable</span></h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">Get a free brand consultation and find out what a real, consistent identity system could look like for your business.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Start Your Brand Project</Link>
                <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">See Our Work</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Consultation','Print + Digital Included','No Long-Term Lock-In'].map((t,i) => (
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
