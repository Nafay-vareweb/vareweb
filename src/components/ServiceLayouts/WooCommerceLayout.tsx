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
          <span className="text-xs text-black/55 dark:text-white/50 ml-2">Site Health - Plugin &amp; Stack Audit</span>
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
          <span className="text-xs text-black/55 dark:text-white/50">{cleaned.size} cleaned · {savedMB.toFixed(1)} MB saved</span>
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
            <p className="text-black dark:text-white font-bold text-sm mb-1">Plugin stack cleaned - {savedMB.toFixed(1)} MB removed</p>
            <p className="text-black/60 dark:text-white/55 text-xs mb-4">From 47 plugins down to 12 · Load time: 4.1s → 1.3s</p>
            <Link href="/contact" className="inline-flex px-6 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-xs font-bold rounded-full hover:shadow-lg transition-all">Get This for Your Store - Free Audit</Link>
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
              <nav className="wc-fade flex items-center gap-2 text-[13px] text-black/60 dark:text-white/60 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span>
                <span>eCommerce Development</span><span>/</span>
                <span className="text-black dark:text-white">WooCommerce</span>
              </nav>
              <div className="wc-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple animate-pulse" />
                  <span className="text-black dark:text-white">WooCommerce Development Agency</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black dark:text-white">Dallas, TX</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black dark:text-white">2026</span>
                </span>
              </div>
              <h1 className="wc-fade text-[clamp(2rem,4vw,3rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                WooCommerce Website Development Services <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Built Without the Bloat That Usually Ships With Them</span>
              </h1>
              <p className="wc-fade text-black dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[520px]">
                VareWeb is a WooCommerce development agency in Texas delivering custom WooCommerce development services for stores that need the content-and-commerce flexibility WordPress does better than Shopify - without the slow, conflict-prone plugin stack most agencies hand over at launch and leave for you to figure out.
              </p>
              <div className="wc-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free WooCommerce Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">See Our Work</Link>
              </div>
              <div className="wc-fade flex flex-wrap items-end gap-8 sm:gap-12">
                {[{v:'80+',l:'WooCommerce stores built'},{v:'<1.5s',l:'Avg. page load time'},{v:'-60%',l:'Avg. plugin count reduction'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.l}</div></div>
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
          <span className="text-xs font-bold text-black/75 dark:text-white/75 uppercase tracking-[0.15em] flex-shrink-0">Built With</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['WooCommerce','WordPress','Elementor / Custom Themes','WP Engine / Kinsta','WP CLI'].map(p => (
              <span key={p} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Plugin Cleanup ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wc-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              Clean a Real Plugin Stack <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">in Real Time</span>
            </h2>
            <p className="text-black dark:text-white/60 mt-4 max-w-xl mx-auto">Click each bloated or conflicting plugin to remove or replace it. This is what a real WooCommerce store development services audit looks like - and the scale of speed improvement it typically produces.</p>
          </div>
          <div className="wc-fade"><PluginCleanupDemo /></div>
        </div>
      </section>

      {/* ─── The Six Ways ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wc-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">WooCommerce Stores Go Wrong</span></h2>
          </div>
          <div className="wc-fade rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">Most WooCommerce stores underperform because of plugin bloat, inadequate hosting, and unmaintained themes - not because WooCommerce itself is a weak platform. These are the six patterns that show up in almost every store we audit, regardless of the industry or catalog size.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'Plugin Bloat From Years of "Just Add One More"',d:'Forty-plus plugins, half of them abandoned by their original developers, all loading PHP and JavaScript on every page regardless of whether they\'re doing anything useful on that page. This is the single most common cause of slow WooCommerce stores - and it compounds silently, because each new plugin looked harmless in isolation.',fix:'A full plugin audit and consolidation pass,',fixd:' replacing redundant tools with clean custom code where it\'s actually faster, and removing anything that hasn\'t been updated in 12 months and has no replacement. Our custom WooCommerce development services always start here before a single line of theme code gets written.'},
              {n:'Pain Point 02',t:'Shared Hosting Running a Store That Deserves Better',d:'WooCommerce performance is entirely determined by hosting and server configuration - and a store processing real transaction volume on $5/month shared hosting with no OPcache configured and no object caching layer is fighting a battle that more optimization work cannot win. The ceiling is the server, not the code.',fix:'Move to WooCommerce-optimized managed hosting -',fixd:' WP Engine, Kinsta, or Pressable - with object caching, OPcache, and PHP worker configuration tuned for WooCommerce specifically. This single change frequently outperforms months of other optimization work combined.'},
              {n:'Pain Point 03',t:'Page Builder Conflicts Breaking Checkout at the Worst Moment',d:'A drag-and-drop builder loading its own CSS framework on top of WooCommerce\'s checkout templates, fighting with a checkout optimization plugin, all inside a theme with its own styling layer - the classic WordPress conflict triangle that breaks checkout silently and at high volume. Nobody discovers it during staging. Everyone discovers it during a traffic spike.',fix:'Build checkout with clean, minimal Liquid-free code',fixd:' separate from any page-builder modules, so there\'s nothing for WooCommerce\'s checkout templates to conflict with. Checkout is too important to let a general-purpose layout tool near it.'},
              {n:'Pain Point 04',t:'A WordPress Blog That Has Never Touched the Store It Sits Next To',d:'A WordPress blog running in a silo - publishing articles that attract search traffic but never link to the products they\'re actually about, never surface in-context purchase opportunities, never pass any of their organic authority down to the catalog. This wastes the single biggest structural advantage WooCommerce has over Shopify.',fix:'Build genuine content-to-product integration -',fixd:' contextual product blocks inside editorial content, buying guides that link directly into category and product pages, and internal link architecture that moves organic equity from high-performing blog content toward commercial pages.'},
              {n:'Pain Point 05',t:'Security Patches Waiting Until After Something Goes Wrong',d:'Self-hosted WordPress means security is the site owner\'s responsibility, not the platform\'s. Outdated plugins with known CVEs on a store handling payment data is not a theoretical risk. It\'s the most common attack vector we see in incident reports from clients who came to us after something already happened.',fix:'A managed update and security schedule',fixd:' so patches run on a cadence, not reactively after a breach notification. WooCommerce\'s HPOS (High Performance Order Storage) also requires a specific migration process to keep order data secure and queryable as volume grows - we handle this proactively.'},
              {n:'Pain Point 06',t:'A Theme Nobody on the Team Fully Understands Anymore',d:'Years of agency handoffs leave behind layers of child theme overrides, custom functions.php additions nobody documented, and CSS patches applied on top of patches applied on top of the original theme. Every future change takes twice as long because no one can be confident what touching one thing will break in another.',fix:'Rebuild on a clean, documented codebase',fixd:' where every component has a clear reason for existing and future changes don\'t require archaeological investigation first. The rebuild pays for itself in reduced development costs within 12 months of any actively developed store.'},
            ].map((p,i) => (
              <div key={i} className="wc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="inline-flex px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider mb-4">{p.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{p.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7] mb-5">{p.d}</p>
                <div className="flex items-start gap-2.5 pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                  <div className="w-6 h-6 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0 mt-0.5"><span className="text-[8px] font-black text-vare-purple">FIX</span></div>
                  <p className="text-black/65 dark:text-white/55 text-[13px] leading-[1.6]"><strong className="text-vare-purple">{p.fix}</strong> {p.fixd}</p>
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
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">WooCommerce&apos;s Biggest Strength Is Also <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Its Biggest Risk</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-50 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">WooCommerce&apos;s open, plugin-based architecture gives it genuine flexibility that Shopify&apos;s more constrained model simply doesn&apos;t offer - custom checkout logic, deep content integration, no transaction fees, total control over hosting and code. But that same openness is exactly what produces most WooCommerce performance and security problems. There&apos;s no platform guardrail stopping a site from accumulating 50 plugins, running on inadequate hosting, and shipping with checkout conflicts nobody caught in staging.</p>
              </div>
              <p className="text-black/65 dark:text-white text-base leading-[1.75] mb-4">That&apos;s why so many WooCommerce horror stories exist alongside genuinely excellent WooCommerce stores running fast at real scale. The platform isn&apos;t the variable. The build discipline is. As a dedicated WooCommerce development agency, we&apos;ve seen both sides of this enough times to have a strong opinion about which decisions actually matter.</p>
              <p className="text-black/65 dark:text-white text-base leading-[1.75]">We treat every WooCommerce store development engagement as a full-stack decision: the right hosting tier and configuration, a minimal and intentional plugin list, and clean custom code wherever a plugin would do the same job worse and slower. That&apos;s what makes WooCommerce&apos;s flexibility a genuine advantage rather than a maintenance liability three years down the road.</p>
            </div>
            <div className="wc-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">Typical WooCommerce Build</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">Vareweb WooCommerce Build</span></div>
                </div>
                {[
                  ['40+ plugins, several redundant','Minimal, intentional plugin stack'],
                  ['Generic shared hosting','WooCommerce-optimized managed hosting'],
                  ['Page builder stacked on checkout','Clean custom checkout code'],
                  ['Updates applied reactively, if at all','Scheduled update & security management'],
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

      {/* ─── Performance & Hosting ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="wc-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Performance &amp; Hosting</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">On WooCommerce, Hosting Is Not Infrastructure - <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">It&apos;s Half the Build</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">Shopify handles hosting invisibly. WooCommerce doesn&apos;t. Every layer of server configuration - OPcache, object caching, PHP worker count, database query optimization, WooCommerce sessions cleanup - lives at the hosting level and is under no one&apos;s management by default. Getting this wrong produces a slow store. Getting it right is one of the highest-leverage decisions in any woocommerce store development services engagement.</p>
              </div>
              <div className="space-y-5">
                {[
                  {code:'HST',t:'WooCommerce-Optimized Hosting',d:'Managed hosting built for WooCommerce\'s specific database and caching requirements - not generic WordPress hosting that happens to run WooCommerce. The difference in baseline performance is significant and visible in the first load time measurement.'},
                  {code:'CCH',t:'Object and Page Caching',d:'Caching configured to respect WooCommerce\'s cart and session state - because naive full-page caching breaks WooCommerce fast, serving cached pages without customer-specific cart data to users who expect a live checkout.'},
                  {code:'DB',t:'Database Optimization',d:'Cleanup of bloated WooCommerce sessions tables, expired transients, and post revisions that accumulate silently over time and slow query performance. WooCommerce session data in particular grows fast on active stores and is almost never managed proactively.'},
                  {code:'CDN',t:'CDN and Image Delivery',d:'Global content delivery for static assets and product photography, with image optimization and lazy loading reducing the payload that\'s typically responsible for the most significant portion of WooCommerce page weight on product-heavy catalogs.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/60 dark:text-white/55 text-[13px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="wc-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest mb-5">Stack Health Check</p>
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">What Our WooCommerce Store <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Development Services Cover</span></h2>
            <p className="text-black dark:text-white/60 mt-4">Design, development, hosting configuration, plugin consolidation, and the ongoing discipline that keeps a WooCommerce store fast, secure, and maintainable - delivered as a single coordinated engagement, not a series of disconnected handoffs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'DEV',t:'Custom Theme Development',d:'A custom or carefully built theme designed around your brand and your catalog - not a stock theme stretched past its design intent, and not a page builder configuration that will conflict with WooCommerce\'s own template system six months after launch.'},
              {code:'CHK',t:'Checkout and Payment Setup',d:'Custom checkout flows, payment gateway configuration for Stripe, PayPal, and any region-specific processors, and tax and shipping logic built to minimize abandonment at the point where most WooCommerce stores lose the most revenue.'},
              {code:'HST',t:'Hosting and Performance Setup',d:'Migration to or full configuration of WooCommerce-optimized hosting, with object caching, OPcache, CDN, and WooCommerce sessions management tuned specifically for your store\'s traffic pattern and catalog size. Hosting is a development decision, not an afterthought.'},
              {code:'PLG',t:'Plugin Audit and Consolidation',d:'A full audit of every active plugin, identifying redundant, conflicting, or abandoned tools and replacing them with clean custom code or a smaller set of actively maintained alternatives. This is always the first step in any woocommerce development company engagement we run.'},
              {code:'CNT',t:'Content and Commerce Integration',d:'Blog-to-product linking, in-content product blocks, and buying guide architecture that connects WooCommerce\'s organic content strength directly to commercial pages - the capability that makes WooCommerce genuinely better than Shopify for content-driven stores.'},
              {code:'SEC',t:'Security and Maintenance',d:'Scheduled WordPress core, theme, and plugin updates, security monitoring, backup management, and WooCommerce sessions table cleanup on a regular cadence - because self-hosted WordPress requires active maintenance that Shopify handles automatically by default.'},
            ].map((c,i) => (
              <div key={i} className="wc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Situation ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wc-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Situation</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Starting Point <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Depends on Where You Are Now</span></h2>
            <p className="text-black dark:text-white/60 mt-4">A brand-new build, a platform migration, an existing store that&apos;s become too slow to manage, and a growing catalog that&apos;s outgrown its setup all need a different scope. Our woocommerce website development services are structured around your actual starting point, not a standard package that fits none of them particularly well.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {tag:'Greenfield',t:'New WooCommerce Builds',d:'Starting from scratch with the right hosting, a minimal plugin foundation, and content-commerce architecture built in from day one - not retrofitted after the first performance audit six months later. Getting the stack decisions right at the start is what separates stores that stay fast from ones that become rescue projects.',bullets:['Custom theme and design built from scratch','WooCommerce-optimized hosting configured','Lean, intentional plugin stack from day one','Content and commerce architecture included'],stat:'6–10 wks',statl:'avg. build timeline'},
              {tag:'Migration',t:'Shopify to WooCommerce Migration',d:'Moving to WooCommerce for content flexibility, custom logic requirements, or to escape Shopify\'s platform fees - with a full product, customer, and order migration, 301 redirect mapping to protect existing SEO rankings, and a feature gap analysis before cutover so there are no surprises on launch day.',bullets:['Full product and customer data migration','301 redirect mapping for SEO preservation','Feature parity gap analysis before cutover','Parallel staging and safe launch process'],stat:'Zero',statl:'SEO equity lost'},
              {tag:'Rescue',t:'Slow or Broken Store Rebuilds',d:'An existing WooCommerce store that has become slow, insecure, or too fragile to update safely. The audit typically finds the root cause within the first session - plugin bloat and inadequate hosting account for the majority of what we encounter. The cleanup starts making a measurable difference before the rebuild is complete.',bullets:['Full plugin and theme audit first','Performance and security remediation','Clean rebuild of conflicting custom code','Hosting migration if the root cause is server-level'],stat:'-60%',statl:'avg. plugin count reduction'},
              {tag:'Scale-Up',t:'Growing Catalog and Traffic',d:'A store that\'s outgrown its current setup as catalog size, traffic volume, or order count grows - requiring HPOS migration, enterprise hosting tier configuration, caching strategy optimized for concurrent sessions, and custom API or integration work that standard plugin solutions can\'t handle at this volume.',bullets:['HPOS migration and database optimization','Enterprise hosting tier and caching setup','Performance tuning for high-traffic sessions','Custom API and third-party integration layer'],stat:'99.9%',statl:'avg. uptime at scale'},
            ].map((c,i) => (
              <div key={i} className="wc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 flex flex-col">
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
          <div className="wc-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">to a Fast, Stable Store</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Audit',t:'Stack and Hosting Audit',d:'Full plugin, theme, and hosting review to find exactly what\'s slowing the site down or creating security exposure. For Texas businesses specifically, we also check local citation consistency for any WooCommerce stores with a physical location - since that affects both map-pack and local organic visibility alongside the technical build.'},
              {n:'02 / Plan',t:'Architecture and Hosting Plan',d:'A clear, specific plan covering plugin consolidation, hosting migration scope if required, custom development requirements, and content-commerce integration architecture. You know what\'s being built and why before any development sprint starts - not a vague scope that expands after contract signing.'},
              {n:'03 / Build',t:'Development and Migration',d:'Theme and custom development on a staging environment, with migrations tested thoroughly before anything goes near the live store. Content architecture, schema, and performance configuration are built during this phase rather than added after launch as a separate engagement.'},
              {n:'04 / Maintain',t:'Launch and Ongoing Care',d:'Coordinated launch followed by scheduled plugin updates, security monitoring, database optimization, and performance tracking on a recurring cadence. WooCommerce\'s self-hosted model requires ongoing maintenance - we can take that off your plate entirely so you\'re not managing it reactively.'},
            ].map((s,i) => (
              <div key={i} className="wc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{s.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'80+',l:'WooCommerce Stores Built'},{v:'<1.5s',l:'Avg. Page Load Time'},{v:'-60%',l:'Avg. Plugin Count Reduction'},{v:'4.8/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="wc-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/55 dark:text-white/50 text-xs mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wc-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Stores. <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Real Stability.</span></h2>
            <p className="text-black dark:text-white/60 mt-4">A sample of WooCommerce builds, rescues, and content-commerce integrations across home goods, fashion, and publishing clients. Numbers are post-engagement, measured against verified baselines before work started.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{name:'Egyptian Bedding Store',sub:'Home Goods · Rescue Build',badge:'Was 47 Plugins → Now 12',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Home Goods · Rescue Build',client:'Egyptian Bedding Store',s1:'+140%',s1l:'Organic Revenue',s2:'1.2s',s2l:'Avg. Load Time',q:'"We didn\'t realize how many of those plugins were doing the exact same thing - or nothing at all. The speed difference after the audit was immediate."',qa:'Egyptian Bedding Store'},
              {mock:{name:'BeddingBag',sub:'Home Goods · New Build',badge:'Built Clean from Day One',bc:'bg-vare-purple/10 text-vare-purple'},tag:'Home Goods · New Build',client:'BeddingBag',s1:'1.1s',s1l:'Avg. Load Time',s2:'+90%',s2l:'Organic Traffic Growth',q:'"Started fast, stayed fast. No inherited plugin mess to undo six months later."',qa:'BeddingBag'},
              {mock:{name:'Khaleej Journal',sub:'Publishing · Content and Commerce',badge:'Content and Commerce Integrated',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Publishing · Content and Commerce',client:'Khaleej Journal',s1:'+115%',s1l:'Content-to-Product Clicks',s2:'+78%',s2l:'Organic Sessions',q:'"Our editorial content finally pulls commercial weight instead of just driving traffic that bounces."',qa:'Khaleej Journal'},
            ].map((cs,i) => (
              <div key={i} className="wc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-br from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent">
                  <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4 flex items-center justify-between">
                    <div><p className="text-black dark:text-white text-sm font-bold">{cs.mock.name}</p><p className="text-black/55 dark:text-white/50 text-xs">{cs.mock.sub}</p></div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${cs.mock.bc}`}>{cs.mock.badge}</span>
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

      {/* ─── Built for Search and AI ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="wc-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Search and AI</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">A Fast WooCommerce Store <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Is Also a More Visible One</span></h2>
              <p className="text-black/65 dark:text-white text-base leading-[1.75] mb-8">Page speed, clean semantic markup, and a genuine content architecture aren&apos;t just user experience improvements - they&apos;re direct inputs into how Google ranks and how AI systems parse your store as a potential citation source. A WooCommerce build done with real discipline gives our SEO team a foundation that&apos;s ready to work on from day one, not technical debt to clear before any ranking work can actually start.</p>
              <div className="space-y-3">
                {['Clean, semantic WordPress and WooCommerce markup from the theme architecture up','Product and FAQ schema implemented on every relevant template by default at build','Content-to-product architecture that lets blog authority flow toward commercial pages','Core Web Vitals benchmarked throughout the build and monitored after launch'].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/65 dark:text-white/55 text-sm">{item}</span></div>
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">WooCommerce Development <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-3 text-sm">Straight answers to the questions we hear most often from new clients.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'Is WooCommerce actually a good choice, or should we just use Shopify?',a:'It depends on what your store actually needs. WooCommerce is the better fit when content and blogging are central to how you attract traffic, when you need custom checkout logic or product pricing that Shopify\'s architecture resists, or when avoiding Shopify\'s monthly platform fees matters for your margin model. If you mainly need straightforward product sales with minimal maintenance overhead, Shopify is usually simpler. Any honest WooCommerce development agency should give you a direct answer to this based on your actual situation - not a default recommendation toward whichever platform produces the larger project scope.'},
              {q:'Why is our WooCommerce store so slow?',a:'In almost every store we audit, it\'s plugin bloat combined with inadequate hosting - rarely WooCommerce itself. Forty-plus plugins loading PHP and JavaScript on every page, running on shared hosting with no OPcache configured and no object caching layer, compounds into a site that fails Core Web Vitals across every metric. The WooCommerce sessions table also accumulates uncleared data silently over time and slows every database query. A full stack audit identifies the specific causes in the first session. Moving to WooCommerce-optimized managed hosting alone routinely produces more improvement than months of theme-level optimization work.'},
              {q:'Do you require a specific hosting provider?',a:'No, but we recommend WooCommerce-optimized managed hosting - WP Engine, Kinsta, or Pressable - over generic WordPress hosting, because WooCommerce performance is directly shaped by server configuration in a way that Shopify\'s managed infrastructure removes entirely. Object caching, OPcache, PHP worker count, and database optimization all live at the hosting level, not the theme level. We can work with your current provider if it\'s appropriate for your store\'s volume, or recommend a migration if the hosting is the root cause of the performance problem.'},
              {q:'Can you migrate us from Shopify to WooCommerce, or the other way?',a:'Yes, in both directions. Our custom WooCommerce development services include full product, customer, and content migrations with 301 redirect mapping to protect existing organic rankings through the transition. Every migration includes a feature parity gap analysis before work starts, so you understand upfront which functionality behaves differently on the destination platform and what decisions need to be made before cutover day - rather than discovering platform limitations during a live launch window.'},
              {q:'How many plugins should a WooCommerce store actually have?',a:'Far fewer than most existing stores have accumulated - typically 10 to 15 well-chosen, actively maintained plugins covering genuine business requirements, with custom code handling anything a plugin would otherwise do redundantly or poorly. The stores we audit most frequently come in with 35 to 50 plugins, multiple of which haven\'t been updated in a year and several of which duplicate functionality available in WooCommerce or WordPress natively. Our woocommerce store development services always include a plugin consolidation pass before development begins, because building on a bloated foundation reliably produces a bloated result.'},
              {q:'Do you handle ongoing updates and security after launch?',a:'Yes. Ongoing maintenance packages cover scheduled WordPress core, theme, and plugin updates, security monitoring, and database optimization including WooCommerce sessions and transient data cleanup. Self-hosted WordPress requires active maintenance that Shopify handles automatically - an eCommerce store on outdated plugins with unmonitored security exposure is a liability, not a hypothetical. We can take over this responsibility entirely so your team isn\'t managing it reactively after something goes wrong.'},
              {q:'Are you a WooCommerce development company based in Texas?',a:'Yes. VareWeb is a WooCommerce development agency and woocommerce website development company based in Dallas, Texas, working with clients across the state - including Houston, Austin, San Antonio, and Fort Worth - as well as businesses throughout the USA. We\'ve built and rebuilt WooCommerce stores for home goods retailers, content publishers, fashion brands, and B2B wholesale catalogs. If you\'re looking for a WooCommerce development company in Texas with verifiable results and a frank approach to plugin and hosting decisions, start with a free store audit.'},
              {q:'What should I look for in a WooCommerce website development company?',a:'A credible woocommerce website development company should be able to tell you specifically how they approach plugin selection - not "we use best practices," but a concrete position on when to use a plugin versus writing custom code and how they prevent conflict patterns at checkout. They should have a clear hosting recommendation and understand why WooCommerce-optimized managed hosting matters differently from generic WordPress hosting. They should know what WooCommerce-specific performance problems look like in practice - sessions table bloat, uncached database queries, page-builder conflicts with checkout templates. And they should report on actual outcomes: load time, Core Web Vitals, uptime, and organic revenue - not a list of completed tasks.'},
              {q:'How is a WooCommerce development agency different from a general web agency?',a:'A dedicated WooCommerce development agency understands the platform\'s specific failure patterns at a level a general agency typically encounters only when something breaks on a live store. Which plugin categories reliably conflict with WooCommerce\'s own checkout templates. How HPOS changes the database architecture and what that means for any custom order queries. How the WooCommerce sessions and transient tables accumulate data at scale and how to manage them. How object caching must be configured to respect cart state without serving cached pages to logged-in customers. These aren\'t edge cases - they\'re the decisions that determine whether a WooCommerce store stays stable at real volume or becomes a recurring maintenance problem.'},
              {q:'What is included in your custom WooCommerce development services?',a:'Our custom WooCommerce development services cover the full build scope: custom theme development built around your brand, checkout and payment gateway configuration, migration to WooCommerce-optimized managed hosting with caching tuned for cart and checkout state, a full plugin audit and consolidation, content-to-product integration using WordPress\'s native tools, and an ongoing maintenance schedule covering security and performance. We treat hosting and development as the same decision on WooCommerce because they are. A fast theme on inadequate hosting is still a slow store.'},
            ].map((faq,i) => (
              <div key={i} className="wc-fade">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-6 text-left">
                  <span className={`text-base font-bold transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{faq.q}</span>
                  <span className={`text-vare-purple transition-transform duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openFaq === i ? 'max-h-[32rem] opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black dark:text-white/60 text-base leading-[1.7]">{faq.a}</p>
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
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Building</span></span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What Is Actually <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Slowing Your WooCommerce Store Down</span></h2>
              <p className="text-black dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">Get a free WooCommerce store audit from a Texas-based woocommerce development agency - and see exactly which plugins, hosting decisions, and code problems are costing you speed, sales, and maintenance time, with specific fixes rather than a generic report.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free WooCommerce Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Stack Audit','Transparent Timeline','No Long-Term Lock-In'].map((t,i) => (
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
