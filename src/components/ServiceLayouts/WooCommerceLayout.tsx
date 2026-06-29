'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, ShoppingCart, Package, Shield, Zap, AlertTriangle, Trash2, RefreshCw } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const pluginList = [
  { name: 'Yoast SEO', status: 'keep', size: '2.1 MB' },
  { name: 'WooCommerce', status: 'keep', size: '8.4 MB' },
  { name: 'Elementor Pro', status: 'remove', size: '12.3 MB', reason: 'Conflicts with checkout' },
  { name: 'Contact Form 7', status: 'keep', size: '0.4 MB' },
  { name: 'Slider Revolution', status: 'remove', size: '18.7 MB', reason: 'Unused, slowing load' },
  { name: 'WP Super Cache', status: 'replace', size: '0.8 MB', reason: 'Breaks cart state' },
  { name: 'Jetpack', status: 'remove', size: '14.2 MB', reason: '90% features unused' },
  { name: 'MonsterInsights', status: 'replace', size: '5.1 MB', reason: 'Replace with lightweight GA' },
];

function HeroPluginMockup() {
  const [auditRun, setAuditRun] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanIdx, setScanIdx] = useState(0);

  const runAudit = () => {
    if (scanning) return;
    setAuditRun(false); setScanning(true); setScanIdx(0);
    let idx = 0;
    const interval = setInterval(() => {
      idx++;
      setScanIdx(idx);
      if (idx >= 4) { clearInterval(interval); setScanning(false); setAuditRun(true); }
    }, 600);
  };

  const items = [
    { name: 'WooCommerce Core', sub: 'v9.x · up to date', badge: 'Healthy', bc: 'bg-emerald-500/10 text-emerald-500' },
    { name: 'SEO Plugin', sub: '1 active, no conflicts', badge: 'Healthy', bc: 'bg-emerald-500/10 text-emerald-500' },
    { name: 'Page Builder Bloat', sub: '3 unused builders found', badge: 'Removed', bc: 'bg-red-500/10 text-red-400' },
    { name: 'Hosting & Caching', sub: 'Managed WooCommerce hosting', badge: 'Optimized', bc: 'bg-vare-purple/10 text-vare-purple' },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
          <span className="text-[11px] text-black/30 dark:text-white/25 ml-2">Site Health — Plugin &amp; Stack Audit</span>
        </div>
        <button onClick={runAudit} disabled={scanning} className={`px-3 py-1 rounded-full text-[9px] font-bold transition-all ${scanning ? 'bg-gray-200 dark:bg-white/[0.06] text-black/20 dark:text-white/15' : 'bg-vare-purple/10 text-vare-purple hover:bg-vare-purple/20'}`}>
          {scanning ? 'Scanning...' : auditRun ? 'Run Again' : 'Run Audit'}
        </button>
      </div>
      <div className="p-5 space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
        {items.map((item, i) => {
          const visible = !scanning && !auditRun ? true : scanIdx > i || auditRun;
          const isActive = scanning && scanIdx === i;
          return (
            <div key={i} className={`flex items-center justify-between py-4 first:pt-0 last:pb-0 transition-all duration-500 ${visible ? 'opacity-100' : 'opacity-30'}`}>
              <div>
                <p className="text-black dark:text-white text-sm font-bold">{item.name}</p>
                <p className="text-black/30 dark:text-white/20 text-[11px]">{item.sub}</p>
              </div>
              {isActive ? (
                <div className="w-5 h-5 rounded-full border-2 border-vare-purple border-t-transparent animate-spin" />
              ) : (
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${item.bc}`}>{item.badge}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PluginCleanupDemo() {
  const [cleaned, setCleaned] = useState<Set<number>>(new Set());
  const [cleaning, setCleaning] = useState<number | null>(null);

  const cleanPlugin = (idx: number) => {
    if (cleaning !== null || cleaned.has(idx)) return;
    setCleaning(idx);
    setTimeout(() => {
      setCleaned(prev => new Set(prev).add(idx));
      setCleaning(null);
    }, 1200);
  };

  const resetAll = () => { setCleaned(new Set()); setCleaning(null); };

  const removable = pluginList.filter(p => p.status !== 'keep');
  const allCleaned = removable.every((_, i) => cleaned.has(pluginList.indexOf(removable[i])));
  const savedMB = pluginList.filter((p, i) => cleaned.has(i) && p.status !== 'keep').reduce((sum, p) => sum + parseFloat(p.size), 0);

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="flex items-center gap-3"><Package className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">Live Plugin Cleanup</span></div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-black/30 dark:text-white/20">{cleaned.size} cleaned · {savedMB.toFixed(1)} MB saved</span>
          {cleaned.size > 0 && <button onClick={resetAll} className="text-[10px] text-vare-purple font-bold hover:underline">Reset</button>}
        </div>
      </div>
      <div className="p-5 space-y-3">
        {pluginList.map((plugin, i) => {
          const isClean = cleaned.has(i);
          const isActive = cleaning === i;
          const actionable = plugin.status !== 'keep';
          return (
            <div key={i} onClick={() => actionable && cleanPlugin(i)} className={`rounded-xl border p-4 transition-all duration-500 ${isClean ? 'border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/10' : isActive ? 'border-vare-purple/30 bg-vare-purple/5' : actionable ? 'border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] cursor-pointer hover:border-red-400/30' : 'border-gray-100 dark:border-white/[0.04] bg-gray-50/50 dark:bg-white/[0.01]'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isClean ? 'bg-emerald-500/10' : plugin.status === 'keep' ? 'bg-gray-100 dark:bg-white/[0.04]' : 'bg-red-500/10'}`}>
                    {isActive ? <div className="w-4 h-4 rounded-full border-2 border-vare-purple border-t-transparent animate-spin" /> : isClean ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : plugin.status === 'keep' ? <CheckCircle className="w-4 h-4 text-emerald-500/50" /> : plugin.status === 'remove' ? <Trash2 className="w-4 h-4 text-red-400" /> : <RefreshCw className="w-4 h-4 text-amber-400" />}
                  </div>
                  <div>
                    <p className={`text-sm font-bold ${isClean ? 'text-black/30 dark:text-white/20 line-through' : 'text-black dark:text-white'}`}>{plugin.name}</p>
                    <p className="text-[10px] text-black/25 dark:text-white/15">{plugin.size}{plugin.reason ? ` · ${plugin.reason}` : ''}</p>
                  </div>
                </div>
                {!isClean && !isActive && actionable && (
                  <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold ${plugin.status === 'remove' ? 'bg-red-500/10 text-red-400' : 'bg-amber-500/10 text-amber-400'}`}>
                    {plugin.status === 'remove' ? 'Remove' : 'Replace'}
                  </span>
                )}
                {plugin.status === 'keep' && <span className="px-2.5 py-1 rounded-full text-[9px] font-bold bg-emerald-500/10 text-emerald-500">Keep</span>}
                {isClean && <span className="text-[10px] text-emerald-500 font-bold">Done ✓</span>}
              </div>
            </div>
          );
        })}
        {allCleaned && (
          <div className="mt-4 p-5 rounded-xl bg-gradient-to-r from-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/10 dark:to-vare-pink/10 border border-vare-purple/15 text-center">
            <p className="text-black dark:text-white font-bold text-sm mb-1">Plugin stack cleaned — {savedMB.toFixed(1)} MB removed</p>
            <p className="text-black/40 dark:text-white/35 text-xs mb-4">From 47 plugins down to 12 · Load time: 4.1s → 1.3s</p>
            <Link href="/contact" className="inline-flex px-6 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-xs font-bold rounded-full hover:shadow-lg transition-all">Get This for Your Store — Free Audit</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function WooCommerceLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.wc-fade').forEach((el) => {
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
              <nav className="wc-fade flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span>
                <span>eCommerce Development</span><span>/</span>
                <span className="text-black dark:text-white">WooCommerce</span>
              </nav>
              <div className="wc-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">WooCommerce Development</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/40 dark:text-white/40">2026</span>
                </span>
              </div>
              <h1 className="wc-fade text-[clamp(2.2rem,5vw,4rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                WooCommerce, Built<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Without the Bloat That Usually Comes With It</span>
              </h1>
              <p className="wc-fade text-black/60 dark:text-white/45 text-[16px] leading-[1.75] mb-10 max-w-[520px]">
                Custom WooCommerce stores with clean plugin architecture, proper hosting, and the content-plus-commerce flexibility WordPress does better than anything else — without the slow, conflict-prone build most agencies ship.
              </p>
              <div className="wc-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free WooCommerce Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">See Our Work</Link>
              </div>
              <div className="wc-fade flex flex-wrap items-end gap-8 sm:gap-12">
                {[{v:'80+',l:'WooCommerce stores built'},{v:'<1.5s',l:'Avg. page load time'},{v:'-60%',l:'Avg. plugin count reduction'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            <div className="wc-fade"><HeroPluginMockup /></div>
          </div>
        </div>
      </section>

      {/* Platform bar */}
      <section className="py-5 sm:py-6 border-y border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 sm:justify-between">
          <span className="text-[10px] font-bold text-black/30 dark:text-white/20 uppercase tracking-[0.15em] flex-shrink-0">Built With</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['WooCommerce','WordPress','Elementor / Custom Themes','WP Engine / Kinsta','WP CLI'].map(p => (
              <span key={p} className="text-black/60 dark:text-white/50 text-[11px] sm:text-xs lg:text-sm font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Plugin Cleanup ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wc-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              Clean a Real Plugin Stack <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">in Real Time</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 mt-4 max-w-xl mx-auto">Click each bloated or conflicting plugin to remove or replace it. This is what a real WooCommerce audit looks like — and the speed difference it makes.</p>
          </div>
          <div className="wc-fade"><PluginCleanupDemo /></div>
        </div>
      </section>

      {/* ─── The Six Ways ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wc-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">WooCommerce Stores Go Wrong</span></h2>
          </div>
          <div className="wc-fade rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/60 dark:text-white/50 text-[14px] leading-[1.7]">Most WooCommerce stores underperform because of plugin bloat, mismatched hosting, and unmaintained themes — not because WooCommerce itself is a weak platform.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'Plugin Bloat From Years of "Just Add One More"',d:'Forty-plus plugins, half of them abandoned by their developers, all loading on every page whether they\'re needed there or not — the single biggest cause of slow WooCommerce sites.',fix:'Audit and consolidate',fixd:'the plugin stack, replacing redundant tools with clean custom code where it\'s actually faster.'},
              {n:'Pain Point 02',t:'Shared Hosting Running an Active Store',d:'WooCommerce performance is entirely dependent on hosting, and a store doing real transaction volume on $5/month shared hosting is fighting an unwinnable battle.',fix:'Move to WooCommerce-optimized hosting',fixd:'with proper caching, since this single change often outperforms months of other optimization work.'},
              {n:'Pain Point 03',t:'Page Builder Conflicts Breaking Checkout',d:'A drag-and-drop builder fighting with a checkout plugin fighting with a theme\'s own styling — the classic WordPress conflict triangle that breaks checkout at the worst possible moment.',fix:'Build checkout with clean, minimal code',fixd:'instead of stacking page-builder modules on top of WooCommerce\'s own templates.'},
              {n:'Pain Point 04',t:'Blog Content That Never Connects to Products',d:'A WordPress blog living in its own silo, never linking to the products it\'s actually relevant to — wasting WordPress\'s single biggest advantage over Shopify.',fix:'Build genuine content-to-product integration',fixd:'— contextual product blocks, buying guides linking directly into the catalog.'},
              {n:'Pain Point 05',t:'Security Patches Nobody\'s Actually Applying',d:'Self-hosted WordPress means security is the site owner\'s responsibility — and outdated plugins on an eCommerce site handling payment data is a real, not theoretical, risk.',fix:'Run a managed update and security schedule',fixd:'so patches happen on a cadence instead of after something\'s already gone wrong.'},
              {n:'Pain Point 06',t:'A Theme Nobody on the Team Understands Anymore',d:'Years of agency hand-offs leave behind a tangle of custom code and child themes nobody fully understands, making every future change slower and riskier than it should be.',fix:'Rebuild on a clean, documented codebase',fixd:', so future changes are fast instead of archaeological.'},
            ].map((p,i) => (
              <div key={i} className="wc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="inline-flex px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider mb-4">{p.n}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{p.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7] mb-5">{p.d}</p>
                <div className="flex items-start gap-2.5 pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                  <div className="w-6 h-6 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0 mt-0.5"><span className="text-[8px] font-black text-vare-purple">FIX</span></div>
                  <p className="text-black/50 dark:text-white/40 text-[12px] leading-[1.6]"><strong className="text-vare-purple">{p.fix}</strong> {p.fixd}</p>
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
            <div className="wc-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">WooCommerce&apos;s Biggest Strength Is Also <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Its Biggest Risk</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-50 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/60 dark:text-white/50 text-[14px] leading-[1.7]">WooCommerce&apos;s open, plugin-based architecture gives it unmatched flexibility compared to Shopify, but that same openness is what causes most WooCommerce performance problems — there&apos;s no platform guardrail stopping a site from accumulating bloat.</p>
              </div>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-4">That tradeoff is exactly why so many WooCommerce horror stories exist — slow sites, broken checkouts, security scares — alongside genuinely excellent WooCommerce stores running fast at scale. The platform isn&apos;t the variable. The build discipline is.</p>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75]">We treat every WooCommerce build as a stack decision, not just a theme decision: the right hosting, a minimal and intentional plugin list, and clean custom code wherever a plugin would otherwise do the job worse. That discipline is what makes WooCommerce&apos;s flexibility an advantage instead of a liability.</p>
            </div>
            <div className="wc-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">Typical WooCommerce Build</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">VareWeb WooCommerce Build</span></div>
                </div>
                {[
                  ['40+ plugins, several redundant','Minimal, intentional plugin stack'],
                  ['Generic shared hosting','WooCommerce-optimized managed hosting'],
                  ['Page builder stacked on checkout','Clean custom checkout code'],
                  ['Updates applied reactively, if at all','Scheduled update & security management'],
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

      {/* ─── Performance & Hosting ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="wc-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Performance &amp; Hosting</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">On WooCommerce, Hosting Isn&apos;t Infrastructure — <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">It&apos;s Half the Build</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/60 dark:text-white/50 text-[14px] leading-[1.7]">Unlike Shopify, where hosting is fully managed and invisible, WooCommerce performance is directly determined by hosting and server configuration — making hosting choice one of the most consequential decisions in a WooCommerce build, not an afterthought.</p>
              </div>
              <div className="space-y-5">
                {[
                  {code:'HST',t:'WooCommerce-Optimized Hosting',d:'Managed hosting built specifically for WooCommerce\'s database and caching needs, not generic WordPress hosting.'},
                  {code:'CCH',t:'Object & Page Caching',d:'Proper caching configuration that respects cart and checkout state, since naive caching breaks WooCommerce fast.'},
                  {code:'DB',t:'Database Optimization',d:'Cleanup of bloated order, session, and transient data that silently slows WooCommerce stores down over time.'},
                  {code:'CDN',t:'CDN & Image Delivery',d:'Global content delivery and image optimization, since product photography is usually a store\'s heaviest asset.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/40 dark:text-white/35 text-[12px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="wc-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-5">Stack Health Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Active plugin count',v:'12 (was 47)',c:'text-emerald-500'},
                    {l:'Avg. page load time',v:'1.3s',c:'text-emerald-500'},
                    {l:'Database size optimized',v:'-68%',c:'text-emerald-500'},
                    {l:'Core Web Vitals',v:'All green ✓',c:'text-emerald-500'},
                    {l:'Security update cadence',v:'Weekly',c:'text-vare-purple'},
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
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wc-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">WooCommerce Build</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Design, development, hosting setup, and the ongoing discipline that keeps a WooCommerce store fast and secure.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'DEV',t:'Custom Theme Development',d:'A custom or carefully customized theme built around your brand, with clean code instead of a stack of conflicting page-builder modules.'},
              {code:'CHK',t:'Checkout & Payment Setup',d:'Custom checkout flows, payment gateway configuration, and tax/shipping logic built to minimize abandonment, not just function.'},
              {code:'HST',t:'Hosting & Performance Setup',d:'Migration to or configuration of WooCommerce-optimized hosting, with caching and CDN setup tuned specifically for your store.'},
              {code:'PLG',t:'Plugin Audit & Consolidation',d:'A full plugin audit replacing redundant or abandoned tools with clean code or genuinely necessary, well-maintained alternatives.'},
              {code:'CNT',t:'Content + Commerce Integration',d:'Blog-to-product linking, buying guides, and content architecture that uses WordPress\'s strengths instead of ignoring them.'},
              {code:'SEC',t:'Security & Maintenance',d:'Scheduled updates, backups, and security monitoring, so the self-hosted flexibility of WordPress doesn\'t become a liability.'},
            ].map((c,i) => (
              <div key={i} className="wc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{c.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Situation ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wc-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Situation</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Engagement <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">For Where You&apos;re Starting</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A brand-new build, a platform migration, and a rescue of an existing slow site all need a different starting point.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {tag:'Greenfield',t:'New WooCommerce Builds',d:'Starting from scratch, built right from day one with the right hosting and plugin discipline in place from the start.',bullets:['Custom theme & design from scratch','WooCommerce-optimized hosting setup','Minimal, intentional plugin stack','Content + commerce architecture'],stat:'6–10 wks',statl:'avg. build timeline'},
              {tag:'Migration',t:'Shopify → WooCommerce',d:'Moving to WooCommerce for content flexibility or to escape platform fees, without losing existing SEO or data.',bullets:['Full product & customer data migration','301 redirect mapping for SEO preservation','Feature parity gap analysis','Parallel staging & safe cutover'],stat:'Zero',statl:'SEO equity lost on migration'},
              {tag:'Rescue',t:'Slow or Broken Site Rebuilds',d:'An existing WooCommerce store that\'s become slow, insecure, or too fragile to safely update.',bullets:['Full plugin & theme audit','Performance & security remediation','Clean rebuild of broken custom code','Hosting migration if needed'],stat:'-60%',statl:'avg. plugin count reduction'},
              {tag:'Scale-Up',t:'Growing Catalog & Traffic',d:'A store that\'s outgrowing its current setup as catalog size, traffic, or order volume increases.',bullets:['Database & query optimization','Enterprise hosting tier migration','Caching strategy for high traffic','Custom API & integration work'],stat:'99.9%',statl:'avg. uptime at scale'},
            ].map((c,i) => (
              <div key={i} className="wc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 flex flex-col">
                <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3">{c.tag}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{c.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6] mb-5">{c.d}</p>
                <ul className="space-y-2 mb-6 flex-1">{c.bullets.map((b,j) => <li key={j} className="flex items-start gap-2 text-[11px] text-black/45 dark:text-white/35"><span className="mt-1 text-black/20 dark:text-white/15">→</span>{b}</li>)}</ul>
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/[0.04]"><span className="text-vare-purple text-lg font-black">{c.stat}</span><span className="text-black/30 dark:text-white/20 text-[10px] ml-1.5">{c.statl}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Process + Stats ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wc-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">to a Fast, Stable Store</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Audit',t:'Stack & Hosting Audit',d:'Full plugin, theme, and hosting review to identify exactly what\'s slowing the site down or putting it at risk.'},
              {n:'02 / Plan',t:'Architecture & Hosting Plan',d:'A clear plan for plugin consolidation, hosting migration if needed, and any custom development.'},
              {n:'03 / Build',t:'Development & Migration',d:'Theme and custom development on a staging environment, with careful migration and testing before anything goes live.'},
              {n:'04 / Maintain',t:'Launch & Ongoing Care',d:'Coordinated launch followed by scheduled updates, security monitoring, and performance checks on an ongoing basis.'},
            ].map((s,i) => (
              <div key={i} className="wc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{s.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'80+',l:'WooCommerce Stores Built'},{v:'<1.5s',l:'Avg. Page Load Time'},{v:'-60%',l:'Avg. Plugin Count Reduction'},{v:'4.8/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="wc-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wc-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Stores, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Real Stability</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A sample of WooCommerce builds, rescues, and migrations across home goods, fashion, and specialty retail clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{name:'Egyptian Bedding Store',sub:'Was 47 plugins',badge:'12 Now',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Home Goods · Rescue Build',client:'Egyptian Bedding Store',s1:'+140%',s1l:'Organic Revenue',s2:'1.2s',s2l:'Avg. Load Time',q:'"We didn\'t realize how many of those plugins were actually slowing us down until they were gone."',qa:'Egyptian Bedding Store'},
              {mock:{name:'BeddingBag',sub:'New build',badge:'Launched',bc:'bg-vare-purple/10 text-vare-purple'},tag:'Home Goods · New Build',client:'BeddingBag',s1:'1.1s',s1l:'Avg. Load Time',s2:'+90%',s2l:'Organic Traffic Growth',q:'"Built clean from day one — no inherited mess to clean up later."',qa:'BeddingBag'},
              {mock:{name:'Khaleej Journal',sub:'Content + commerce',badge:'Integrated',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Publishing · Content Hybrid',client:'Khaleej Journal',s1:'+115%',s1l:'Content-to-Product Clicks',s2:'+78%',s2l:'Organic Sessions',q:'"Our editorial content finally pulls its weight commercially, not just for traffic."',qa:'Khaleej Journal'},
            ].map((cs,i) => (
              <div key={i} className="wc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-br from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent">
                  <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4 flex items-center justify-between">
                    <div><p className="text-black dark:text-white text-sm font-bold">{cs.mock.name}</p><p className="text-black/25 dark:text-white/20 text-[10px]">{cs.mock.sub}</p></div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${cs.mock.bc}`}>{cs.mock.badge}</span>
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

      {/* ─── Built for Search and AI ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="wc-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Search and AI</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">A Fast WooCommerce Store <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Is Also a More Visible One</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">Page speed, clean markup, and content architecture aren&apos;t just user-experience concerns — they&apos;re direct inputs into how well a store ranks and whether AI systems can parse it accurately. A WooCommerce build done right gives our SEO team a foundation to build on instead of technical debt to work around.</p>
              <div className="space-y-3">
                {['Clean, semantic markup from the theme up','Product & FAQ schema implemented by default','Coordinated with our SEO & content teams','Core Web Vitals benchmarked at launch'].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/50 dark:text-white/40 text-sm">{item}</span></div>
                ))}
              </div>
            </div>
            <div className="wc-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Core Web Vitals',v:'All green ✓',c:'text-emerald-500'},
                    {l:'Product schema coverage',v:'100%',c:'text-emerald-500'},
                    {l:'Plugin conflict scan',v:'Clean ✓',c:'text-emerald-500'},
                    {l:'Mobile performance score',v:'94 / 100',c:'text-emerald-500'},
                    {l:'Maintenance cadence',v:'Weekly',c:'text-vare-purple'},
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

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wc-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">WooCommerce Development <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-3 text-sm">Straight answers to the questions we hear most often from new clients.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'Is WooCommerce actually a good choice, or should I just use Shopify?',a:'It depends on your business. WooCommerce is the better fit if content, blogging, custom logic, or avoiding platform transaction fees matter to you. If you mainly need fast, low-maintenance product sales, Shopify is usually simpler. We\'ll give you an honest recommendation either way.'},
              {q:'Why is our current WooCommerce site so slow?',a:'In our experience, it\'s almost always some combination of plugin bloat, inadequate hosting, and an unoptimized database — rarely WooCommerce itself. A stack audit usually identifies the specific cause within the first review.'},
              {q:'Do you require a specific hosting provider?',a:'No, but we will recommend WooCommerce-optimized managed hosting over generic shared hosting, since hosting quality directly determines store performance. We can work with your existing host if it\'s a good fit, or recommend a migration if it isn\'t.'},
              {q:'Can you migrate us from Shopify to WooCommerce, or the other way?',a:'Yes, in both directions. We handle full product, customer, and content migration along with redirect mapping to protect your existing SEO rankings through the transition.'},
              {q:'How many plugins will our store actually need?',a:'Far fewer than most existing WooCommerce sites have — usually 10 to 15 well-chosen, well-maintained plugins covering genuine needs, with custom code handling anything a plugin would otherwise do redundantly or poorly.'},
              {q:'Do you handle ongoing updates and security after launch?',a:'Yes — ongoing maintenance packages cover scheduled updates, security monitoring, and backups, since self-hosted WordPress requires active maintenance in a way Shopify doesn\'t.'},
            ].map((faq,i) => (
              <div key={i} className="wc-fade">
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
      <section className="py-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Building</span></span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What&apos;s Actually <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Slowing Your Store Down</span></h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">Get a free WooCommerce audit and see exactly which plugins, hosting issues, and code problems are costing you speed and sales.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free WooCommerce Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Stack Audit','Transparent Timeline','No Long-Term Lock-In'].map((t,i) => (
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
