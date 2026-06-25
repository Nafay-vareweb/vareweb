'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, ChevronDown, ArrowRight, Search, AlertTriangle, ShieldCheck, TrendingUp, BarChart3, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function EcommerceLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [scanStep, setScanStep] = useState(0);
  const [scanning, setScanning] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.ec-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  const runScan = () => {
    if (scanning) return;
    setScanning(true);
    setScanStep(0);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setScanStep(step);
      if (step >= 6) { clearInterval(interval); setScanning(false); }
    }, 800);
  };

  const scanIssues = [
    { label: 'Checking duplicate category pages...', status: '3 found', color: 'text-red-400' },
    { label: 'Scanning product schema markup...', status: 'Missing on 47 pages', color: 'text-amber-400' },
    { label: 'Merchant Center feed health...', status: '12 disapprovals', color: 'text-red-400' },
    { label: 'Faceted navigation crawl waste...', status: '2,400 junk URLs', color: 'text-amber-400' },
    { label: 'Thin collection content...', status: '18 pages under 50 words', color: 'text-amber-400' },
    { label: 'Internal linking structure...', status: 'Weak — 4 orphan clusters', color: 'text-red-400' },
  ];

  return (
    <div ref={sectionRef} className="bg-white dark:bg-[#0a0e1a]">

      {/* ─── Hero ─── */}
      <section className="relative pt-40 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]" />
        <div className="absolute top-1/4 left-1/6 w-[600px] h-[600px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.05] rounded-full blur-[150px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <nav className="ec-fade flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span>
                <span>SEO</span><span>/</span>
                <span className="text-black dark:text-white">eCommerce</span>
              </nav>
              <div className="ec-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">SEO for eCommerce</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/40 dark:text-white/40">2026</span>
                </span>
              </div>
              <h1 className="ec-fade text-[clamp(2.2rem,5vw,4rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                SEO Built for<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">How Online Stores Actually Lose Rankings</span>
              </h1>
              <p className="ec-fade text-black/60 dark:text-white/45 text-[16px] leading-[1.75] mb-10 max-w-[520px]">
                Category pages that cannibalize each other. Thin collection content Google won&apos;t rank. A Merchant Center feed full of silent disapprovals. We fix the eCommerce-specific problems generic SEO agencies don&apos;t even know to look for.
              </p>
              <div className="ec-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Store Audit
                </Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                  See Case Studies
                </Link>
              </div>
              <div className="ec-fade flex items-end gap-12">
                {[{v:'210%',l:'Avg. organic revenue lift'},{v:'60+',l:'Online stores ranked'},{v:'94%',l:'Merchant Center approval rate'}].map((s,i) => (
                  <div key={i}>
                    <div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div>
                    <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Site Health Mockup */}
            <div className="ec-fade hidden lg:block">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
                <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
                  <span className="text-[11px] text-black/30 dark:text-white/25 ml-2">Site Health — Category Pages</span>
                </div>
                <div className="p-5 space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {kw:"Women's Running Shoes",sub:'1,200 monthly searches',badge:'Ranking #2',bc:'bg-emerald-500/10 text-emerald-500'},
                    {kw:"Men's Trail Sneakers",sub:'Was cannibalizing /shoes/trail',badge:'Fixed ✓',bc:'bg-emerald-500/10 text-emerald-500'},
                    {kw:"Kids' Sandals",sub:'340 monthly searches',badge:'Ranking #4',bc:'bg-vare-purple/10 text-vare-purple'},
                    {kw:'Clearance — Winter Boots',sub:'Thin content, 0 rankings',badge:'Rebuilding',bc:'bg-gray-200 dark:bg-white/[0.06] text-black/40 dark:text-white/30'},
                  ].map((row,i) => (
                    <div key={i} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                      <div><p className="text-black dark:text-white text-sm font-bold">{row.kw}</p><p className="text-black/30 dark:text-white/20 text-[11px]">{row.sub}</p></div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${row.bc}`}>{row.badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform bar */}
      <section className="py-6 border-y border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between">
          <span className="text-[10px] font-bold text-black/30 dark:text-white/20 uppercase tracking-[0.15em]">Built for stores on</span>
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            {['Shopify','WooCommerce','BigCommerce','Magento','Google Merchant Center'].map(p => (
              <span key={p} className="text-black/60 dark:text-white/50 text-xs sm:text-sm font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive Store Health Scanner ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ec-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              See What a Store Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Actually Finds</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 mt-4 max-w-xl mx-auto">Click the button to simulate a real eCommerce SEO audit. These are the kinds of issues we find on nearly every store we analyze.</p>
          </div>
          <div className="ec-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <Search className="w-4 h-4 text-vare-purple" />
                <span className="text-sm font-bold text-black dark:text-white">eCommerce SEO Scanner</span>
              </div>
              <button onClick={runScan} disabled={scanning} className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${scanning ? 'bg-gray-200 dark:bg-white/[0.06] text-black/30 dark:text-white/20 cursor-wait' : 'bg-gradient-to-r from-vare-purple to-vare-pink text-white hover:shadow-lg hover:-translate-y-0.5'}`}>
                {scanning ? 'Scanning...' : scanStep > 0 ? 'Run Again' : 'Run Audit'}
              </button>
            </div>
            <div className="p-6 min-h-[320px]">
              {scanStep === 0 && !scanning && (
                <div className="flex flex-col items-center justify-center h-[280px] text-center">
                  <div className="w-16 h-16 rounded-2xl bg-vare-purple/10 flex items-center justify-center mb-4"><Search className="w-7 h-7 text-vare-purple" /></div>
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
                          {isActive ? (
                            <div className="w-5 h-5 rounded-full border-2 border-vare-purple border-t-transparent animate-spin" />
                          ) : visible ? (
                            <AlertTriangle className={`w-5 h-5 ${issue.color}`} />
                          ) : null}
                          <span className="text-black/70 dark:text-white/60 text-sm">{issue.label}</span>
                        </div>
                        {visible && !isActive && <span className={`text-xs font-bold ${issue.color}`}>{issue.status}</span>}
                      </div>
                    );
                  })}
                  {scanStep >= 6 && (
                    <div className="mt-6 p-5 rounded-xl bg-gradient-to-r from-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/10 dark:to-vare-pink/10 border border-vare-purple/15 text-center">
                      <p className="text-black dark:text-white font-bold text-sm mb-1">6 issues found across 3 categories</p>
                      <p className="text-black/40 dark:text-white/35 text-xs mb-4">Technical · Content · Feed Health</p>
                      <Link href="/contact" className="inline-flex px-6 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-xs font-bold rounded-full hover:shadow-lg transition-all">Get Your Real Audit — Free</Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── The Six Ways ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ec-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Online Stores Lose Rankings</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Not generic SEO advice — the specific, recurring technical and content problems we find on nearly every eCommerce audit.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'Category Pages Cannibalizing Each Other',d:'"Men\'s Shoes," "Men\'s Sneakers," and "Men\'s Trainers" all targeting the same intent, splitting ranking signals across three weak pages instead of one strong one.',fix:'Consolidate and redirect',fixd:'overlapping category and filter pages into a single authoritative URL per search intent.'},
              {n:'Pain Point 02',t:'Thin, Templated Collection Content',d:'A one-line auto-generated description above a product grid — nothing Google can use to understand or rank the page for real search intent.',fix:'Write genuine buying-guide content',fixd:'for top category pages, answering the questions shoppers actually have before they filter.'},
              {n:'Pain Point 03',t:'Out-of-Stock Pages Tanking Rankings',d:'Discontinued or sold-out products left live as 404s or empty pages, quietly bleeding the link equity and rankings they\'d already earned.',fix:'Redirect or repurpose',fixd:'discontinued product URLs into relevant category pages instead of losing the equity entirely.'},
              {n:'Pain Point 04',t:'Merchant Center Feed Disapprovals',d:'Products silently dropped from Google Shopping over missing GTINs, mismatched pricing, or policy violations — with zero visibility into why.',fix:'Audit and clean the product feed',fixd:'so every eligible SKU stays visible in Shopping results, not silently suppressed.'},
              {n:'Pain Point 05',t:'Faceted Navigation Creating Crawl Chaos',d:'Size, color, and price filters generating thousands of near-duplicate URLs that waste crawl budget and confuse Google about which page to rank.',fix:'Implement crawl controls',fixd:'— canonical tags and parameter handling — so filters help shoppers without hurting SEO.'},
              {n:'Pain Point 06',t:'Seasonal Traffic Crashing Every Off-Season',d:'Holiday and seasonal category pages left live and unoptimized year-round, then scrambled into existence every year right when it\'s already too late.',fix:'Build evergreen seasonal pages',fixd:'months in advance, so they\'re already ranking when seasonal demand actually hits.'},
            ].map((p,i) => (
              <div key={i} className="ec-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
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
            <div className="ec-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Generic SEO Treats Every Page{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light italic">the Same. Yours Aren&apos;t.</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-4">A blog post and a category page that needs to rank, filter correctly, and convert are not the same SEO problem — but most agencies run the same playbook on both. eCommerce SEO has its own failure modes: faceted navigation, stock status, feed health, and a content depth problem unique to pages built primarily to sell rather than inform.</p>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75]">We treat your product and category pages as the primary SEO asset they are, not an afterthought behind your blog. That means technical fixes first, content built for actual shopper intent second, and a Merchant Center feed that stays clean continuously instead of getting audited once a year.</p>
            </div>
            <div className="ec-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">Generic SEO Agency</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">VareWeb eCommerce SEO</span></div>
                </div>
                {[
                  ['Treats category pages like blog posts','Category pages treated as primary assets'],
                  ['Ignores Merchant Center entirely','Merchant Center feed health monitored'],
                  ['No faceted navigation strategy','Crawl budget protected by design'],
                  ['Reactive to seasonal traffic drops','Seasonal pages built months ahead'],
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

      {/* ─── Beyond Organic — Shopping Visibility ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="ec-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Beyond Organic — Shopping Visibility</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Your Product Feed Is Also{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light italic">an SEO Asset</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">Google Shopping results and organic product listings increasingly pull from the same underlying data. A clean, well-structured Merchant Center feed doesn&apos;t just keep your Shopping ads running — it reinforces the same product data Google uses to understand your organic listings.</p>
              <div className="space-y-5">
                {[
                  {code:'GTIN',t:'Product Identifier Accuracy',d:'Correct GTINs, MPNs, and brand fields so every eligible product stays visible instead of silently disapproved.'},
                  {code:'PRC',t:'Price & Availability Sync',d:'Feed data matched exactly to live site pricing and stock, since mismatches are a leading cause of suspensions.'},
                  {code:'SCH',t:'Structured Data Markup',d:'Product schema implemented on every page so price, availability, and reviews are eligible for rich results.'},
                  {code:'CAT',t:'Category Taxonomy Mapping',d:'Products mapped to the correct Google product taxonomy, directly affecting Shopping placement quality.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/40 dark:text-white/35 text-[12px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="ec-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-5">Feed Health Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Products approved',v:'94% ✓',c:'text-emerald-500'},
                    {l:'GTIN coverage',v:'100%',c:'text-emerald-500'},
                    {l:'Price mismatch errors',v:'0 ✓',c:'text-emerald-500'},
                    {l:'Product schema implemented',v:'Yes •',c:'text-emerald-500'},
                    {l:'Feed sync frequency',v:'Daily',c:'text-vare-purple'},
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
          <div className="ec-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">eCommerce SEO Engagement</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Technical fixes, content, and feed health — the three pillars that actually move rankings and revenue for online stores.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'CAT',t:'Category & Collection Page Optimization',d:'Cannibalization fixes, buying-guide content, and internal linking that turns your category pages into your strongest organic asset.'},
              {code:'TEC',t:'Technical & Crawl Audit',d:'Faceted navigation cleanup, canonical implementation, and crawl budget protection across stores with thousands of SKUs.'},
              {code:'FED',t:'Merchant Center Feed Management',d:'Ongoing feed health monitoring and fixes, so disapprovals get caught and resolved before they cost you Shopping visibility.'},
              {code:'PDP',t:'Product Page SEO',d:'Title, schema, and content optimization at the individual product level — the page closest to the actual sale.'},
              {code:'LNK',t:'Link Building for Retail',d:'Authority-building outreach targeting genuine retail, review, and gift-guide placements relevant to your product category.'},
              {code:'RPT',t:'Revenue-Tied Reporting',d:'Monthly reporting connecting rankings and traffic to actual organic revenue, not just impressions and clicks.'},
            ].map((c,i) => (
              <div key={i} className="ec-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[8px] font-black text-vare-purple">{c.code}</span></div>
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
          <div className="ec-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Catalog</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Strategy{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">For How You Sell</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A 50-SKU boutique and a 5,000-SKU multi-category store have completely different SEO priorities. We scope around your actual catalog.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {tag:'Boutique Catalog',t:'Small Catalog Stores',d:'Fewer SKUs means every product and category page needs to work harder — depth over volume.',bullets:['Deep content on every category page','Strong internal linking structure','Brand & entity-building content','Founder-story & about-page SEO'],stat:'+185%',statl:'avg. organic revenue lift'},
              {tag:'Large Catalog',t:'Multi-Category Stores',d:'Thousands of SKUs means crawl budget and faceted navigation become the primary technical battleground.',bullets:['Faceted navigation crawl control','Programmatic category page templates','Crawl budget prioritization','Bulk schema implementation'],stat:'+240%',statl:'avg. organic revenue lift'},
              {tag:'Seasonal',t:'Seasonal & Gift Retailers',d:'Holiday-driven stores need ranking infrastructure built months before demand spikes, not scrambled together during them.',bullets:['Evergreen seasonal page architecture','Pre-season content & link building','Gift-guide placement outreach','Year-round vs. seasonal page strategy'],stat:'+95%',statl:'peak-season organic traffic'},
              {tag:'Marketplace + DTC',t:'Hybrid Marketplace Sellers',d:'Stores selling on Amazon or Etsy alongside their own site need SEO that doesn\'t cannibalize their own marketplace listings.',bullets:['DTC vs. marketplace content differentiation','Canonical strategy across channels','Brand-controlled content on owned domain','Cross-channel keyword strategy'],stat:'+160%',statl:'owned-site organic growth'},
            ].map((c,i) => (
              <div key={i} className="ec-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 flex flex-col">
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

      {/* ─── Our Process ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ec-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">to Organic Revenue</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Audit',t:'Technical & Feed Audit',d:'Full crawl, cannibalization mapping, and a Merchant Center feed health check to find what\'s actively suppressing rankings today.'},
              {n:'02 / Fix',t:'Technical Remediation',d:'Cannibalization consolidation, faceted navigation cleanup, and feed corrections implemented before any new content work begins.'},
              {n:'03 / Build',t:'Content & Link Building',d:'Category and product page content built around real shopper intent, supported by ongoing retail-relevant link acquisition.'},
              {n:'04 / Grow',t:'Monitor & Scale',d:'Monthly reporting tied to organic revenue, with strategy adjusted around seasonality and catalog changes.'},
            ].map((s,i) => (
              <div key={i} className="ec-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{s.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'60+',l:'Online Stores Ranked'},{v:'210%',l:'Avg. Organic Revenue Lift'},{v:'94%',l:'Merchant Center Approval Rate'},{v:'4.8/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="ec-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ec-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Catalogs,{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Real Organic Revenue</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A sample of eCommerce SEO engagements across fashion, home goods, and specialty retail clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{kw:"Women's Activewear",sub:'Was #34',badge:'#3 ✓',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Fashion · Shopify',name:'GlobalTech Retail',s1:'+210%',s1l:'Organic Revenue',s2:'+95',s2l:'Page 1 Keywords',q:'"We found cannibalization issues we didn\'t even know existed across 40+ category pages."',qa:'GlobalTech Retail Inc.'},
              {mock:{kw:'Feed Approval Rate',sub:'Was 61%',badge:'96% ✓',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Home Goods · BigCommerce',name:'Epicurean Group Home',s1:'+96%',s1l:'Feed Approval Rate',s2:'+140%',s2l:'Shopping Revenue',q:'"Half our catalog was invisible on Google Shopping and we had no idea."',qa:'Epicurean Group Home'},
              {mock:{kw:'Holiday Category Traffic',sub:'Was flat YoY',badge:'+95% ✓',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Seasonal Retail · WooCommerce',name:'JacketsHive',s1:'+95%',s1l:'Peak Season Traffic',s2:'+130%',s2l:'Holiday Revenue',q:'"For the first time, we were ranking before the season started instead of during it."',qa:'JacketsHive'},
            ].map((cs,i) => (
              <div key={i} className="ec-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-br from-gray-50 to-white dark:from-white/[0.02] dark:to-transparent">
                  <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4 flex items-center justify-between">
                    <div><p className="text-black dark:text-white text-sm font-bold">{cs.mock.kw}</p><p className="text-black/25 dark:text-white/20 text-[10px]">{cs.mock.sub}</p></div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${cs.mock.bc}`}>{cs.mock.badge}</span>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em]">{cs.tag}</span>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mt-1 mb-4">{cs.name}</h3>
                  <div className="flex gap-6 mb-4">
                    <div><span className="text-vare-purple text-xl font-black">{cs.s1}</span><p className="text-black/25 dark:text-white/20 text-[10px] mt-0.5">{cs.s1l}</p></div>
                    <div><span className="text-vare-purple text-xl font-black">{cs.s2}</span><p className="text-black/25 dark:text-white/20 text-[10px] mt-0.5">{cs.s2l}</p></div>
                  </div>
                  <div className="pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                    <p className="text-black/40 dark:text-white/30 text-[12px]  leading-[1.6]">&ldquo;{cs.q}&rdquo;</p>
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="ec-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for 2026</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Optimized for Google Shopping{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">and AI Shopping Assistants</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">Product discovery is shifting toward AI-powered shopping assistants that pull directly from structured product data. The same clean feed and schema work that wins Google Shopping placement also makes your products eligible for citation in AI shopping experiences.</p>
              <div className="space-y-3">
                {['Structured product data for AI shopping agents','Review & rating schema for rich results','Real-time price & availability accuracy','Coordinated with our paid social & SEO teams'].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/50 dark:text-white/40 text-sm">{item}</span></div>
                ))}
              </div>
            </div>
            <div className="ec-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Product schema coverage',v:'100%',c:'text-emerald-500'},
                    {l:'Review schema implemented',v:'Yes •',c:'text-emerald-500'},
                    {l:'Merchant Center health',v:'94% ✓',c:'text-emerald-500'},
                    {l:'AI shopping eligibility',v:'Ready ✓',c:'text-emerald-500'},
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
          <div className="ec-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">eCommerce SEO{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">FAQ</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-3 text-sm">Straight answers to the questions we hear most often from online store owners.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'How is eCommerce SEO different from regular SEO?',a:'Category and product pages have different ranking challenges than blog content — cannibalization, faceted navigation, stock status, and Merchant Center feed health all play a role. Generic SEO playbooks built around content marketing usually miss these almost entirely.'},
              {q:'Do you work with our specific platform (Shopify, WooCommerce, etc.)?',a:'Yes — we work across Shopify, WooCommerce, BigCommerce, and Magento. Each platform has its own technical quirks and limitations, and we scope the engagement around your specific platform\'s constraints.'},
              {q:'Can you fix our Google Merchant Center disapprovals?',a:'Yes. Feed audits and fixes are part of our standard eCommerce SEO engagement, since Merchant Center issues directly affect both Shopping ad performance and organic product visibility.'},
              {q:'How long before we see ranking improvements?',a:'Technical fixes like cannibalization consolidation can show movement within 4 to 8 weeks. Content and link-building gains typically compound over 3 to 6 months, with the timeline depending on competition in your specific category.'},
              {q:'We have thousands of SKUs — can you realistically optimize all of them?',a:'We prioritize by revenue and traffic potential rather than treating every SKU equally. Category-level fixes and templated improvements scale across large catalogs efficiently, while top-revenue products get individual attention.'},
              {q:'Will this work alongside our paid ads or social campaigns?',a:'Yes, and it typically should. Clean product schema and feed health improve both organic visibility and paid Shopping performance, and our SEO and paid social teams coordinate directly when you run both engagements with us.'},
            ].map((faq,i) => (
              <div key={i} className="ec-fade">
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
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">Get a free eCommerce SEO audit and see exactly which category pages, technical issues, and feed problems are holding your store back.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Store Audit</Link>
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
