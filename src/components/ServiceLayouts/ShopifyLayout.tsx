'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, Package, Trash2, RefreshCw } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceBlogSection from '../ServiceBlogSection';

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
        <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400" /></div>
        <span className="text-xs text-black dark:text-white ml-2">Performance Score - Live</span>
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
              <span className="text-[8px] text-black dark:text-white uppercase tracking-wider">/ 100</span>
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
                  <p className={`text-[13px] font-bold ${toggles[i] ? 'text-emerald-600 dark:text-emerald-400' : 'text-black dark:text-white'}`}>{t.label}</p>
                  <p className="text-[9px] text-black dark:text-white">{t.detail}</p>
                </div>
              </div>
              <span className={`text-[10px] font-black ${toggles[i] ? 'text-emerald-500' : 'text-black dark:text-white'}`}>+{t.boost}</span>
            </button>
          ))}
        </div>
        {allOn && <p className="text-center text-[10px] text-emerald-500 font-bold mt-3">Score: 34 → 96 - ready to ship</p>}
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
        <div className="flex items-center gap-3"><span className="text-xs text-black/55 dark:text-white/50">{added.length}/{themeSections.length} sections</span>{added.length > 0 && <button onClick={resetAll} className="text-[10px] text-vare-purple font-bold hover:underline">Reset</button>}</div>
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
                  <p className={`text-[13px] font-bold ${isAdded ? 'text-emerald-600 dark:text-emerald-400' : 'text-black dark:text-white'}`}>{sec.label}</p>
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
              return (<div key={id} className={`${sec.h} ${sec.color} rounded-lg border border-gray-100 dark:border-white/[0.04] flex items-center px-4 transition-all duration-500`}><span className="text-[10px] font-bold text-black dark:text-white/55">{sec.label}</span></div>);
            })}
          </div>
          {allAdded && (<div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/10 dark:to-vare-pink/10 border border-vare-purple/15 text-center"><p className="text-black dark:text-white font-bold text-xs mb-1">Product page complete - 6 custom sections</p><p className="text-black/65 dark:text-white text-xs mb-3">Schema-ready · Merchant-editable · OS 2.0</p><Link href="/contact" className="inline-flex px-5 py-2 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-[10px] font-bold rounded-full hover:shadow-lg transition-all">Build This for Your Store</Link></div>)}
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
              <nav className="sp-fade flex items-center gap-2 text-[13px] text-black dark:text-white mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span>
                <span>eCommerce Development</span><span>/</span>
                <span className="text-black dark:text-white">Shopify</span>
              </nav>
              <div className="sp-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple animate-pulse" />
                  <span className="text-black dark:text-white">Shopify Development Services</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black dark:text-white">Dallas, TX</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black dark:text-white">2026</span>
                </span>
              </div>
              <h1 className="sp-fade text-[clamp(2rem,4vw,3rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Shopify Development Services That Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">With the Platform, Not Around Its Limits</span>
              </h1>
              <p className="sp-fade text-black dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[520px]">
                VareWeb is a Shopify web design agency and development team in Texas - building custom Online Store 2.0 storefronts, cleaning up app-heavy stores, and migrating brands from WooCommerce to Shopify without losing their search rankings. Fast, conversion-focused Shopify store development services with a deliberately lean app stack.
              </p>
              <div className="sp-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Shopify Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">See Our Work</Link>
              </div>
              <div className="sp-fade flex flex-wrap items-end gap-8 sm:gap-12">
                {[{v:'95+',l:'Shopify stores built'},{v:'<1.3s',l:'Avg. page load time'},{v:'-55%',l:'Avg. app count reduction'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black dark:text-white/55 text-xs mt-1.5">{s.l}</div></div>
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
          <span className="text-xs font-bold text-black/75 dark:text-white/75 uppercase tracking-[0.15em] flex-shrink-0">Built With</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['Shopify','Shopify Plus','Liquid','Online Store 2.0','Hydrogen / Headless'].map(p => (
              <span key={p} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: App Stack Cleanup ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sp-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              Build a Product Page <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Section by Section</span>
            </h2>
            <p className="text-black dark:text-white mt-4 max-w-xl mx-auto">Click each section to add it to a live product page. This is how we build Online Store 2.0 themes - modular, merchant-editable, and schema-ready from launch.</p>
          </div>
          <div className="sp-fade"><ThemeSectionBuilder /></div>
        </div>
      </section>

      {/* ─── The Six Ways ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sp-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Six Ways <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Shopify Stores Go Wrong</span></h2>
          </div>
          <div className="sp-fade rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">Most underperforming Shopify stores aren&apos;t failing because of the platform - they&apos;re failing because of app bloat, a stock theme stretched past its limits, and checkout decisions made without understanding what Shopify actually allows you to customize.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'App Bloat Quietly Destroying Page Speed',d:'A dozen apps each injecting their own JavaScript on every page load – most added for a single feature and never removed after the original use case changed. This is the single biggest cause of slow Shopify stores, and it compounds silently: each new app looks harmless in isolation and catastrophic when you look at the total script payload.',fix:'Audit every app against what it\'s actually doing on each page.',fixd:' Replace simple functionality with lightweight custom Liquid or JavaScript instead of another third-party script tag. A well-scoped app stack of 6 to 10 apps performs radically differently from the 14 to 18 most stores accumulate.'},
              {n:'Pain Point 02',t:'A Stock Theme Customized Past Its Breaking Point',d:'Years of small overrides, custom CSS patches, and code changes nobody documented – until the theme is a fragile structure that nobody on the team can safely touch without the risk of breaking something unrelated. The original theme template is unrecognizable, and upgrading it is no longer possible without rebuilding anyway.',fix:'Rebuild on a clean Online Store 2.0 section architecture.',fixd:' A properly structured OS 2.0 theme stays flexible and merchant-editable for years without turning into maintenance archaeology. The rebuild is an investment that prevents the same problem from recurring.'},
              {n:'Pain Point 03',t:'Fighting Checkout Customization That Shopify Does Not Allow',d:'Standard Shopify checkout has real, hard limits – not workarounds, not undocumented hacks, actual platform restrictions on checkout logic, page flow, and field customization. A meaningful share of Shopify development time at general agencies gets spent trying to force changes the platform simply will not allow on a standard plan.',fix:'Know the platform\'s actual limits before scoping the build.',fixd:' Optimize everything that is customizable – branding, upsells, post-purchase flows – instead of wasting budget on what isn\'t. If you genuinely need checkout extensibility, the answer is Shopify Plus, not more development time.'},
              {n:'Pain Point 04',t:'Product Pages That Sell Nothing Because They Show Everything the Same Way',d:'The same template applied identically across the entire catalog – your bestselling hero product, a clearance bundle, and a simple accessory all getting the exact same page structure, the same amount of content space, the same visual weight. Products that need different sales narratives aren\'t getting them.',fix:'Build alternate section templates for different product types',fixd:' so hero products get a page designed specifically to sell them, bundles get clear value framing, and simple accessories get a clean, fast-loading minimal layout. OS 2.0 section templates make this maintainable without multiplying development complexity.'},
              {n:'Pain Point 05',t:'Thin Content Leaving SEO and AI Discovery Behind',d:'Shopify\'s native content tools – metafields, metaobjects, collection descriptions, blog – are genuinely capable of supporting strong SEO content architecture. Most stores never use them, leaving collection pages with empty description fields and product pages with manufacturer copy pasted across multiple SKUs. Google and AI shopping tools have nothing real to index.',fix:'Build a real content layer using Shopify\'s native tools –',fixd:' structured metafields for product specifications, genuine editorial copy on collection pages, FAQ sections using structured data. This is what our Shopify web development services include by default, not as an optional extra.'},
              {n:'Pain Point 06',t:'Outgrowing Standard Shopify Without Anyone Flagging It',d:'B2B pricing logic, multi-storefront management, or high-volume custom workflows that standard Shopify cannot support – and a development team that keeps finding workarounds instead of acknowledging that the right answer is Shopify Plus or a headless build. Workarounds compound. At some point they become the architecture.',fix:'An honest assessment of where your store is versus what the platform can support at your tier.',fixd:' If Shopify Plus is the correct answer, say so clearly and scope it properly. If it isn\'t yet, say that too – and design the standard build so the upgrade path is clean when you need it.'},
            ].map((p,i) => (
              <div key={i} className="sp-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="inline-flex px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider mb-4">{p.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{p.t}</h3>
                <p className="text-black dark:text-white text-base leading-[1.7] mb-5">{p.d}</p>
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
            <div className="sp-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Shopify Is Opinionated <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">On Purpose. Work With It, Not Against It.</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-50 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">Shopify deliberately limits certain customizations - especially checkout - in exchange for reliability, security, and PCI compliance handled automatically; the stores that perform best accept those constraints and focus customization where Shopify actually allows it.</p>
              </div>
              <p className="text-black/65 dark:text-white text-base leading-[1.75] mb-4">A lot of wasted Shopify development time goes into fighting the platform&apos;s guardrails instead of building inside them. The better path is understanding exactly where Shopify is flexible - theme architecture, app logic, metafields, custom sections - and where it isn&apos;t, then building a store that&apos;s fast and distinctive within those real boundaries.</p>
              <p className="text-black/65 dark:text-white text-base leading-[1.75]">That&apos;s a fundamentally different approach than WooCommerce, where almost everything is customizable but nothing is guaranteed to work well together. Shopify trades some flexibility for reliability - and a build that respects that trade performs better than one that resents it.</p>
            </div>
            <div className="sp-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">Typical Shopify Build</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">Vareweb Shopify Build</span></div>
                </div>
                {[
                  ['12+ apps, several redundant','Lean, intentional app stack'],
                  ['Stock theme stretched past its limits','Clean Online Store 2.0 architecture'],
                  ['Fighting checkout customization limits','Optimized within real platform limits'],
                  ['Thin, unused content tools','Genuine content & metafield strategy'],
                ].map(([gen,vw],i) => (
                  <div key={i} className="grid grid-cols-2 border-b border-gray-100 dark:border-white/[0.04] last:border-0">
                    <div className="px-5 py-4 border-r border-gray-200 dark:border-white/[0.06]"><p className="text-black dark:text-white/55 text-[13px] leading-[1.6]">{gen}</p></div>
                    <div className="px-5 py-4"><p className="text-black dark:text-white/50 text-[13px] leading-[1.6]">{vw}</p></div>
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Shopify or Shopify Plus?</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Knowing When You Have <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Actually Outgrown Standard Shopify</span></h2>
            <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5">
              <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">Standard Shopify is the correct choice for the large majority of single-brand stores. Shopify Plus becomes worth the significantly higher monthly cost when you need specific capabilities the lower tier genuinely does not provide. The wrong answer in either direction is expensive.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Shopify (Standard) */}
            <div className="sp-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
              <div className="mb-5">
                <h3 className="text-black dark:text-white font-bold text-lg mb-1">Shopify (Standard)</h3>
                <p className="text-black dark:text-white/55 text-[13px]">Right for the large majority of single-brand stores</p>
              </div>
              <div className="mb-5">
                <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.15em] mb-3">What You Get</p>
                <ul className="space-y-2">
                  {['Full theme & app customization','Reliable secure PCI-compliant checkout','Lower monthly cost than Plus','Massive app & theme ecosystem'].map((item,i) => (
                    <li key={i} className="flex items-start gap-2 text-[13px] text-black/65 dark:text-white/55"><CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />{item}</li>
                  ))}
                </ul>
              </div>
              <div className="mb-5">
                <p className="text-[10px] font-bold text-red-400 uppercase tracking-[0.15em] mb-3">What You Don&apos;t Get</p>
                <ul className="space-y-2">
                  {['Custom checkout page logic','Native multi-storefront management','Highest-tier API rate limits'].map((item,i) => (
                    <li key={i} className="flex items-start gap-2 text-[13px] text-black dark:text-white/55"><span className="mt-1 text-red-400">×</span>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                <p className="text-xs text-black/55 dark:text-white/50">Best for: <span className="text-black/65 dark:text-white/55 font-bold">single-brand DTC, most growing retailers</span></p>
              </div>
            </div>
            {/* Shopify Plus */}
            <div className="sp-fade rounded-2xl border border-vare-purple/20 bg-white dark:bg-white/[0.02] p-6">
              <div className="mb-5">
                <h3 className="text-black dark:text-white font-bold text-lg mb-1">Shopify Plus</h3>
                <p className="text-black dark:text-white/55 text-[13px]">Right when you need enterprise-tier control</p>
              </div>
              <div className="mb-5">
                <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.15em] mb-3">What You Get</p>
                <ul className="space-y-2">
                  {['Checkout.liquid & checkout extensibility','Multi-storefront (Organization) management','Higher API limits for custom integrations','Dedicated platform support'].map((item,i) => (
                    <li key={i} className="flex items-start gap-2 text-[13px] text-black/65 dark:text-white/55"><CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />{item}</li>
                  ))}
                </ul>
              </div>
              <div className="mb-5">
                <p className="text-[10px] font-bold text-amber-400 uppercase tracking-[0.15em] mb-3">What It Costs You</p>
                <ul className="space-y-2">
                  {['Significantly higher monthly platform cost','Often requires more complex agency support'].map((item,i) => (
                    <li key={i} className="flex items-start gap-2 text-[13px] text-black dark:text-white/55"><span className="mt-1 text-amber-400">!</span>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                <p className="text-xs text-black/55 dark:text-white/50">Best for: <span className="text-black/65 dark:text-white/55 font-bold">multi-brand operations, high-volume enterprise retail</span></p>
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
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Theme Architecture</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Online Store 2.0 Changed What <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">a Custom Shopify Build Actually Means</span></h2>
              <p className="text-black/65 dark:text-white text-base leading-[1.75] mb-8">OS 2.0 introduced flexible sections and blocks on every template – not just the homepage. A well-built theme today should be editable by your team for most day-to-day changes without touching code. As a Shopify website design company that has built on OS 2.0 since it launched, we structure every theme around that goal from the first component, not as a feature added after the core build.</p>
              <div className="space-y-5">
                {[
                  {code:'LIQ',t:'Clean Liquid Architecture',d:'Well-structured Liquid templates with logical partials, minimal inline scripts, and a predictable file organization.'},
                  {code:'SEC',t:'Sections & Blocks Everywhere',d:'Every template built with flexible sections and blocks, so your team can rearrange and customize pages without touching code.'},
                  {code:'MTA',t:'Metafields & Metaobjects',d:'Structured custom data using metafields and metaobjects instead of app-dependent workarounds for product and collection content.'},
                  {code:'APP',t:'App Block Compatibility',d:'Theme architecture designed to work cleanly with app blocks, avoiding the script injection conflicts that slow most Shopify stores.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black dark:text-white/55 text-[13px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="sp-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest mb-5">Theme &amp; App Health Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Active app count',v:'7 (was 16)',c:'text-emerald-500'},
                    {l:'Avg. page load time',v:'1.2s',c:'text-emerald-500'},
                    {l:'Theme architecture',v:'OS 2.0 ✓',c:'text-emerald-500'},
                    {l:'Core Web Vitals',v:'All green ✓',c:'text-emerald-500'},
                    {l:'Merchant-editable sections',v:'100%',c:'text-vare-purple'},
                  ].map((row,i) => (
                    <div key={i} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                      <span className="text-black dark:text-white/50 text-sm">{row.l}</span>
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">What Our Shopify Store <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Development Services Deliver</span></h2>
            <p className="text-black dark:text-white mt-4">Custom theme development, checkout optimization, app strategy, and content architecture – the full scope of what a Shopify store actually needs to perform, delivered as one engagement rather than separate contracts that never quite align.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'DEV',t:'Custom Theme Development',d:'A fully custom Online Store 2.0 theme built around your brand – not a purchased theme with your colors swapped in. Clean Liquid architecture, merchant-editable sections on every template, and a codebase the next developer can actually work with.'},
              {code:'CHK',t:'Checkout Optimization',d:'Conversion-focused checkout configuration optimized within Shopify\'s platform limits on standard, or full checkout extensibility and Checkout.liquid builds on Shopify Plus. We\'ll tell you which applies to your situation before any work starts.'},
              {code:'APP',t:'App Audit & Strategy',d:'A full app stack audit identifying redundant, unused, or performance-damaging apps and replacing them with lean alternatives or native Shopify functionality. Most stores cut their app count in half without losing a single capability they were actively using.'},
              {code:'MTA',t:'Metafields & Content Architecture',d:'Structured product and collection content using native metafields and metaobjects, built for both merchant editing and SEO visibility. The content layer most eCommerce website agency builds skip – and most stores regret not having done from the start.'},
              {code:'MIG',t:'Migration to Shopify',d:'Full product, customer, and content migrations from WooCommerce, Magento, or BigCommerce – with 301 redirect mapping to protect existing SEO equity through the transition and a feature parity gap analysis before cutover day.'},
              {code:'PLS',t:'Shopify Plus & Headless Builds',d:'Checkout extensibility, multi-storefront Organization setup, and Hydrogen headless builds for stores that have genuinely outgrown standard Shopify – scoped honestly against your actual requirements, not upsold as a default recommendation.'},
            ].map((c,i) => (
              <div key={i} className="sp-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black dark:text-white text-base leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Situation ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sp-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Situation</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Engagement <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">For Where You&apos;re Starting</span></h2>
            <p className="text-black dark:text-white mt-4">A brand-new build, a platform migration, and a rescue of an existing slow store all need a different starting point.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {tag:'Greenfield',t:'New Shopify Builds',d:'Starting from scratch with a clean Online Store 2.0 theme, lean app stack, and structured content from day one.',bullets:['Custom OS 2.0 theme from scratch','Lean, intentional app selection','Metafield & content architecture','Conversion-optimized product pages'],stat:'5–8 wks',statl:'avg. build timeline'},
              {tag:'Migration',t:'WooCommerce → Shopify',d:'Moving to Shopify for reliability and managed infrastructure, without losing existing SEO equity or customer data.',bullets:['Full product & customer data migration','301 redirect mapping for SEO preservation','Feature parity gap analysis','Parallel staging & safe cutover'],stat:'Zero',statl:'SEO equity lost on migration'},
              {tag:'Rescue',t:'Slow or Overgrown Store Rebuilds',d:'An existing Shopify store weighed down by too many apps, a stretched theme, and slow page loads.',bullets:['Full app stack audit & cleanup','Theme rebuild on OS 2.0','Performance & Core Web Vitals fix','Checkout flow optimization'],stat:'-55%',statl:'avg. app count reduction'},
              {tag:'Enterprise',t:'Shopify Plus & Headless Scale-Up',d:'Stores that have genuinely outgrown standard Shopify and need Plus-tier or headless capabilities.',bullets:['Checkout extensibility setup','Multi-storefront management','Hydrogen headless builds','Custom API & integration work'],stat:'99.9%',statl:'avg. uptime at scale'},
            ].map((c,i) => (
              <div key={i} className="sp-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6 flex flex-col">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3">{c.tag}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black dark:text-white text-[13px] leading-[1.6] mb-5">{c.d}</p>
                <ul className="space-y-2 mb-6 flex-1">{c.bullets.map((b,j) => <li key={j} className="flex items-start gap-2 text-xs text-black/70 dark:text-white"><span className="mt-1 text-black/20 dark:text-white/15">→</span>{b}</li>)}</ul>
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/[0.04]"><span className="text-vare-purple text-lg font-black">{c.stat}</span><span className="text-black/55 dark:text-white/50 text-xs ml-1.5">{c.statl}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Process + Stats ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sp-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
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
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{s.t}</h3>
                <p className="text-black dark:text-white text-[13px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'95+',l:'Shopify Stores Built'},{v:'<1.3s',l:'Avg. Page Load Time'},{v:'-55%',l:'Avg. App Count Reduction'},{v:'4.9/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="sp-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/55 dark:text-white/50 text-xs mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sp-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Stores, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Real Speed</span></h2>
            <p className="text-black dark:text-white mt-4">A sample of Shopify builds, rescues, and custom storefronts across outerwear, fashion, and fragrance clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{name:'JacketsHive',sub:'Outerwear · New Build',badge:'Launched',bc:'bg-vare-purple/10 text-vare-purple'},tag:'Outerwear · New Build',client:'JacketsHive',s1:'1.1s',s1l:'Avg. Load Time',s2:'+95%',s2l:'Organic Traffic Growth',q:'"The checkout experience alone was worth rebuilding for - fast, clean, and no friction."',qa:'JacketsHive'},
              {mock:{name:'Jacketstown',sub:'Fashion · Rescue Build',badge:'8 Now',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Fashion · Rescue Build',client:'Jacketstown',s1:'+180%',s1l:'Organic Revenue',s2:'1.3s',s2l:'Avg. Load Time',q:'"We had no idea half our apps were doing the same thing. The store feels completely different now."',qa:'Jacketstown'},
              {mock:{name:'Amazing Creation Perfumes',sub:'Fragrance · Custom Build',badge:'Live',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Fragrance · Custom Build',client:'Amazing Creation Perfumes',s1:'+125%',s1l:'Organic Revenue',s2:'4.9/5',s2l:'Client Rating',q:'"Our bestsellers finally have pages that actually sell them - not just list them."',qa:'Amazing Creation Perfumes'},
            ].map((cs,i) => (
              <div key={i} className="sp-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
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
                    <p className="text-black dark:text-white/55 text-[13px] italic leading-[1.6]">{cs.q}</p>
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
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="sp-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Search and AI</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">A Fast Shopify Store <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Is Also a More Visible One</span></h2>
              <p className="text-black/65 dark:text-white text-base leading-[1.75] mb-8">Page speed, clean markup, and structured content aren&apos;t just user-experience concerns - they&apos;re direct inputs into how well a store ranks and whether AI shopping assistants can parse it accurately. A Shopify build done right gives our SEO team a foundation to build on instead of technical debt to work around.</p>
              <div className="space-y-3">
                {['Clean, semantic markup from the theme up','Product & FAQ schema implemented by default','Coordinated with our SEO & content teams','Core Web Vitals benchmarked at launch'].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/65 dark:text-white/55 text-sm">{item}</span></div>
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
                      <span className="text-black dark:text-white/50 text-sm">{row.l}</span>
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">Shopify Development <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span></h2>
            <p className="text-black dark:text-white mt-3 text-sm">Straight answers to the questions we hear most often from new clients.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'Do we actually need Shopify Plus, or is standard Shopify enough?',a:'Standard Shopify is the correct answer for the large majority of single-brand stores. Shopify Plus becomes worth the significantly higher monthly cost specifically when you need checkout extensibility, multi-storefront management via the Organization dashboard, or higher API limits for custom integrations. It is a meaningfully different tier, not just a larger plan. We give every client an honest read on which one actually fits their revenue level and operational complexity before any scope is proposed.'},
              {q:'Why is our Shopify store slow when Shopify is supposed to be fast?',a:'App bloat, almost always. Shopify\'s infrastructure is genuinely fast – but 14 third-party apps each injecting their own JavaScript on every page load creates a script payload that Shopify\'s CDN cannot overcome. Slow Shopify stores are an app and theme problem, not a platform problem. A proper audit identifies the exact apps and scripts contributing to page load time so they can be consolidated, replaced with custom code, or removed entirely.'},
              {q:'Can we actually customize the Shopify checkout?',a:'On standard Shopify, checkout customization has real, hard limits set by the platform. You can customize branding, add upsell blocks, and configure some settings – but not the checkout page flow, field logic, or core structure. On Shopify Plus, you get Checkout Extensibility, which allows meaningful customization via apps and custom UI extensions. We scope every project against what the platform actually allows rather than what clients assume is possible, so there are no surprises mid-build.'},
              {q:'Can you migrate us from WooCommerce to Shopify?',a:'Yes, and we do it properly. Full migration covers product data, customer records, order history, and content, with 301 redirect mapping for every changed URL to protect existing search rankings through the transition. We also run a feature parity gap analysis before migration starts – identifying every WooCommerce-specific functionality that works differently on Shopify and resolving it before it becomes a launch-day problem. Most migrations we handle involve stores with significant organic traffic where preserving SEO equity is non-negotiable.'},
              {q:'How many apps should a Shopify store actually have?',a:'A well-scoped Shopify store should run on 6 to 10 apps covering genuine, non-overlapping needs, with native Shopify features or lightweight custom Liquid handling everything else. Most stores we audit run 14 to 18, with 4 to 6 apps doing redundant work, 2 to 3 abandoned apps still loading scripts on every page, and several adding features that Shopify now handles natively. The cleanup alone – without a single new feature – typically produces meaningful speed improvements.'},
              {q:'Do you handle ongoing maintenance after launch?',a:'Yes. Ongoing care covers app monitoring, theme updates when Shopify releases OS 2.0 changes, performance benchmarking, Core Web Vitals checks, and content support. Shopify handles hosting and platform security, but your theme and app stack need active management to stay fast and conflict-free as apps update and your catalog grows. We offer ongoing monthly retainers specifically structured around what a Shopify store actually needs post-launch, not a generic web maintenance package.'},
              {q:'What separates dedicated Shopify developers from a general web agency?',a:'Platform-specific depth. A general agency building on Shopify for the first time has to learn the platform\'s constraints, OS 2.0 architecture, checkout limitations, and app ecosystem on your project. Dedicated Shopify developers already know where the hard limits are, which apps conflict with each other, what OS 2.0 sections can and cannot do, and how to build a theme that stays maintainable as your team grows. That depth is the difference between a store that performs well at launch and one that still performs well two years later.'},
              {q:'Are you a Shopify website design company that builds fully custom themes?',a:'Yes. Every build starts from a blank OS 2.0 theme structure – not a purchased theme with your logo and colors swapped in. Custom theme development means the architecture is designed around your catalog structure, your content needs, and your conversion goals. The sections are built for your specific product types, not generic enough to work for everyone. And because we write clean, well-documented Liquid, the next developer who works on your store can actually understand what was built and why.'},
              {q:'Are you a Shopify web design agency or just a development team?',a:'Both. Our Shopify work combines visual design – brand-aligned UI, typography, layout, and product photography integration – with the development that makes it perform. We do not outsource either side of the build. Design and development work together from the wireframe stage, which means the final theme is both visually coherent and technically clean, rather than a design handed off to a developer who implements it in ways that create performance issues or maintainability problems later.'},
              {q:'As an eCommerce website agency, do you handle SEO as part of the Shopify build?',a:'Technical SEO is built into every Shopify project by default – semantic markup, structured data for products and FAQs, clean URL structure, 301 redirects on migration, and Core Web Vitals benchmarking at launch. For ongoing SEO content strategy, collection page optimization, and link building, we coordinate with or hand off to SEO specialists depending on the engagement. The goal is always to hand off a store where the technical foundation is solid enough that SEO work can compound on top of it, rather than fighting technical debt first.'},
            ].map((faq,i) => (
              <div key={i} className="sp-fade">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-6 text-left">
                  <span className={`text-base font-bold transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{faq.q}</span>
                  <span className={`text-vare-purple transition-transform duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openFaq === i ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black dark:text-white text-base leading-[1.7]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceBlogSection
        keyword="Shopify"
        heading="Shopify"
        accentText="Insights"
        fadeClass="sp-fade"
        className="bg-gray-50 dark:bg-[#0d1225]/50"
      />

      {/* ─── CTA ─── */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-300 via-gray-100 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 shadow-2xl dark:border-white/[0.2] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Building</span></span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What Is Actually <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Slowing Your Shopify Store Down</span></h2>
              <p className="text-black dark:text-white max-w-xl mx-auto mb-10 text-base leading-relaxed">Get a free theme and app audit from a Texas-based Shopify web design agency – and see exactly which apps, theme issues, and configuration decisions are costing you speed and sales, with specific fixes rather than a generic recommendations report.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Shopify Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Theme & App Audit','Transparent Timeline','No Long-Term Lock-In'].map((t,i) => (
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
