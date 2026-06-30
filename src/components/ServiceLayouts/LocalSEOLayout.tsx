'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, MapPin, ArrowUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const rankFactors = [
  { id: 'gbp', label: 'Complete Google Business Profile', boost: 3, detail: 'Categories, hours, services tab filled' },
  { id: 'citations', label: 'Fix NAP citation inconsistencies', boost: 2, detail: '47 directories corrected' },
  { id: 'reviews', label: 'Build consistent review velocity', boost: 1, detail: '+15 reviews / month' },
  { id: 'photos', label: 'Add geotagged photos weekly', boost: 1, detail: 'Fresh signals to Google' },
];

function MapPackClimbSimulator() {
  const [fixed, setFixed] = useState<string[]>([]);
  const [active, setActive] = useState<string | null>(null);

  const startRank = 8;
  const currentRank = Math.max(1, startRank - fixed.reduce((sum, id) => sum + (rankFactors.find(f => f.id === id)?.boost || 0), 0));
  const allFixed = fixed.length === rankFactors.length;

  const fix = (id: string) => {
    if (fixed.includes(id) || active) return;
    setActive(id);
    setTimeout(() => { setFixed(prev => [...prev, id]); setActive(null); }, 800);
  };
  const resetAll = () => { setFixed([]); setActive(null); };

  const competitors = ['Competitor A', 'Competitor B', 'Competitor C', 'Competitor D', 'Competitor E', 'Competitor F', 'Competitor G'];
  const listSlots = Array.from({ length: 8 }, (_, i) => i + 1).map(pos => {
    if (pos === currentRank) return { name: 'Your Business', you: true };
    const compIdx = pos < currentRank ? pos - 1 : pos - 2;
    return { name: competitors[compIdx] ?? `Business ${pos}`, you: false };
  });

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">Map Pack Climb Simulator</span></div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-black/30 dark:text-white/20">{fixed.length}/{rankFactors.length} fixed</span>
          {fixed.length > 0 && <button onClick={resetAll} className="text-[10px] text-vare-purple font-bold hover:underline">Reset</button>}
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Ranking factors to fix */}
        <div className="p-6 space-y-2.5 border-r border-gray-200 dark:border-white/[0.06]">
          <p className="text-[9px] text-black/30 dark:text-white/20 uppercase tracking-widest mb-3">Click to fix ranking factors</p>
          {rankFactors.map((f) => {
            const isFixed = fixed.includes(f.id);
            const isActive = active === f.id;
            return (
              <button key={f.id} onClick={() => fix(f.id)} disabled={isFixed || active !== null} className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-300 text-left ${isFixed ? 'border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/10' : isActive ? 'border-vare-purple/30 bg-vare-purple/5' : 'border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] hover:border-vare-purple/20 cursor-pointer'}`}>
                <div>
                  <p className={`text-[12px] font-bold ${isFixed ? 'text-emerald-600 dark:text-emerald-400' : 'text-black dark:text-white'}`}>{f.label}</p>
                  <p className="text-[9px] text-black/25 dark:text-white/15">{f.detail}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0 ml-3">
                  {isActive ? <div className="w-4 h-4 rounded-full border-2 border-vare-purple border-t-transparent animate-spin" /> : isFixed ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <span className="text-[10px] text-vare-purple font-bold flex items-center gap-0.5"><ArrowUp className="w-3 h-3" />{f.boost}</span>}
                </div>
              </button>
            );
          })}
          {allFixed && (
            <div className="mt-3 p-4 rounded-xl bg-gradient-to-r from-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/10 dark:to-vare-pink/10 border border-vare-purple/15 text-center">
              <p className="text-black dark:text-white font-bold text-xs mb-1">From #{startRank} to #1 in the map pack</p>
              <Link href="/contact" className="inline-flex mt-2 px-5 py-2 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-[10px] font-bold rounded-full hover:shadow-lg transition-all">Get This for Your Business</Link>
            </div>
          )}
        </div>
        {/* Live map pack preview */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[9px] text-black/30 dark:text-white/20 uppercase tracking-widest">Live map pack — &ldquo;near me&rdquo;</p>
            <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">#{currentRank}</span>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-3 space-y-1.5 max-h-[300px] overflow-hidden">
            {listSlots.map((slot, i) => (
              <div key={i} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-500 ${slot.you ? 'bg-vare-purple/10 border border-vare-purple/20' : 'bg-gray-50 dark:bg-white/[0.02]'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0 ${slot.you ? 'bg-vare-purple text-white' : 'bg-gray-200 dark:bg-white/[0.06] text-black/40 dark:text-white/30'}`}>{i + 1}</span>
                <span className={`text-[12px] truncate ${slot.you ? 'text-vare-purple font-bold' : 'text-black/50 dark:text-white/40'}`}>{slot.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LocalSEOLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.ls-fade').forEach((el) => {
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
              <div className="ls-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">Local SEO</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/40 dark:text-white/40">2026</span>
                </span>
              </div>
              <h1 className="ls-fade text-[clamp(2.2rem,5vw,4rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Get Found by Customers<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Standing Right Outside Your Door</span>
              </h1>
              <p className="ls-fade text-black/60 dark:text-white/45 text-[16px] leading-[1.75] mb-10 max-w-[520px]">
                Local SEO built around Google Business Profile optimization, consistent citations, and map-pack visibility — for single-location businesses and multi-location operations alike, in any industry.
              </p>
              <div className="ls-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Local SEO Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">See Case Studies</Link>
              </div>
              <div className="ls-fade flex flex-wrap items-end gap-8 sm:gap-12">
                {[{v:'240%',l:'Avg. map-pack impression growth'},{v:'90+',l:'Local businesses ranked'},{v:'+95%',l:'Avg. "near me" visibility lift'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            {/* Local Pack Mockup */}
            <div className="ls-fade hidden lg:block">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
                <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
                  <span className="text-[11px] text-black/30 dark:text-white/25 ml-2">Local Pack — &ldquo;near me&rdquo;</span>
                </div>
                <div className="p-5 space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {rank:'1',name:'Your Business',rating:'4.9★',reviews:'286 reviews',extra:'Verified',highlight:true},
                    {rank:'2',name:'Competitor A',rating:'4.5★',reviews:'112 reviews',extra:'',highlight:false},
                    {rank:'3',name:'Competitor B',rating:'4.4★',reviews:'67 reviews',extra:'',highlight:false},
                    {rank:'4',name:'Competitor C',rating:'4.2★',reviews:'38 reviews',extra:'',highlight:false},
                  ].map((r,i) => (
                    <div key={i} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${r.highlight ? 'bg-vare-purple text-white' : 'bg-gray-200 dark:bg-white/[0.06] text-black/40 dark:text-white/30'}`}>{r.rank}</div>
                      <div className="flex-1">
                        <p className={`text-sm font-bold ${r.highlight ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{r.name}</p>
                        <p className="text-black/30 dark:text-white/20 text-[11px]">{r.rating} · {r.reviews}{r.extra ? ` · ${r.extra}` : ''}</p>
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
          <span className="text-[10px] font-bold text-black/30 dark:text-white/20 uppercase tracking-[0.15em] flex-shrink-0">Built For</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['Single-Location Businesses','Multi-Location Brands','Service Providers','Retail Storefronts','Franchises'].map(p => (
              <span key={p} className="text-black/60 dark:text-white/50 text-[11px] sm:text-xs lg:text-sm font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Map Pack Climb Simulator ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ls-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              Watch a Business <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Climb the Map Pack</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 mt-4 max-w-xl mx-auto">Click each ranking factor to fix it and watch the live local pack update. This is the exact mechanic behind every local SEO engagement we run.</p>
          </div>
          <div className="ls-fade"><MapPackClimbSimulator /></div>
        </div>
      </section>

      {/* ─── Six Ways ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ls-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Local Businesses Lose Visibility</span></h2>
          </div>
          <div className="ls-fade rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/60 dark:text-white/50 text-[14px] leading-[1.7]">Most local SEO underperformance comes down to an under-optimized Google Business Profile, inconsistent business information across the web, and a misunderstanding of how the map pack actually ranks businesses — not a lack of effort.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'A Google Business Profile Set Up Once and Forgotten',d:'Claimed years ago, never touched since — no posts, no Q&A monitoring, no services listed beyond the bare minimum required to verify the listing.',fix:'Treat GBP as an active channel',fixd:', not a one-time setup task, with regular posts, updates, and full profile completion.'},
              {n:'Pain Point 02',t:'Business Name, Address, or Phone Inconsistent Online',d:'A slightly different address format on Yelp, an old phone number still live on a data aggregator, a missing suite number on Apple Maps — small inconsistencies that quietly erode local ranking trust.',fix:'Audit and correct NAP consistency',fixd:' across every major directory and data aggregator feeding local search.'},
              {n:'Pain Point 03',t:'Confusing the Map Pack With Regular Rankings',d:'The 3-pack and organic local search results are governed by different (though related) ranking factors — treating them as the same thing leads to strategy that doesn\'t fully address either.',fix:'Build a strategy that addresses both',fixd:' map-pack-specific signals and broader organic local ranking factors.'},
              {n:'Pain Point 04',t:'Reviews Trickling In With No Real Strategy',d:'A handful of reviews from years ago, requested inconsistently if at all — when review volume, recency, and response rate all factor directly into local ranking.',fix:'Run a consistent review generation system',fixd:' tied to actual customer interactions, with responses to every review received.'},
              {n:'Pain Point 05',t:'No Location Page, or One Generic Page for Every Location',d:'Multi-location businesses often have either no dedicated page per location, or the same templated page with just the city name swapped — neither ranks well locally.',fix:'Build a genuinely unique page per location',fixd:', with local content, embedded maps, and location-specific schema.'},
              {n:'Pain Point 06',t:'Wrong or Incomplete Business Categories',d:'A primary GBP category that\'s close but not quite right, or relevant secondary categories left unselected — directly limiting which searches a business is even eligible to appear for.',fix:'Audit and correct category selection',fixd:' against what competitors who already rank well are using.'},
            ].map((p,i) => (
              <div key={i} className="ls-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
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
            <div className="ls-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Local SEO Has Its Own Ranking System. <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Most Strategies Ignore That.</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/60 dark:text-white/50 text-[14px] leading-[1.7]">Local search ranking is driven primarily by three factors: relevance (how well a business profile matches the search), distance (how close the business is to the searcher), and prominence (how well-known and well-reviewed the business is) — and most local SEO work only addresses one of the three.</p>
              </div>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-4">A lot of &ldquo;local SEO&rdquo; in practice is really just general SEO applied to a local business — a few keywords in the title tag, maybe a Google Business Profile claimed and left alone. That misses the actual mechanics of how Google ranks local results, which weigh signals like review recency, category accuracy, and citation consistency far more heavily than most general SEO work accounts for.</p>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75]">We build around all three ranking factors directly: GBP optimization and content for relevance, accurate service-area data for distance, and a genuine review and citation strategy for prominence.</p>
            </div>
            <div className="ls-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">General SEO Applied Locally</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">VareWeb Local SEO</span></div>
                </div>
                {[
                  ['GBP claimed, rarely touched again','GBP actively managed & optimized'],
                  ['NAP consistency unchecked','NAP audited across every directory'],
                  ['Reviews requested inconsistently','Consistent, monitored review system'],
                  ['One generic page for every location','Genuinely unique page per location'],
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

      {/* ─── GBP Is the Single Highest-Leverage Asset ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ls-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Google Business Profile, Done Properly</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">GBP Is the Single Highest-Leverage <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Local SEO Asset You Have</span></h2>
          </div>
          <div className="ls-fade rounded-xl border-l-2 border-vare-purple/30 bg-white dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/60 dark:text-white/50 text-[14px] leading-[1.7]">A fully optimized Google Business Profile — complete categories, regular posts, managed reviews, and an active Q&amp;A section — is consistently the single highest-leverage local SEO investment for most businesses, often outperforming website changes alone.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {code:'CAT',t:'Category & Attribute Optimization',d:'Primary and secondary categories selected based on what\'s actually driving rankings for competitors, not guesswork.'},
              {code:'PST',t:'Regular GBP Posts',d:'Ongoing posts covering offers, updates, and announcements, since posting activity is itself a freshness signal.'},
              {code:'Q&A',t:'Q&A Monitoring & Seeding',d:'Common customer questions answered proactively, since this section is both a trust signal and an SEO opportunity.'},
              {code:'SVC',t:'Services & Products Tab',d:'A fully built-out services or products tab with descriptions, since incomplete profiles rank against fully-optimized competitors.'},
              {code:'IMG',t:'Photo & Image Strategy',d:'Regularly updated, geotagged photos covering the business, team, and work — profiles with more photos get more engagement.'},
              {code:'RVW',t:'Review Response Management',d:'Every review responded to promptly and professionally, since response rate and recency both factor into local ranking.'},
            ].map((c,i) => (
              <div key={i} className="ls-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{c.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Citations & NAP Consistency ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="ls-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Citations &amp; NAP Consistency</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Google Cross-Checks Your Business Information <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Across the Entire Web</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">Every directory, data aggregator, and citation source that lists your business is a data point Google uses to verify your business actually is what it claims to be, and where it claims to be. Inconsistencies between sources don&apos;t just look unprofessional — they directly undermine local ranking trust.</p>
              <div className="space-y-5">
                {[
                  {code:'NAP',t:'Name, Address & Phone Consistency',d:'Identical business information across Google, Bing, Apple Maps, Yelp, and every other listing source.'},
                  {code:'AGG',t:'Data Aggregator Cleanup',d:'Corrections pushed through the core data aggregators that feed dozens of smaller directories automatically.'},
                  {code:'IND',t:'Industry-Specific Directories',d:'Listings on the directories specific to your industry, which often carry outsized local ranking weight.'},
                  {code:'SCH',t:'LocalBusiness Schema',d:'Structured data on your website reinforcing the same business information shown across every citation.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/40 dark:text-white/35 text-[12px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="ls-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-5">Local Trust Health Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'NAP consistency score',v:'98%',c:'text-emerald-500'},
                    {l:'Citations audited',v:'47 sources',c:'text-emerald-500'},
                    {l:'GBP completeness',v:'100%',c:'text-emerald-500'},
                    {l:'Review velocity',v:'+15 / month',c:'text-emerald-500'},
                    {l:'Map-pack visibility',v:'Top 3 •',c:'text-vare-purple'},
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
          <div className="ls-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Local SEO Engagement</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">GBP optimization, citations, content, and reviews — the four pillars that actually move local rankings.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'GBP',t:'Google Business Profile Management',d:'Full optimization and ongoing management of your GBP — categories, posts, photos, Q&A, and the services tab kept active.'},
              {code:'NAP',t:'Citation Building & Cleanup',d:'An audit and correction pass across every major directory and data aggregator, plus new citation building where relevant.'},
              {code:'LOC',t:'Location Page Development',d:'A genuinely unique, locally-optimized page for every business location, not a templated city-name swap.'},
              {code:'RVW',t:'Review Generation & Management',d:'A consistent review request system tied to customer touchpoints, with response management across platforms.'},
              {code:'SCH',t:'Local Schema Implementation',d:'LocalBusiness structured data on your website reinforcing the same information shown across citations and GBP.'},
              {code:'RPT',t:'Local Visibility Reporting',d:'Monthly reporting on map-pack rankings, GBP insights, and review growth — tied to calls and direction requests.'},
            ].map((c,i) => (
              <div key={i} className="ls-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{c.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Footprint ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ls-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Footprint</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Strategy <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">For How Many Locations You Have</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A single storefront and a 30-location franchise need fundamentally different local SEO architecture.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {tag:'Single Location',t:'One Storefront or Office',d:'One GBP, one location page, and a focused strategy built around dominating your specific neighborhood or service area.',bullets:['Deep GBP optimization & management','Hyperlocal content strategy','Full citation audit & cleanup','Consistent review generation'],stat:'+240%',statl:'avg. map-pack impressions'},
              {tag:'Multi-Location',t:'2–15 Locations',d:'Coordinating multiple GBPs and location pages without them competing against each other in search results.',bullets:['Per-location GBP management','Unique location page architecture','Cross-location cannibalization audits','Centralized review & reputation strategy'],stat:'+185%',statl:'avg. organic local lead volume'},
              {tag:'Franchise / Enterprise',t:'15+ Locations',d:'Enterprise-scale local SEO requiring systematized GBP management and brand-wide consistency at volume.',bullets:['Bulk GBP management systems','Franchise-wide NAP consistency','Location page templates at scale','Brand-wide reputation dashboards'],stat:'+150%',statl:'avg. multi-location visibility'},
            ].map((c,i) => (
              <div key={i} className="ls-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6 flex flex-col">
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
          <div className="ls-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">to the Map Pack</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Audit',t:'GBP & Citation Audit',d:'Full review of your Google Business Profile, NAP consistency across directories, and current map-pack visibility.'},
              {n:'02 / Fix',t:'Profile & Citation Cleanup',d:'Category corrections, citation fixes, and full GBP completion implemented across every relevant location.'},
              {n:'03 / Build',t:'Content & Reviews',d:'Location page content built or refreshed, with a review generation system put in place and running.'},
              {n:'04 / Grow',t:'Monitor & Scale',d:'Monthly reporting on map-pack visibility and local leads, with strategy refined every cycle.'},
            ].map((s,i) => (
              <div key={i} className="ls-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{s.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'90+',l:'Local Businesses Ranked'},{v:'240%',l:'Avg. Map-Pack Impressions'},{v:'+95%',l:'Avg. "Near Me" Visibility Lift'},{v:'4.8/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="ls-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ls-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Neighborhoods, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Real Foot Traffic</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A sample of local SEO engagements across dental, dining, and home services clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{name:'Spoken Med Spa',sub:'Was unranked locally',badge:'1'},tag:'Med Spa · Single Location',client:'Spoken Med Spa',s1:'+195%',s1l:'Map Pack Impressions',s2:'4.9★',s2l:'Avg. Review Rating',q:'"We finally show up for searches happening two blocks from our door."',qa:'Spoken Med Spa'},
              {mock:{name:'Bright Smile Dental',sub:'Was #18 locally',badge:'1'},tag:'Dental · Multi-Location',client:'Bright Smile Dental Group',s1:'+185%',s1l:'New Patient Inquiries',s2:'98%',s2l:'NAP Consistency Score',q:'"Every location finally ranks on its own, instead of just our main office."',qa:'Bright Smile Dental Group'},
              {mock:{name:'Apex Home Services',sub:'Was unranked locally',badge:'1'},tag:'Home Services · Service Area',client:'Apex Home Services',s1:'+45%',s1l:'Booked Jobs',s2:'3x',s2l:'Map Pack Visibility',q:'"Our Google Business Profile actually works for us now instead of just existing."',qa:'Apex Home Services'},
            ].map((cs,i) => (
              <div key={i} className="ls-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-br from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent">
                  <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4 flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-vare-purple text-white flex items-center justify-center text-xs font-black">{cs.mock.badge}</div>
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

      {/* ─── Local Visibility Extends Into AI Assistants ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="ls-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for 2026</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Local Visibility Now Extends <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Into AI Assistants Too</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">Voice assistants and AI tools increasingly answer &ldquo;what&apos;s the best [business type] near me&rdquo; by drawing on the same consistent business data that powers traditional local search — meaning the GBP and citation work that wins the map pack is the same foundation that makes a business eligible for AI-driven local recommendations.</p>
              <div className="space-y-3">
                {['Consistent local entity data across platforms','Review and reputation signals AI tools can cite','Coordinated with our SEO & social teams','LocalBusiness schema for structured citation'].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/50 dark:text-white/40 text-sm">{item}</span></div>
                ))}
              </div>
            </div>
            <div className="ls-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'GBP completeness',v:'100%',c:'text-emerald-500'},
                    {l:'NAP consistency',v:'98% ✓',c:'text-emerald-500'},
                    {l:'Map-pack visibility',v:'Top 3 ✓',c:'text-emerald-500'},
                    {l:'AI local citation readiness',v:'Ready ✓',c:'text-emerald-500'},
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
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ls-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">Local SEO <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-3 text-sm">Straight answers to the questions we hear most often from local business owners.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'What\'s the difference between local SEO and regular SEO?',a:'Local SEO focuses specifically on visibility in location-based searches and the map pack, driven by factors like Google Business Profile optimization, citation consistency, and proximity — which barely factor into general organic SEO at all. Most businesses need both, but they\'re genuinely different disciplines.'},
              {q:'How important is Google Business Profile, really?',a:'For most local businesses, it\'s the single highest-leverage local SEO asset available — often outperforming website changes alone, especially in the short term. A fully optimized, actively managed GBP is foundational, not optional.'},
              {q:'How long before we see map-pack improvements?',a:'GBP optimization and citation fixes can show movement within 3 to 6 weeks. Sustained map-pack improvement and broader local ranking gains typically compound over 2 to 4 months, depending on competition in your market.'},
              {q:'We have multiple locations — do you manage each GBP separately?',a:'Yes. Each location gets its own properly optimized GBP and dedicated page, with a strategy that prevents locations from cannibalizing each other\'s rankings — a common problem we see in multi-location audits.'},
              {q:'Can you help with reviews, or just rankings?',a:'Both — we build a consistent review generation system and help with response management, since review volume and recency are direct local ranking factors, not just a reputation nice-to-have. We never generate fake reviews or pay for them.'},
              {q:'Does this work for any industry?',a:'Yes — local SEO fundamentals apply across industries, though execution details vary. We tailor category selection, content, and citation strategy to your specific business type rather than running an identical playbook for every client.'},
            ].map((faq,i) => (
              <div key={i} className="ls-fade">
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
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Ranking Locally</span></span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What&apos;s Actually <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Keeping You Out of the Map Pack</span></h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">Get a free local SEO audit and see exactly which GBP, citation, and content issues are costing you local visibility.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Local SEO Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free GBP Audit','Industry-Specific Strategy','No Long-Term Lock-In'].map((t,i) => (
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
