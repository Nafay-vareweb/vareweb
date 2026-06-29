'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, Search, ShoppingCart, AlertTriangle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function EcommerceSEOLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [scanStep, setScanStep] = useState(0);
  const [scanning, setScanning] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.es-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  const scanIssues = [
    { label: 'Scanning category page cannibalization...', status: '14 duplicate category pages', color: 'text-red-400' },
    { label: 'Checking product schema coverage...', status: 'Missing on 68% of PDPs', color: 'text-red-400' },
    { label: 'Merchant Center feed validation...', status: '23 disapprovals active', color: 'text-amber-400' },
    { label: 'Faceted navigation crawl analysis...', status: '12,400 junk URLs indexed', color: 'text-red-400' },
    { label: 'Collection page content depth...', status: '31 pages under 50 words', color: 'text-amber-400' },
    { label: 'Internal linking structure audit...', status: 'Orphaned product clusters found', color: 'text-amber-400' },
  ];

  const runScan = () => {
    if (scanning) return;
    setScanning(true); setScanStep(0);
    let step = 0;
    const interval = setInterval(() => { step++; setScanStep(step); if (step >= 6) { clearInterval(interval); setScanning(false); } }, 800);
  };

  return (
    <div ref={sectionRef} className="bg-white dark:bg-[#0a0e1a]">

      {/* ─── Hero ─── */}
      <section className="relative pt-40 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]" />
        <div className="absolute top-1/4 left-1/6 w-[600px] h-[600px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.05] rounded-full blur-[150px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <nav className="es-fade flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span>
                <span>SEO</span><span>/</span>
                <span className="text-black dark:text-white">eCommerce</span>
              </nav>
              <div className="es-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">SEO for eCommerce</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/40 dark:text-white/40">2026</span>
                </span>
              </div>
              <h1 className="es-fade text-[clamp(2.2rem,5vw,4rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                SEO Built for<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">How Online Stores Actually Lose Rankings</span>
              </h1>
              <p className="es-fade text-black/60 dark:text-white/45 text-[16px] leading-[1.75] mb-10 max-w-[520px]">
                Category pages cannibalizing each other. Thousands of faceted URLs Google should never crawl. Product feeds disapproved in Merchant Center. We fix the eCommerce-specific problems generic SEO agencies don&apos;t even know to look for.
              </p>
              <div className="es-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Store SEO Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">See Case Studies</Link>
              </div>
              <div className="es-fade flex items-end gap-12">
                {[{v:'210%',l:'Avg. organic revenue growth'},{v:'60+',l:'Online stores ranked'},{v:'94%',l:'Feed approval rate'}].map((s,i) => (
                  <div key={i}>
                    <div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div>
                    <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Site Health Mockup */}
            <div className="es-fade hidden lg:block">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
                <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
                  <span className="text-[11px] text-black/30 dark:text-white/25 ml-2">Site Health &middot; Category Pages</span>
                </div>
                <div className="p-5 space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {page:'/collections/mens-shoes',status:'Cannibalized',statusColor:'text-red-400',impressions:'12,400',clicks:'310'},
                    {page:'/collections/mens-footwear',status:'Duplicate',statusColor:'text-amber-400',impressions:'8,200',clicks:'140'},
                    {page:'/collections/womens-dresses',status:'Healthy',statusColor:'text-emerald-500',impressions:'34,600',clicks:'2,180'},
                    {page:'/collections/summer-sale',status:'Thin content',statusColor:'text-amber-400',impressions:'5,800',clicks:'90'},
                  ].map((r,i) => (
                    <div key={i} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${r.statusColor === 'text-emerald-500' ? 'bg-emerald-500/10 text-emerald-500' : r.statusColor === 'text-red-400' ? 'bg-red-400/10 text-red-400' : 'bg-amber-400/10 text-amber-400'}`}>
                        {r.statusColor === 'text-emerald-500' ? '✓' : '!'}
                      </div>
                      <div className="flex-1">
                        <p className="text-black dark:text-white text-sm font-bold">{r.page}</p>
                        <p className="text-black/30 dark:text-white/20 text-[11px]">{r.impressions} imp · {r.clicks} clicks · <span className={r.statusColor}>{r.status}</span></p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform bar */}
      <section className="py-5 sm:py-6 border-y border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 sm:justify-between">
          <span className="text-[10px] font-bold text-black/30 dark:text-white/20 uppercase tracking-[0.15em] flex-shrink-0">Built for</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['Shopify','WooCommerce','BigCommerce','Magento','Google Merchant Center'].map(p => (
              <span key={p} className="text-black/60 dark:text-white/50 text-[11px] sm:text-xs lg:text-sm font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Store Health Scanner ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="es-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">See What a Store Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Actually Finds</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4 max-w-xl mx-auto">Click to simulate a real eCommerce SEO audit. These are the issues we find on nearly every online store we analyze.</p>
          </div>
          <div className="es-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
              <div className="flex items-center gap-3"><ShoppingCart className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">Store Health Scanner</span></div>
              <button onClick={runScan} disabled={scanning} className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${scanning ? 'bg-gray-200 dark:bg-white/[0.06] text-black/30 dark:text-white/20 cursor-wait' : 'bg-gradient-to-r from-vare-purple to-vare-pink text-white hover:shadow-lg hover:-translate-y-0.5'}`}>
                {scanning ? 'Scanning...' : scanStep > 0 ? 'Run Again' : 'Run Audit'}
              </button>
            </div>
            <div className="p-6 min-h-[320px]">
              {scanStep === 0 && !scanning && (
                <div className="flex flex-col items-center justify-center h-[280px] text-center">
                  <div className="w-16 h-16 rounded-2xl bg-vare-purple/10 flex items-center justify-center mb-4"><ShoppingCart className="w-7 h-7 text-vare-purple" /></div>
                  <p className="text-black/40 dark:text-white/30 text-sm">Click &ldquo;Run Audit&rdquo; to see the most common issues we find on eCommerce stores</p>
                </div>
              )}
              {(scanning || scanStep > 0) && (
                <div className="space-y-3">
                  {scanIssues.map((issue, i) => {
                    const visible = i < scanStep;
                    const isActive = i === scanStep - 1 && scanning;
                    return (
                      <div key={i} className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-500 ${visible ? 'opacity-100 translate-y-0 border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02]' : 'opacity-0 translate-y-4 border-transparent'}`}>
                        <div className="flex items-center gap-3">
                          {isActive ? <div className="w-5 h-5 rounded-full border-2 border-vare-purple border-t-transparent animate-spin" /> : visible ? <AlertTriangle className={`w-5 h-5 ${issue.color}`} /> : null}
                          <span className="text-black/70 dark:text-white/60 text-sm">{issue.label}</span>
                        </div>
                        {visible && !isActive && <span className={`text-xs font-bold ${issue.color}`}>{issue.status}</span>}
                      </div>
                    );
                  })}
                  {scanStep >= 6 && (
                    <div className="mt-6 p-5 rounded-xl bg-gradient-to-r from-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/10 dark:to-vare-pink/10 border border-vare-purple/15 text-center">
                      <p className="text-black dark:text-white font-bold text-sm mb-1">6 issues found across 3 categories</p>
                      <p className="text-black/40 dark:text-white/35 text-xs mb-4">Crawl Waste · Feed Health · Content Depth</p>
                      <Link href="/contact" className="inline-flex px-6 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-xs font-bold rounded-full hover:shadow-lg transition-all">Get Your Real Audit — Free</Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Six Ways Online Stores Lose Rankings ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="es-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Six Ways Online Stores{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Lose Rankings</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Not generic SEO advice — the specific, recurring problems we find on nearly every eCommerce audit, from Shopify stores to enterprise Magento catalogs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'Category Pages Cannibalizing Each Other',d:'"Men\'s Shoes," "Men\'s Footwear," and "Shoes for Men" all targeting the same search intent from the same store, splitting ranking signal across three weak pages instead of building one strong one.',fix:'Consolidate overlapping categories',fixd:'into a single canonical page per intent, with clear internal linking so Google indexes the right one.'},
              {n:'Pain Point 02',t:'Thin Collection Pages With Zero Content',d:'A collection page with nothing but a product grid — no heading, no description, no context. Google sees a page of links, not a page of content, and ranks it accordingly.',fix:'Build real editorial content',fixd:'into collection pages — buying guides, comparison copy, and structured descriptions that actually compete for category-level searches.'},
              {n:'Pain Point 03',t:'Out-of-Stock Pages Quietly Destroying Equity',d:'Every product page builds SEO equity over time, then gets deleted or 404s the moment it sells out — starting from zero on the next restock, every single time.',fix:'Keep out-of-stock pages live',fixd:'with back-in-stock signals and related product recommendations instead of losing the equity entirely.'},
              {n:'Pain Point 04',t:'Merchant Center Disapprovals Killing Shopping Visibility',d:'Products disapproved for mismatched pricing, missing GTINs, or policy violations — silently removing your products from Google Shopping while organic rankings stay flat.',fix:'Run a feed-health-first approach',fixd:'that catches disapprovals before they accumulate and fixes the structured data mismatches causing them.'},
              {n:'Pain Point 05',t:'Faceted Navigation Creating Crawl Chaos',d:'Size, color, price, and brand filters generating thousands of indexable URLs that dilute crawl budget and create near-duplicate pages Google has to wade through.',fix:'Implement proper faceted nav controls',fixd:'— canonical tags, noindex directives, and crawl rules that keep filter URLs out of the index entirely.'},
              {n:'Pain Point 06',t:'Seasonal Traffic Crashes After Every Sale Ends',d:'Traffic spikes during Black Friday and summer sales, then crashes back to baseline because no evergreen content exists to sustain rankings between promotional periods.',fix:'Build evergreen category and guide content',fixd:'that ranks year-round, so seasonal campaigns compound on a strong baseline instead of spiking from zero.'},
            ].map((p,i) => (
              <div key={i} className="es-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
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
            <div className="es-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Generic SEO Treats Your Store{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Like a Blog With a Checkout Button</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-4">eCommerce SEO has problems generic SEO doesn&apos;t account for — thousands of product pages generating crawl waste, category taxonomies that cannibalize each other, and product feeds that need to stay healthy alongside organic rankings.</p>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75]">We treat your category pages and product feeds as the primary SEO assets they are, not an afterthought behind a blog. That means technical crawl fixes first, collection-page content built for real purchase intent second, and a Merchant Center feed that stays clean and approved continuously.</p>
            </div>
            <div className="es-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">Generic SEO Agency</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">VareWeb eCommerce SEO</span></div>
                </div>
                {[
                  ['Writes blog posts, ignores collections','Collection pages with editorial content & schema'],
                  ['No crawl budget management','Faceted nav controls & crawl optimization'],
                  ['Ignores Merchant Center entirely','Feed health monitoring & disapproval fixes'],
                  ['Deletes out-of-stock pages','Out-of-stock preservation & redirect strategy'],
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

      {/* ─── Beyond Organic: Shopping Visibility ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="es-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Product Feed SEO</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Beyond Organic:{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Shopping Visibility</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">Google Shopping and free product listings drive a massive share of eCommerce traffic — but they require clean, structured product data that most stores get wrong. Missing GTINs, mismatched pricing, and incomplete product categories silently kill your Shopping visibility while you focus on organic rankings alone.</p>
              <div className="space-y-5">
                {[
                  {code:'GTIN',t:'GTIN & Product Identifier Coverage',d:'Complete global trade item numbers and MPNs structured so Google can match your products to Shopping results.'},
                  {code:'PRC',t:'Price & Availability Sync',d:'Real-time feed data matching your storefront pricing, preventing mismatches that trigger Merchant Center disapprovals.'},
                  {code:'SCH',t:'Product Schema & Structured Data',d:'Rich product markup driving enhanced search results with ratings, price, and availability directly in SERPs.'},
                  {code:'CAT',t:'Google Product Category Mapping',d:'Accurate taxonomy mapping so your products surface in the right Shopping categories and filters.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/40 dark:text-white/35 text-[12px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="es-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-5">Feed Health Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'GTIN coverage',v:'98%',c:'text-emerald-500'},
                    {l:'Price & availability sync',v:'Real-time ✓',c:'text-emerald-500'},
                    {l:'Product schema coverage',v:'100%',c:'text-emerald-500'},
                    {l:'Merchant Center status',v:'Approved ✓',c:'text-emerald-500'},
                    {l:'Feed refresh cadence',v:'Every 6 hrs',c:'text-vare-purple'},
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
          <div className="es-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">eCommerce SEO Engagement</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Technical crawl health, collection-page content, and product feed optimization — the three pillars that actually move organic revenue.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'CAT',t:'Category & Collection Architecture',d:'A clean, cannibalization-free taxonomy of category, subcategory, and collection pages built around real shopping intent — not internal product organization.'},
              {code:'TEC',t:'Technical Crawl & Indexation',d:'Faceted navigation controls, canonical strategy, and crawl budget optimization that keeps Google focused on your real pages, not filter combinations.'},
              {code:'FED',t:'Product Feed & Merchant Center',d:'Feed health monitoring, GTIN coverage, disapproval resolution, and Google Shopping optimization running alongside your organic strategy.'},
              {code:'PDP',t:'Product Page Optimization',d:'Unique product descriptions, Product schema markup, and internal linking that builds authority up to collection pages instead of orphaning individual PDPs.'},
              {code:'LNK',t:'Internal Linking & Site Structure',d:'Strategic linking from product pages to categories, from blog content to collections, and from high-authority pages to high-value commercial pages.'},
              {code:'RPT',t:'Revenue-Tied Reporting',d:'Monthly reporting connecting rankings and traffic to actual revenue, average order value, and conversion rate — not just impressions and clicks.'},
            ].map((c,i) => (
              <div key={i} className="es-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{c.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Catalog ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="es-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Catalog</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Strategy{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">For Your Store Size</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A 200-SKU boutique and a 50,000-SKU catalog have completely different SEO priorities. We scope around your actual store.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {tag:'Under 500 SKUs',t:'Boutique Stores',d:'Smaller catalogs need deep collection-page content and strong internal linking to compete with larger competitors on category-level searches.',bullets:['Collection page editorial content','Product schema on every PDP','Internal linking strategy','Competitor gap analysis'],stat:'+185%',statl:'avg. organic revenue growth'},
              {tag:'500–10,000 SKUs',t:'Large Catalog Stores',d:'Mid-to-large catalogs need crawl budget management and faceted navigation controls before any content strategy can take hold.',bullets:['Faceted navigation crawl controls','Category cannibalization audit','Crawl budget optimization','Automated schema at scale'],stat:'+240%',statl:'avg. organic revenue growth'},
              {tag:'Seasonal / Sale-Driven',t:'Seasonal Stores',d:'Stores with heavy seasonal or promotional cycles need evergreen category content so traffic doesn\'t reset to zero between campaigns.',bullets:['Evergreen category content','Seasonal landing page strategy','Sale page preservation','Year-round ranking baseline'],stat:'+95%',statl:'off-season traffic retention'},
              {tag:'Multi-Channel',t:'Marketplace + DTC',d:'Stores selling on Amazon, marketplaces, and their own site need SEO that differentiates DTC content and avoids cannibalizing their own listings.',bullets:['DTC vs. marketplace content strategy','Brand search optimization','Unique product content for DTC','Cross-channel cannibalization audit'],stat:'+160%',statl:'avg. DTC organic growth'},
            ].map((c,i) => (
              <div key={i} className="es-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 flex flex-col">
                <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3">{c.tag}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{c.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6] mb-5">{c.d}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {c.bullets.map((b,j) => <li key={j} className="flex items-start gap-2 text-[11px] text-black/45 dark:text-white/35"><span className="mt-1 text-black/20 dark:text-white/15">—</span>{b}</li>)}
                </ul>
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                  <span className="text-vare-purple text-lg font-black">{c.stat}</span><span className="text-black/30 dark:text-white/20 text-[10px] ml-1.5">{c.statl}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Process + Stats ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="es-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">to Organic Revenue</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Audit',t:'Technical & Feed Audit',d:'Full-site crawl, category cannibalization mapping, faceted navigation analysis, and Merchant Center feed health check.'},
              {n:'02 / Structure',t:'Architecture & Schema',d:'Category taxonomy rebuilt, product schema implemented at scale, and crawl budget controls put in place.'},
              {n:'03 / Build',t:'Content & Feed Optimization',d:'Collection-page editorial content, unique product descriptions, and feed data cleaned for full Merchant Center approval.'},
              {n:'04 / Grow',t:'Monitor & Scale',d:'Monthly reporting tied to revenue and AOV, with strategy adjusted around seasonal cycles and catalog changes.'},
            ].map((s,i) => (
              <div key={i} className="es-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{s.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'60+',l:'Online Stores Ranked'},{v:'210%',l:'Avg. Organic Revenue Growth'},{v:'94%',l:'Feed Approval Rate'},{v:'4.8/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="es-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="es-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Stores,{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Real Revenue</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A sample of eCommerce SEO engagements across fashion, home goods, and seasonal retail.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{rank:'1',name:'GlobalTech Retail',sub:'Was page 3 for core categories',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Fashion · Shopify',client:'GlobalTech Retail',s1:'+240%',s1l:'Organic Revenue',s2:'#1',s2l:'For 12 Category Keywords',q:'"Our category pages went from invisible to ranking top 3 for every core term in under six months."',qa:'GlobalTech Retail'},
              {mock:{rank:'1',name:'Epicurean Group',sub:'Was unranked in Shopping',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Home Goods · BigCommerce',client:'Epicurean Group',s1:'+185%',s1l:'Organic Revenue',s2:'94%',s2l:'Feed Approval Rate',q:'"Our Merchant Center went from constant disapprovals to fully approved across 8,000 SKUs."',qa:'Epicurean Group'},
              {mock:{rank:'1',name:'JacketsHive',sub:'Was seasonal traffic only',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Seasonal · WooCommerce',client:'JacketsHive',s1:'+95%',s1l:'Off-Season Traffic',s2:'3x',s2l:'Year-Round Revenue',q:'"We used to lose 80% of our traffic after winter. Now we rank for outerwear year-round."',qa:'JacketsHive'},
            ].map((cs,i) => (
              <div key={i} className="es-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-br from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent">
                  <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4 flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-vare-purple text-white flex items-center justify-center text-xs font-black">{cs.mock.rank}</div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{cs.mock.name}</p><p className="text-black/25 dark:text-white/20 text-[10px]">{cs.mock.sub}</p></div>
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
                    <p className="text-black/40 dark:text-white/30 text-[12px] leading-[1.6]">{cs.q}</p>
                    <p className="text-black/25 dark:text-white/15 text-[10px] mt-2">— {cs.qa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center"><Link href="/portfolio" className="inline-flex px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">View All Case Studies</Link></div>
        </div>
      </section>

      {/* ─── Optimized for Google Shopping & AI ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="es-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for 2026</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Optimized for Google Shopping{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">&amp; AI Shopping Assistants</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">Shoppers increasingly start their product research inside AI tools and chat-based assistants before ever visiting a store. The same structured product data and category authority signals that win Shopping visibility also make your products eligible for citation when AI tools answer &ldquo;what&apos;s the best [product] under $100.&rdquo;</p>
              <div className="space-y-3">
                {['Structured product data for AI citation & Shopping','Clean Merchant Center feed with full GTIN coverage','Category authority signals AI assistants can reference','Coordinated with our paid media & web design teams'].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/50 dark:text-white/40 text-sm">{item}</span></div>
                ))}
              </div>
            </div>
            <div className="es-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Product schema coverage',v:'100%',c:'text-emerald-500'},
                    {l:'Merchant Center approval',v:'Approved ✓',c:'text-emerald-500'},
                    {l:'Category authority',v:'Strong ✓',c:'text-emerald-500'},
                    {l:'AI assistant citation readiness',v:'Ready ✓',c:'text-emerald-500'},
                    {l:'Reporting cadence',v:'Monthly',c:'text-vare-purple'},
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
          <div className="es-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">eCommerce SEO{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">FAQ</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-3 text-sm">Straight answers to the questions we hear most often from online store owners.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'How is eCommerce SEO different from regular SEO?',a:'eCommerce sites have problems generic SEO doesn\'t account for — thousands of product pages creating crawl waste, category taxonomies that cannibalize each other, faceted navigation generating near-duplicate URLs, and product feeds that need to stay healthy alongside organic rankings. Generic SEO playbooks built around blog content usually miss these entirely.'},
              {q:'What happens to our SEO when products go out of stock?',a:'Instead of deleting out-of-stock pages and losing their SEO equity, we keep them live with back-in-stock signals and related product recommendations. If a product is permanently discontinued, we redirect it to the most relevant category or replacement product — so the ranking value carries forward instead of resetting to zero.'},
              {q:'Do you handle Google Merchant Center and Shopping feeds?',a:'Yes. Feed health is a core part of our eCommerce SEO engagement. We monitor for disapprovals, fix GTIN and pricing mismatches, optimize product categories, and keep your free product listings running cleanly alongside your organic strategy.'},
              {q:'How do you handle sites with thousands of product pages?',a:'At scale, the priority shifts to crawl budget management — making sure Google spends its time on your real category and product pages instead of thousands of faceted navigation URLs. We implement canonical strategies, noindex rules, and crawl directives that keep your index clean.'},
              {q:'How long before we see revenue impact from eCommerce SEO?',a:'Technical crawl fixes and feed health improvements can show impact within 4 to 8 weeks. Category-level content and authority-building gains typically compound over 3 to 6 months, depending on catalog size and competition in your product categories.'},
              {q:'Will this work alongside our paid Shopping campaigns?',a:'Yes. Clean product data and strong category pages improve both organic and paid Shopping performance. Our SEO and paid media teams coordinate directly when both engagements run together, and strong organic category pages often improve paid landing page quality scores.'},
            ].map((faq,i) => (
              <div key={i} className="es-fade">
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
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Ranking</span></span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What&apos;s Actually{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Costing You Organic Revenue</span></h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">Get a free eCommerce SEO audit and see exactly which category pages, technical issues, and feed problems are holding your organic revenue back.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Store SEO Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Audit','Platform-Specific Strategy','No Long-Term Lock-In'].map((t,i) => (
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
