'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, Search, Phone, MapPin, Wrench, Flame, Droplets, Shield, Clock, AlertTriangle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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
    { label: 'Checking missed-call rate & response time...', status: '32% calls unanswered', color: 'text-red-400' },
    { label: 'Scanning service area page coverage...', status: '11 of 15 towns missing', color: 'text-red-400' },
    { label: 'Emergency search intent pages...', status: 'No dedicated pages', color: 'text-amber-400' },
    { label: 'Seasonal content readiness...', status: '0 pages built ahead', color: 'text-amber-400' },
    { label: 'Google Business Profile health...', status: '4 fields incomplete', color: 'text-amber-400' },
    { label: 'Review velocity & recency...', status: 'Last review 3 months ago', color: 'text-red-400' },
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
              <nav className="hs-fade flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span><span>SEO</span><span>/</span>
                <span className="text-black dark:text-white">Home Services</span>
              </nav>
              <div className="hs-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">SEO for Home Services</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/40 dark:text-white/40">2026</span>
                </span>
              </div>
              <h1 className="hs-fade text-[clamp(2.2rem,5vw,4rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                SEO Built for<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">When Someone Needs You Right Now</span>
              </h1>
              <p className="hs-fade text-black/60 dark:text-white/45 text-[16px] leading-[1.75] mb-10 max-w-[520px]">
                Local SEO for HVAC, plumbing, and roofing companies built around how homeowners actually search — &ldquo;emergency plumber near me,&rdquo; not &ldquo;plumbing services.&rdquo; We get you into the map pack and the phone ringing, not just into a ranking report.
              </p>
              <div className="hs-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Local SEO Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">See Case Studies</Link>
              </div>
              <div className="hs-fade flex items-end gap-12">
                {[{v:'275%',l:'Avg. map-pack impression growth'},{v:'70+',l:'Trade businesses ranked'},{v:'+45%',l:'Avg. booked job rate'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            {/* Map Pack Mockup */}
            <div className="hs-fade hidden lg:block">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
                <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
                  <span className="text-[11px] text-black/30 dark:text-white/25 ml-2">&ldquo;emergency plumber near me&rdquo;</span>
                </div>
                <div className="p-5 space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {rank:'1',name:'Apex Plumbing & Drain',rating:'4.9★',reviews:'380 reviews',extra:'Open 24/7',highlight:true},
                    {rank:'2',name:'City Wide Plumbers',rating:'4.5★',reviews:'142 reviews',extra:'',highlight:false},
                    {rank:'3',name:'QuickFix Plumbing Co.',rating:'4.6★',reviews:'89 reviews',extra:'',highlight:false},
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
                <div className="grid grid-cols-3 gap-3 px-5 pb-5">
                  {[{v:'312',l:'Calls / Mo.'},{v:'68%',l:'Answer Rate'},{v:'4.4min',l:'Avg. Hold Time'}].map((s,i) => (
                    <div key={i} className="rounded-xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] p-3 text-center">
                      <div className="text-sm font-black text-vare-purple">{s.v}</div>
                      <div className="text-[8px] text-black/25 dark:text-white/20 uppercase tracking-wider">{s.l}</div>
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
            {['HVAC Contractors','Plumbing Companies','Roofing Contractors','Multi-Crew Operations','Franchise Locations'].map(p => (
              <span key={p} className="text-black/60 dark:text-white/50 text-[11px] sm:text-xs lg:text-sm font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Service Area Audit ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hs-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">See What a Local Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Actually Finds</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4 max-w-xl mx-auto">Click to simulate a real home services SEO audit. These are the issues we find on nearly every contractor site we analyze.</p>
          </div>
          <div className="hs-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
              <div className="flex items-center gap-3"><Wrench className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">Home Services SEO Scanner</span></div>
              <button onClick={runScan} disabled={scanning} className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${scanning ? 'bg-gray-200 dark:bg-white/[0.06] text-black/30 dark:text-white/20 cursor-wait' : 'bg-gradient-to-r from-vare-purple to-vare-pink text-white hover:shadow-lg hover:-translate-y-0.5'}`}>
                {scanning ? 'Scanning...' : scanStep > 0 ? 'Run Again' : 'Run Audit'}
              </button>
            </div>
            <div className="p-6 min-h-[320px]">
              {scanStep === 0 && !scanning && (
                <div className="flex flex-col items-center justify-center h-[280px] text-center">
                  <div className="w-16 h-16 rounded-2xl bg-vare-purple/10 flex items-center justify-center mb-4"><Wrench className="w-7 h-7 text-vare-purple" /></div>
                  <p className="text-black/40 dark:text-white/30 text-sm">Click &ldquo;Run Audit&rdquo; to see the most common issues we find on contractor websites</p>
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
                      <p className="text-black/40 dark:text-white/35 text-xs mb-4">Coverage · Responsiveness · Reputation</p>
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
          <div className="hs-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Home Service Companies Lose Jobs to Competitors</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Not generic SEO advice — the specific, recurring problems we find on nearly every HVAC, plumbing, and roofing audit.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'Missed Calls Quietly Killing Rankings Too',d:'A missed call isn\'t just a lost job — call answer rate and response time are engagement signals Google\'s local algorithm factors into who it shows next time.',fix:'Implement call tracking',fixd:'and missed-call follow-up so every lead gets captured and every signal stays strong.'},
              {n:'Pain Point 02',t:'One Homepage Covering a Fifteen-Town Service Area',d:'A contractor serving fifteen towns with a single generic homepage is invisible in local search results everywhere except the town their address sits in.',fix:'Build a dedicated page per service area',fixd:', each with local content and signals — not a thin city name swapped into a template.'},
              {n:'Pain Point 03',t:'Scrambling for Content Every Time the Season Hits',d:'AC searches spike every summer, heating every winter, roof inspections every spring — and most contractors only start building content once demand has already arrived.',fix:'Build seasonal pages months ahead',fixd:', so you\'re already ranking when the weather — and the searches — actually hit.'},
              {n:'Pain Point 04',t:'Emergency Searches Going to Competitors Instead',d:'"AC not cooling," "burst pipe," "roof leak now" are the highest-intent searches in the entire trade — and most sites have no page built to capture them at all.',fix:'Build dedicated emergency-service pages',fixd:'with click-to-call front and center, optimized for urgent search intent.'},
              {n:'Pain Point 05',t:'Zero Visual Proof of Real Work',d:'Letting a stranger into your home or onto your roof requires trust — and a site with no real job photos, just stock images, doesn\'t build any.',fix:'Build a real before/after job gallery',fixd:'tied to service pages, since visual proof converts better than any amount of copy.'},
              {n:'Pain Point 06',t:'Reviews Stuck at Twelve From Three Years Ago',d:'Map-pack ranking weighs review volume and recency heavily — a dozen old reviews look weaker than fifty recent ones, even with a similar star rating.',fix:'Run a consistent post-job review request',fixd:'system, so review velocity stays strong instead of stalling out.'},
            ].map((p,i) => (
              <div key={i} className="hs-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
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
            <div className="hs-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Nobody Searches &ldquo;HVAC Services.&rdquo;{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">They Search &ldquo;Why Is My AC Leaking Water.&rdquo;</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-4">Most home services SEO is built around the keywords a business owner would use to describe themselves — not the words an actual homeowner types in a panic at 9pm. That mismatch is why so many contractor sites rank for nothing that actually generates a phone call.</p>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75]">We build around real search behavior instead: emergency intent, symptom-level searches (&ldquo;water heater making noise,&rdquo; &ldquo;AC blowing warm air&rdquo;), and hyperlocal service-area coverage. Combined with a map-pack strategy built on real review velocity and call tracking, that&apos;s what turns rankings into booked jobs instead of just traffic.</p>
            </div>
            <div className="hs-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">Generic Local SEO</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">VareWeb Home Services SEO</span></div>
                </div>
                {[
                  ['One service page per trade','Dedicated page per service area'],
                  ['No emergency-intent strategy','Emergency pages built for urgent intent'],
                  ['Seasonal content built reactively','Seasonal pages built months ahead'],
                  ['Reviews requested inconsistently','Consistent post-job review system'],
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

      {/* ─── Local Coverage & Trust ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="hs-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Local Coverage &amp; Trust</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Map-Pack Ranking Is Built{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">From the Ground Up, Not the Top Down</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">The businesses that dominate the map pack for &ldquo;near me&rdquo; searches didn&apos;t get there with one strong homepage — they built genuine local presence and trust signals across every town they serve, backed by proof real customers can verify.</p>
              <div className="space-y-5">
                {[
                  {code:'GBP',t:'Google Business Profile Optimization',d:'Categories, service areas, and posting cadence tuned specifically for map-pack ranking.'},
                  {code:'LIC',t:'License & Insurance Credibility',d:'Licensing, insurance, and certification signals built prominently into the site, not buried on a footer link.'},
                  {code:'SCH',t:'LocalBusiness & Service Schema',d:'Structured data marking up service areas, hours, and emergency availability for rich local results.'},
                  {code:'RVW',t:'Review Velocity & Response',d:'A steady, current stream of reviews with timely responses — both factored directly into local ranking.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/40 dark:text-white/35 text-[12px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hs-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-5">Local Trust Health Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Google Business Profile',v:'Optimized ✓',c:'text-emerald-500'},
                    {l:'Service area pages live',v:'15 / 15',c:'text-emerald-500'},
                    {l:'License & insurance display',v:'Verified ✓',c:'text-emerald-500'},
                    {l:'Review velocity',v:'+18 / month',c:'text-emerald-500'},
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
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hs-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Home Services SEO Engagement</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Local technical work, content, and reputation — the three pillars that actually move rankings and booked jobs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'GBP',t:'Google Business Profile & Map Pack',d:'Full GBP optimization and local citation building targeting the map-pack visibility that drives the highest-intent calls.'},
              {code:'SVC',t:'Service Area Page Build-Out',d:'A dedicated, locally-relevant page for every town and neighborhood you actually serve — not a thin template swap.'},
              {code:'EMR',t:'Emergency & Urgent-Intent Pages',d:'Dedicated pages built around urgent search behavior, with click-to-call and availability front and center.'},
              {code:'SSN',t:'Seasonal Content Calendar',d:'AC, heating, and roofing content built months ahead of seasonal demand spikes, not scrambled together during them.'},
              {code:'RVW',t:'Review Generation & Reputation',d:'A consistent post-job review request system, with response management across Google and trade-specific directories.'},
              {code:'RPT',t:'Call-Tied Reporting',d:'Monthly reporting connecting rankings and traffic to actual call volume and booked jobs, not just impressions.'},
            ].map((c,i) => (
              <div key={i} className="hs-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{c.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Trade ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hs-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Trade</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Strategy{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">For Your Service</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">HVAC, plumbing, and roofing each have their own seasonal patterns and search behavior. We build around your actual trade, not a one-size-fits-all local SEO template.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {tag:'Seasonal Demand',t:'HVAC Contractors',d:'The most seasonally volatile trade in home services — summer AC and winter heating demand each need their own content ahead of time.',bullets:['Seasonal AC & heating content calendar','Emergency "no cooling/heating" pages','Maintenance plan & membership SEO','Brand-specific repair content'],stat:'+45%',statl:'avg. booked job rate'},
              {tag:'Always-On Emergency',t:'Plumbing Companies',d:'Plumbing emergencies happen year-round, making 24/7 availability and emergency-page strategy the top priority.',bullets:['24/7 emergency page optimization','Symptom-based content (leaks, clogs, noise)','Call tracking & missed-call follow-up','Service-area page expansion'],stat:'3x',statl:'faster lead response'},
              {tag:'High-Trust, High-Ticket',t:'Roofing Contractors',d:'Higher-ticket, lower-frequency jobs mean trust signals and visual proof matter more than almost any other trade.',bullets:['Before/after job photo galleries','Storm damage & insurance-claim content','Manufacturer certification display','Financing & estimate-focused CTAs'],stat:'+95%',statl:'qualified estimate requests'},
            ].map((c,i) => (
              <div key={i} className="hs-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 flex flex-col">
                <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3">{c.tag}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{c.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6] mb-5">{c.d}</p>
                <ul className="space-y-2 mb-6 flex-1">{c.bullets.map((b,j) => <li key={j} className="flex items-start gap-2 text-[11px] text-black/45 dark:text-white/35"><span className="mt-1 text-black/20 dark:text-white/15">—</span>{b}</li>)}</ul>
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/[0.04]"><span className="text-vare-purple text-lg font-black">{c.stat}</span><span className="text-black/30 dark:text-white/20 text-[10px] ml-1.5">{c.statl}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Process + Stats ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hs-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">to Booked Jobs</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Audit',t:'Local & Technical Audit',d:'Full-site crawl, Google Business Profile health check, and a service-area gap analysis across your actual coverage zone.'},
              {n:'02 / Build',t:'Service Area & Emergency Pages',d:'Dedicated pages built for every town you serve plus urgent-intent searches, with schema and call tracking implemented.'},
              {n:'03 / Schedule',t:'Seasonal Content Calendar',d:'Content built and scheduled months ahead of seasonal demand, so you\'re ranking before the rush, not during it.'},
              {n:'04 / Grow',t:'Reviews & Reporting',d:'Ongoing review generation and monthly reporting tied to call volume and booked jobs, refined every cycle.'},
            ].map((s,i) => (
              <div key={i} className="hs-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{s.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'70+',l:'Trade Businesses Ranked'},{v:'275%',l:'Avg. Map-Pack Impressions'},{v:'+45%',l:'Avg. Booked Job Rate'},{v:'4.8/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="hs-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hs-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Trucks,{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Real Booked Jobs</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A sample of home services SEO engagements across HVAC, plumbing, and roofing clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{rank:'1',name:'Apex Home Services',sub:'Was unranked locally'},tag:'HVAC · Multi-Town Coverage',client:'Apex Home Services',s1:'+45%',s1l:'Booked Jobs',s2:'<1min',s2l:'Response Time',q:'"We stopped losing after-hours calls to competitors the week this went live."',qa:'Apex Home Services'},
              {mock:{rank:'1',name:'City Wide Plumbing Co.',sub:'Was #18 locally'},tag:'Plumbing · Emergency Service',client:'City Wide Plumbing Co.',s1:'+210%',s1l:'Emergency Call Volume',s2:'4.9★',s2l:'Avg. Review Rating',q:'"Our emergency line rings constantly now, and we know exactly why."',qa:'City Wide Plumbing Co.'},
              {mock:{rank:'2',name:'Summit Roofing & Exteriors',sub:'Was page 3'},tag:'Roofing · Storm Restoration',client:'Summit Roofing & Exteriors',s1:'+95%',s1l:'Estimate Requests',s2:'+62',s2l:'Job Photos Published',q:'"Homeowners tell us they trusted us before we even showed up, because of the photos."',qa:'Summit Roofing & Exteriors'},
            ].map((cs,i) => (
              <div key={i} className="hs-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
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

      {/* ─── Connected to Follow-Up ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="hs-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Connected to Follow-Up</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Ranking Higher Only Matters{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">If the Call Gets Answered</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">SEO can get the phone to ring, but a missed call still loses the job — and quietly weakens the engagement signals your rankings depend on. We coordinate directly with our GHL automation team so every call and form fill gets instant follow-up, even after hours.</p>
              <div className="space-y-3">
                {['Call tracking tied to ranking & ad performance','Missed-call text-back automation available','Coordinated with our GHL automation team','Shared reporting across SEO and follow-up'].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/50 dark:text-white/40 text-sm">{item}</span></div>
                ))}
              </div>
            </div>
            <div className="hs-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Avg. call answer rate',v:'92% ✓',c:'text-emerald-500'},
                    {l:'Missed-call follow-up',v:'Automated •',c:'text-emerald-500'},
                    {l:'After-hours coverage',v:'Active ✓',c:'text-emerald-500'},
                    {l:'Lead source tracking',v:'Connected ✓',c:'text-emerald-500'},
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">Home Services SEO{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">FAQ</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-3 text-sm">Straight answers to the questions we hear most often from contractors and trade business owners.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'How is home services SEO different from regular local SEO?',a:'Home services has unique patterns generic local SEO doesn\'t account for — emergency search intent, severe seasonality, and trust deficits unique to letting a stranger into your home. We build specifically around those rather than a generic local-business playbook.'},
              {q:'We serve a lot of towns — do we need a page for every one of them?',a:'Generally yes, if you\'re actually generating business there. A single page per town with genuinely local content outperforms one generic page trying to rank everywhere, and we prioritize build-out based on where your actual job volume is highest.'},
              {q:'How far ahead do you build seasonal content?',a:'Typically 8 to 12 weeks ahead of peak demand, since content needs time to get indexed and start ranking before the season\'s actual search volume arrives. We build a calendar around your trade\'s specific seasonal pattern.'},
              {q:'Can you help with our Google reviews?',a:'Yes — we build a consistent, automated post-job review request system and help with response management. We never generate fake reviews or pay for them; the strategy is making it easy for real, satisfied customers to leave one.'},
              {q:'How long before we see ranking improvements?',a:'Google Business Profile and map-pack improvements can show movement within 4 to 6 weeks. Service-area page rankings and broader organic gains typically compound over 3 to 6 months, depending on competition in your market.'},
              {q:'Do you also handle missed-call follow-up or just rankings?',a:'Our SEO engagement focuses on rankings and visibility, but we work directly alongside our GHL automation team for missed-call text-back and follow-up — many clients run both, since ranking improvements are wasted if calls aren\'t answered.'},
            ].map((faq,i) => (
              <div key={i} className="hs-fade">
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
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What&apos;s Actually{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Costing You Booked Jobs</span></h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">Get a free local SEO audit and see exactly which service areas, pages, and technical issues are costing you calls.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Local SEO Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Audit','Trade-Specific Strategy','No Long-Term Lock-In'].map((t,i) => (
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
