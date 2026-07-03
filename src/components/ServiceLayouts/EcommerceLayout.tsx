'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, ShoppingCart, Zap, Layers, Package, Truck, Star, Heart, Minus, Plus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const mockProducts = [
  { id: 0, name: 'Minimal Desk Lamp', price: 79, rating: 4.8, reviews: 124,
    variants: [
      { dot: 'bg-amber-400', gradient: 'from-amber-400 to-orange-500', label: 'Warm Gold' },
      { dot: 'bg-gray-700', gradient: 'from-gray-600 to-gray-800', label: 'Matte Black' },
      { dot: 'bg-white border border-gray-300 dark:border-white/20', gradient: 'from-gray-100 to-gray-300', label: 'Cloud White' },
    ]},
  { id: 1, name: 'Ceramic Pour-Over Set', price: 45, rating: 4.9, reviews: 89,
    variants: [
      { dot: 'bg-white border border-gray-300 dark:border-white/20', gradient: 'from-stone-200 to-stone-400', label: 'Natural' },
      { dot: 'bg-stone-500', gradient: 'from-stone-500 to-stone-700', label: 'Charcoal' },
      { dot: 'bg-emerald-500', gradient: 'from-emerald-400 to-teal-500', label: 'Forest' },
    ]},
  { id: 2, name: 'Wool Travel Blanket', price: 120, rating: 4.7, reviews: 203,
    variants: [
      { dot: 'bg-blue-400', gradient: 'from-blue-400 to-indigo-500', label: 'Ocean' },
      { dot: 'bg-rose-300', gradient: 'from-rose-300 to-pink-500', label: 'Blush' },
      { dot: 'bg-gray-500', gradient: 'from-gray-400 to-gray-600', label: 'Slate' },
    ]},
];

function HeroStoreMockup() {
  const [activeProduct, setActiveProduct] = useState(0);
  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [schemaVisible, setSchemaVisible] = useState(false);

  const p = mockProducts[activeProduct];

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  useEffect(() => {
    setQty(1); setSelectedColor(0); setWishlisted(false); setAddedToCart(false);
    setSchemaVisible(false);
    const t = setTimeout(() => setSchemaVisible(true), 800);
    return () => clearTimeout(t);
  }, [activeProduct]);

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
      {/* Browser bar */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
        <span className="text-xs text-black/55 dark:text-white/50 ml-2 flex-1">yourstore.com/products/{p.name.toLowerCase().replace(/\s+/g, '-')}</span>
      </div>

      <div className="p-5">
        {/* Product image area */}
        <div className={`rounded-xl bg-gradient-to-br ${p.variants[selectedColor].gradient} h-[140px] flex items-center justify-center mb-4 transition-all duration-500 relative overflow-hidden`}>
          <Package className="w-12 h-12 text-white/60" />
          <button onClick={() => setWishlisted(!wishlisted)} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-all">
            <Heart className={`w-4 h-4 transition-all ${wishlisted ? 'text-red-500 fill-red-500 scale-110' : 'text-white'}`} />
          </button>
        </div>

        {/* Thumbnail selector */}
        <div className="flex gap-2 mb-4">
          {mockProducts.map((prod, i) => (
            <button key={i} onClick={() => setActiveProduct(i)} className={`flex-1 h-[38px] rounded-lg bg-gradient-to-br ${prod.variants[0].gradient} transition-all duration-300 ${activeProduct === i ? 'ring-2 ring-vare-purple ring-offset-2 ring-offset-gray-50 dark:ring-offset-[#0d1225] scale-105' : 'opacity-40 hover:opacity-70'}`}>
              <Package className="w-4 h-4 text-white/50 mx-auto" />
            </button>
          ))}
        </div>

        {/* Product info */}
        <div className="flex items-start justify-between mb-1">
          <h3 className="text-black dark:text-white font-bold text-base">{p.name}</h3>
          <span className="text-vare-purple font-black text-base">${p.price}</span>
        </div>
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-0.5">{Array.from({length: 5}).map((_,i) => <Star key={i} className={`w-3 h-3 ${i < Math.floor(p.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300 dark:text-white/10'}`} />)}</div>
          <span className="text-xs text-black/55 dark:text-white/50">{p.rating} ({p.reviews} reviews)</span>
        </div>

        {/* Color selector */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex gap-1.5">
            {p.variants.map((v, i) => (
              <button key={i} onClick={() => setSelectedColor(i)} className={`w-5 h-5 rounded-full ${v.dot} transition-all ${selectedColor === i ? 'ring-2 ring-vare-purple ring-offset-1 ring-offset-gray-50 dark:ring-offset-[#0d1225] scale-110' : 'hover:scale-110'}`} />
            ))}
          </div>
          <span className="text-[10px] text-black/60 dark:text-white/55 font-medium">{p.variants[selectedColor].label}</span>
        </div>

        {/* Qty + Add to cart */}
        <div className="flex gap-2 mb-4">
          <div className="flex items-center border border-gray-200 dark:border-white/[0.06] rounded-lg">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-2 py-1.5 text-black/60 dark:text-white/55 hover:text-black dark:hover:text-white transition-colors"><Minus className="w-3 h-3" /></button>
            <span className="px-2 text-xs font-bold text-black dark:text-white min-w-[24px] text-center">{qty}</span>
            <button onClick={() => setQty(Math.min(10, qty + 1))} className="px-2 py-1.5 text-black/60 dark:text-white/55 hover:text-black dark:hover:text-white transition-colors"><Plus className="w-3 h-3" /></button>
          </div>
          <button onClick={handleAddToCart} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 ${addedToCart ? 'bg-emerald-500 text-white' : 'bg-vare-purple text-white hover:bg-vare-purple-light'}`}>
            {addedToCart ? <><CheckCircle className="w-3.5 h-3.5" /> Added!</> : <><ShoppingCart className="w-3.5 h-3.5" /> Add to Cart — ${(p.price * qty).toFixed(0)}</>}
          </button>
        </div>

        {/* Live schema badges */}
        <div className={`flex flex-wrap gap-1.5 transition-all duration-700 ${schemaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
          {['Product Schema ✓','Offer Schema ✓','Review Schema ✓','Core Web Vitals ✓'].map(t => (
            <span key={t} className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] text-emerald-600 dark:text-emerald-400 font-bold">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const cartItems = [
  { name: 'Wireless Headphones', price: 89.99, speed: '4.1s', afterSpeed: '0.9s' },
  { name: 'Organic Face Serum', price: 34.00, speed: '3.8s', afterSpeed: '1.1s' },
  { name: 'Trail Running Shoes', price: 129.95, speed: '5.2s', afterSpeed: '0.8s' },
];

export default function EcommerceLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Interactive product optimizer state
  const [optimizedItems, setOptimizedItems] = useState<boolean[]>([false, false, false]);
  const [optimizing, setOptimizing] = useState<number | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.ec-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  const optimizeProduct = (idx: number) => {
    if (optimizing !== null || optimizedItems[idx]) return;
    setOptimizing(idx);
    setTimeout(() => {
      setOptimizedItems(prev => { const n = [...prev]; n[idx] = true; return n; });
      setOptimizing(null);
    }, 1500);
  };

  const resetAll = () => { setOptimizedItems([false, false, false]); setOptimizing(null); };
  const allDone = optimizedItems.every(Boolean);

  return (
    <div ref={sectionRef} className="bg-white dark:bg-[#0a0e1a]">

      {/* ─── Hero ─── */}
      <section className="relative pt-40 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]" />
        <div className="absolute top-1/4 left-1/6 w-[600px] h-[600px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.05] rounded-full blur-[150px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="ec-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">eCommerce Web Development</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">Dallas, TX</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">2026</span>
                </span>
              </div>
              <h1 className="ec-fade text-[clamp(2.2rem,5vw,4rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                eCommerce Web Development Services Built to<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Sell, Rank, and Get Cited by AI</span>
              </h1>
              <p className="ec-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[520px]">
                VareWeb delivers custom eCommerce web design and development for brands across Texas and the USA — fast, structured online stores that convert on Google, surface in AI Overviews, and get cited by the generative tools now shaping how people discover and shop.
              </p>
              <div className="ec-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Store Consultation</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">See Our Work</Link>
              </div>
              <div className="ec-fade flex items-end gap-12">
                {[{v:'130+',l:'Stores built & launched'},{v:'<1.5s',l:'Avg. page load time'},{v:'+165%',l:'Avg. conversion lift'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            {/* Interactive Product Page Mockup */}
            <div className="ec-fade lg:block">
              <HeroStoreMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Platform bar */}
      <section className="py-5 sm:py-6 border-y border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 sm:justify-between">
          <span className="text-xs font-bold text-black/75 dark:text-white/75 uppercase tracking-[0.15em] flex-shrink-0">Built &amp; Optimized For</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['Shopify','WordPress','WooCommerce','Shopify Plus','Headless Commerce'].map(p => (
              <span key={p} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Product Page Optimizer ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ec-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              See What Our eCommerce Web Developers{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Fix on Every Product Page</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 mt-4 max-w-xl mx-auto">Most stores launch with broken schema, slow load times, and zero AI readiness. Click each product below to see exactly what we fix on every page — before your store ever goes live.</p>
          </div>
          <div className="ec-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
              <div className="flex items-center gap-3"><Package className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">Product Page Optimizer</span></div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-black/55 dark:text-white/50">{optimizedItems.filter(Boolean).length}/3 optimized</span>
                {allDone && <button onClick={resetAll} className="px-4 py-1.5 rounded-full text-[10px] font-bold bg-gray-200 dark:bg-white/[0.06] text-black/50 dark:text-white/30 hover:bg-gray-300 dark:hover:bg-white/10 transition-all">Reset</button>}
              </div>
            </div>
            <div className="p-6 space-y-4">
              {cartItems.map((item, i) => (
                <div key={i} onClick={() => optimizeProduct(i)} className={`rounded-xl border p-5 transition-all duration-700 cursor-pointer ${optimizedItems[i] ? 'border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-500/10' : optimizing === i ? 'border-vare-purple/30 bg-vare-purple/5' : 'border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] hover:border-vare-purple/20'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${optimizedItems[i] ? 'bg-emerald-500/10' : 'bg-gray-100 dark:bg-white/[0.04]'}`}>
                        {optimizing === i ? <div className="w-5 h-5 rounded-full border-2 border-vare-purple border-t-transparent animate-spin" /> : optimizedItems[i] ? <CheckCircle className="w-5 h-5 text-emerald-500" /> : <ShoppingCart className="w-5 h-5 text-black/25 dark:text-white/20" />}
                      </div>
                      <div>
                        <p className="text-black dark:text-white text-sm font-bold">{item.name}</p>
                        <p className="text-black/30 dark:text-white/20 text-[11px]">${item.price.toFixed(2)}</p>
                      </div>
                    </div>
                    {!optimizedItems[i] && optimizing !== i && <span className="text-[10px] text-vare-purple font-bold px-3 py-1 rounded-full border border-vare-purple/20">Click to optimize</span>}
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      {l:'Schema',before:'Missing',after:'100% Coverage'},
                      {l:'Load Time',before:item.speed,after:item.afterSpeed},
                      {l:'AI Ready',before:'No',after:'Yes ✓'},
                    ].map((m,j) => (
                      <div key={j} className="rounded-lg bg-gray-50 dark:bg-white/[0.02] border border-gray-100 dark:border-white/[0.04] p-2.5 text-center">
                        <p className="text-[8px] text-black/25 dark:text-white/15 uppercase tracking-wider mb-1">{m.l}</p>
                        <p className={`text-[11px] font-bold transition-all duration-500 ${optimizedItems[i] ? 'text-emerald-500' : 'text-red-400'}`}>
                          {optimizedItems[i] ? m.after : m.before}
                        </p>
                      </div>
                    ))}
                  </div>
                  {optimizedItems[i] && (
                    <div className="mt-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center">
                      <span className="text-emerald-500 text-xs font-bold">Optimized ✓</span>
                    </div>
                  )}
                </div>
              ))}
              {allDone && (
                <div className="mt-4 p-5 rounded-xl bg-gradient-to-r from-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/10 dark:to-vare-pink/10 border border-vare-purple/15 text-center">
                  <p className="text-black dark:text-white font-bold text-sm mb-1">All 3 products optimized</p>
                  <p className="text-black/60 dark:text-white/55 text-xs mb-4">Schema coverage 100% · Avg. load 1.0s · AI-ready across catalog</p>
                  <Link href="/contact" className="inline-flex px-6 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-xs font-bold rounded-full hover:shadow-lg transition-all">Get This for Your Store — Free Consultation</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Our Approach ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="ec-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Your eCommerce Store Now Has to Win <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Three Discovery Channels at Once</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">In 2026, a competitive store needs to rank and convert across three distinct channels simultaneously: traditional search (SEO), AI-generated answers and overviews (AEO), and generative AI shopping assistants that cite sources directly (GEO). Our ecommerce web development agency builds your store to win all three from day one.</p>
              </div>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-4">Most ecommerce website development companies still work off a 2018 blueprint: fast theme, decent product photos, working checkout. That&apos;s a baseline — not a competitive advantage. A growing share of product discovery now starts inside ChatGPT, Perplexity, or Google&apos;s AI Overviews, and those systems decide what to cite based on structured data signals most store builds never implement correctly.</p>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75]">We build the storefront and the underlying data layer as one unified system: clean, fast code for speed and conversion, plus the structured product data, schema markup, and content architecture that makes your store legible to both a shopper and an AI system answering a shopper&apos;s question.</p>
            </div>
            <div className="ec-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">Typical Agency Store Build</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">VareWeb 2026 Store Build</span></div>
                </div>
                {[
                  ['Built for organic search only','Built for SEO, AEO, and GEO simultaneously'],
                  ['Theme-default product markup','Full Product & Offer schema from day one'],
                  ['No structured FAQ or comparison data','Structured FAQ & comparison content built in'],
                  ['SEO retrofitted after launch','Search & AI visibility built in, not bolted on'],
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

      {/* ─── Shopify or WordPress? ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ec-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Platform Selection</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Shopify or WordPress? The Right Platform <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Depends on How You Sell</span></h2>
          </div>
          <div className="ec-fade rounded-xl border-l-2 border-vare-purple/30 bg-gray-50 dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">There&apos;s no universal right answer — and any ecommerce web development agency that pushes one platform regardless of your business is selling, not advising. Shopify is generally the better fit for product-first retail that needs speed and low maintenance. WordPress with WooCommerce is generally better when content depth, custom logic, or SEO flexibility are central to how you grow.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {name:'Shopify',sub:'Best for fast-moving, product-first retail',strengths:['Best-in-class checkout conversion and UX','Minimal ongoing maintenance burden','Massive app ecosystem for fast extension','Built-in scalability for traffic spikes'],tradeoffs:['Less flexible for highly custom store logic','Monthly platform fees plus app costs','Content and blogging capabilities are secondary'],best:'fashion, beauty, consumer goods, DTC brands scaling fast'},
              {name:'WordPress + WooCommerce',sub:'Best for content-driven or highly custom stores',strengths:['Total control over design & functionality','Best-in-class for combining blog and store','No platform transaction fees','Deep customization via open-source ecosystem'],tradeoffs:['Requires more technical maintenance','Performance depends on hosting & setup quality','Plugin conflicts need careful management'],best:'content-heavy brands, B2B, niche catalogs, SEO-driven growth'},
            ].map((p,i) => (
              <div key={i} className="ec-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-r from-gray-100/50 to-transparent dark:from-white/[0.02]">
                  <h3 className="text-black dark:text-white font-black text-lg">{p.name}</h3>
                  <p className="text-black/60 dark:text-white/55 text-[13px] mt-1">{p.sub}</p>
                </div>
                <div className="p-6">
                  <p className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3">Strengths</p>
                  <ul className="space-y-2 mb-6">{p.strengths.map((s,j) => <li key={j} className="flex items-start gap-2 text-[13px] text-black/65 dark:text-white/55"><span className="mt-1 text-vare-purple">→</span>{s}</li>)}</ul>
                  <p className="text-black/30 dark:text-white/20 text-[10px] font-bold uppercase tracking-[0.15em] mb-3">Tradeoffs</p>
                  <ul className="space-y-2 mb-6">{p.tradeoffs.map((t,j) => <li key={j} className="flex items-start gap-2 text-[13px] text-black/60 dark:text-white/55"><span className="mt-1 text-black/20 dark:text-white/15">→</span>{t}</li>)}</ul>
                  <div className="pt-4 border-t border-gray-100 dark:border-white/[0.04]"><p className="text-xs text-black/70 dark:text-white/60">Best for: <strong className="text-black dark:text-white">{p.best}</strong></p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AEO & GEO for eCommerce ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="ec-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">AEO &amp; GEO for eCommerce</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">In 2026, Your Product Pages <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Compete to Be Cited — Not Just Ranked</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">AEO (Answer Engine Optimization) is structuring content so AI systems can extract a direct answer from it. GEO (Generative Engine Optimization) is structuring content so tools like ChatGPT, Perplexity, and Google&apos;s AI Overviews cite your store as a source. For eCommerce, both rest on the same foundation: accurate structured data and genuinely useful, well-organized content that AI systems can parse and trust.</p>
              </div>
              <div className="space-y-5">
                {[
                  {code:'SCH',t:'Product & Offer Schema',d:'Structured data marking up price, availability, and reviews so both search engines and AI answer systems can parse your catalog accurately and surface it in rich results.'},
                  {code:'FAQ',t:'Structured FAQ Content',d:'Direct, extractable Q&A content on product and category pages — the format AI answer engines pull from most reliably when shoppers ask specific buying questions.'},
                  {code:'CMP',t:'Comparison & Buying-Guide Pages',d:'Genuinely useful comparison content that helps shoppers decide. AI shopping assistants frequently cite sources that educate, not just sources that sell.'},
                  {code:'TXT',t:'llms.txt & Crawler Access',d:'Clear technical signals for AI crawlers — what they\'re allowed to access, how your content is structured, and which pages carry authoritative product data.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/60 dark:text-white/55 text-[13px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="ec-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <p className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest mb-5">Store AI-Readiness Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Product schema coverage',v:'100%',c:'text-emerald-500'},
                    {l:'FAQ schema implemented',v:'Yes •',c:'text-emerald-500'},
                    {l:'Core Web Vitals',v:'All green ✓',c:'text-emerald-500'},
                    {l:'AI crawler access configured',v:'Verified ✓',c:'text-emerald-500'},
                    {l:'Structured comparison content',v:'Live ✓',c:'text-vare-purple'},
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
          <div className="ec-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">What a Complete Custom eCommerce Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Development Project Covers</span></h2>
          </div>
          <div className="ec-fade rounded-xl border-l-2 border-vare-purple/30 bg-gray-50 dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">Every engagement covers the full stack: ecommerce web design, platform development, checkout and payment setup, performance tuning, and the structured content layer that makes your store visible to both search engines and AI systems — delivered as a single integrated build, not patched together after launch.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'UX',t:'Store UX & Visual Design',d:'Custom ecommerce web design built around your brand identity and your customer\'s actual path to purchase — not a generic theme with your logo swapped in.'},
              {code:'DEV',t:'Theme & Custom Development',d:'Clean, performant Shopify or WordPress/WooCommerce development, with custom functionality built where platform defaults fall short of your business requirements.'},
              {code:'CHK',t:'Checkout & Conversion Optimization',d:'Checkout flows engineered to minimize abandonment, with payment gateway, shipping, and tax configuration handled correctly from day one — not fixed post-launch.'},
              {code:'PRF',t:'Performance & Core Web Vitals',d:'Image optimization, lazy loading, and lean code that keeps load times fast as your catalog and traffic grow. We benchmark Core Web Vitals throughout the build, not just at delivery.'},
              {code:'AEO',t:'AEO/GEO Content Architecture',d:'Schema markup, structured FAQs, and comparison content built into the store from launch — the visibility layer that most ecommerce development services still treat as an optional add-on.'},
              {code:'MIG',t:'Migration & Platform Switching',d:'Complete data, content, and SEO migration for stores switching platforms, with redirect mapping that protects your existing organic rankings through the transition.'},
            ].map((c,i) => (
              <div key={i} className="ec-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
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
          <div className="ec-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Catalog</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">eCommerce Development Services <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Scoped to Your Business Model</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">A 50-product DTC brand and a multi-category B2B wholesale catalog need fundamentally different store architecture, logic, and content strategy. We scope every ecommerce website development project around how you actually sell — not around a one-size-fits-all template.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {tag:'DTC & Retail',t:'Direct-to-Consumer Brands',d:'Fast, conversion-optimized storefronts for brands scaling through paid and organic channels — built so every dollar in traffic has somewhere to land that actually converts.',bullets:['Shopify-first build & theme development','Subscription & loyalty integration','Influencer & UGC content modules','Conversion-rate-optimized checkout'],stat:'+165%',statl:'avg. conversion lift'},
              {tag:'Content + Commerce',t:'Editorial & Niche Catalogs',d:'Stores where content depth and product expertise matter as much as the cart — a natural fit for WordPress/WooCommerce, where content and commerce live inside a single coherent system.',bullets:['WordPress + WooCommerce build','Blog-to-product content integration','Buying-guide & comparison content','Custom taxonomy & filtering'],stat:'+90%',statl:'avg. organic traffic lift'},
              {tag:'B2B & Wholesale',t:'B2B & Wholesale Catalogs',d:'Custom pricing tiers, account-based access, and bulk ordering logic that most off-the-shelf themes — and most ecommerce web developers — don\'t build correctly by default.',bullets:['Tiered & account-based pricing','Bulk order & quote request flows','B2B-specific checkout logic','ERP & inventory system integration'],stat:'+120%',statl:'avg. wholesale order volume'},
              {tag:'Enterprise',t:'High-Volume & Multi-Brand',d:'Large catalogs and multi-brand operations require headless or enterprise-tier architecture — not a scaled-up theme. We build for the infrastructure your catalog actually demands at volume.',bullets:['Shopify Plus & headless builds','Multi-storefront architecture','Enterprise schema & product feed management','Custom API & third-party integration layer'],stat:'99.9%',statl:'avg. uptime at scale'},
            ].map((c,i) => (
              <div key={i} className="ec-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em]">{c.tag}</span>
                  <span className="text-vare-purple text-lg font-black">{c.stat} <span className="text-black/55 dark:text-white/50 text-xs font-normal">{c.statl}</span></span>
                </div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6] mb-5">{c.d}</p>
                <ul className="space-y-2 flex-1">{c.bullets.map((b,j) => <li key={j} className="flex items-start gap-2 text-xs text-black/70 dark:text-white/60"><span className="mt-1 text-black/20 dark:text-white/15">→</span>{b}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Process + Stats ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ec-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">How Our eCommerce Development Process <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Works, Start to Finish</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Strategy',t:'Platform & Strategy Scoping',d:'We assess your catalog size, content requirements, and growth targets to recommend Shopify or WordPress/WooCommerce — not whichever platform we happen to prefer. You get a recommendation grounded in your actual business.'},
              {n:'02 / Design',t:'UX & Visual Design',d:'Wireframes and high-fidelity designs for every key template — product, category, cart, checkout — reviewed and refined with your input before a single line of development code is written.'},
              {n:'03 / Build',t:'Development & Content Architecture',d:'Theme and custom development alongside schema, structured FAQ, and comparison content — built together from the start. Search and AI visibility are part of the build, not retrofitted later.'},
              {n:'04 / Launch',t:'QA, Launch & Optimization',d:'Cross-device QA, migration and redirect handling, and post-launch monitoring of performance, Core Web Vitals, search rankings, and AI visibility — with a 30-day launch support window included.'},
            ].map((s,i) => (
              <div key={i} className="ec-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{s.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'130+',l:'Stores Built & Launched'},{v:'<1.5s',l:'Avg. Page Load Time'},{v:'+165%',l:'Avg. Conversion Lift'},{v:'4.9/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="ec-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/55 dark:text-white/50 text-xs mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ec-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Stores. Real Revenue. <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Across Shopify and WooCommerce.</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Work from our ecommerce web design services team across fashion, home goods, and B2B clients — built on both Shopify and WordPress/WooCommerce. All numbers are post-launch, measured against verified pre-launch baselines.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {tag:'DTC Fashion · Shopify',client:'GlobalTech Retail',s1:'+210%',s1l:'Online Revenue',s2:'1.1s',s2l:'Avg. Load Time',q:'"The new store finally loads as fast as it converts."',qa:'GlobalTech Retail Inc.'},
              {tag:'Home Goods · WooCommerce',client:'Egyptian Bedding Store',s1:'+140%',s1l:'Organic Revenue',s2:'+96',s2l:'Page 1 Keywords',q:'"Our buying guides now show up in AI answers, not just Google."',qa:'Egyptian Bedding Store'},
              {tag:'Outerwear · Shopify',client:'JacketsHive',s1:'+95%',s1l:'Peak Season Revenue',s2:'4.8/5',s2l:'Customer Rating',q:'"Checkout abandonment dropped the moment the new flow went live."',qa:'JacketsHive'},
            ].map((cs,i) => (
              <div key={i} className="ec-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-br from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent">
                  <div className="grid grid-cols-3 gap-2">{[1,2,3].map(n => <div key={n} className="aspect-[4/3] rounded-lg bg-gray-200 dark:bg-white/[0.04] border border-gray-300 dark:border-white/[0.06]" />)}</div>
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
                    <p className="text-black/55 dark:text-white/45 text-xs mt-2">— {cs.qa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center"><Link href="/portfolio" className="inline-flex px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">View All Case Studies</Link></div>
        </div>
      </section>

      {/* ─── Connected to Growth ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="ec-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Connected to Growth</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">A Great Store Still Needs <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Traffic. We Build Both.</span></h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-8">A store built for search and AI visibility performs best when the marketing around it is built with the same intent. Our ecommerce web developers coordinate directly with VareWeb&apos;s SEO, paid media, and social teams — so your store and your traffic strategy are designed as a single connected system from day one, not handed off as two separate projects.</p>
              <div className="space-y-3">
                {['Built-in technical SEO foundation from day one','Landing pages structured and ready for paid traffic','Coordinated directly with our SEO & paid social teams','Shared analytics across every acquisition channel'].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/65 dark:text-white/55 text-sm">{item}</span></div>
                ))}
              </div>
            </div>
            <div className="ec-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Core Web Vitals',v:'All green ✓',c:'text-emerald-500'},
                    {l:'Product schema coverage',v:'100%',c:'text-emerald-500'},
                    {l:'AI citation readiness',v:'Ready ✓',c:'text-emerald-500'},
                    {l:'Mobile conversion rate',v:'Optimized ✓',c:'text-emerald-500'},
                    {l:'Launch support window',v:'30 days',c:'text-vare-purple'},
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">eCommerce Development <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-3 text-sm">Answers to the questions brands across Texas and the USA ask us most before getting started. If yours isn&apos;t here, <Link href="/contact" className="text-vare-pink hover:underline">reach out directly</Link>.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'Should I build my store on Shopify or WordPress?',a:'Shopify is typically the right call if you\'re primarily selling physical products and want minimal maintenance with fast scalability. WordPress with WooCommerce tends to be the better fit when content, blogging, or deeply custom store logic are central to how your business grows. After learning your catalog size, content needs, and growth targets, we give you a specific platform recommendation — not a generic one-size-fits-all answer.'},
              {q:'What is AEO and GEO, and why does my online store need it in 2026?',a:'AEO — Answer Engine Optimization — is the practice of structuring content so AI systems can extract and surface direct answers from it. GEO — Generative Engine Optimization — is the practice of structuring content so generative AI tools like ChatGPT, Perplexity, and Google\'s AI Overviews cite your store as a source. As product discovery increasingly starts inside AI tools rather than traditional search results, stores without this structure become invisible to a growing share of purchase-ready shoppers. We build both into every store from day one.'},
              {q:'Can you migrate our existing store to a new platform?',a:'Yes — we handle complete product data, customer records, and content migrations between platforms, including moves from Magento, BigCommerce, Wix, and Squarespace to both Shopify and WooCommerce. Every migration includes full redirect mapping to protect your existing search rankings through the transition. No traffic left behind.'},
              {q:'How long does a typical eCommerce web development project take?',a:'Most builds take 6 to 10 weeks from strategy kickoff to launch, depending on catalog size and the scope of custom functionality required. Complex B2B builds or headless commerce projects can run longer. After scoping your project, you\'ll receive a specific, phased timeline — not a vague estimate that shifts every week.'},
              {q:'Will the store stay fast even with a large product catalog?',a:'Yes — performance is built into the development process from the start, not addressed as an afterthought. Image optimization, lazy loading, clean code architecture, and efficient database queries keep load times under control regardless of catalog depth. We benchmark Core Web Vitals throughout the build, not just at launch, so there are no performance surprises after go-live.'},
              {q:'Do you provide support and maintenance after the store launches?',a:'Yes. Every eCommerce build includes a 30-day post-launch support window covering bug fixes, performance monitoring, and any issues that surface during the initial traffic ramp. Ongoing maintenance packages — covering app or plugin updates, feature development, and performance monitoring — are available for stores that need continued hands-on support beyond that window.'},
              {q:'How much does eCommerce web development cost?',a:'Cost depends on platform choice, catalog size, design complexity, and the scope of custom functionality required. A custom Shopify or WooCommerce store typically starts from $5,000 for a focused DTC build and scales up for B2B, enterprise, or headless commerce projects. VareWeb provides a detailed, itemized quote after scoping your project — no ballpark ranges, no hidden line items that appear later. You know the full cost before any work begins.'},
              {q:'Do you work with businesses in Texas and across the USA?',a:'Yes. VareWeb is based in Dallas, Texas, and works with eCommerce businesses across the country — including clients in Houston, Austin, San Antonio, New York, Los Angeles, Chicago, and beyond. All project management runs remotely with structured weekly check-ins and async communication, so your location is never a constraint. If you\'re in the DFW area and prefer in-person kickoffs, that\'s available too.'},
              {q:'How do I choose the right eCommerce web development agency?',a:'The right agency should be able to show you real, measurable results across multiple platform builds — traffic growth, conversion rate improvement, Core Web Vitals scores — not just polished screenshots. They should give you a specific platform recommendation based on your business, not push one platform for every client regardless of fit. And in 2026, they should be able to explain clearly how they build for search and AI visibility, not just visual design. If an agency can\'t point to post-launch data on their case studies, ask why.'},
              {q:'Can you redesign an existing store without a full rebuild?',a:'Yes — and we check whether a rebuild is actually necessary before recommending one. If your existing platform and architecture are sound, we can redesign the front-end, restructure the UX, improve performance, add structured schema, and build out the AEO content layer without a full migration. A targeted redesign often delivers better ROI than starting from scratch, and we\'ll tell you honestly which approach fits your situation after reviewing what you have.'},
            ].map((faq,i) => (
              <div key={i} className="ec-fade">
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
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Building</span></span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">Ready to Build an eCommerce Store That <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Actually Ranks and Converts?</span></h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">Talk to our ecommerce web development team. We&apos;ll assess your catalog, recommend the right platform, and show you exactly what a 2026-ready store build looks like for your business — no pressure, no jargon.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Store Consultation</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Platform Assessment','Transparent Timeline','No Long-Term Lock-In'].map((t,i) => (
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
