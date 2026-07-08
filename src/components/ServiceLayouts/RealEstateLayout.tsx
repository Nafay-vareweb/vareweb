'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, ChevronDown, Search, MapPin, Home, Star, TrendingUp, Users } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceBlogSection from '../ServiceBlogSection';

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
    { name: 'Lakewood Heights', agents: 34, avgRank: '#14', yourRank: '-', opportunity: 'High' },
    { name: 'Preston Hollow', agents: 28, avgRank: '#8', yourRank: '-', opportunity: 'Medium' },
    { name: 'Oak Lawn', agents: 41, avgRank: '#22', yourRank: '-', opportunity: 'High' },
    { name: 'Uptown Dallas', agents: 53, avgRank: '#31', yourRank: '-', opportunity: 'Very High' },
    { name: 'Bishop Arts', agents: 19, avgRank: '#6', yourRank: '-', opportunity: 'Medium' },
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
              <nav className="re-fade flex items-center gap-2 text-[13px] text-black/60 dark:text-white/60 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span>
                <span>SEO</span><span>/</span>
                <span className="text-black dark:text-white">Real Estate</span>
              </nav>
              <div className="re-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple animate-pulse" />
                  <span className="text-black dark:text-white">SEO Services for Real Estate</span>
                  <span className="text-black dark:text-white mx-1">&middot;</span>
                  <span className="text-black dark:text-white">Dallas, TX</span>
                  <span className="text-black dark:text-white mx-1">&middot;</span>
                  <span className="text-black dark:text-white">2026</span>
                </span>
              </div>
              <h1 className="re-fade text-[clamp(1.5rem,3.5vw,2.5rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                SEO Services for Real Estate That Fix the Problems <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Generic Agencies Don&apos;t Know to Look For</span>
              </h1>
              <p className="re-fade text-black dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[520px]">
                Listings that vanish the moment they sell. MLS syndication pushing your content to 200 other sites before Google indexes yours as the original. A map pack your brokerage isn&apos;t in at all. Vareweb delivers seo services for real estate agents, investors, and companies across Texas and the USA - fixing these platform-specific structural problems that a general local SEO agency will diagnose as &ldquo;thin content&rdquo; and miss entirely.
              </p>
              <div className="re-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Agent SEO Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">See Case Studies</Link>
              </div>
              <div className="re-fade flex items-end gap-12">
                {[{v:'185%',l:'Avg. qualified lead growth'},{v:'50+',l:'Agents & brokerages ranked'},{v:'3x',l:'Avg. map-pack visibility'}].map((s,i) => (
                  <div key={i}>
                    <div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div>
                    <div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Search Results Mockup */}
            <div className="re-fade hidden lg:block">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
                <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
                  <span className="text-xs text-black dark:text-white ml-2">&ldquo;real estate agent Lakewood Heights&rdquo;</span>
                </div>
                <div className="p-5 space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {rank:'1',name:'Vanguard Realty Group',rating:'4.9★',reviews:'212 reviews',loc:'Lakewood Heights',highlight:true},
                    {rank:'2',name:'Competitor Realty Co.',rating:'4.6★',reviews:'98 reviews',loc:'',highlight:false},
                    {rank:'3',name:'Heights Property Group',rating:'4.7★',reviews:'64 reviews',loc:'',highlight:false},
                    {rank:'4',name:'Metro Realty Partners',rating:'4.5★',reviews:'41 reviews',loc:'',highlight:false},
                  ].map((r,i) => (
                    <div key={i} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${r.highlight ? 'bg-vare-purple text-white' : 'bg-gray-200 dark:bg-white/[0.06] text-black/60 dark:text-white/55'}`}>{r.rank}</div>
                      <div className="flex-1">
                        <p className={`text-sm font-bold ${r.highlight ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{r.name}</p>
                        <p className="text-black dark:text-white text-[11px]">{r.rating} · {r.reviews}{r.loc ? ` · ${r.loc}` : ''}</p>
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
            {['Individual Agents','Brokerages','Property Managers','Home Builders','IDX/MLS Platforms'].map(p => (
              <span key={p} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Neighborhood Opportunity Finder ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="re-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              Neighborhood Ranking{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Opportunity Finder</span>
            </h2>
            <p className="text-black dark:text-white/60 mt-4 max-w-xl mx-auto">Click any neighborhood to see the competitive landscape. This is how we identify where your biggest ranking opportunities actually are - before writing a single piece of content.</p>
          </div>
          <div className="re-fade flex flex-col lg:flex-row gap-6 items-start">
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible w-full lg:w-52 flex-shrink-0">
              {neighborhoods.map((n,i) => (
                <button key={i} onClick={() => setActiveNeighborhood(i)} className={`flex-shrink-0 lg:flex-shrink text-left px-5 py-4 rounded-xl border transition-all w-full ${activeNeighborhood === i ? 'border-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10' : 'border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] hover:border-gray-300 dark:hover:border-white/10'}`}>
                  <div className="flex items-center gap-3">
                    <MapPin className={`w-4 h-4 flex-shrink-0 ${activeNeighborhood === i ? 'text-vare-purple' : 'text-black/25 dark:text-white/20'}`} />
                    <span className={`text-sm font-bold whitespace-nowrap lg:whitespace-normal ${activeNeighborhood === i ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{n.name}</span>
                  </div>
                </button>
              ))}
            </div>
            <div className="flex-1 rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6 sm:p-8">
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
                    <p className="text-[9px] font-bold text-black dark:text-white uppercase tracking-widest mb-1">{s.l}</p>
                    <p className={`text-lg font-black ${s.l === 'Opportunity' ? (s.v === 'Very High' ? 'text-emerald-500' : s.v === 'High' ? 'text-vare-purple' : 'text-amber-500') : i === 2 ? 'text-black dark:text-white' : 'text-black dark:text-white'}`}>{s.v}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-gradient-to-r from-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/10 dark:to-vare-pink/10 border border-vare-purple/15 p-5">
                <p className="text-black dark:text-white/60 text-sm mb-3">
                  <strong className="text-black dark:text-white">{neighborhoods[activeNeighborhood].agents} agents</strong> are competing in {neighborhoods[activeNeighborhood].name} - but most aren&apos;t optimized for it. The average agent ranking in this neighborhood has a thin GBP with fewer than 20 reviews and no dedicated neighborhood page. That&apos;s a gap our seo services for real estate agents are built to close.
                </p>
                <Link href="/contact" className="inline-flex px-6 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-xs font-bold rounded-full hover:shadow-lg transition-all">See Your Real Opportunity - Free</Link>
              </div>
            </div>
            {/* Side explanation panel */}
            <div className="hidden lg:block w-64 flex-shrink-0 space-y-4">
              <p className="text-black dark:text-white/60 text-sm leading-[1.7]">Most agents compete in neighborhoods they&apos;ve never actually ranked for, because nobody audited the competitive landscape before building content. We map every neighborhood in your market - active agent count, average ranking positions, GBP optimization gaps, review volume - and tell you exactly which neighborhoods have winnable organic and map-pack positions before you commit to content investment.</p>
              <p className="text-black dark:text-white/60 text-sm leading-[1.7]">The neighborhoods with the most agents competing are rarely the best opportunities. The ones worth going after are the ones where the existing competition is optimized poorly - high agent count, low average review quality, thin or missing neighborhood pages. That&apos;s where real estate SEO gains happen fast.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── The Six Ways ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="re-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Agents Lose Search Visibility</span></h2>
            <p className="text-black dark:text-white/60 mt-4">Not a generic SEO checklist reheated for real estate - the specific, recurring structural problems we find on nearly every agent and brokerage audit. Each one is a revenue leak that compounds the longer it goes unaddressed.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'Listings That Die the Moment They Sell',d:'Every listing page builds SEO equity during its active period - backlinks, crawl history, engagement signals. The day the property closes, most agents delete the page or let it return a 404. All that equity resets to zero. Multiply that across 20 listings a year and you\'re bleeding significant ranking potential on every transaction cycle.',fix:'Implement a 301 redirect strategy that moves sold listing pages into the most relevant evergreen neighborhood page.',fixd:' The equity you built during the listing period carries forward instead of disappearing at closing.'},
              {n:'Pain Point 02',t:'MLS Syndication Creating Duplicate Content at Scale',d:'The same listing description you wrote appears verbatim on Zillow, Realtor.com, Redfin, and 200 brokerage syndication sites before Google has had a chance to index your version as the original. When Google has to choose which version to surface, it almost never picks yours. Your listing content is working against you the moment it hits the IDX feed.',fix:'Write genuinely original listing and neighborhood descriptions that don\'t overlap with the syndicated MLS copy.',fixd:' One strong original that differs meaningfully from the feed version outranks 200 identical syndicated copies.'},
              {n:'Pain Point 03',t:'Neighborhood Pages Cannibalizing Each Other',d:'A citywide "homes for sale in Dallas" page and a dozen neighborhood pages all partially targeting the same buyer intent, splitting the ranking signal that one well-structured hierarchy should be concentrating. Google doesn\'t know which page you actually want to rank for a given search, so it picks whichever one seems least redundant - usually not the one you\'d choose.',fix:'Build a clear topical hierarchy from city level down to neighborhood and sub-neighborhood,',fixd:' with each page owning distinct search intent and linking structure that passes authority down rather than dividing it sideways.'},
              {n:'Pain Point 04',t:'Invisible in the Map Pack for the Searches That Convert Best',d:'"Realtor near me" and "agent in [neighborhood]" are the highest-converting local searches in real estate - and most agents simply don\'t appear in the map pack for them at all. Not because the competition is too strong, but because their Google Business Profile has wrong categories, no review velocity strategy, and hasn\'t been actively managed in months or years.',fix:'A full GBP optimization pass covering category selection, services completion, photo strategy, Q&A seeding, and a systematic review generation process -',fixd:' supported by citation building that reinforces the same local entity signals Google\'s map-pack ranking algorithm checks.'},
              {n:'Pain Point 05',t:'Agent Bio Pages With Zero E-E-A-T Signal',d:'A thin "About Me" page with a professional headshot and a cell phone number. No transaction history, no credentials, no neighborhood specializations, nothing that tells Google - or a buyer doing due diligence - that this agent has real, verifiable expertise. Google weights agent pages on real estate sites as YMYL content and applies stricter quality criteria to them than general website pages.',fix:'Rebuild agent authority pages around verifiable E-E-A-T signals -',fixd:' transaction volume, active years in specific neighborhoods, designations and certifications, and client testimonials with genuine specificity. This isn\'t just an SEO fix; it converts better too.'},
              {n:'Pain Point 06',t:'Zero Presence for Top-of-Funnel Searches That Capture Future Clients',d:'Agents publish content when they have a listing and go dark otherwise. The buyers and sellers who searched "thinking about selling my home in Lakewood Heights" or "first-time homebuyer guide Dallas" six months before they were ready to transact went to agents who had already answered those questions. Top-of-funnel real estate content builds the relationship before the commercial intent exists - and agents who do it consistently win listings that others never knew were available.',fix:'Build an evergreen content engine structured around buyer and seller intent at every funnel stage -',fixd:' not just active listings. Content that ranks when someone is "thinking about" something builds pipeline that listing pages cannot reach.'},
            ].map((p,i) => (
              <div key={i} className="re-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="inline-flex px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider mb-4">{p.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{p.t}</h3>
                <p className="text-black/70 dark:text-white/60 text-base leading-[1.7] mb-5">{p.d}</p>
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
            <div className="re-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Generic SEO Treats Every Agent the Same. <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Your Market Isn&apos;t Generic.</span></h2>
              <p className="text-black/65 dark:text-white text-base leading-[1.75] mb-4">Real estate SEO has structural problems that generic local SEO doesn&apos;t account for - listings that disappear when sold, MLS syndication creating duplicate content across hundreds of sites, and competing directly against Zillow, Realtor.com, and Redfin for searches where those portals have a 90+ domain authority head start. A general SEO agency looks at a real estate site and sees a local business that needs citations and content. A specialized real estate seo company sees all of this immediately and builds around it.</p>
              <p className="text-black/65 dark:text-white text-base leading-[1.75]">As a real estate seo agency that has worked across individual agents, multi-agent brokerages, property managers, and home builders, we know where the leverage points actually are - and they&apos;re usually not where a generic SEO playbook would send you first. Neighborhood page architecture and map-pack optimization move faster than blog content for most real estate clients. Listing redirect strategies preserve equity that most agents throw away on every transaction.</p>
            </div>
            <div className="re-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">Generic SEO Agency</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">Vareweb Real Estate SEO</span></div>
                </div>
                {[
                  ['Treats listing pages like blog posts','Listing pages with schema and a sold-redirect strategy'],
                  ['Ignores MLS syndication duplication entirely','Original content built to differentiate from syndicated copy'],
                  ['No neighborhood page hierarchy or cannibalization check','City-to-neighborhood topical hierarchy from the start'],
                  ['Generic local citation building','Real estate-specific citation, GBP, and review strategy'],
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

      {/* ─── What's Included ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="re-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Real Estate SEO Engagement</span></h2>
            <p className="text-black dark:text-white/60 mt-4">Technical fixes, local authority, and content - the three pillars that actually move rankings and listing inquiries for real estate clients. Everything runs as a single coordinated engagement, not three separate contracts that don&apos;t connect.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {code:'NBR',t:'Neighborhood Page Architecture',d:'A cannibalization-free hierarchy of city, neighborhood, and listing pages built around real local search intent - with each page owning distinct buyer or seller queries rather than splitting signal across a dozen near-identical pages covering the same territory.'},
              {code:'GBP',t:'Google Business Profile and Map Pack',d:'Full GBP optimization covering categories, services, Q&A seeding, photo strategy, and review velocity - alongside local citation building targeting the map-pack ranking factors that drive the highest-intent local real estate traffic.'},
              {code:'LST',t:'Listing and Schema Optimization',d:'RealEstateListing schema implemented on active listing pages, a 301 redirect strategy for sold listings into neighborhood pages, and genuinely original listing copy that doesn\'t match the syndicated MLS feed version showing on Zillow and Realtor.com simultaneously.'},
              {code:'EAT',t:'Agent and Brokerage Authority Pages',d:'Bio and About pages rebuilt around verifiable E-E-A-T signals - transaction history, neighborhood specializations, designations, and client testimonials with genuine specificity. These pages rank better and convert better than thin headshot-and-phone-number profiles.'},
              {code:'CNT',t:'Evergreen Content Strategy',d:'Buyer guide, seller guide, and market insight content built for every stage of the funnel - capturing the searches that happen months before someone is ready to list or tour, so your brand is already the trusted source when they are ready.'},
              {code:'RPT',t:'Lead-Tied Reporting',d:'Monthly reporting that connects ranking movements and organic traffic to actual inquiry volume and showing requests - not a dashboard full of impressions and average position that looks active while generating zero leads you can trace back to the SEO work.'},
            ].map((c,i) => (
              <div key={i} className="re-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Business ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="re-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Business</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Strategy{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">for How You Actually Operate</span></h2>
            <p className="text-black dark:text-white/60 mt-4">An individual agent and a 40-agent brokerage have completely different SEO priorities, different cannibalization risks, and different content strategies. We scope every engagement around your actual business model - not a package designed for the average client that fits nobody particularly well.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {tag:'Solo Practice',t:'Individual Agents',d:'Personal brand and hyperlocal neighborhood authority matter more than broad coverage for a single agent\'s site. Our seo services for real estate agents prioritize the two or three neighborhoods where you do most of your transactions and the map-pack searches that convert fastest.',bullets:['Personal brand and E-E-A-T authority building','Hyperlocal neighborhood content strategy','Google Business Profile optimization','Systematic past-client review generation'],stat:'+185%',statl:'avg. qualified lead growth'},
              {tag:'Multi-Agent',t:'Brokerages and Teams',d:'Coordinating SEO across a dozen or more agent profiles without them cannibalizing each other\'s rankings is the specific architectural challenge of brokerage-level seo services for real estate company clients. Without a clear page strategy, individual agent pages actively hurt the brokerage\'s overall organic performance.',bullets:['Agent profile architecture that avoids cannibalization','Brokerage-wide topical content strategy','Team page and specialization mapping','Cross-agent keyword conflict audits'],stat:'+220%',statl:'avg. organic lead volume'},
              {tag:'Recurring Search Intent',t:'Property Management',d:'Rental and management searches behave differently from buy-side searches - higher repeat intent, stronger local "near me" patterns, and a dual audience of tenants and property owners who need completely separate content strategies. Mixing them on the same pages is a structural problem most property management sites have from day one.',bullets:['Rental listing SEO and schema implementation','Tenant-facing and owner-facing content separation','Local service area page strategy','Review management for platform reputation'],stat:'+150%',statl:'avg. inquiry volume'},
              {tag:'Pre-Sale',t:'Home Builders and New Construction',d:'Ranking for a community before a single unit is finished - and before there\'s anything to list - requires a different content and timeline strategy than resale. Pre-construction SEO is about establishing topical authority for the community name and location long before the MLS listings exist to support it.',bullets:['Pre-construction community page strategy','Floor-plan and community feature SEO','Phased content calendar from groundbreak to close','Builder reputation and review management'],stat:'+90%',statl:'pre-sale lead inquiries'},
            ].map((c,i) => (
              <div key={i} className="re-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6 flex flex-col">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3">{c.tag}</span>
                <h3 className="text-black dark:text-white font-bold text-lg mb-2">{c.t}</h3>
                <p className="text-black dark:text-white/60 text-[13px] leading-[1.7] mb-5">{c.d}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {c.bullets.map((b,j) => <li key={j} className="flex items-start gap-2 text-xs text-black/70 dark:text-white/60"><span className="mt-1 text-black/20 dark:text-white/15">→</span>{b}</li>)}
                </ul>
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                  <span className="text-vare-purple text-xl font-black">{c.stat}</span><span className="text-black/55 dark:text-white/50 text-xs ml-1.5">{c.statl}</span>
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">to Qualified Leads</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Audit',t:'Technical and Local Audit',d:'Full-site crawl, neighborhood cannibalization mapping, sold-listing URL audit, and a Google Business Profile and citation health check across your local market. For Texas real estate clients, we also run a competitive landscape analysis by neighborhood before recommending which markets to prioritize in the content strategy.'},
              {n:'02 / Structure',t:'Architecture and Schema',d:'Neighborhood page hierarchy rebuilt and cannibalization resolved. RealEstateListing schema implemented across active listings, sold-listing redirect strategy deployed, and agent authority pages restructured around genuine E-E-A-T signals. This phase sets the technical foundation before content investment begins.'},
              {n:'03 / Build',t:'Content and Authority',d:'Evergreen buyer and seller guide content built for every funnel stage, agent authority pages published with real credentials and transaction data, and local citation and review generation running consistently. Content that differs meaningfully from MLS syndication copy gets written before any listing description goes live.'},
              {n:'04 / Grow',t:'Monitor and Scale',d:'Monthly reporting tied to inquiry volume and showing requests, with strategy adjusted around market seasonality and new neighborhood priorities. As your market changes, the content and GBP strategy adapts - not left running the same playbook from month six as month one.'},
            ].map((s,i) => (
              <div key={i} className="re-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{s.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'50+',l:'Agents & Brokerages Ranked'},{v:'185%',l:'Avg. Qualified Lead Growth'},{v:'3x',l:'Avg. Map-Pack Visibility'},{v:'4.8/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="re-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/55 dark:text-white/50 text-xs mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="re-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Markets.{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Real Showings.</span></h2>
            <p className="text-black dark:text-white/60 mt-4">A sample of real estate SEO engagements across individual agents, brokerages, and property management clients. All numbers are post-engagement, measured against verified baselines before the work started.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{rank:'1',name:'Vanguard Realty Group',sub:'Was #19 in map pack',bc:'bg-emerald-500/10 text-emerald-500'},tag:'Brokerage · Multi-Agent',client:'Vanguard Realty Group',s1:'+220%',s1l:'Organic Lead Volume',s2:'3x',s2l:'Map-Pack Rankings',q:'"We\'re now the top-ranked brokerage in three of our core neighborhoods."',qa:'Vanguard Realty Group'},
              {mock:{rank:'2',name:'AirDXB Properties',sub:'Was unranked locally',bc:'bg-vare-purple/10 text-vare-purple'},tag:'Property Management · Dubai',client:'AirDXB',s1:'+150%',s1l:'Rental Inquiry Volume',s2:'4.8',s2l:'Avg. Tendev Rating',q:'"Our rental inquiries finally match the quality of the properties we manage."',qa:'AirDXB Properties'},
              {mock:{rank:'1',name:'Sandy Beach Residences',sub:'Was page 6+',bc:'bg-emerald-500/10 text-emerald-500'},tag:'New Construction · Resort',client:'Sandy Beach Resort',s1:'+90%',s1l:'Pre-Sale Lead Inquiries',s2:'#1',s2l:'Core Community Keyword',q:'"We were ranking for the community name before a single unit was finished."',qa:'Sandy Beach Residences'},
            ].map((cs,i) => (
              <div key={i} className="re-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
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
                    <p className="text-black/60 dark:text-white/55 text-[13px]  leading-[1.6]">{cs.q}</p>
                    <p className="text-black/55 dark:text-white/45 text-xs mt-2">- {cs.qa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center"><Link href="/portfolio" className="inline-flex px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">View All Case Studies</Link></div>
        </div>
      </section>

      {/* ─── Optimized for Search & AI ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="re-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for 2026</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Optimized for Search{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">and AI Real Estate Assistants</span></h2>
              <p className="text-black/65 dark:text-white text-base leading-[1.75] mb-8">Homebuyers increasingly start their property search inside AI tools and chat-based assistants before opening Zillow or calling an agent. The same structured listing data and local authority signals that win map-pack visibility also make your agent or brokerage eligible for citation when AI tools answer &ldquo;who&apos;s the best agent in [neighborhood]&rdquo; - which is now a real search pattern, not a hypothetical future state.</p>
              <div className="space-y-3">
                {['Structured listing and agent schema data built for both search engines and AI citation eligibility','Consistent local entity signals across GBP, citations, and on-site structured data','Review and reputation data published in formats AI tools can parse and cite with confidence','Coordinated directly with Vareweb\'s paid social and web design teams for clients running both'].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/65 dark:text-white/55 text-sm">{item}</span></div>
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">Real Estate SEO{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">FAQ</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-3 text-sm">Straight answers to the questions we hear most often from agents and brokerages.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'How is real estate SEO different from regular local SEO?',a:'Real estate has structural SEO problems that generic local SEO doesn\'t account for - listings that lose all their ranking equity the moment a property sells, MLS syndication pushing the same listing copy to hundreds of other sites before Google can index yours as the original, and competing against Zillow and Realtor.com for searches where they have a 90+ domain authority advantage. Generic SEO strategies built around content marketing and citation building miss these almost entirely. Proper seo services for real estate require a completely different technical playbook built around the specific ways real estate sites accumulate and lose ranking equity.'},
              {q:'Can you really compete with Zillow and Realtor.com in search results?',a:'Not for every keyword, and any real estate seo agency that promises otherwise isn\'t being straight with you. But for hyperlocal, map-pack, and neighborhood-level searches - where local authority and review signals matter more than raw domain size - agents and brokerages consistently outrank the portals. "Real estate agent Lakewood Heights" is a completely different competitive landscape than "Dallas homes for sale." We go after the searches where local expertise wins and stay honest about the ones where it doesn\'t.'},
              {q:'What happens to our content when a listing sells?',a:'Deleting a sold listing page or letting it 404 throws away every backlink, crawl history, and ranking signal that page built during the listing period. The right approach is a 301 redirect into the most relevant evergreen neighborhood page, so the SEO equity carries forward into content that will rank indefinitely rather than resetting to zero on every transaction. We implement this as a standard part of every listing architecture we build.'},
              {q:'Do you work with brokerages with many agents, or just individual agents?',a:'Both. Individual agent engagements focus on personal brand and hyperlocal neighborhood authority. Brokerage engagements require additional architecture to ensure individual agent profiles support the brokerage\'s overall SEO strategy rather than competing against each other for the same keywords and map-pack positions. Cross-agent cannibalization inside a multi-agent brokerage is one of the most common problems we find on initial audits, and it\'s almost never caught before we flag it.'},
              {q:'How long before we see ranking improvements?',a:'Google Business Profile and map-pack improvements typically show measurable movement within 4 to 8 weeks of optimization. Organic content and neighborhood authority gains compound over 3 to 6 months, depending on how competitive your specific market is. In established Texas real estate markets like Dallas, Houston, or Austin, plan for the longer end of that range for competitive neighborhood terms - and for faster movement in less saturated suburban and secondary markets.'},
              {q:'Will this work alongside our paid ads or current website?',a:'Yes. Neighborhood page and listing page improvements often improve paid landing page quality scores at the same time, because the same content depth and schema signals that help organic rankings signal content quality to ad platforms too. Vareweb\'s SEO and web design teams coordinate directly when both engagements run together, so decisions made on one side don\'t inadvertently affect the other.'},
              {q:'Do you provide seo services for real estate agents specifically?',a:'Yes. Our seo services for real estate agents focus on the three areas that move the needle fastest for individual agents: a Google Business Profile fully optimized for "agent near me" and neighborhood-specific searches, genuinely differentiated neighborhood pages that don\'t duplicate the MLS syndication copy Google has already seen on 200 other sites, and an agent authority page built around real transaction history and local credentials rather than a generic bio. Individual agent campaigns typically start showing map-pack movement within 4 to 6 weeks of the GBP work.'},
              {q:'Do you offer seo services for real estate investors?',a:'Yes. Seo services for real estate investors differ from agent SEO in what searches need to rank for. Investors typically need visibility for motivated seller intent ("sell my house fast [city]," "we buy houses [neighborhood]"), off-market deal sourcing terms, and market analysis content that builds topical authority with their acquisition audience - not the buyer-facing neighborhood content that agents prioritize. We build investor SEO strategies around the specific search intent your acquisition model depends on, which is a different set of keywords, content types, and page structures entirely.'},
              {q:'What does a real estate seo company focus on that generic agencies miss?',a:'A real estate seo company that actually specializes in the vertical understands the problems that don\'t appear on generic SEO checklists: how to structure a sold-listing redirect strategy that preserves ranking equity, how to write listing descriptions that don\'t trigger MLS duplicate content problems, which Google Business Profile categories carry the most weight for real estate agents and brokerages in local pack results, and how to build YMYL-compliant E-E-A-T signals for agent profiles from transaction history and credential data. A general agency treats a real estate site like any other local business, and that gap shows up directly in ranking performance within the first few months.'},
              {q:'How do we know if we need a real estate seo agency versus a general SEO firm?',a:'If your listing pages 404 when properties sell, if your listing descriptions match the MLS feed copy syndicated to Zillow, if your Google Business Profile hasn\'t been actively managed in months, or if your neighborhood pages are thin and competing against each other for the same search intent - you need a real estate seo agency, not a generalist. These are real estate-specific structural problems that a general SEO firm rarely identifies as the root cause, because they\'re looking at symptoms without understanding what causes them in this specific vertical. The audit is free - it will show you exactly which category you\'re dealing with.'},
            ].map((faq,i) => (
              <div key={i} className="re-fade">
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

      <ServiceBlogSection
        keyword="real estate SEO"
        heading="Real Estate"
        accentText="Insights"
        fadeClass="re-fade"
        className="bg-gray-50 dark:bg-[#0d1225]/50"
      />

      {/* ─── CTA ─── */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Ranking</span></span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What&apos;s Actually{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Costing You Listing Inquiries</span></h2>
              <p className="text-black dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">Get a free real estate SEO audit from a dedicated real estate seo agency - and see exactly which pages, technical issues, and local signals are holding your rankings and inquiry volume back, with specific fixes rather than a general recommendations list.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Agent SEO Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Audit','Market-Specific Strategy','No Long-Term Lock-In'].map((t,i) => (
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
