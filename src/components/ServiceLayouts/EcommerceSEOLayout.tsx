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
              <nav className="es-fade flex items-center gap-2 text-[13px] text-black/60 dark:text-white/60 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span>
                <span>SEO</span><span>/</span>
                <span className="text-black dark:text-white">eCommerce</span>
              </nav>
              <div className="es-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">Ecommerce SEO Agency</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">Dallas, TX</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">2026</span>
                </span>
              </div>
              <h1 className="es-fade text-[clamp(2.2rem,5vw,4rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                SEO Services for eCommerce That Go After Revenue, Not Just Rankings
              </h1>
              <p className="es-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[520px]">
                Category pages cannibalizing each other. Thousands of faceted filter URLs Google should never index. Merchant Center feeds leaking disapprovals quietly. VareWeb is an eCommerce SEO agency in Texas and across the USA that fixes the store-specific problems most general agencies don&apos;t even check for — on Shopify, WooCommerce, BigCommerce, and Magento.
              </p>
              <div className="es-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Store SEO Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">See Case Studies</Link>
              </div>
              <div className="es-fade flex items-end gap-12">
                {[{v:'210%',l:'Avg. organic revenue growth'},{v:'60+',l:'Online stores ranked'},{v:'94%',l:'Feed approval rate'}].map((s,i) => (
                  <div key={i}>
                    <div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div>
                    <div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Site Health Mockup */}
            <div className="es-fade hidden lg:block">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
                <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
                  <span className="text-xs text-black/55 dark:text-white/50 ml-2">Site Health &middot; Category Pages</span>
                </div>
                <div className="p-5 space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {page:'/collections/mens-shoes',status:'Cannibalized',statusColor:'text-red-400',impressions:'12,400',clicks:'310'},
                    {page:'/collections/mens-footwear',status:'Duplicate intent',statusColor:'text-amber-400',impressions:'8,200',clicks:'140'},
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
          <span className="text-xs font-bold text-black/75 dark:text-white/75 uppercase tracking-[0.15em] flex-shrink-0">Built for</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['Shopify','WooCommerce','BigCommerce','Magento','Google Merchant Center'].map(p => (
              <span key={p} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Store Health Scanner ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="es-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">See What a Real eCommerce SEO Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Finds</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4 max-w-xl mx-auto">Run the scanner below to see the exact issues we find on almost every store we audit. Not hypotheticals — these are the actual problems appearing in the first crawl, every time.</p>
          </div>
          <div className="es-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
              <div className="flex items-center gap-3"><ShoppingCart className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">store-health-scanner.js</span></div>
              <button onClick={runScan} disabled={scanning} className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${scanning ? 'bg-gray-200 dark:bg-white/[0.06] text-black/30 dark:text-white/20 cursor-wait' : 'bg-gradient-to-r from-vare-purple to-vare-pink text-white hover:shadow-lg hover:-translate-y-0.5'}`}>
                {scanning ? 'Scanning...' : scanStep > 0 ? 'Run Again' : 'Run Audit'}
              </button>
            </div>
            <div className="p-6 min-h-[320px]">
              {scanStep === 0 && !scanning && (
                <div className="flex flex-col items-center justify-center h-[280px] text-center">
                  <div className="w-16 h-16 rounded-2xl bg-vare-purple/10 flex items-center justify-center mb-4"><ShoppingCart className="w-7 h-7 text-vare-purple" /></div>
                  <p className="text-black/60 dark:text-white/55 text-sm">Click &ldquo;Run Audit&rdquo; to scan for the most common eCommerce SEO issues</p>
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
                      <p className="text-black/60 dark:text-white/55 text-xs mb-4">Crawl Waste · Feed Health · Content Depth</p>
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Six Ways Online Stores Quietly Lose Rankings Every Month</h2>
            <p className="text-black/60 dark:text-white/60 mt-4">These aren&apos;t generic SEO warnings dressed up in eCommerce language. These are the specific, recurring structural problems we find in the first crawl on nearly every store we audit — from a 200-SKU Shopify boutique to a 50,000-product Magento catalog.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point #1',t:'Category Pages Cannibalizing Each Other',d:'"Men\'s Shoes," "Men\'s Footwear," and "Shoes for Men" all targeting the same search intent from the same store. Three pages splitting the ranking signal that one strong page should be getting. Google has to guess which one you actually want to rank — and usually picks wrong.',fix:'Consolidate overlapping categories into one canonical page per intent.',fixd:' Use internal linking and 301 redirects to push authority into the page you want to win. Then build actual editorial content around it so it has something to rank on.'},
              {n:'Pain Point #2',t:'Thin Collection Pages Google Can\'t Evaluate',d:'A collection page with nothing but a product grid — no category description, no buying guidance, no context. Google sees a list of links to product pages, not a page of content worth ranking. Your competitors who wrote two paragraphs of actual copy for their category page will outrank you indefinitely.',fix:'Build real editorial content into collection pages',fixd:' — buying guides, filter explanations, comparison copy, and structured descriptions. It doesn\'t need to be long. It needs to be genuinely useful to someone deciding what to buy.'},
              {n:'Pain Point #3',t:'Out-of-Stock Pages Throwing Away Months of Equity',d:'Product page builds ranking equity over months — backlinks, crawl history, user signals. The moment it goes out of stock, most stores either delete the page or let it 404. Both options throw that equity away and start from zero when the product restocks.',fix:'Keep out-of-stock pages live with a back-in-stock notification and related product recommendations.',fixd:' Permanently discontinued? Redirect to the closest category page. 404s are almost never the right call on a page with real ranking history.'},
              {n:'Pain Point #4',t:'Merchant Center Disapprovals Running in the Background',d:'Products disapproved for mismatched pricing, missing GTINs, or unresolved policy violations. Each disapproval is a product removed from Google Shopping. Most stores discover this weeks after it started — after losing significant Shopping visibility with no ranking alert to trigger.',fix:'Run feed health monitoring as a core part of the SEO workflow, not a separate task.',fixd:' Catch GTINs and pricing mismatches before they accumulate, and align on-page product schema with what the feed says so Google sees consistent data from both sources.'},
              {n:'Pain Point #5',t:'Faceted Navigation Creating Crawl Budget Chaos',d:'Color, size, price, and brand filters generating thousands of indexable URLs — /collections/shoes?color=red&size=10&sort=by-price-ascending and hundreds of variants just like it. Google\'s crawlers wade through all of these before they reach your real pages. On large catalogs this is the single biggest drag on crawl efficiency we see.',fix:'Implement canonical tags on filter URL variants pointing back to the parent collection page.',fixd:' Noindex the filter combinations that should never rank. Add crawl rules in robots.txt to keep parameterized URLs out of the crawl queue entirely on platforms that support it.'},
              {n:'Pain Point #6',t:'Seasonal Traffic Crashing to Zero Between Campaigns',d:'Traffic spikes every Black Friday or sale season, then collapses back to baseline because the only pages driving it were sale-specific landing pages with no evergreen relevance. No year-round category authority means every campaign starts from the same low floor.',fix:'Build evergreen category and buying-guide content that ranks independently of promotional periods.',fixd:' Then seasonal campaign pages sit on top of an existing ranking baseline instead of spiking from zero every time.'},
            ].map((p,i) => (
              <div key={i} className="es-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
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
            <div className="es-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">A Store Is Not a Blog With a Checkout Button</h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-4">Generic SEO agencies default to the same playbook regardless of what kind of site they&apos;re working on: publish content, build links, optimize titles. That works reasonably well for a blog or service business. It misses most of what actually moves the needle for an eCommerce store, where the money pages are category and product pages — not blog posts — and where technical crawl problems can silently cap your rankings before any content strategy has a chance to take hold.</p>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-4">Every ecommerce seo service we run starts with the technical layer: crawl budget, faceted navigation controls, canonical structure, out-of-stock page handling. None of it is glamorous. All of it is prerequisite. A category page built on top of a site Google can&apos;t crawl efficiently won&apos;t rank regardless of how good the copy is.</p>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75]">From there, we build category pages around real purchase intent — the search terms people use when they&apos;re deciding what to buy, not when they&apos;re researching a topic. As an eCommerce SEO agency that works exclusively on online stores, we understand the difference between informational traffic that reads and leaves and transactional traffic that converts. The SEO strategy we build goes after the second kind.</p>
            </div>
            <div className="es-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">Generic SEO Agency</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">VareWeb eCommerce SEO</span></div>
                </div>
                {[
                  ['Blog posts written, collection pages ignored','Collection pages with editorial content and full schema'],
                  ['No crawl budget management on the roadmap','Faceted nav controls and crawl optimization first'],
                  ['Merchant Center treated as a paid ads problem','Feed health monitored and disapprovals fixed as SEO work'],
                  ['Out-of-stock products deleted without a second thought','OOS page preservation and redirect strategy from day one'],
                  ['Reporting in rankings and impressions only','Reporting tied directly to organic revenue and AOV'],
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

      {/* ─── Beyond Organic: Shopping Visibility ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="es-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Product Feed SEO</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Shopping Visibility and Organic Rankings Are the Same Problem</h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-8">Google Shopping and free product listings drive a significant share of eCommerce traffic — and they run on the same product data that powers your organic rich results. A disapproved product is invisible in Shopping. Broken schema means no star ratings or pricing in your organic snippets. Fixing both starts with the same clean, structured product data layer.</p>
              <div className="space-y-5">
                {[
                  {code:'GTIN',t:'GTIN and Product Identifier Coverage',d:'Complete global trade item numbers and MPNs structured correctly so Google can match your products to Shopping results. Missing GTINs are the most common disapproval trigger and one of the easiest to fix in bulk.'},
                  {code:'PRC',t:'Price and Availability Sync',d:'Real-time feed data matching your storefront exactly — price mismatches between feed and page are a guaranteed disapproval. We align the feed refresh cadence so what Google\'s crawler sees on your page always matches what the feed says.'},
                  {code:'SCH',t:'Product Schema and Structured Data',d:'Rich product markup covering Price, Availability, AggregateRating, and ShippingDetails — the schema fields that unlock enhanced organic snippets with pricing, stock status, and review stars directly in SERPs.'},
                  {code:'CAT',t:'Google Product Category Mapping',d:'Accurate taxonomy mapping against Google\'s product category taxonomy so your products surface in the right Shopping filters and price comparison groups — not buried in a catch-all category that never converts.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/60 dark:text-white/55 text-[13px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="es-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest mb-5">Feed Health Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'GTIN coverage',v:'98%',c:'text-emerald-500'},
                    {l:'Price and availability sync',v:'Real-time',c:'text-emerald-500'},
                    {l:'Product schema coverage',v:'100%',c:'text-emerald-500'},
                    {l:'Merchant Center status',v:'Approved',c:'text-emerald-500'},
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">What Our SEO Services for eCommerce Websites Cover</h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Technical crawl health, category-page content, and product feed optimization — the three pillars that actually move organic revenue. Everything runs as a single coordinated engagement, not three separate contracts pointed at the same store.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'CAT',t:'Category and Collection Architecture',d:'A cannibalization-free category taxonomy built around real purchase intent. We map which collection pages should exist, which should be consolidated, and which are splitting ranking signal across duplicates before writing a single word of new copy.'},
              {code:'TEC',t:'Technical Crawl and Indexation',d:'Faceted navigation controls, canonical strategy, crawl budget optimization, and log file analysis to understand which pages Google is actually spending time on versus which pages you think it\'s prioritizing. These are not the same list on most stores.'},
              {code:'FED',t:'Product Feed and Merchant Center',d:'Feed health monitoring, GTIN coverage, disapproval resolution, and product category mapping — running continuously alongside organic, because a disapproved product loses Shopping visibility the same day and most stores don\'t notice for weeks.'},
              {code:'PDP',t:'Product Page Optimization',d:'Unique product descriptions that differentiate from manufacturer copy, Product schema with every relevant field populated, and internal linking that passes authority up to category pages rather than orphaning individual PDPs with no context above them in the site architecture.'},
              {code:'LNK',t:'Internal Linking and Site Structure',d:'Strategic linking from product pages up to categories, from editorial content across to commercial pages, and from high-authority pages toward the collection pages that actually need the ranking signal. Most stores have the links pointing the wrong direction entirely.'},
              {code:'RPT',t:'Revenue-Tied Reporting',d:'Monthly reports connecting specific category ranking improvements to actual organic revenue change, average order value from organic sessions, and conversion rate by channel — so you can see whether the SEO is moving sales, not just search positions.'},
            ].map((c,i) => (
              <div key={i} className="es-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Catalog ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="es-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Catalog</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The SEO Priority Changes Completely Based on Your Store&apos;s Size</h2>
            <p className="text-black/60 dark:text-white/60 mt-4">A 200-SKU boutique and a 50,000-product enterprise catalog have almost nothing in common from an SEO standpoint. We scope every ecommerce seo service engagement around the actual challenges of your catalog size — not a template that fits neither.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {tag:'Under 500 SKUs',t:'Boutique and Focused Stores',d:'Smaller catalogs need deep category-page content and tight internal linking to compete with larger sites that have volume on their side. The content quality bar here is high — one genuinely good category page can outrank a competitor with fifty thin ones.',bullets:['Editorial content on every collection page','Full product schema on every PDP','Competitor gap and keyword depth analysis','Internal linking architecture built from scratch'],stat:'+185%',statl:'avg. organic revenue'},
              {tag:'500–10,000 SKUs',t:'Large Catalog Stores',d:'At this scale, faceted navigation and crawl budget problems are almost always present and actively capping rankings. Technical crawl work comes first — not because content doesn\'t matter, but because content on pages Google treats as duplicates won\'t rank regardless of quality.',bullets:['Faceted nav controls and crawl directives first','Category cannibalization audit and consolidation','Automated schema implementation at scale','Merchant Center feed health alongside organic'],stat:'+240%',statl:'avg. organic revenue'},
              {tag:'Seasonal and Sale Driven',t:'Stores With Promotional Cycles',d:'If your organic traffic craters every time a sale ends, the problem is that your rankings were built on campaign pages with no year-round relevance. The fix is category authority that exists independently of promotional periods — so seasonal pages launch on top of existing rankings instead of starting from zero.',bullets:['Evergreen category content built first','Seasonal landing page SEO strategy','Sale page preservation between campaigns','Year-round ranking baseline before peak season'],stat:'+95%',statl:'off-season traffic'},
              {tag:'Multi-Channel and Marketplace',t:'Stores Selling on Amazon and DTC',d:'Selling on Amazon, marketplaces, and your own store simultaneously creates content duplication and brand search cannibalization that most eCommerce SEO company strategies never account for. Your DTC site needs content that\'s differentiated enough for Google to choose it over your marketplace listings.',bullets:['DTC vs. marketplace content differentiation','Brand search optimization for direct traffic','Unique product content strategy for owned channels','Cross-channel cannibalization audit'],stat:'+160%',statl:'avg. DTC organic growth'},
            ].map((c,i) => (
              <div key={i} className="es-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 flex flex-col">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3">{c.tag}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6] mb-5">{c.d}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {c.bullets.map((b,j) => <li key={j} className="flex items-start gap-2 text-xs text-black/70 dark:text-white/60"><span className="mt-1 text-black/20 dark:text-white/15">—</span>{b}</li>)}
                </ul>
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                  <span className="text-vare-purple text-lg font-black">{c.stat}</span><span className="text-black/55 dark:text-white/50 text-xs ml-1.5">{c.statl}</span>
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit to Organic Revenue — How the Work Actually Runs</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / AUDIT',t:'Technical and Feed Audit',d:'Full-site crawl, category cannibalization mapping, faceted navigation analysis, and Merchant Center feed health check. This is where we find out what\'s actually wrong before recommending what to fix — a sequence most agencies reverse, writing the strategy before running the crawl.'},
              {n:'02 / STRUCTURE',t:'Architecture and Schema',d:'Category taxonomy rebuilt around real purchase intent. Product schema implemented at scale — not just on the homepage or a handful of top products. Crawl budget controls in place. Internal linking restructured so authority flows toward the pages that drive revenue, not the ones that happened to attract backlinks.'},
              {n:'03 / BUILD',t:'Content and Feed Optimization',d:'Collection-page editorial content written for real shopping intent. Unique product descriptions on high-priority PDPs. Feed data cleaned for full Merchant Center approval with GTIN coverage and category mapping completed. This phase builds on the technical foundation — not the other way around.'},
              {n:'04 / GROW',t:'Monitor, Report, and Scale',d:'Monthly reporting tied to organic revenue and average order value, with strategy adjusted around catalog changes, seasonal cycles, and new category priorities. When a product range launches or a sale season ends, the SEO plan adapts — not six weeks later.'},
            ].map((s,i) => (
              <div key={i} className="es-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{s.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'60+',l:'Online Stores Ranked'},{v:'210%',l:'Avg. Organic Revenue Growth'},{v:'94%',l:'Feed Approval Rate'},{v:'4.8/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="es-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/55 dark:text-white/50 text-xs mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="es-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Stores. Real Revenue.</h2>
            <p className="text-black/60 dark:text-white/60 mt-4">A sample of eCommerce SEO engagements across fashion, home goods, and seasonal retail — on Shopify, BigCommerce, and WooCommerce. All numbers are post-engagement, measured against verified pre-engagement baselines.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{rank:'1',name:'GlobalTech Retail',sub:'Was page 3 for core categories',bc:'bg-emerald-500/10 text-emerald-500'},tag:'FASHION · SHOPIFY',client:'GlobalTech Retail',s1:'+240%',s1l:'Organic Revenue',s2:'#1',s2l:'For 12 Category Keywords',q:'"Our category pages went from invisible to ranking top 3 for every core term in under six months."',qa:'GlobalTech Retail'},
              {mock:{rank:'1',name:'Epicurean Group',sub:'Was unranked in Shopping',bc:'bg-emerald-500/10 text-emerald-500'},tag:'HOME GOODS · BIGCOMMERCE',client:'Epicurean Group',s1:'+185%',s1l:'Organic Revenue',s2:'94%',s2l:'Feed Approval Rate',q:'"Our Merchant Center went from constant disapprovals to fully approved across 8,000 SKUs."',qa:'Epicurean Group'},
              {mock:{rank:'1',name:'JacketsHive',sub:'Was seasonal traffic only',bc:'bg-emerald-500/10 text-emerald-500'},tag:'SEASONAL OUTERWEAR · WOOCOMMERCE',client:'JacketsHive',s1:'+95%',s1l:'Off-Season Traffic',s2:'3x',s2l:'Year-Round Revenue',q:'"We used to lose 80% of our traffic after winter. Now we rank for outerwear year-round."',qa:'JacketsHive'},
            ].map((cs,i) => (
              <div key={i} className="es-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-br from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent">
                  <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4 flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-vare-purple text-white flex items-center justify-center text-xs font-black">{cs.mock.rank}</div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{cs.mock.name}</p><p className="text-black/55 dark:text-white/50 text-xs">{cs.mock.sub}</p></div>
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
                    <p className="text-black/60 dark:text-white/55 text-[13px] leading-[1.6]">{cs.q}</p>
                    <p className="text-black/55 dark:text-white/45 text-xs mt-2">— {cs.qa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center"><Link href="/portfolio" className="inline-flex px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">View All Case Studies</Link></div>
        </div>
      </section>

      {/* ─── Optimized for Google Shopping & AI ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="es-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for 2026</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Optimized for Google Shopping, AI Overviews, and the New Product Discovery Layer</h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-8">A growing share of product research now starts inside AI tools before a shopper ever visits a store. When someone asks &ldquo;what&apos;s the best running shoe under $150,&rdquo; ChatGPT and Perplexity pull answers from sources with clean product data, strong category authority, and the schema signals that make product information machine-readable. The eCommerce SEO foundation that wins organic and Shopping is the same one that makes your products eligible for that AI-driven recommendation layer.</p>
              <div className="space-y-3">
                {['Structured product data that feeds both Shopping results and AI citation eligibility','Clean Merchant Center feed with full GTIN coverage and zero active disapprovals','Category authority signals AI shopping assistants can reference and verify','Coordinated directly with our paid media and eCommerce dev teams'].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/65 dark:text-white/55 text-sm">{item}</span></div>
                ))}
              </div>
            </div>
            <div className="es-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Product schema coverage',v:'100%',c:'text-emerald-500'},
                    {l:'Merchant Center status',v:'Approved',c:'text-emerald-500'},
                    {l:'Category authority',v:'Strong',c:'text-emerald-500'},
                    {l:'AI citation readiness',v:'Ready',c:'text-emerald-500'},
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">eCommerce SEO{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">FAQ</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-3 text-sm">The questions online store owners actually ask before starting — not the ones that make the agency look good. Have one we haven&apos;t covered? <Link href="/contact" className="text-vare-pink hover:underline">Ask us directly.</Link></p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'How is eCommerce SEO different from regular SEO?',a:'eCommerce sites have structural problems general SEO never encounters. Faceted navigation generates thousands of near-duplicate indexable URLs from filter combinations — /collections/shoes?color=red&size=10 and every variant like it — that eat crawl budget without ranking for anything useful. Category taxonomies cannibalize each other when multiple collection pages target the same search intent. Product feeds need to stay clean in Merchant Center for Shopping visibility to hold. Out-of-stock products need careful handling so you don\'t discard months of ranking equity every time inventory changes. Generic SEO playbooks built around blog content ignore all of this — which is exactly why stores that look like they should be ranking often aren\'t.'},
              {q:'What happens to category rankings when products go out of stock?',a:'Deleting an out-of-stock product page deletes all the SEO equity it built along with it — backlinks, crawl history, and ranking signals reset to zero the moment the product comes back. The right call is keeping the page live with a back-in-stock notification and related in-stock product recommendations. If the product is permanently discontinued, redirect to the closest category page or replacement product to preserve whatever equity the page had. 404s are almost never correct on a page that has real ranking history. We handle out-of-stock strategy as part of every ecommerce seo service engagement, not as an afterthought when a product disappears.'},
              {q:'Do you handle Google Merchant Center and Shopping feeds?',a:'Yes — feed health is a core part of every SEO engagement we run, not an optional extra. We monitor for disapprovals continuously, fix GTIN and pricing mismatches before they accumulate, optimize product categories against Google\'s taxonomy so items surface in the right Shopping filters, and align on-page product schema with feed data so Google sees consistent information from both sources. A product that\'s disapproved in Merchant Center loses all Shopping visibility on that day — most stores discover it weeks later and have no idea how much revenue the gap cost them.'},
              {q:'How do you handle eCommerce sites with thousands of product pages?',a:'At scale, crawl budget management becomes the first priority — before any content work starts. We implement canonical tags on faceted navigation URL variants pointing back to the parent collection, noindex rules on filter combinations that should never rank, and crawl directives in robots.txt to keep parameter URLs out of the crawl queue entirely on platforms that support it. We also map category cannibalization before writing new copy — because content on a page Google already considers a duplicate of something else won\'t rank regardless of how good it is. Getting the technical layer right first is what makes content investment actually pay off on a large catalog.'},
              {q:'How long before eCommerce SEO shows revenue impact?',a:'Technical crawl fixes and Merchant Center disapproval resolution can show measurable impact within 4 to 8 weeks — these are removing active drag on existing rankings, not waiting for new content to build authority. Category-level content gains typically compound over 3 to 6 months. On stores with serious crawl budget or cannibalization problems, fixing the technical layer often produces ranking improvements before the first piece of new content publishes. The stores that see the fastest results are almost always the ones with the most fixable technical problems — which most stores have more of than they expect when the first crawl comes back.'},
              {q:'Does eCommerce SEO work alongside paid Shopping campaigns?',a:'Yes — and the two reinforce each other more than most store owners realize. Clean product schema and a well-structured category architecture improve both organic rankings and paid Shopping ad quality scores. A strong organic category page often reduces cost-per-click on paid ads targeting the same intent because the landing page quality signals are stronger. Our SEO and paid media teams coordinate directly when both engagements run together — so technical and content decisions serve both channels rather than being optimized for one in a way that inadvertently limits the other.'},
              {q:'Are you an eCommerce SEO agency based in Texas?',a:'Yes. VareWeb is an eCommerce SEO agency headquartered in Dallas, Texas, running campaigns for online stores across the state and throughout the USA. We\'ve delivered ecommerce seo agency texas work for DTC brands, fashion retailers, home goods stores, B2B wholesale catalogs, and seasonal businesses — across Shopify, WooCommerce, BigCommerce, and Magento. If you\'re looking for an eCommerce SEO company that publishes its case study data and has a verifiable track record on platforms you\'re actually using, start with a free store SEO audit.'},
              {q:'What should I look for when choosing an eCommerce SEO company?',a:'A credible eCommerce SEO company should show you organic revenue data from real stores — not just ranking improvements or traffic numbers. Traffic that doesn\'t convert is just a vanity metric. They should understand your specific platform\'s technical constraints — Shopify\'s URL structure and WooCommerce\'s taxonomy handling create different problems that need different solutions. They should have a documented approach to out-of-stock pages, seasonal catalogs, and Merchant Center feed health — not just on-page optimization and blog content. And they should report on organic revenue and conversion rate, not just impressions. Ask for case studies from stores with a similar catalog size and platform before you commit to anything.'},
              {q:'Which platforms do your seo services for ecommerce websites cover?',a:'Our seo services for ecommerce websites cover Shopify, WooCommerce, BigCommerce, and Magento — each with platform-specific technical strategy rather than a generic approach pasted across all four. Shopify\'s /collections/ URL structure creates specific canonical and faceted navigation challenges that differ from WooCommerce\'s taxonomy and attribute pages. BigCommerce requires a different crawl strategy for headless implementations. Magento\'s layered navigation is one of the most aggressive crawl budget consumers we encounter on large catalogs, and fixing it correctly requires hands-on Magento technical knowledge — not a checkbox in a crawler report.'},
              {q:'How do you track and report ROI from an eCommerce SEO service?',a:'Every ecommerce seo service engagement at VareWeb ties reporting directly to revenue, not just search positions. We connect GA4 and Google Search Console to a monthly report showing organic revenue by category, average order value from organic sessions, organic conversion rate alongside paid, and which category and product pages drove the most revenue movement month-over-month. Merchant Center feed health and Shopping visibility are tracked separately. The goal is that you can see exactly which SEO actions produced revenue impact and which didn\'t — which means we can\'t hide behind a positive impressions chart when a category isn\'t actually converting.'},
            ].map((faq,i) => (
              <div key={i} className="es-fade">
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

      {/* ─── CTA ─── */}
      <section className="py-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Ranking</span></span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What&apos;s Actually{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Costing You Organic Revenue</span></h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">Get a free eCommerce store SEO audit from a Texas-based eCommerce SEO agency that will show you exactly which category pages, crawl issues, and feed problems are holding your organic revenue back — with specific fixes, not a generic recommendations report.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Store SEO Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Audit','Platform-Specific Strategy','No Long-Term Lock-In'].map((t,i) => (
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
