'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, Package, Trash2, RefreshCw } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const appList = [
  { name: 'Shopify Analytics', status: 'keep', size: '0 MB' },
  { name: 'Klaviyo Email', status: 'keep', size: 'lightweight' },
  { name: 'Privy Pop-ups', status: 'remove', size: '3.2 MB', reason: 'Injecting scripts on every page' },
  { name: 'PageFly Builder', status: 'remove', size: '8.1 MB', reason: 'Conflicting with theme sections' },
  { name: 'Loox Reviews', status: 'keep', size: 'lightweight' },
  { name: 'Trackify Pixels', status: 'remove', size: '2.4 MB', reason: 'Redundant with Shopify Pixels' },
  { name: 'Bold Upsell', status: 'replace', size: '4.7 MB', reason: 'Replace with native cart logic' },
  { name: 'ReConvert Thank You', status: 'remove', size: '3.8 MB', reason: 'Breaking checkout flow' },
];

const speedToggles = [
  { label: 'Remove unused apps', boost: 18, detail: '-4 apps, -22.2 MB scripts' },
  { label: 'Upgrade to OS 2.0 theme', boost: 15, detail: 'Sections & blocks everywhere' },
  { label: 'Optimize images & lazy load', boost: 14, detail: '-68% image payload' },
  { label: 'Clean metafields & schema', boost: 15, detail: 'Product + FAQ schema live' },
];

function HeroSpeedDashboard() {
  const [toggles, setToggles] = useState([false, false, false, false]);
  const score = 34 + speedToggles.reduce((sum, t, i) => sum + (toggles[i] ? t.boost : 0), 0);
  const color = score >= 90 ? 'text-emerald-500' : score >= 60 ? 'text-amber-400' : 'text-red-400';
  const ring = score >= 90 ? 'stroke-emerald-500' : score >= 60 ? 'stroke-amber-400' : 'stroke-red-400';
  const pct = (score / 100) * 283;
  const allOn = toggles.every(Boolean);

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
      <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
        <span className="text-[11px] text-black/30 dark:text-white/25 ml-2">Performance Score — Live</span>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-center mb-5">
          <div className="relative w-28 h-28">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" strokeWidth="6" className="stroke-gray-200 dark:stroke-white/[0.06]" />
              <circle cx="50" cy="50" r="45" fill="none" strokeWidth="6" strokeLinecap="round" className={`${ring} transition-all duration-700`} strokeDasharray="283" strokeDashoffset={283 - pct} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-3xl font-black transition-colors duration-500 ${color}`}>{score}</span>
              <span className="text-[8px] text-black/25 dark:text-white/15 uppercase tracking-wider">/ 100</span>
            </div>
          </div>
        </div>
        <div className="space-y-2.5">
          {speedToggles.map((t, i) => (
            <button key={i} onClick={() => setToggles(prev => { const n = [...prev]; n[i] = !n[i]; return n; })} className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${toggles[i] ? 'border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/10' : 'border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] hover:border-vare-purple/20'}`}>
              <div className="flex items-center gap-3">
                <div className={`w-8 h-4 rounded-full relative transition-all duration-300 ${toggles[i] ? 'bg-emerald-500' : 'bg-gray-300 dark:bg-white/10'}`}>
                  <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white shadow-sm transition-all duration-300 ${toggles[i] ? 'left-[18px]' : 'left-0.5'}`} />
                </div>
                <div className="text-left">
                  <p className={`text-[12px] font-bold ${toggles[i] ? 'text-emerald-600 dark:text-emerald-400' : 'text-black dark:text-white'}`}>{t.label}</p>
                  <p className="text-[9px] text-black/25 dark:text-white/15">{t.detail}</p>
                </div>
              </div>
              <span className={`text-[10px] font-black ${toggles[i] ? 'text-emerald-500' : 'text-black/20 dark:text-white/10'}`}>+{t.boost}</span>
            </button>
          ))}
        </div>
        {allOn && <p className="text-center text-[10px] text-emerald-500 font-bold mt-3">Score: 34 → 96 — ready to ship</p>}
      </div>
    </div>
  );
}

const themeSections = [
  { id: 'hero', label: 'Hero Banner', h: 'h-16', color: 'bg-gradient-to-r from-vare-purple/20 to-vare-pink/10', desc: 'Full-width hero with product image' },
  { id: 'gallery', label: 'Product Gallery', h: 'h-20', color: 'bg-gradient-to-r from-blue-500/15 to-cyan-500/10', desc: 'Zoomable image carousel' },
  { id: 'details', label: 'Product Details', h: 'h-12', color: 'bg-gradient-to-r from-amber-500/15 to-orange-500/10', desc: 'Title, price, variant picker, add to cart' },
  { id: 'reviews', label: 'Customer Reviews', h: 'h-10', color: 'bg-gradient-to-r from-emerald-500/15 to-teal-500/10', desc: 'Star ratings & review carousel' },
  { id: 'faq', label: 'Product FAQ', h: 'h-8', color: 'bg-gradient-to-r from-rose-500/15 to-pink-500/10', desc: 'Structured Q&A with schema' },
  { id: 'related', label: 'Related Products', h: 'h-14', color: 'bg-gradient-to-r from-indigo-500/15 to-violet-500/10', desc: 'AI-powered recommendations' },
];

function ThemeSectionBuilder() {
  const [added, setAdded] = useState<string[]>([]);
  const [adding, setAdding] = useState<string | null>(null);

  const addSection = (id: string) => {
    if (adding || added.includes(id)) return;
    setAdding(id);
    setTimeout(() => { setAdded(prev => [...prev, id]); setAdding(null); }, 600);
  };
  const resetAll = () => { setAdded([]); setAdding(null); };
  const allAdded = added.length === themeSections.length;

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="flex items-center gap-3"><Package className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">Product Page Section Builder</span></div>
        <div className="flex items-center gap-3"><span className="text-[10px] text-black/30 dark:text-white/20">{added.length}/{themeSections.length} sections</span>{added.length > 0 && <button onClick={resetAll} className="text-[10px] text-vare-purple font-bold hover:underline">Reset</button>}</div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Section palette */}
        <div className="p-5 space-y-2 border-r border-gray-200 dark:border-white/[0.06]">
          <p className="text-[9px] text-black/30 dark:text-white/20 uppercase tracking-widest mb-3">Click to add sections</p>
          {themeSections.map((sec) => {
            const isAdded = added.includes(sec.id);
            const isAdding = adding === sec.id;
            return (
              <button key={sec.id} onClick={() => addSection(sec.id)} disabled={isAdded || adding !== null} className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-300 text-left ${isAdded ? 'border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/10' : isAdding ? 'border-vare-purple/30 bg-vare-purple/5' : 'border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] hover:border-vare-purple/20 cursor-pointer'}`}>
                <div>
                  <p className={`text-[12px] font-bold ${isAdded ? 'text-emerald-600 dark:text-emerald-400' : 'text-black dark:text-white'}`}>{sec.label}</p>
                  <p className="text-[9px] text-black/25 dark:text-white/15">{sec.desc}</p>
                </div>
                {isAdding ? <div className="w-4 h-4 rounded-full border-2 border-vare-purple border-t-transparent animate-spin" /> : isAdded ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <span className="text-[9px] text-vare-purple font-bold">+ Add</span>}
              </button>
            );
          })}
        </div>
        {/* Live preview */}
        <div className="p-5">
          <p className="text-[9px] text-black/30 dark:text-white/20 uppercase tracking-widest mb-3">Live page preview</p>
          <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-3 min-h-[300px] space-y-2">
            {added.length === 0 && <div className="flex items-center justify-center h-[280px] text-[11px] text-black/20 dark:text-white/10">Add sections to build your page</div>}
            {added.map((id) => {
              const sec = themeSections.find(s => s.id === id)!;
              return (<div key={id} className={`${sec.h} ${sec.color} rounded-lg border border-gray-100 dark:border-white/[0.04] flex items-center px-4 transition-all duration-500`}><span className="text-[10px] font-bold text-black/40 dark:text-white/30">{sec.label}</span></div>);
            })}
          </div>
          {allAdded && (<div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/10 dark:to-vare-pink/10 border border-vare-purple/15 text-center"><p className="text-black dark:text-white font-bold text-xs mb-1">Product page complete — 6 custom sections</p><p className="text-black/40 dark:text-white/35 text-[10px] mb-3">Schema-ready · Merchant-editable · OS 2.0</p><Link href="/contact" className="inline-flex px-5 py-2 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-[10px] font-bold rounded-full hover:shadow-lg transition-all">Build This for Your Store</Link></div>)}
        </div>
      </div>
    </div>
  );
}

export default function ShopifyLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.sp-fade').forEach((el) => {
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
              <nav className="sp-fade flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span>
                <span>eCommerce Development</span><span>/</span>
                <span className="text-black dark:text-white">Shopify</span>
              </nav>
              <div className="sp-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">Shopify Development</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/40 dark:text-white/40">2026</span>
                </span>
              </div>
              <h1 className="sp-fade text-[clamp(2.2rem,5vw,4rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Shopify, Built<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">to Actually Use What Shopify Is Good At</span>
              </h1>
              <p className="sp-fade text-black/60 dark:text-white/45 text-[16px] leading-[1.75] mb-10 max-w-[520px]">
                Custom Shopify and Shopify Plus development with clean Liquid theme architecture and a deliberately lean app stack — fast, conversion-focused storefronts that don&apos;t fight the platform&apos;s own strengths.
              </p>
              <div className="sp-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Shopify Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">See Our Work</Link>
              </div>
              <div className="sp-fade flex flex-wrap items-end gap-8 sm:gap-12">
                {[{v:'95+',l:'Shopify stores built'},{v:'<1.3s',l:'Avg. page load time'},{v:'-55%',l:'Avg. app count reduction'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            <div className="sp-fade"><HeroSpeedDashboard /></div>
          </div>
        </div>
      </section>

      {/* Platform bar */}
      <section className="py-5 sm:py-6 border-y border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 sm:justify-between">
          <span className="text-[10px] font-bold text-black/30 dark:text-white/20 uppercase tracking-[0.15em] flex-shrink-0">Built With</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['Shopify','Shopify Plus','Liquid','Online Store 2.0','Hydrogen / Headless'].map(p => (
              <span key={p} className="text-black/60 dark:text-white/50 text-[11px] sm:text-xs lg:text-sm font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: App Stack Cleanup ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sp-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              Build a Product Page <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Section by Section</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 mt-4 max-w-xl mx-auto">Click each section to add it to a live product page. This is how we build Online Store 2.0 themes — modular, merchant-editable, and schema-ready from launch.</p>
          </div>
          <div className="sp-fade"><ThemeSectionBuilder /></div>
        </div>
      </section>

      {/* ─── The Six Ways ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sp-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Six Ways <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Shopify Stores Go Wrong</span></h2>
          </div>
          <div className="sp-fade rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/60 dark:text-white/50 text-[14px] leading-[1.7]">Most underperforming Shopify stores aren&apos;t failing because of the platform — they&apos;re failing because of app bloat, a stock theme stretched past its limits, and checkout decisions made without understanding what Shopify actually allows you to customize.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'App Bloat Quietly Wrecking Page Speed',d:'A dozen apps each injecting their own script, most added for a single feature and never removed — the single biggest cause of slow Shopify stores, mirroring WordPress\'s plugin problem almost exactly.',fix:'Audit and remove redundant apps,',fixd:' replacing simple functionality with lightweight custom code instead of another script tag.'},
              {n:'Pain Point 02',t:'A Stock Theme Customized Past Its Breaking Point',d:'Years of small tweaks to a free or purchased theme until it\'s a fragile patchwork nobody can safely touch without something breaking elsewhere.',fix:'Rebuild on clean Online Store 2.0 sections,',fixd:' so the theme stays flexible and editable without custom-code archaeology.'},
              {n:'Pain Point 03',t:'Fighting Checkout Customization That Isn\'t Available',d:'Standard Shopify checkout has real, hard limits — and a lot of wasted development time goes into trying to force changes the platform simply doesn\'t allow outside Shopify Plus.',fix:'Know the platform\'s actual limits upfront,',fixd:' and optimize everything that is customizable instead of fighting what isn\'t.'},
              {n:'Pain Point 04',t:'Product Pages That All Look the Same',d:'Generic theme defaults applied identically across an entire catalog, with no differentiation for hero products, bundles, or items that need a different sales story.',fix:'Build custom section templates for different product types,',fixd:' so your bestsellers get a page built to sell them specifically.'},
              {n:'Pain Point 05',t:'Thin Content Leaving SEO and AI Visibility on the Table',d:'Shopify\'s content tools are good, but most stores never use them — leaving collection pages, blogs, and metafields essentially empty.',fix:'Build genuine collection and metafield content,',fixd:' structured for both search engines and AI shopping assistants.'},
              {n:'Pain Point 06',t:'Outgrowing Standard Shopify Without Knowing It',d:'B2B logic, multi-currency complexity, or high-volume custom workflows that standard Shopify can\'t support — without anyone flagging that Shopify Plus or a headless build is the actual next step.',fix:'Get an honest read on when to upgrade,',fixd:' rather than duct-taping standard Shopify past the point it makes sense.'},
            ].map((p,i) => (
              <div key={i} className="sp-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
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
            <div className="sp-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Shopify Is Opinionated <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">On Purpose. Work With It, Not Against It.</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-50 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/60 dark:text-white/50 text-[14px] leading-[1.7]">Shopify deliberately limits certain customizations — especially checkout — in exchange for reliability, security, and PCI compliance handled automatically; the stores that perform best accept those constraints and focus customization where Shopify actually allows it.</p>
              </div>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-4">A lot of wasted Shopify development time goes into fighting the platform&apos;s guardrails instead of building inside them. The better path is understanding exactly where Shopify is flexible — theme architecture, app logic, metafields, custom sections — and where it isn&apos;t, then building a store that&apos;s fast and distinctive within those real boundaries.</p>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75]">That&apos;s a fundamentally different approach than WooCommerce, where almost everything is customizable but nothing is guaranteed to work well together. Shopify trades some flexibility for reliability — and a build that respects that trade performs better than one that resents it.</p>
            </div>
            <div className="sp-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">Typical Shopify Build</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">VareWeb Shopify Build</span></div>
                </div>
                {[
                  ['12+ apps, several redundant','Lean, intentional app stack'],
                  ['Stock theme stretched past its limits','Clean Online Store 2.0 architecture'],
                  ['Fighting checkout customization limits','Optimized within real platform limits'],
                  ['Thin, unused content tools','Genuine content & metafield strategy'],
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

      {/* ─── Shopify or Shopify Plus? ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sp-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Shopify or Shopify Plus?</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Knowing When You&apos;ve <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Actually Outgrown Standard Shopify</span></h2>
            <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5">
              <p className="text-black/60 dark:text-white/50 text-[14px] leading-[1.7]">Standard Shopify is the right fit for most single-brand stores; Shopify Plus becomes worth the cost specifically when you need checkout customization, multi-storefront management, or volume-based API limits that standard Shopify doesn&apos;t support.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Shopify (Standard) */}
            <div className="sp-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
              <div className="mb-5">
                <h3 className="text-black dark:text-white font-bold text-lg mb-1">Shopify (Standard)</h3>
                <p className="text-black/40 dark:text-white/35 text-[12px]">Right for the large majority of single-brand stores</p>
              </div>
              <div className="mb-5">
                <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.15em] mb-3">What You Get</p>
                <ul className="space-y-2">
                  {['Full theme & app customization','Reliable secure PCI-compliant checkout','Lower monthly cost than Plus','Massive app & theme ecosystem'].map((item,i) => (
                    <li key={i} className="flex items-start gap-2 text-[12px] text-black/50 dark:text-white/40"><CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />{item}</li>
                  ))}
                </ul>
              </div>
              <div className="mb-5">
                <p className="text-[10px] font-bold text-red-400 uppercase tracking-[0.15em] mb-3">What You Don&apos;t Get</p>
                <ul className="space-y-2">
                  {['Custom checkout page logic','Native multi-storefront management','Highest-tier API rate limits'].map((item,i) => (
                    <li key={i} className="flex items-start gap-2 text-[12px] text-black/40 dark:text-white/30"><span className="mt-1 text-red-400/60">×</span>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                <p className="text-[10px] text-black/30 dark:text-white/20">Best for: <span className="text-black/50 dark:text-white/40 font-bold">single-brand DTC, most growing retailers</span></p>
              </div>
            </div>
            {/* Shopify Plus */}
            <div className="sp-fade rounded-2xl border border-vare-purple/20 bg-white dark:bg-white/[0.02] p-6">
              <div className="mb-5">
                <h3 className="text-black dark:text-white font-bold text-lg mb-1">Shopify Plus</h3>
                <p className="text-black/40 dark:text-white/35 text-[12px]">Right when you need enterprise-tier control</p>
              </div>
              <div className="mb-5">
                <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.15em] mb-3">What You Get</p>
                <ul className="space-y-2">
                  {['Checkout.liquid & checkout extensibility','Multi-storefront (Organization) management','Higher API limits for custom integrations','Dedicated platform support'].map((item,i) => (
                    <li key={i} className="flex items-start gap-2 text-[12px] text-black/50 dark:text-white/40"><CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />{item}</li>
                  ))}
                </ul>
              </div>
              <div className="mb-5">
                <p className="text-[10px] font-bold text-amber-400 uppercase tracking-[0.15em] mb-3">What It Costs You</p>
                <ul className="space-y-2">
                  {['Significantly higher monthly platform cost','Often requires more complex agency support'].map((item,i) => (
                    <li key={i} className="flex items-start gap-2 text-[12px] text-black/40 dark:text-white/30"><span className="mt-1 text-amber-400/60">!</span>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                <p className="text-[10px] text-black/30 dark:text-white/20">Best for: <span className="text-black/50 dark:text-white/40 font-bold">multi-brand operations, high-volume enterprise retail</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Theme Architecture ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="sp-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Theme Architecture</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Online Store 2.0 Changed What <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">a &apos;Custom&apos; Shopify Theme Actually Means</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">Shopify&apos;s Online Store 2.0 architecture introduced flexible sections and blocks on every template, not just the homepage — meaning a well-built theme today should be editable by your team without a developer for most day-to-day changes, while staying genuinely custom where it counts.</p>
              <div className="space-y-5">
                {[
                  {code:'LIQ',t:'Clean Liquid Architecture',d:'Well-structured Liquid templates with logical partials, minimal inline scripts, and a predictable file organization.'},
                  {code:'SEC',t:'Sections & Blocks Everywhere',d:'Every template built with flexible sections and blocks, so your team can rearrange and customize pages without touching code.'},
                  {code:'MTA',t:'Metafields & Metaobjects',d:'Structured custom data using metafields and metaobjects instead of app-dependent workarounds for product and collection content.'},
                  {code:'APP',t:'App Block Compatibility',d:'Theme architecture designed to work cleanly with app blocks, avoiding the script injection conflicts that slow most Shopify stores.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/40 dark:text-white/35 text-[12px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="sp-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-5">Theme &amp; App Health Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Active app count',v:'7 (was 16)',c:'text-emerald-500'},
                    {l:'Avg. page load time',v:'1.2s',c:'text-emerald-500'},
                    {l:'Theme architecture',v:'OS 2.0 ✓',c:'text-emerald-500'},
                    {l:'Core Web Vitals',v:'All green ✓',c:'text-emerald-500'},
                    {l:'Merchant-editable sections',v:'100%',c:'text-vare-purple'},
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
          <div className="sp-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Shopify Build</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Theme development, app strategy, checkout optimization, and the content architecture that makes a Shopify store genuinely perform.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'DEV',t:'Custom Theme Development',d:'A custom Online Store 2.0 theme built around your brand, with clean Liquid architecture and merchant-editable sections throughout.'},
              {code:'CHK',t:'Checkout Optimization',d:'Conversion-focused checkout configuration optimized within Shopify\'s platform limits, or full checkout extensibility on Shopify Plus.'},
              {code:'APP',t:'App Audit & Strategy',d:'A full app stack audit replacing bloated, redundant, or script-heavy apps with lean alternatives or native Shopify functionality.'},
              {code:'MTA',t:'Metafields & Content Architecture',d:'Structured product and collection content using metafields and metaobjects, built for both merchant editing and SEO visibility.'},
              {code:'MIG',t:'Migration to Shopify',d:'Full product, customer, and content migration from WooCommerce or other platforms, with redirect mapping to preserve SEO equity.'},
              {code:'PLS',t:'Shopify Plus & Headless Builds',d:'Checkout extensibility, multi-storefront management, and Hydrogen headless builds for stores that have genuinely outgrown standard Shopify.'},
            ].map((c,i) => (
              <div key={i} className="sp-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{c.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Situation ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sp-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Situation</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Engagement <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">For Where You&apos;re Starting</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A brand-new build, a platform migration, and a rescue of an existing slow store all need a different starting point.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {tag:'Greenfield',t:'New Shopify Builds',d:'Starting from scratch with a clean Online Store 2.0 theme, lean app stack, and structured content from day one.',bullets:['Custom OS 2.0 theme from scratch','Lean, intentional app selection','Metafield & content architecture','Conversion-optimized product pages'],stat:'5–8 wks',statl:'avg. build timeline'},
              {tag:'Migration',t:'WooCommerce → Shopify',d:'Moving to Shopify for reliability and managed infrastructure, without losing existing SEO equity or customer data.',bullets:['Full product & customer data migration','301 redirect mapping for SEO preservation','Feature parity gap analysis','Parallel staging & safe cutover'],stat:'Zero',statl:'SEO equity lost on migration'},
              {tag:'Rescue',t:'Slow or Overgrown Store Rebuilds',d:'An existing Shopify store weighed down by too many apps, a stretched theme, and slow page loads.',bullets:['Full app stack audit & cleanup','Theme rebuild on OS 2.0','Performance & Core Web Vitals fix','Checkout flow optimization'],stat:'-55%',statl:'avg. app count reduction'},
              {tag:'Enterprise',t:'Shopify Plus & Headless Scale-Up',d:'Stores that have genuinely outgrown standard Shopify and need Plus-tier or headless capabilities.',bullets:['Checkout extensibility setup','Multi-storefront management','Hydrogen headless builds','Custom API & integration work'],stat:'99.9%',statl:'avg. uptime at scale'},
            ].map((c,i) => (
              <div key={i} className="sp-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6 flex flex-col">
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
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sp-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">to a Fast, Clean Store</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Audit',t:'Theme & App Audit',d:'Full theme architecture and app stack review to identify exactly what\'s slowing the store down or causing conflicts.'},
              {n:'02 / Plan',t:'Architecture & Strategy Plan',d:'A clear plan for app consolidation, theme rebuild scope, and any Plus or headless requirements.'},
              {n:'03 / Build',t:'Development & Migration',d:'Theme and custom development on a staging environment, with careful migration and testing before anything goes live.'},
              {n:'04 / Launch',t:'Launch & Ongoing Care',d:'Coordinated launch followed by app monitoring, theme updates, and performance checks on an ongoing basis.'},
            ].map((s,i) => (
              <div key={i} className="sp-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{s.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'95+',l:'Shopify Stores Built'},{v:'<1.3s',l:'Avg. Page Load Time'},{v:'-55%',l:'Avg. App Count Reduction'},{v:'4.9/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="sp-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sp-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Stores, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Real Speed</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A sample of Shopify builds, rescues, and custom storefronts across outerwear, fashion, and fragrance clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{name:'JacketsHive',sub:'Outerwear · New Build',badge:'Launched',bc:'bg-vare-purple/10 text-vare-purple'},tag:'Outerwear · New Build',client:'JacketsHive',s1:'1.1s',s1l:'Avg. Load Time',s2:'+95%',s2l:'Organic Traffic Growth',q:'"The checkout experience alone was worth rebuilding for — fast, clean, and no friction."',qa:'JacketsHive'},
              {mock:{name:'Jacketstown',sub:'Fashion · Rescue Build',badge:'8 Now',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Fashion · Rescue Build',client:'Jacketstown',s1:'+180%',s1l:'Organic Revenue',s2:'1.3s',s2l:'Avg. Load Time',q:'"We had no idea half our apps were doing the same thing. The store feels completely different now."',qa:'Jacketstown'},
              {mock:{name:'Amazing Creation Perfumes',sub:'Fragrance · Custom Build',badge:'Live',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Fragrance · Custom Build',client:'Amazing Creation Perfumes',s1:'+125%',s1l:'Organic Revenue',s2:'4.9/5',s2l:'Client Rating',q:'"Our bestsellers finally have pages that actually sell them — not just list them."',qa:'Amazing Creation Perfumes'},
            ].map((cs,i) => (
              <div key={i} className="sp-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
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
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="sp-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Search and AI</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">A Fast Shopify Store <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Is Also a More Visible One</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">Page speed, clean markup, and structured content aren&apos;t just user-experience concerns — they&apos;re direct inputs into how well a store ranks and whether AI shopping assistants can parse it accurately. A Shopify build done right gives our SEO team a foundation to build on instead of technical debt to work around.</p>
              <div className="space-y-3">
                {['Clean, semantic markup from the theme up','Product & FAQ schema implemented by default','Coordinated with our SEO & content teams','Core Web Vitals benchmarked at launch'].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/50 dark:text-white/40 text-sm">{item}</span></div>
                ))}
              </div>
            </div>
            <div className="sp-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Core Web Vitals',v:'All green ✓',c:'text-emerald-500'},
                    {l:'Product schema coverage',v:'100%',c:'text-emerald-500'},
                    {l:'App script conflict scan',v:'Clean ✓',c:'text-emerald-500'},
                    {l:'Mobile performance score',v:'96 / 100',c:'text-emerald-500'},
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
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sp-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">Shopify Development <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-3 text-sm">Straight answers to the questions we hear most often from new clients.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'Do we actually need Shopify Plus, or is standard Shopify enough?',a:'For most single-brand stores, standard Shopify is the right fit. Shopify Plus becomes worth the cost specifically when you need checkout customization, multi-storefront management, or higher API rate limits. We\'ll give you an honest read on which tier actually matches your needs.'},
              {q:'Why is our Shopify store so slow when Shopify is supposed to be fast?',a:'Almost always app bloat — too many apps each injecting their own scripts on every page. Shopify\'s platform is fast, but a dozen third-party apps can undo that entirely. An app audit usually identifies the specific cause immediately.'},
              {q:'Can we actually customize the Shopify checkout?',a:'On standard Shopify, checkout customization has real, hard limits — you can adjust branding and some settings, but not the checkout logic itself. On Shopify Plus, you get checkout extensibility and Checkout.liquid access for much deeper control. We\'ll be upfront about what\'s possible on your plan.'},
              {q:'Can you migrate us from WooCommerce to Shopify?',a:'Yes. We handle full product, customer, and content migration along with 301 redirect mapping to preserve your existing SEO rankings through the transition. We\'ll also flag any WooCommerce functionality that works differently on Shopify so there are no surprises.'},
              {q:'How many apps should a Shopify store actually have?',a:'As few as genuinely necessary — typically 6 to 10 well-chosen apps covering real needs, with native Shopify functionality or lightweight custom code handling everything else. Most stores we audit have twice that, with half the apps doing redundant or unnecessary work.'},
              {q:'Do you handle ongoing maintenance after launch?',a:'Yes — ongoing care packages cover app monitoring, theme updates, performance checks, and content support. While Shopify handles hosting and security infrastructure, your theme and app stack still need active management to stay fast and conflict-free.'},
            ].map((faq,i) => (
              <div key={i} className="sp-fade">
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
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Building</span></span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What&apos;s Actually <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Slowing Your Shopify Store Down</span></h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">Get a free theme and app audit and see exactly which apps, theme issues, and configuration problems are costing you speed and sales.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Shopify Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Theme & App Audit','Transparent Timeline','No Long-Term Lock-In'].map((t,i) => (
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
