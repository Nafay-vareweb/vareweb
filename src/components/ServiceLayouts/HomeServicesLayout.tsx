'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, Search, Phone, MapPin, Wrench, Flame, Droplets, Shield, Clock, AlertTriangle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceBlogSection from '../ServiceBlogSection';

gsap.registerPlugin(ScrollTrigger);

export default function HomeServicesLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [scanStep, setScanStep] = useState(0);
  const [scanning, setScanning] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.hs-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  const scanIssues = [
    { label: 'No Emergency Intent Pages Found', status: 'CRITICAL · Zero dedicated emergency pages', color: 'text-red-400' },
    { label: 'Service Area Coverage: 1 of 15 Towns Visible', status: 'CRITICAL · 14 towns invisible in local search', color: 'text-red-400' },
    { label: 'Review Velocity: 3 Reviews in Past 90 Days', status: 'HIGH · Below map-pack ranking threshold', color: 'text-amber-400' },
    { label: 'No Seasonal Content in Staging', status: 'HIGH · Content ranks too late to capture peak demand', color: 'text-amber-400' },
    { label: 'Call Tracking Not Configured', status: 'MEDIUM · Unable to attribute calls to rankings', color: 'text-amber-400' },
    { label: 'License and Insurance Not Structured in Schema', status: 'MEDIUM · LocalBusiness trust signal missing', color: 'text-amber-400' },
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
              <nav className="hs-fade flex items-center gap-2 text-[13px] text-black/60 dark:text-white/60 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span><span>SEO</span><span>/</span>
                <span className="text-black dark:text-white">Home Services</span>
              </nav>
              <div className="hs-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple animate-pulse" />
                  <span className="text-black/60 dark:text-white/60">SEO for Home Services · Dallas, TX · 2026</span>
                </span>
              </div>
              <h1 className="hs-fade text-[clamp(2rem,4vw,3rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                SEO for Home Services Built for the Call That Comes in at{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">11pm on a Sunday</span>
              </h1>
              <p className="hs-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[520px]">
                Homeowners searching &ldquo;emergency plumber near me&rdquo; at midnight don&apos;t browse past page one. Vareweb delivers local seo for home service contractors across Texas and the USA-HVAC, plumbing, and roofing companies that need to be in the map pack and at the top of the emergency search results when the call happens, not after it goes to a competitor.
              </p>
              <div className="hs-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Local SEO Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">See Case Studies</Link>
              </div>
              <div className="hs-fade flex items-end gap-12">
                {[{v:'275%',l:'Avg. map-pack impression growth'},{v:'70+',l:'Trade businesses ranked'},{v:'+45%',l:'Avg. booked job rate'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            {/* Map Pack Mockup */}
            <div className="hs-fade hidden lg:block">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
                <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
                  <span className="text-xs text-black/55 dark:text-white/50 ml-2">&ldquo;emergency plumber near me&rdquo;</span>
                  <span className="text-xs font-bold text-emerald-500 ml-auto">• LIVE</span>
                </div>
                <div className="p-5 space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {rank:'1',name:'Apex Plumbing and Drain',rating:'4.9★',reviews:'380 reviews',extra:'Open 24/7',highlight:true},
                    {rank:'2',name:'City Wide Plumbers',rating:'4.5★',reviews:'142 reviews',extra:'',highlight:false},
                    {rank:'3',name:'QuickFix Plumbing Co.',rating:'4.6★',reviews:'89 reviews',extra:'',highlight:false},
                  ].map((r,i) => (
                    <div key={i} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${r.highlight ? 'bg-vare-purple text-white' : 'bg-gray-200 dark:bg-white/[0.06] text-black/60 dark:text-white/55'}`}>{r.rank}</div>
                      <div className="flex-1">
                        <p className={`text-sm font-bold ${r.highlight ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{r.name}</p>
                        <p className="text-black/30 dark:text-white/20 text-[11px]">{r.rating} · {r.reviews}{r.extra ? ` · ${r.extra}` : ''}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-3 px-5 pb-5">
                  {[{v:'312',l:'Calls / Mo.'},{v:'68%',l:'Answer Rate'},{v:'4.4m',l:'Avg. Hold Time'}].map((s,i) => (
                    <div key={i} className="rounded-xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] p-3 text-center">
                      <div className="text-sm font-black text-vare-purple">{s.v}</div>
                      <div className="text-[8px] text-black/25 dark:text-white/20 uppercase tracking-wider">{s.l}</div>
                    </div>
                  ))}
                </div>
                <div className="px-5 py-4 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="text-xs font-bold text-black/40 dark:text-white/30 uppercase tracking-widest mb-3">Built For</p>
                  <div className="flex flex-wrap gap-2">
                    {['HVAC Contractors','Plumbing Companies','Roofing Contractors','Multi-Crew Operations','Franchise Locations'].map(p => (
                      <span key={p} className="px-2.5 py-1 rounded-full border border-gray-200 dark:border-white/[0.06] text-black/55 dark:text-white/45 text-[10px]">{p}</span>
                    ))}
                  </div>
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
            {['HVAC Contractors','Plumbing Companies','Roofing Contractors','Multi-Crew Operations','Franchise Locations'].map(p => (
              <span key={p} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Service Area Audit ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hs-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">See What a Local Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Actually Finds</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4 max-w-xl mx-auto">Click to simulate a real home services SEO audit. These are the specific issues we find on nearly every HVAC, plumbing, and roofing site we analyze - not a generic checklist, but the contractor-specific problems that directly cost you booked jobs.</p>
          </div>
          <div className="hs-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
              <div className="flex items-center gap-3"><Wrench className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">Home Services SEO Scanner</span></div>
              <button onClick={runScan} disabled={scanning} className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${scanning ? 'bg-gray-200 dark:bg-white/[0.06] text-black/30 dark:text-white/20 cursor-wait' : 'bg-gradient-to-r from-vare-purple to-vare-pink text-white hover:shadow-lg hover:-translate-y-0.5'}`}>
                {scanning ? 'Scanning...' : scanStep > 0 ? 'Audit Complete' : 'Run Audit'}
              </button>
            </div>
            <div className="p-6 min-h-[320px]">
              {scanStep === 0 && !scanning && (
                <div className="flex flex-col items-center justify-center h-[280px] text-center">
                  <div className="w-16 h-16 rounded-2xl bg-vare-purple/10 flex items-center justify-center mb-4"><Wrench className="w-7 h-7 text-vare-purple" /></div>
                  <p className="text-black/60 dark:text-white/55 text-sm">Click &ldquo;Run Audit&rdquo; to see the most common issues we find on contractor websites</p>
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
                      <p className="text-black/60 dark:text-white/55 text-xs mb-4">Coverage · Responsiveness · Reputation</p>
                      <Link href="/contact" className="inline-flex px-6 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-xs font-bold rounded-full hover:shadow-lg transition-all">Get Your Real Audit - Free</Link>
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
          <div className="hs-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Home Service Companies Lose Jobs to Competitors</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Not generic SEO advice dressed up in contractor language - the specific, recurring problems we find on nearly every HVAC, plumbing, and roofing audit. Every one of these is a revenue leak with a direct fix.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'Missed Calls Quietly Killing Rankings Too',d:'A missed call isn\'t just a lost job - Google\'s local algorithm factors call answer rate and response time into map-pack ranking signals. Every unanswered call after hours is simultaneously lost revenue and a negative engagement signal that slightly reduces how often you show up next time. Over months, that compounds into a meaningful ranking gap.',fix:'Implement call tracking so every call source is attributed correctly, and a missed-call text-back system so no lead goes cold.',fixd:' An answered lead at midnight converts dramatically better than a callback the next morning - and the engagement signal stays clean.'},
              {n:'Pain Point 02',t:'One Homepage Covering a Fifteen-Town Service Area',d:'A contractor serving fifteen towns with a single generic homepage ranks locally only for the town their business address sits in - if they rank locally at all. Every other town in the service area is effectively invisible, even if they\'ve been sending trucks there for years. This is the most common seo for home services problem we find and the highest-leverage fix.',fix:'Build a dedicated page per service area with genuinely local content and signals - not a thin city-name-swap template, but a page that demonstrates real local presence in that specific town.',fixd:' Prioritized by actual job volume so the highest-revenue markets get built first.'},
              {n:'Pain Point 03',t:'Scrambling for Content Every Time the Season Hits',d:'AC searches spike every June, heating searches every October, roof inspection searches every March. Most contractors start thinking about seasonal content the week demand arrives - by which point any content you publish will rank too late to capture the peak. This pattern repeats every year without a planned solution.',fix:'Build seasonal content 8 to 12 weeks ahead of peak demand so it\'s already indexed and ranking before the search volume arrives.',fixd:' The contractors who dominate seasonal HVAC and roofing searches started their content calendar months before you knew the season was coming.'},
              {n:'Pain Point 04',t:'Emergency Searches Going to Competitors Instead',d:'"AC not cooling," "burst pipe emergency," "roof leak right now" are the highest-converting searches in any trade - searches happening in the moment of a real problem, with high urgency and minimal price sensitivity. Most contractor sites have no dedicated page for these searches at all. Someone in a crisis will call the first result that clearly signals availability.',fix:'Build dedicated emergency-service pages with click-to-call front and center, 24/7 availability signals prominently displayed, and urgency-appropriate copy that moves someone from search to call in under thirty seconds.',fixd:' These pages have the highest ROI of any content investment for seo for plumbers and hvac contractor seo.'},
              {n:'Pain Point 05',t:'Zero Visual Proof of Real Work',d:'Letting a stranger onto your roof or into your mechanical room requires trust - and a site with no real job photos, just stock images of smiling technicians, doesn\'t build any of it. For high-ticket trades like roofing, this is the difference between a call that converts to an estimate and one that ends with "I need to get a few more quotes." Visual proof does the selling before you show up.',fix:'Build a real before/after job gallery organized by service type and tied to individual service pages - geotagged where possible, with job details that help homeowners recognize their own situation.',fixd:' Roofing seo services that don\'t include a photo gallery strategy are leaving the highest-trust signal on the table.'},
              {n:'Pain Point 06',t:'Reviews Stuck at Twelve From Three Years Ago',d:'Map-pack ranking weighs review recency and velocity heavily - twelve reviews from 2021 signal a quieter operation, regardless of the star rating. Google actively shows higher-reviewed competitors first in local results, and homeowners trust the provider with fifty recent reviews over the one with a dozen old ones. This gap widens every month without a system to close it.',fix:'Run a consistent, automated post-job review request system so review velocity stays active and current.',fixd:' The contractors dominating local map packs didn\'t get there with a burst of reviews in month one - they run a continuous process that generates 15 to 20 fresh reviews per month on autopilot.'},
            ].map((p,i) => (
              <div key={i} className="hs-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="inline-flex px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider mb-4">{p.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{p.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7] mb-5">{p.d}</p>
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
            <div className="hs-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Nobody Searches &ldquo;HVAC Services.&rdquo; They Search{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">&ldquo;Why Is My AC Leaking Water at 8pm.&rdquo;</span></h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-4">Most seo for home services is built around the keywords a business owner would use to describe themselves - &ldquo;HVAC repair,&rdquo; &ldquo;plumbing company,&rdquo; &ldquo;roofing contractor&rdquo; - not the words an actual homeowner types in a panic with water on the floor or a ceiling fan that stopped moving in July. That mismatch is why so many contractor sites rank for terms that generate zero calls. We build around real search behavior instead: symptom-level searches, emergency intent, and hyperlocal service-area coverage that matches where your trucks actually go.</p>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75]">As a provider of local seo for home service contractors across Texas and the USA, we understand that the goal isn&apos;t a ranking report - it&apos;s a full phone and a full calendar. That means emergency pages that turn a midnight search into a morning appointment, seasonal content built far enough ahead to actually rank before peak demand hits, and a review strategy running continuously in the background because map-pack position doesn&apos;t hold without one. Effective hvac contractor seo, seo services for plumbers, and roofing seo services all run on the same underlying logic: win at the search that happens in the moment of actual need.</p>
            </div>
            <div className="hs-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">Generic Local SEO</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">Vareweb Home Services SEO</span></div>
                </div>
                {[
                  ['One service page per trade','Dedicated page per service area you actually cover'],
                  ['No emergency-intent strategy or pages','Emergency pages built for urgent intent, click-to-call first'],
                  ['Seasonal content built reactively during peak','Seasonal pages built 8 to 12 weeks ahead of demand'],
                  ['Reviews requested inconsistently, if at all','Consistent post-job review system running continuously'],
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

      {/* ─── Local Coverage & Trust ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="hs-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Local Coverage &amp; Trust</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Map-Pack Ranking Is Built{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">From the Ground Up, Not the Top Down</span></h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-8">The contractors dominating the map pack for &ldquo;near me&rdquo; searches in your market didn&apos;t get there with one strong homepage - they built genuine, verifiable local presence across every town they serve. For trades where a homeowner is deciding whether to let someone into their house, trust signals aren&apos;t a nice-to-have layered on top of an SEO strategy. They&apos;re the core of why calls convert.</p>
              <div className="space-y-5">
                {[
                  {code:'GBP',t:'Google Business Profile Optimization',d:'Categories, service areas, posting cadence, and GBP attribute configuration tuned specifically for map-pack ranking in your trade - not the same settings used for a restaurant or retail shop. GBP optimization is the single highest-leverage action available for local seo for home service contractors.'},
                  {code:'LIC',t:'License and Insurance Credibility',d:'Licensing, insurance, and manufacturer certifications displayed prominently and structured in schema - not buried on a footer link nobody reads. A homeowner about to call a roofer or plumber they\'ve never heard of will check for these before they call. Make it impossible to miss.'},
                  {code:'SCH',t:'LocalBusiness and Service Schema',d:'Structured data marking up service areas, emergency availability hours, licensed trades, and service types so rich local results show your actual coverage - not just the city your address sits in. Schema is what makes extended service area coverage visible to local search results.'},
                  {code:'RVW',t:'Review Velocity and Response',d:'A steady, current stream of reviews with timely response handling - both factored directly into map-pack ranking. Review recency matters as much as volume. Fifteen reviews per month beats 300 reviews from three years ago in every local ranking signal Google\'s algorithm currently measures.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/60 dark:text-white/55 text-[13px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hs-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest mb-5">Local Trust Health Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Google Business Profile',v:'Optimized',c:'text-emerald-500'},
                    {l:'Service area pages live',v:'15 / 15',c:'text-emerald-500'},
                    {l:'License and insurance display',v:'Verified',c:'text-emerald-500'},
                    {l:'Review velocity',v:'+18 / month',c:'text-emerald-500'},
                    {l:'Map-pack visibility',v:'Top 3',c:'text-vare-purple'},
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
          <div className="hs-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">SEO for Home Services Engagement</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Local technical work, emergency and seasonal content, and reputation - the three pillars that turn rankings into booked jobs. All run as a single coordinated program, not disconnected deliverables that don&apos;t connect to call volume.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {code:'GBP',t:'Google Business Profile and Map Pack',d:'Full GBP optimization and local citation building targeting the map-pack visibility that drives the highest-intent "near me" calls - the search format where local seo for home service contractors produces the fastest and most measurable results.'},
              {code:'SVC',t:'Service Area Page Build-Out',d:'A dedicated, locally-relevant page for every town and neighborhood you actually serve - not a thin template swap. Each page built with genuine local signals so you rank where your trucks already go, not just where your office sits.'},
              {code:'EMR',t:'Emergency and Urgent-Intent Pages',d:'Dedicated pages built around symptom-level emergency searches - "AC not cooling," "burst pipe," "roof leak after storm" - with click-to-call front and center. These pages are the highest-ROI content investment in seo services for plumbers and hvac contractor seo.'},
              {code:'SSN',t:'Seasonal Content Calendar',d:'HVAC, plumbing, and roofing content built 8 to 12 weeks ahead of seasonal demand peaks - so rankings exist when the search volume arrives, not after it\'s already peaked and moved on. Built specifically around your trade\'s seasonal pattern, not a generic publishing schedule.'},
              {code:'RVW',t:'Review Generation and Reputation',d:'A consistent post-job review request system with response management across Google and trade-specific directories. Running continuously as a program, not a one-time push. The contractors in the map-pack top-3 in your market have this running quietly behind every job completion.'},
              {code:'RPT',t:'Call-Tied Reporting',d:'Monthly reporting connecting rankings and traffic to actual call volume and booked jobs - not an impressions chart that has no correlation with revenue. If the seo for home services work is doing its job, you should be able to see it directly in your call log.'},
            ].map((c,i) => (
              <div key={i} className="hs-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Trade ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hs-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Trade</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Strategy{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">for Your Service</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">HVAC, plumbing, and roofing each have their own search patterns, seasonal timing, and trust requirements. We build the SEO strategy around your actual trade, not a one-size-fits-all contractor playbook applied identically to every client.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {tag:'Seasonal Demand',t:'HVAC Contractors',d:'HVAC is the most seasonally volatile trade in home services - summer AC demand and winter heating demand each peak sharply and require content built months in advance. Effective seo for hvac business also means capturing the emergency and symptom searches that happen off-season: "furnace making banging noise," "heat pump not defrosting," "AC tripping breaker." Our hvac contractor seo strategy covers both the planned seasonal content and the year-round emergency intent.',bullets:['Seasonal AC and heating content calendar','Emergency "no cooling/heating" pages','Maintenance plan and membership SEO','Brand-specific repair content'],stat:'+45%',statl:'avg. booked job rate'},
              {tag:'Always-On Emergency',t:'Plumbing Companies',d:'Plumbing emergencies are year-round and time-critical - the homeowner with water coming through their ceiling at midnight isn\'t comparing quotes. Effective seo for plumbers prioritizes 24/7 availability signals and dedicated emergency pages above everything else. Our seo services for plumbers go after the searches where conversion is highest: "burst pipe emergency," "no hot water," "sewage backup," "toilet won\'t stop running." Winning these terms is worth more than ranking for "plumbing services [city]" by a significant margin.',bullets:['24/7 emergency page optimization','Symptom-based content (leaks, clogs, noise)','Call tracking and missed-call follow-up','Service-area page expansion'],stat:'3x',statl:'faster lead response'},
              {tag:'High-Trust, High-Ticket',t:'Roofing Contractors',d:'A homeowner spending $15,000 on a new roof does more research than someone calling an emergency plumber at 2am. Our seo for roofing company approach prioritizes the trust and comparison stage - before/after job galleries, manufacturer certification display, storm damage and insurance-claim content, and financing page SEO. Our roofing seo services also cover storm season timing, since post-storm insurance work represents a significant share of roofing revenue in Texas and requires content ready before the weather event, not after. Seo services for roofers built for how the job actually gets sold.',bullets:['Before/after job photo galleries','Storm damage and insurance-claim content','Manufacturer certification display','Financing and estimate-focused CTAs'],stat:'+95%',statl:'qualified estimate requests'},
            ].map((c,i) => (
              <div key={i} className="hs-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 flex flex-col">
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
          <div className="hs-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">to Booked Jobs</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Audit',t:'Local and Technical Audit',d:'Full-site crawl, Google Business Profile health check, and a service-area gap analysis mapping where your trucks actually go versus where you currently rank. For Texas contractors, we benchmark against the competitive landscape in your specific markets - Dallas, Houston, Austin, and Fort Worth all look different from a local seo for home service contractors perspective.'},
              {n:'02 / Build',t:'Service Area and Emergency Pages',d:'Dedicated pages built for every town in your service area, plus urgency-intent and symptom-level pages for your specific trade - with schema and call tracking implemented from day one. These pages are built in priority order based on where your highest-revenue markets actually are.'},
              {n:'03 / Schedule',t:'Seasonal Content Calendar',d:'Content built and scheduled 8 to 12 weeks ahead of seasonal demand spikes specific to your trade, so you\'re already ranking before the rush instead of scrambling during it. The calendar is planned annually and adjusted for regional weather patterns and any changes in your service mix.'},
              {n:'04 / Grow',t:'Reviews and Reporting',d:'Ongoing review generation running as a continuous post-job system, with monthly reporting tied to call volume and booked jobs rather than rankings and impressions. Strategy refined every cycle based on what the call data actually shows, not what the keyword report looks like.'},
            ].map((s,i) => (
              <div key={i} className="hs-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{s.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'70+',l:'Trade Businesses Ranked'},{v:'275%',l:'Avg. Map Pack Impressions'},{v:'+45%',l:'Avg. Booked Job Rate'},{v:'4.8/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="hs-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/55 dark:text-white/50 text-xs mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hs-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Trucks.{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Real Booked Jobs.</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">A sample of home services SEO engagements across HVAC, plumbing, and roofing clients in Texas and across the USA. All numbers are post-engagement, measured against verified baselines.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{rank:'1',name:'Apex Home Services',sub:'Was unranked locally'},tag:'HVAC · Multi-Town Coverage',client:'Apex Home Services',s1:'+45%',s1l:'Booked Jobs',s2:'<1min',s2l:'Response Time',q:'"We stopped losing after-hours calls to competitors the week this went live."',qa:'Apex Home Services'},
              {mock:{rank:'1',name:'City Wide Plumbing Co.',sub:'Was #18 locally'},tag:'Plumbing · Emergency Service',client:'City Wide Plumbing Co.',s1:'+210%',s1l:'Emergency Call Volume',s2:'4.9★',s2l:'Avg. Review Rating',q:'"Our emergency line rings constantly now, and we know exactly why."',qa:'City Wide Plumbing Co.'},
              {mock:{rank:'2',name:'Summit Roofing and Exteriors',sub:'Was page 3'},tag:'Roofing · Storm Restoration',client:'Summit Roofing and Exteriors',s1:'+95%',s1l:'Estimate Requests',s2:'+62',s2l:'Job Photos Published',q:'"Homeowners tell us they trusted us before we even showed up, because of the photos."',qa:'Summit Roofing and Exteriors'},
            ].map((cs,i) => (
              <div key={i} className="hs-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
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
                    <p className="text-black/55 dark:text-white/45 text-xs mt-2">- {cs.qa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center"><Link href="/portfolio" className="inline-flex px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">View All Case Studies</Link></div>
        </div>
      </section>

      {/* ─── Connected to Follow-Up ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="hs-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Connected to Follow-Up</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Ranking Higher Only Matters{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">If the Call Gets Answered</span></h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-8">SEO can get the phone to ring. A missed call still loses the job - and quietly weakens the engagement signals your map-pack ranking depends on over time. We coordinate directly with our GHL automation team so every call and form fill gets instant follow-up, even after hours when the highest-converting emergency calls typically come in.</p>
              <div className="space-y-3">
                {[
                  'Call tracking tied directly to ranking and ad performance so every lead source is attributed correctly',
                  'Missed-call text-back automation available for after-hours leads that would otherwise go cold overnight',
                  'Coordinated directly with our GHL automation team for clients running both SEO and follow-up',
                  'Shared reporting across SEO and lead follow-up so you can see the full picture from search to booked job',
                ].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/65 dark:text-white/55 text-sm">{item}</span></div>
                ))}
              </div>
            </div>
            <div className="hs-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <p className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest mb-5">call-and-lead-health.js</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Avg. call answer rate',v:'92%',c:'text-emerald-500'},
                    {l:'Missed-call follow-up',v:'Automated',c:'text-emerald-500'},
                    {l:'After-hours coverage',v:'Active',c:'text-emerald-500'},
                    {l:'Lead source tracking',v:'Connected',c:'text-emerald-500'},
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
          <div className="hs-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">Home Services SEO{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-3 text-sm">Straight answers to the questions we hear most from contractors and trade business owners. Not on the list?{' '}<Link href="/contact" className="text-vare-purple hover:underline">Reach out directly.</Link></p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'How is seo for home services different from regular local SEO?',a:'Home services has specific search patterns that generic local SEO doesn\'t account for - emergency search intent that requires dedicated pages optimized for urgent behavior, severe seasonality that requires content built 8 to 12 weeks ahead of demand spikes, and trust deficits unique to letting a stranger into your home that review velocity and visual proof address directly. A generic local SEO playbook optimizes your homepage and builds a few citations. Effective seo for home services requires service-area page build-out for every town you actually cover, symptom-level emergency pages, and a post-job review generation system running continuously alongside it.'},
              {q:'We serve a lot of towns - do we need a page for every one of them?',a:'Generally yes, if you\'re actually generating business there. A single service-area page with genuinely local content outperforms one generic homepage trying to rank across a fifteen-town service zone by a significant margin. Google\'s local algorithm interprets a dedicated town page as real local presence, where a homepage mentioning multiple towns in small print reads as a single-location business. We prioritize build-out based on where your actual job volume is highest and where the competitive gap is widest - not an equal template drop for every town on your coverage map.'},
              {q:'How far ahead do you build seasonal content?',a:'Typically 8 to 12 weeks ahead of peak demand, because content needs time to get indexed and accumulate ranking signals before the season\'s search volume arrives. We build a calendar around your trade\'s specific pattern - AC content in early spring, heating content in early fall, roofing inspection and storm-damage content before Texas\'s spring storm season. Contractors who build content the week demand peaks are always too late. The ones at the top of the map pack during your busiest months started planning months earlier.'},
              {q:'Can you help with our Google reviews?',a:'Yes. We build a consistent, systematized post-job review request process tied to your actual service completion workflow, with response management included. We never generate fake reviews or pay for them - the strategy is making it frictionless for real, satisfied customers to leave one while the job is still fresh in their mind. Review recency and velocity are direct map-pack ranking signals, not just trust indicators for homeowners reading your profile.'},
              {q:'How long before we see ranking improvements?',a:'Google Business Profile and map-pack improvements typically show measurable movement within 4 to 6 weeks of optimization. Service-area page rankings and broader organic gains compound over 3 to 6 months, depending on competition in your specific market. In competitive Texas markets like Dallas, Houston, and Austin, plan for the longer end of that range. In less saturated suburban and secondary markets, movement often comes faster because the existing competition is optimized poorly.'},
              {q:'Do you also handle missed-call follow-up or just rankings?',a:'The SEO engagement focuses on rankings and visibility. For missed-call text-back and lead follow-up automation, we work directly alongside our GHL automation team - many contractors run both because a ranking improvement that generates calls you miss is only half the system. We coordinate reporting across both channels so you can see the full picture from first search impression to booked job and identify where leads are actually dropping out.'},
              {q:'Do you offer hvac contractor seo and seo for hvac business specifically?',a:'Yes. Our hvac contractor seo and seo for hvac business services are built around HVAC\'s specific seasonal volatility - summer cooling demand and winter heating demand each need their own content strategy built months ahead. We build dedicated pages for symptom-level searches like "AC not cooling," "furnace won\'t turn on," "heat pump making noise," and "why is my AC blowing warm air" - searches that convert at a much higher rate than generic "HVAC services [city]" terms. Maintenance plan and membership SEO is also part of the HVAC-specific scope, since recurring service revenue significantly changes the ROI math of ranking.'},
              {q:'What does seo for plumbers actually focus on compared to generic local SEO?',a:'Effective seo for plumbers prioritizes emergency and urgency intent above everything else, because the searches that produce the most valuable plumbing calls happen at the moment of a real problem. Our seo services for plumbers build dedicated pages for high-intent emergency searches - "burst pipe emergency," "24/7 plumber near me," "no hot water," "toilet won\'t stop running," "sewage backup in basement" - with click-to-call front and center and 24/7 availability prominently displayed. A plumbing site that only ranks for "plumbing services [city]" is missing the majority of its highest-converting traffic to the contractors who built around emergency intent.'},
              {q:'What does seo for roofing company include and what are your roofing seo services?',a:'Roofing is a higher-ticket, lower-frequency trade than HVAC or plumbing, which changes the SEO strategy. Our seo for roofing company engagements prioritize trust signals over urgency - before/after job photo galleries, manufacturer certification display, storm damage and insurance claim content, and financing page SEO. Homeowners spending $12,000 to $18,000 on a new roof research contractors more carefully than they do for an emergency plumber. Our roofing seo services are built to win at the research and comparison stage. In Texas, storm season timing is also a specific priority - a meaningful share of roofing revenue is post-storm insurance work, and content needs to exist before weather events, not after them. Seo services for roofers that don\'t include storm season content planning are leaving significant revenue on the table.'},
              {q:'Are you a local seo for home service contractors provider based in Texas?',a:'Yes. Vareweb is based in Dallas, Texas, delivering seo for home services to HVAC companies, plumbing businesses, and roofing contractors across Texas and throughout the USA. We\'ve ranked home service businesses in Dallas-Fort Worth, Houston, Austin, San Antonio, and surrounding markets. As a Texas-based provider of local seo for home service contractors, we understand the regional demand patterns, seasonal timing specific to Texas\'s climate, and the competitive landscape in major Texas metros. If you\'re looking for a home services SEO team with trade-specific results and transparent reporting, get in touch for a free audit.'},
            ].map((faq,i) => (
              <div key={i} className="hs-fade">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-6 text-left">
                  <span className={`text-base font-bold transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{faq.q}</span>
                  <span className={`text-vare-purple transition-transform duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openFaq === i ? 'max-h-[32rem] opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceBlogSection
        keyword="home services SEO plumber HVAC"
        heading="Home Services SEO"
        accentText="Insights"
        fadeClass="hs-fade"
      />

      {/* ─── CTA ─── */}
      <section className="py-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Ranking</span></span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What&apos;s Actually{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Costing You Booked Jobs</span></h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">Get a free local SEO audit and see exactly which service areas, pages, and technical issues are costing you calls - from a Texas-based team that builds seo for home services around your actual trade, not a generic contractor template.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Local SEO Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Audit','Trade-Specific Strategy','No Long-Term Lock-In'].map((t,i) => (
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
