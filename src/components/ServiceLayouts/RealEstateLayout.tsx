'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, ChevronDown, Search, MapPin, Home, Star, TrendingUp, Users } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function RealEstateLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeNeighborhood, setActiveNeighborhood] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.re-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  const neighborhoods = [
    { name: 'Lakewood Heights', agents: 34, avgRank: '#14', yourRank: '—', opportunity: 'High' },
    { name: 'Preston Hollow', agents: 28, avgRank: '#8', yourRank: '—', opportunity: 'Medium' },
    { name: 'Oak Lawn', agents: 41, avgRank: '#22', yourRank: '—', opportunity: 'High' },
    { name: 'Uptown Dallas', agents: 53, avgRank: '#31', yourRank: '—', opportunity: 'Very High' },
    { name: 'Bishop Arts', agents: 19, avgRank: '#6', yourRank: '—', opportunity: 'Medium' },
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
              <nav className="re-fade flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span>
                <span>SEO</span><span>/</span>
                <span className="text-black dark:text-white">Real Estate</span>
              </nav>
              <div className="re-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">SEO for Real Estate</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/40 dark:text-white/40">2026</span>
                </span>
              </div>
              <h1 className="re-fade text-[clamp(2.2rem,5vw,4rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                SEO Built for<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">How Agents Actually Lose Visibility</span>
              </h1>
              <p className="re-fade text-black/60 dark:text-white/45 text-[16px] leading-[1.75] mb-10 max-w-[520px]">
                Listings that vanish the moment they sell. MLS syndication duplicating your content across 200 other sites. A map pack you&apos;re nowhere in. We fix the real estate-specific problems generic SEO agencies don&apos;t even know to look for.
              </p>
              <div className="re-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Agent SEO Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">See Case Studies</Link>
              </div>
              <div className="re-fade flex items-end gap-12">
                {[{v:'185%',l:'Avg. qualified lead growth'},{v:'50+',l:'Agents & brokerages ranked'},{v:'3x',l:'Avg. map-pack visibility'}].map((s,i) => (
                  <div key={i}>
                    <div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div>
                    <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Search Results Mockup */}
            <div className="re-fade hidden lg:block">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
                <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
                  <span className="text-[11px] text-black/30 dark:text-white/25 ml-2">&ldquo;real estate agent Lakewood Heights&rdquo;</span>
                </div>
                <div className="p-5 space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {rank:'1',name:'Vanguard Realty Group',rating:'4.9★',reviews:'212 reviews',loc:'Lakewood Heights',highlight:true},
                    {rank:'2',name:'Competitor Realty Co.',rating:'4.6★',reviews:'98 reviews',loc:'',highlight:false},
                    {rank:'3',name:'Heights Property Group',rating:'4.7★',reviews:'64 reviews',loc:'',highlight:false},
                    {rank:'4',name:'Metro Realty Partners',rating:'4.5★',reviews:'41 reviews',loc:'',highlight:false},
                  ].map((r,i) => (
                    <div key={i} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${r.highlight ? 'bg-vare-purple text-white' : 'bg-gray-200 dark:bg-white/[0.06] text-black/40 dark:text-white/30'}`}>{r.rank}</div>
                      <div className="flex-1">
                        <p className={`text-sm font-bold ${r.highlight ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{r.name}</p>
                        <p className="text-black/30 dark:text-white/20 text-[11px]">{r.rating} · {r.reviews}{r.loc ? ` · ${r.loc}` : ''}</p>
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
            {['Individual Agents','Brokerages','Property Managers','Home Builders','IDX/MLS Platforms'].map(p => (
              <span key={p} className="text-black/60 dark:text-white/50 text-[11px] sm:text-xs lg:text-sm font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Neighborhood Opportunity Finder ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="re-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              Neighborhood Ranking{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Opportunity Finder</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 mt-4 max-w-xl mx-auto">Click any neighborhood to see the competitive landscape. This is how we identify where your biggest ranking opportunities are.</p>
          </div>
          <div className="re-fade grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
            <div className="space-y-2">
              {neighborhoods.map((n,i) => (
                <button key={i} onClick={() => setActiveNeighborhood(i)} className={`w-full text-left px-5 py-4 rounded-xl border transition-all ${activeNeighborhood === i ? 'border-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10' : 'border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] hover:border-gray-300 dark:hover:border-white/10'}`}>
                  <div className="flex items-center gap-3">
                    <MapPin className={`w-4 h-4 flex-shrink-0 ${activeNeighborhood === i ? 'text-vare-purple' : 'text-black/25 dark:text-white/20'}`} />
                    <span className={`text-sm font-bold ${activeNeighborhood === i ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{n.name}</span>
                  </div>
                </button>
              ))}
            </div>
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-5 h-5 text-vare-purple" />
                <h3 className="text-black dark:text-white font-black text-lg">{neighborhoods[activeNeighborhood].name}</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  {l:'Active Agents',v:String(neighborhoods[activeNeighborhood].agents)},
                  {l:'Avg. Top Rank',v:neighborhoods[activeNeighborhood].avgRank},
                  {l:'Your Rank',v:neighborhoods[activeNeighborhood].yourRank},
                  {l:'Opportunity',v:neighborhoods[activeNeighborhood].opportunity},
                ].map((s,i) => (
                  <div key={i} className="rounded-xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] p-4 text-center">
                    <p className="text-[9px] font-bold text-black/30 dark:text-white/20 uppercase tracking-widest mb-1">{s.l}</p>
                    <p className={`text-lg font-black ${s.l === 'Opportunity' ? (s.v === 'Very High' ? 'text-emerald-500' : s.v === 'High' ? 'text-vare-purple' : 'text-amber-500') : i === 2 ? 'text-black/20 dark:text-white/15' : 'text-black dark:text-white'}`}>{s.v}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-gradient-to-r from-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/10 dark:to-vare-pink/10 border border-vare-purple/15 p-5 text-center">
                <p className="text-black/60 dark:text-white/50 text-sm mb-3">
                  <strong className="text-black dark:text-white">{neighborhoods[activeNeighborhood].agents} agents</strong> are competing in {neighborhoods[activeNeighborhood].name} — but most aren&apos;t optimized for it.
                </p>
                <Link href="/contact" className="inline-flex px-6 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-xs font-bold rounded-full hover:shadow-lg transition-all">See Your Real Opportunity — Free</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── The Six Ways ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="re-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Agents Lose Search Visibility</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Not generic SEO advice — the specific, recurring problems we find on nearly every agent and brokerage audit.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'Listings That Die the Moment They Sell',d:'Every listing page builds SEO equity, then gets deleted or 404s the day the property sells — starting from zero on the next listing, every single time.',fix:'Redirect sold listings',fixd:'into evergreen neighborhood pages instead of losing the equity entirely.'},
              {n:'Pain Point 02',t:'MLS Syndication Creating Duplicate Content',d:'The same listing description appears on Zillow, Realtor.com, and 200 other brokerage sites — Google sees your "unique" listing as a duplicate of all of them.',fix:'Write genuinely original',fixd:'listing and neighborhood content that doesn\'t compete with syndicated MLS copy.'},
              {n:'Pain Point 03',t:'Neighborhood Pages Cannibalizing Each Other',d:'A citywide "homes for sale" page and a dozen neighborhood pages all targeting overlapping intent, splitting ranking signal instead of building it.',fix:'Build a clear topical hierarchy',fixd:'from city-level down to neighborhood, with each page owning distinct intent.'},
              {n:'Pain Point 04',t:'Invisible in the Map Pack',d:'The map pack drives the highest-intent local searches — "realtor near me," "agent in [neighborhood]" — and most agents simply aren\'t optimized to appear in it at all.',fix:'Optimize Google Business Profile',fixd:'and build the local citation and review signals map-pack ranking depends on.'},
              {n:'Pain Point 05',t:'Agent Bio Pages With Zero Authority Signal',d:'A thin "About Me" page with a headshot and a phone number — no credentials, no transaction history, nothing that builds trust or topical authority with Google.',fix:'Build real E-E-A-T signals',fixd:'— credentials, specializations, and local market expertise — into every agent profile.'},
              {n:'Pain Point 06',t:'Nothing Ranking for Top-of-Funnel Searches',d:'Agents only publish content when they have a listing, leaving zero presence for "thinking about selling" or "first-time homebuyer" searches months before someone\'s ready to transact.',fix:'Build an evergreen content engine',fixd:'that captures buyers and sellers long before they\'re ready to list or tour.'},
            ].map((p,i) => (
              <div key={i} className="re-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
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
            <div className="re-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Generic SEO Treats Every Agent{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">the Same. Your Market Isn&apos;t.</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-4">Real estate SEO has problems generic local SEO doesn&apos;t account for — listings that disappear when sold, MLS syndication creating duplicate content across hundreds of sites, and competing directly with billion-dollar portals like Zillow for the exact same searches.</p>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75]">We treat your neighborhood pages and agent profiles as the primary SEO assets they are, not an afterthought behind a blog. That means technical fixes first, content built for actual buyer and seller intent second, and a Google Business Profile that stays optimized continuously.</p>
            </div>
            <div className="re-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">Generic SEO Agency</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">VareWeb Real Estate SEO</span></div>
                </div>
                {[
                  ['Treats listing pages like blog posts','Listing pages with schema & redirect strategy'],
                  ['Ignores MLS duplication entirely','Original content that beats syndicated copy'],
                  ['No neighborhood page strategy','City → neighborhood topical hierarchy'],
                  ['Generic local citations','Real estate-specific citation & review building'],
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

      {/* ─── What's Included ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="re-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Real Estate SEO Engagement</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Technical fixes, local authority, and content — the three pillars that actually move rankings and listing inquiries.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'NBR',t:'Neighborhood Page Architecture',d:'A clear, cannibalization-free hierarchy of city, neighborhood, and listing pages built around real local search intent.'},
              {code:'GBP',t:'Google Business Profile & Map Pack',d:'Full GBP optimization and local citation building targeting the map-pack visibility that drives the highest-intent local traffic.'},
              {code:'LST',t:'Listing & Schema Optimization',d:'RealEstateListing schema and genuinely original listing copy that doesn\'t compete with syndicated MLS content.'},
              {code:'EEAT',t:'Agent & Brokerage Authority Pages',d:'Bio and About pages rebuilt around real credentials and local expertise, not a headshot and a phone number.'},
              {code:'CNT',t:'Evergreen Content Strategy',d:'Buyer and seller guide content built for every stage of the funnel, ranking long before someone\'s ready to transact.'},
              {code:'RPT',t:'Lead-Tied Reporting',d:'Monthly reporting connecting rankings and traffic to actual inquiries and showings, not just impressions.'},
            ].map((c,i) => (
              <div key={i} className="re-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{c.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Business ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="re-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Business</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Strategy{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">For How You Operate</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">An individual agent and a 40-agent brokerage have completely different SEO priorities. We scope around your actual business model.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {tag:'Solo Practice',t:'Individual Agents',d:'Personal brand and hyperlocal authority matter more than broad coverage for a single agent\'s site.',bullets:['Personal brand & E-E-A-T building','Hyperlocal neighborhood content','Google Business Profile optimization','Past-client review generation'],stat:'+185%',statl:'avg. qualified lead growth'},
              {tag:'Multi-Agent',t:'Brokerages & Teams',d:'Coordinating SEO across dozens of agent profiles without them competing against each other for the same keywords.',bullets:['Agent profile architecture at scale','Brokerage-wide topical strategy','Team page & specialization mapping','Cross-agent cannibalization audits'],stat:'+220%',statl:'avg. organic lead volume'},
              {tag:'Recurring Search Intent',t:'Property Management',d:'Rental and management searches behave differently than buy-side searches, with much higher repeat and local intent.',bullets:['Rental listing SEO & schema','Tenant vs. owner content separation','Local service area page strategy','Review management for reputation'],stat:'+150%',statl:'avg. inquiry volume'},
              {tag:'Pre-Sale',t:'Home Builders & New Construction',d:'Ranking for a community before it\'s built requires a different content and timeline strategy than resale listings.',bullets:['Pre-construction page strategy','Community & floor-plan SEO','Phased launch content calendar','Builder reputation & review SEO'],stat:'+90%',statl:'pre-sale lead inquiries'},
            ].map((c,i) => (
              <div key={i} className="re-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6 flex flex-col">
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
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="re-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">to Qualified Leads</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Audit',t:'Technical & Local Audit',d:'Full-site crawl, cannibalization mapping, and a Google Business Profile and citation health check across the local market.'},
              {n:'02 / Structure',t:'Architecture & Schema',d:'Neighborhood page hierarchy rebuilt, listing schema implemented, and sold-listing redirect strategy put in place.'},
              {n:'03 / Build',t:'Content & Authority',d:'Evergreen buyer/seller content and agent authority pages built, supported by ongoing local citation and review growth.'},
              {n:'04 / Grow',t:'Monitor & Scale',d:'Monthly reporting tied to inquiries and showings, with strategy adjusted around market seasonality.'},
            ].map((s,i) => (
              <div key={i} className="re-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{s.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'50+',l:'Agents & Brokerages Ranked'},{v:'185%',l:'Avg. Qualified Lead Growth'},{v:'3x',l:'Avg. Map-Pack Visibility'},{v:'4.8/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="re-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="re-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Markets,{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Real Showings</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A sample of real estate SEO engagements across individual agents, brokerages, and property management clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{rank:'1',name:'Vanguard Realty Group',sub:'Was #14 in map pack',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Brokerage · Multi-Agent',client:'Vanguard Realty Group',s1:'+220%',s1l:'Organic Lead Volume',s2:'3x',s2l:'Map-Pack Rankings',q:'"We\'re now the top-ranked brokerage in three of our core neighborhoods."',qa:'Vanguard Realty Group'},
              {mock:{rank:'2',name:'AirDXB Properties',sub:'Was unranked locally',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Property Management · Dubai',client:'AirDXB',s1:'+150%',s1l:'Rental Inquiry Volume',s2:'4.8★',s2l:'Avg. Review Rating',q:'"Our rental inquiries finally match the quality of the properties we manage."',qa:'AirDXB Properties'},
              {mock:{rank:'1',name:'Sandy Beach Residences',sub:'Was page 4+',bc:'bg-emerald-500/10 text-emerald-500'},tag:'New Construction · Resort',client:'Sandy Beach Resort',s1:'+90%',s1l:'Pre-Sale Inquiries',s2:'#1',s2l:'For Core Community Keyword',q:'"We were ranking for the community name before a single unit was finished."',qa:'Sandy Beach Resort'},
            ].map((cs,i) => (
              <div key={i} className="re-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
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
                    <p className="text-black/40 dark:text-white/30 text-[12px]  leading-[1.6]">{cs.q}</p>
                    <p className="text-black/25 dark:text-white/15 text-[10px] mt-2">— {cs.qa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center"><Link href="/portfolio" className="inline-flex px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">View All Case Studies</Link></div>
        </div>
      </section>

      {/* ─── Optimized for Search & AI ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="re-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for 2026</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Optimized for Search{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">and AI Real Estate Assistants</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">Homebuyers increasingly start their search inside AI tools and chat-based assistants before ever opening Zillow. The same structured listing data and local authority signals that win map-pack visibility also make your agent or brokerage eligible for citation when AI tools answer &ldquo;who&apos;s the best agent in [neighborhood].&rdquo;</p>
              <div className="space-y-3">
                {['Structured listing & agent data for AI citation','Consistent local entity signals across platforms','Review & reputation data AI tools can cite confidently','Coordinated with our paid social & web design teams'].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/50 dark:text-white/40 text-sm">{item}</span></div>
                ))}
              </div>
            </div>
            <div className="re-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Listing schema coverage',v:'100%',c:'text-emerald-500'},
                    {l:'Agent E-E-A-T signals',v:'Strong ✓',c:'text-emerald-500'},
                    {l:'Map-pack visibility',v:'Top 3 ✓',c:'text-emerald-500'},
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
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="re-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">Real Estate SEO{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">FAQ</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-3 text-sm">Straight answers to the questions we hear most often from agents and brokerages.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'How is real estate SEO different from regular local SEO?',a:'Real estate has unique problems generic local SEO doesn\'t account for — listings that disappear when sold, MLS syndication creating duplicate content across hundreds of sites, and competing directly with billion-dollar portals like Zillow for the exact same searches. Generic SEO playbooks built around content marketing usually miss these almost entirely.'},
              {q:'Can you really compete with Zillow and Realtor.com in search results?',a:'Not for every keyword, and we won\'t pretend otherwise. But for hyperlocal, map-pack, and "near me" searches — where local authority and reviews matter more than raw domain size — agents and brokerages can and do consistently outrank the portals.'},
              {q:'What happens to our content when a listing sells?',a:'Instead of letting the page 404 and losing its SEO equity, we redirect sold listings into relevant evergreen neighborhood pages — so the ranking value you built carries forward instead of resetting to zero.'},
              {q:'Do you work with brokerages with many agents, or just individuals?',a:'Both. Brokerage engagements require additional coordination to make sure individual agent pages support the brokerage\'s overall strategy instead of competing against each other for the same keywords.'},
              {q:'How long before we see ranking improvements?',a:'Map-pack and Google Business Profile improvements can show movement within 4 to 8 weeks. Organic content and authority-building gains typically compound over 3 to 6 months, depending on competition in your specific market.'},
              {q:'Will this work alongside our paid ads or current website?',a:'Yes. SEO improvements often improve paid landing page quality scores too, and our SEO and web design teams coordinate directly if you run both engagements with us.'},
            ].map((faq,i) => (
              <div key={i} className="re-fade">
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
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Ranking</span></span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What&apos;s Actually{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Costing You Listing Inquiries</span></h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">Get a free real estate SEO audit and see exactly which pages, technical issues, and local signals are holding your rankings back.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Agent SEO Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Audit','Market-Specific Strategy','No Long-Term Lock-In'].map((t,i) => (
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
