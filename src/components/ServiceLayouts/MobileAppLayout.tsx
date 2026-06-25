'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import {
  CheckCircle, ArrowRight, ChevronDown, Smartphone, Shield,
  Zap, Database, BarChart3, Star,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MobileAppLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.ma-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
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
        <div className="absolute bottom-1/4 right-1/6 w-[500px] h-[500px] bg-vare-pink/[0.03] dark:bg-vare-pink/[0.04] rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <div className="ma-fade mb-10">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">Mobile App Development</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/40 dark:text-white/40">2026</span>
                </span>
              </div>
              <h1 className="ma-fade text-[clamp(2.5rem,5vw,4.5rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Apps Built to<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Launch, Rank, and Last</span>
              </h1>
              <p className="ma-fade text-black/60 dark:text-white/45 text-[17px] leading-[1.75] mb-10 max-w-[540px]">
                Native iOS and Android development, or a single cross-platform codebase — built from product strategy through App Store and Play Store launch, with the backend and post-launch support to keep it running.
              </p>
              <div className="ma-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free App Consultation
                </Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                  See Our Apps
                </Link>
              </div>
              {/* Stats */}
              <div className="ma-fade flex items-end gap-12">
                <div>
                  <div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">90+</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">Apps shipped to production</div>
                </div>
                <div>
                  <div className="text-[1.4rem] md:text-[2rem] font-black text-black dark:text-white leading-none">4.7★</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">Avg. App Store rating</div>
                </div>
                <div>
                  <div className="text-[1.4rem] md:text-[2rem] font-black text-black dark:text-white leading-none">3–5mo</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">Avg. build to launch</div>
                </div>
              </div>
            </div>

            {/* Right — Phone mockup */}
            <div className="ma-fade flex justify-center">
              <div className="relative w-[240px] sm:w-[260px]">
                {/* Build badge */}
                <div className="absolute -left-20 md:-left-28 top-6 z-10 inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#0d1225] shadow-lg dark:shadow-none text-[11px]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-black dark:text-white font-bold">Build passing</span>
                </div>

                {/* Phone */}
                <div className="rounded-[2.5rem] border-[3px] border-gray-300 dark:border-white/[0.1] bg-gray-50 dark:bg-[#0d1225] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
                  {/* Notch + status bar */}
                  <div className="relative flex items-center justify-between px-6 pt-3 pb-1.5 bg-gray-100/50 dark:bg-white/[0.02]">
                    <span className="text-[9px] font-semibold text-black/40 dark:text-white/30">9:41</span>
                    <div className="absolute left-1/2 -translate-x-1/2 top-1.5 w-24 h-[22px] bg-black dark:bg-white/10 rounded-full" />
                    <span className="text-[9px] text-black/30 dark:text-white/25">••• 100%</span>
                  </div>

                  {/* App screen */}
                  <div className="px-4 pt-5 pb-4 min-h-[420px] sm:min-h-[460px] flex flex-col">
                    <div className="flex-1 space-y-3.5">
                      {/* Tab 0: Home */}
                      {activeTab === 0 && (<>
                        <h3 className="text-black dark:text-white font-black text-lg px-1">Your App</h3>
                        <div className="rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-4 flex items-center gap-3 hover:border-vare-purple/30 transition-colors cursor-pointer">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-vare-purple/20 to-vare-pink/10 flex items-center justify-center flex-shrink-0"><Smartphone className="w-5 h-5 text-vare-purple" /></div>
                          <div className="flex-1 min-w-0"><div className="h-2.5 bg-black/12 dark:bg-white/15 rounded w-full mb-1.5" /><div className="h-2 bg-black/6 dark:bg-white/8 rounded w-3/4" /></div>
                        </div>
                        <div className="rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-4 flex items-center gap-3 hover:border-vare-purple/30 transition-colors cursor-pointer">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-vare-purple/15 to-vare-purple-light/10 flex items-center justify-center flex-shrink-0"><Shield className="w-5 h-5 text-vare-purple-light" /></div>
                          <div className="flex-1 min-w-0"><div className="h-2.5 bg-black/10 dark:bg-white/12 rounded w-5/6 mb-1.5" /><div className="h-2 bg-black/5 dark:bg-white/6 rounded w-2/3" /></div>
                        </div>
                        <div className="rounded-2xl bg-gradient-to-r from-vare-purple/10 to-vare-pink/5 dark:from-vare-purple/15 dark:to-vare-pink/10 border border-vare-purple/15 dark:border-vare-purple/20 p-3 flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-vare-purple flex items-center justify-center flex-shrink-0"><Zap className="w-4 h-4 text-white" /></div>
                          <div className="flex-1 min-w-0"><div className="text-[10px] font-bold text-black dark:text-white">Push notification</div><div className="text-[9px] text-black/40 dark:text-white/35">New update available</div></div>
                        </div>
                      </>)}

                      {/* Tab 1: Reviews */}
                      {activeTab === 1 && (<>
                        <h3 className="text-black dark:text-white font-black text-lg px-1">Reviews</h3>
                        {[
                          { name: 'Sarah M.', stars: 5, text: 'Best app I\'ve used!' },
                          { name: 'James K.', stars: 5, text: 'Clean design, fast.' },
                          { name: 'Emily R.', stars: 4, text: 'Love the features.' },
                        ].map((r, i) => (
                          <div key={i} className="rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-3">
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[10px] font-bold text-black dark:text-white">{r.name}</span>
                              <div className="flex gap-0.5">{Array.from({length: r.stars}).map((_, j) => <span key={j} className="text-amber-400 text-[8px]">★</span>)}</div>
                            </div>
                            <p className="text-[9px] text-black/40 dark:text-white/35 ">&ldquo;{r.text}&rdquo;</p>
                          </div>
                        ))}
                      </>)}

                      {/* Tab 2: Stats */}
                      {activeTab === 2 && (<>
                        <h3 className="text-black dark:text-white font-black text-lg px-1">Analytics</h3>
                        <div className="grid grid-cols-2 gap-2">
                          {[{ v: '2.1K', l: 'Users' }, { v: '4.8★', l: 'Rating' }, { v: '92%', l: 'Retention' }, { v: '3.2m', l: 'Sessions' }].map((s, i) => (
                            <div key={i} className="rounded-xl bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-3 text-center">
                              <div className="text-vare-purple text-base font-black leading-none">{s.v}</div>
                              <div className="text-[7px] text-black/25 dark:text-white/20 mt-1 uppercase">{s.l}</div>
                            </div>
                          ))}
                        </div>
                        <div className="rounded-xl bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-3">
                          <div className="text-[9px] text-black/30 dark:text-white/25 mb-2">Daily Active Users</div>
                          <div className="flex items-end gap-1 h-12">{[40,55,35,65,50,75,60,80,70,85].map((h,i) => <div key={i} className="flex-1 bg-vare-purple/25 rounded-sm" style={{height:`${h}%`}} />)}</div>
                        </div>
                      </>)}

                      {/* Tab 3: Data */}
                      {activeTab === 3 && (<>
                        <h3 className="text-black dark:text-white font-black text-lg px-1">Settings</h3>
                        {['Push Notifications', 'Dark Mode', 'Biometric Login', 'Data Sync'].map((item, i) => (
                          <div key={i} className="rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-3.5 flex items-center justify-between">
                            <span className="text-[11px] text-black/60 dark:text-white/50 font-medium">{item}</span>
                            <div className={`w-8 h-4 rounded-full ${i < 2 ? 'bg-vare-purple' : 'bg-gray-200 dark:bg-white/10'} relative`}>
                              <div className={`w-3 h-3 rounded-full bg-white absolute top-0.5 transition-all ${i < 2 ? 'right-0.5' : 'left-0.5'}`} />
                            </div>
                          </div>
                        ))}
                      </>)}
                    </div>

                    {/* Tab bar — interactive */}
                    <div className="flex items-center justify-around pt-3 border-t border-gray-200 dark:border-white/[0.06]">
                      {[
                        { Icon: Smartphone, label: 'Home' },
                        { Icon: Star, label: 'Reviews' },
                        { Icon: BarChart3, label: 'Stats' },
                        { Icon: Database, label: 'Data' },
                      ].map((tab, n) => (
                        <button key={n} onClick={() => setActiveTab(n)} className="flex flex-col items-center gap-0.5 group">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 ${activeTab === n ? 'bg-vare-purple scale-110' : 'bg-gray-100 dark:bg-white/[0.04] hover:bg-gray-200 dark:hover:bg-white/[0.08]'}`}>
                            <tab.Icon className={`w-4 h-4 transition-colors ${activeTab === n ? 'text-white' : 'text-black/25 dark:text-white/20 group-hover:text-black/40 dark:group-hover:text-white/30'}`} />
                          </div>
                          <span className={`text-[7px] font-bold uppercase transition-colors ${activeTab === n ? 'text-vare-purple' : 'text-black/20 dark:text-white/15'}`}>{tab.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Home indicator */}
                  <div className="flex justify-center pb-2">
                    <div className="w-28 h-1 rounded-full bg-black/15 dark:bg-white/15" />
                  </div>
                </div>

                {/* Rating badge */}
                <div className="absolute -right-20 md:-right-30 -bottom-4  md:bottom-8 z-10 inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#0d1225] shadow-lg dark:shadow-none text-[11px]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-black dark:text-white font-bold">4.8★ · 2.1K reviews</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

          {/* ─── Tracking Bar ─── */}
      <section className="py-5 border-y border-gray-200 dark:border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <span className="text-black/20 dark:text-white/20 text-[11px] font-bold uppercase tracking-[0.2em]">Built With</span>
            <div className="hidden sm:flex items-center gap-8">
              {['React Native', 'Swift', 'Kotlin', 'Flutter', 'Firebase', 'AWS'].map((name, i) => (
                <span key={i} className="text-black/40 dark:text-white/40 text-[11px] font-bold uppercase tracking-[0.15em]">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Our Approach ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 ma-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-8">
                Native vs. Cross-Platform Is the First{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Decision That Actually Matters</span>
              </h2>
              <div className="space-y-6 text-[15px] leading-[1.85]">
                <p className="text-black/50 dark:text-white/50">
                  Nearly every app project starts with the same fork in the road: build natively for iOS and Android separately, or build once with a cross-platform framework like Flutter or React Native. Agencies that only offer one approach will tell you it&apos;s always the right answer — it usually isn&apos;t.
                </p>
                <p className="text-black/40 dark:text-white/40">
                  Native development gives you the best performance and the deepest access to platform-specific features, and it&apos;s the right call for graphics-heavy, hardware-intensive, or platform-exclusive apps. Cross-platform gets you to both app stores faster and cheaper from a single codebase, and for most consumer and business apps, the user can&apos;t tell the difference.
                </p>
                <p className="text-black/40 dark:text-white/40">
                  We build both, which means our recommendation is based on your actual product and budget, not on which stack happens to be the only one we know.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 ma-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06]">
                  <div className="px-6 py-4"><span className="text-black/70 dark:text-white/70 text-xs font-black uppercase tracking-[0.15em]">Native (iOS + Android)</span></div>
                  <div className="px-6 py-4"><span className="text-vare-purple text-xs font-black uppercase tracking-[0.15em]">Cross-Platform</span></div>
                </div>
                {[
                  ['Best possible performance', 'Strong performance for most apps'],
                  ['Full access to platform features', 'Broad access to native features'],
                  ['Two codebases to build & maintain', 'One codebase for both stores'],
                  ['Higher cost, longer timeline', 'Lower cost, faster to ship'],
                ].map(([native, cross], i) => (
                  <div key={i} className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06] border-t border-gray-200 dark:border-white/[0.06]">
                    <div className="px-6 py-4"><span className="text-black/35 dark:text-white/35 text-[13px] leading-snug">{native}</span></div>
                    <div className="px-6 py-4"><span className="text-black/60 dark:text-white/60 text-[13px] leading-snug">{cross}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── App Store Optimization ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 ma-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">App Store Optimization</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-6">
                A Great App Nobody Finds{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Is a Great App That Fails</span>
              </h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.8] mb-10 max-w-[520px]">
                The App Store and Google Play are search engines in their own right — most downloads come from someone searching, not stumbling onto your app by chance. ASO is how your app gets found inside that search, and it&apos;s a discipline most development shops skip entirely, treating launch as the finish line instead of the start.
              </p>
              <div className="space-y-6">
                {[
                  { tag: 'KW', title: 'Keyword-Optimized Listings', desc: 'Title, subtitle, and metadata researched and written to match how people actually search for apps like yours.' },
                  { tag: 'CVR', title: 'Screenshot & Preview Conversion', desc: 'Store listing visuals designed to convert a search impression into an actual install, not just look polished.' },
                  { tag: 'RVW', title: 'Ratings & Review Velocity', desc: 'In-app review prompts timed around positive moments, since rating volume and recency both affect store ranking.' },
                  { tag: 'UPD', title: 'Update Cadence Signals', desc: 'Regular releases signal an actively maintained app to both users and the store algorithms ranking it.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-vare-purple/10 border border-vare-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-vare-purple text-[8px] font-black">{item.tag}</span>
                    </div>
                    <div>
                      <h3 className="text-black dark:text-white font-bold text-[15px]">{item.title}</h3>
                      <p className="text-black/40 dark:text-white/40 text-[13px] mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 ma-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-white/[0.06]">
                  <span className="text-black/50 dark:text-white/40 text-[10px] font-bold uppercase tracking-[0.15em]">Store Listing Health</span>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { label: 'App Store keyword coverage', value: '92 / 100', color: 'text-vare-purple' },
                    { label: 'Play Store listing score', value: 'Optimized ✓', color: 'text-emerald-500' },
                    { label: 'Average rating', value: '4.7★', color: 'text-vare-purple' },
                    { label: 'Review response rate', value: '100% ✓', color: 'text-emerald-500' },
                    { label: 'Release cadence', value: 'Bi-weekly', color: 'text-vare-purple-light' },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm">{row.label}</span>
                      <span className={`${row.color} text-sm font-bold`}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Platform Specialties ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Platform Specialties</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              The Right Stack{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">For Your Product</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px]">Platform choice shapes cost, timeline, and performance ceiling. We scope the right one for your specific app, not our specialty.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                tag: 'APPLE ECOSYSTEM',
                title: 'iOS Native Development',
                desc: 'Built in Swift for maximum performance and full access to the latest iOS and Apple ecosystem features.',
                bullets: ['SwiftUI & UIKit development', 'Apple Watch & widget support', 'In-app purchases & subscriptions', 'App Store submission & review'],
                stat: '4.7★',
                statLabel: 'avg. App Store rating',
              },
              {
                tag: 'GOOGLE ECOSYSTEM',
                title: 'Android Native Development',
                desc: 'Built in Kotlin to handle the device and OS-version fragmentation unique to the Android ecosystem.',
                bullets: ['Jetpack Compose development', 'Multi-device & tablet support', 'Play Billing integration', 'Play Store submission & review'],
                stat: '4.6★',
                statLabel: 'avg. Play Store rating',
              },
              {
                tag: 'SINGLE CODEBASE',
                title: 'Cross-Platform (Flutter / RN)',
                desc: 'One codebase shipping to both app stores, cutting development time and cost without a major UX compromise.',
                bullets: ['Flutter & React Native builds', 'Shared business logic, native feel', 'Faster iteration across both platforms', 'Single team, single timeline'],
                stat: '-40%',
                statLabel: 'avg. cost vs. dual native',
              },
              {
                tag: 'INFRASTRUCTURE',
                title: 'Backend & API Development',
                desc: 'The server-side foundation every app needs — built to scale rather than be rebuilt at your first growth spike.',
                bullets: ['REST & GraphQL API design', 'Authentication & user management', 'Cloud infrastructure (AWS/Firebase)', 'Third-party integrations'],
                stat: '99.9%',
                statLabel: 'avg. backend uptime',
              },
            ].map((item, i) => (
              <div key={i} className="ma-fade group flex flex-col p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
                <div className="text-[10px] text-vare-purple uppercase tracking-[0.15em] font-bold mb-2">{item.tag}</div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">{item.title}</h3>
                <p className="text-black/35 dark:text-white/35 text-[13px] leading-[1.7] mb-5">{item.desc}</p>
                <ul className="space-y-2 mb-auto">
                  {item.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-black/40 dark:text-white/40 text-[12px]">
                      <span className="text-vare-purple/60 mt-px">→</span><span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                  <span className="text-vare-purple text-lg font-black">{item.stat}</span>
                  <span className="text-black/30 dark:text-white/30 text-[11px] ml-1.5">{item.statLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              Built, Shipped,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">and Downloaded</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px]">A sample of mobile app engagements across eCommerce, healthcare, and hospitality clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {[
              {
                cat: 'ECOMMERCE · iOS + ANDROID',
                name: 'GlobalTech Retail',
                stats: [{ v: '120K+', l: 'Downloads' }, { v: '4.8★', l: 'Store Rating' }],
                quote: 'Mobile is now our highest-retention sales channel, by a wide margin.',
                author: 'GlobalTech Retail Inc.',
              },
              {
                cat: 'HEALTHCARE · CROSS-PLATFORM',
                name: 'CareSync Medical',
                stats: [{ v: '85K+', l: 'Active Patients' }, { v: '4.6★', l: 'Store Rating' }],
                quote: 'Patients book and manage appointments without ever calling the front desk now.',
                author: 'CareSync Medical',
              },
              {
                cat: 'HOSPITALITY · iOS NATIVE',
                name: 'Epicurean Group',
                stats: [{ v: '+65%', l: 'Repeat Reservations' }, { v: '4.9★', l: 'Store Rating' }],
                quote: 'Our loyalty program finally lives somewhere customers actually open.',
                author: 'Epicurean Group',
              },
            ].map((cs, i) => (
              <div key={i} className="ma-fade flex flex-col rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] overflow-hidden">
                <div className="p-6 bg-gray-50 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/[0.06] flex items-center justify-center h-36">
                  <div className="w-16 h-28 rounded-2xl bg-gray-200 dark:bg-white/[0.06] border border-gray-300 dark:border-white/[0.08] flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-black/15 dark:text-white/15" />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-[10px] text-vare-purple uppercase tracking-[0.15em] font-bold mb-2">{cs.cat}</div>
                  <h3 className="text-black dark:text-white font-bold text-[17px] mb-6">{cs.name}</h3>
                  <div className="flex items-end gap-6 mb-6">
                    {cs.stats.map((s, j) => (
                      <div key={j}>
                        <div className="text-2xl font-black text-vare-purple leading-none">{s.v}</div>
                        <div className="text-black/25 dark:text-white/25 text-[10px] mt-1">{s.l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                    <p className="text-black/40 dark:text-white/40 text-[12px] leading-[1.7]  mb-2">&ldquo;{cs.quote}&rdquo;</p>
                    <p className="text-black/25 dark:text-white/25 text-[11px]">— {cs.author}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="ma-fade text-center">
            <Link href="/portfolio" className="inline-flex items-center px-8 py-3.5 rounded-full border border-gray-200 dark:border-white/[0.1] text-black/70 dark:text-white/70 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all">View All Case Studies</Link>
          </div>
        </div>
      </section>

      {/* ─── Connected To Growth ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 ma-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Connected To Growth</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-6">
                An App Is Stronger{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">With a Web Presence Behind It</span>
              </h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.8] mb-10 max-w-[520px]">
                A great app still needs a website that explains it, ranks for it, and converts visitors who aren&apos;t ready to download yet. We coordinate app development directly with our web design and SEO teams, so your app&apos;s landing page, deep links, and SEO presence are built as one connected system.
              </p>
              <ul className="space-y-4">
                {['App landing page with deep linking', 'SEO-optimized app marketing pages', 'Coordinated with our web & social teams', 'Shared analytics across web and app'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-black/45 dark:text-white/45 text-[13px]">
                    <CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 ma-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { label: 'App landing page live', value: 'Yes', color: 'text-emerald-500', dot: true },
                    { label: 'Deep linking configured', value: 'Verified ✓', color: 'text-emerald-500' },
                    { label: 'Universal & app links', value: 'Active ✓', color: 'text-emerald-500' },
                    { label: 'Cross-platform analytics', value: 'Connected', color: 'text-vare-purple' },
                    { label: 'Reporting cadence', value: 'Monthly', color: 'text-vare-purple-light' },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm">{row.label}</span>
                      <span className={`${row.color} text-sm font-bold flex items-center gap-1.5`}>{row.value}{row.dot && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── What We Build ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">What We Build</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              Full-Stack Mobile Development,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">End to End</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px]">Every engagement covers product strategy, UI/UX design, native or cross-platform development, testing, and App Store launch.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.features.map((f, i) => (
              <div key={i} className="ma-fade group p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#1a1f35] border border-gray-200 dark:border-white/[0.08] flex items-center justify-center mb-5 group-hover:bg-vare-purple group-hover:border-vare-purple transition-colors">
                  <f.icon className="w-5 h-5 text-vare-purple group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2.5">{f.title}</h3>
                <p className="text-black/40 dark:text-white/40 text-[13px] leading-[1.7]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Process ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15]">
              From Concept to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">App Store</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {service.process.map((step, i) => (
              <div key={i} className="ma-fade p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.12em] mb-5">{step.num} / {step.title.split(' ')[0].toUpperCase()}</div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3 leading-snug">{step.title}</h3>
                <p className="text-black/35 dark:text-white/35 text-[13px] leading-[1.7]">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="ma-fade border-t border-gray-200 dark:border-white/[0.06] pt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '90+', label: 'Apps Shipped' },
                { value: '4.7★', label: 'Avg. App Store Rating' },
                { value: '3–5mo', label: 'Avg. Build to Launch' },
                { value: '99.9%', label: 'Uptime Post-Launch' },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.value}</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Our Tech Stack ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Our Tech Stack</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              Built On Tools{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">That Scale With You</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px]">We pick the stack based on your product&apos;s needs, not what&apos;s trendy — every tool below is chosen for long-term maintainability.</p>
          </div>
          <div className="ma-fade grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {[
              { tag: 'SW', name: 'Swift / SwiftUI', desc: 'Native iOS development' },
              { tag: 'KT', name: 'Kotlin / Compose', desc: 'Native Android development' },
              { tag: 'FL', name: 'Flutter', desc: 'Cross-platform UI toolkit' },
              { tag: 'RN', name: 'React Native', desc: 'Cross-platform framework' },
            ].map((t, i) => (
              <div key={i} className="rounded-2xl bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.06] p-5 text-center hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-vare-purple/10 border border-vare-purple/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-vare-purple group-hover:border-vare-purple transition-colors">
                  <span className="text-vare-purple group-hover:text-white text-[9px] font-black transition-colors">{t.tag}</span>
                </div>
                <h3 className="text-black dark:text-white font-bold text-[14px] mb-1">{t.name}</h3>
                <p className="text-black/35 dark:text-white/35 text-[11px]">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="ma-fade grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { tag: 'FB', name: 'Firebase', desc: 'Backend & real-time data' },
              { tag: 'AWS', name: 'AWS', desc: 'Cloud infrastructure' },
              { tag: 'GQL', name: 'GraphQL', desc: 'API query language' },
              { tag: 'CI', name: 'CI/CD Pipelines', desc: 'Automated build & release' },
            ].map((t, i) => (
              <div key={i} className="rounded-2xl bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.06] p-5 text-center hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-vare-purple/10 border border-vare-purple/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-vare-purple group-hover:border-vare-purple transition-colors">
                  <span className="text-vare-purple group-hover:text-white text-[9px] font-black transition-colors">{t.tag}</span>
                </div>
                <h3 className="text-black dark:text-white font-bold text-[14px] mb-1">{t.name}</h3>
                <p className="text-black/35 dark:text-white/35 text-[11px]">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Launch Performance ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Launch Performance</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              What Launch Week{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Actually Looks Like</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px]">A sample of first-30-day performance across recent app launches, before and after ASO optimization kicked in.</p>
          </div>
          <div className="ma-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] overflow-hidden">
            <div className="grid grid-cols-[1fr_120px_100px_100px] sm:grid-cols-[1fr_140px_120px_120px] text-[10px] text-black/40 dark:text-white/30 uppercase tracking-widest font-bold px-5 py-3 border-b border-gray-200 dark:border-white/[0.06]">
              <span>App</span><span className="text-center">Downloads (30D)</span><span className="text-center">Store Rating</span><span className="text-center">Keyword Rank</span>
            </div>
            {[
              { name: 'GlobalTech Retail', sub: 'eCommerce · iOS + Android', downloads: '42,800', dlColor: 'text-vare-purple', rating: '4.8★', rColor: 'text-vare-purple', rank: '#3', rkColor: 'text-vare-purple' },
              { name: 'CareSync Medical', sub: 'Healthcare · Cross-Platform', downloads: '18,400', dlColor: 'text-black/60 dark:text-white/50', rating: '4.6★', rColor: 'text-vare-purple', rank: '#11', rkColor: 'text-black/40 dark:text-white/30' },
              { name: 'Epicurean Group', sub: 'Hospitality · iOS Native', downloads: '9,200', dlColor: 'text-black/60 dark:text-white/50', rating: '4.9★', rColor: 'text-vare-purple', rank: '#5', rkColor: 'text-vare-purple' },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-[1fr_120px_100px_100px] sm:grid-cols-[1fr_140px_120px_120px] items-center px-5 py-4 border-b border-gray-200 dark:border-white/[0.06] last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] flex-shrink-0" />
                  <div>
                    <p className="text-black dark:text-white text-[13px] font-bold">{row.name}</p>
                    <p className="text-black/30 dark:text-white/25 text-[10px]">{row.sub}</p>
                  </div>
                </div>
                <span className={`text-center text-[13px] font-bold ${row.dlColor}`}>{row.downloads}</span>
                <span className={`text-center text-[13px] font-bold ${row.rColor}`}>{row.rating}</span>
                <span className={`text-center text-[13px] font-bold ${row.rkColor}`}>{row.rank}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Blog ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade flex items-center justify-between mb-12">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">From The Blog</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15]">
                App Development{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Insights</span>
              </h2>
            </div>
            <Link href="/blog" className="hidden sm:inline-flex items-center px-6 py-2.5 rounded-full border border-gray-200 dark:border-white/[0.1] text-black/60 dark:text-white/60 text-sm font-semibold hover:bg-white dark:hover:bg-white/[0.04] transition-all">View All Articles</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { tag: 'STRATEGY', tagColor: 'from-vare-purple/20 to-vare-purple-light/10', category: 'PLATFORM STRATEGY', title: 'Native vs. Cross-Platform: A Framework for Actually Deciding', desc: 'Beyond the generic pros and cons list — a practical way to decide based on your specific app and budget.', time: '8 min read' },
              { tag: 'ASO', tagColor: 'from-vare-pink/20 to-vare-purple/10', category: 'APP STORE OPTIMIZATION', title: 'Why Your App Store Listing Is Costing You Downloads', desc: 'The most common ASO mistakes we see at launch, and the fixes that move the needle fastest.', time: '7 min read' },
              { tag: 'COST', tagColor: 'from-vare-purple-light/20 to-vare-purple/10', category: 'BUDGETING', title: 'What Does It Actually Cost to Build a Mobile App in 2026?', desc: 'A realistic breakdown of app development costs by complexity, platform choice, and feature scope.', time: '9 min read' },
            ].map((post, i) => (
              <Link key={i} href="/blog" className="ma-fade group rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] overflow-hidden hover:border-vare-purple/20 transition-all">
                <div className={`w-full h-36 bg-gradient-to-br ${post.tagColor} flex items-center justify-center`}>
                  <span className="text-vare-purple text-[10px] font-black uppercase tracking-widest">{post.tag}</span>
                </div>
                <div className="p-5">
                  <span className="text-[9px] font-bold text-black/30 dark:text-white/30 uppercase tracking-widest">{post.category}</span>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mt-1.5 mb-3 leading-snug group-hover:text-vare-purple transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-black/40 dark:text-white/40 text-[12px] leading-[1.7] line-clamp-3 mb-4">{post.desc}</p>
                  <div className="flex items-center gap-3 text-[10px] text-black/25 dark:text-white/25"><span>{post.time}</span><span>Mobile Team</span></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Questions &amp; Answers</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-tight">
              Mobile App Development{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 mt-4 text-[15px]">Straight answers to the questions we hear most often from new clients.</p>
          </div>
          <div className="space-y-0 divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              { q: 'Should we build native or cross-platform?', a: 'It depends on your app\'s complexity and budget. Graphics-intensive, hardware-heavy, or platform-exclusive apps usually call for native. Most consumer and business apps perform perfectly well cross-platform, at meaningfully lower cost and faster timelines. We\'ll give you a specific recommendation after scoping your product.' },
              { q: 'How long does it take to build and launch an app?', a: 'Most apps take 3 to 5 months from kickoff to App Store and Play Store launch, depending on feature complexity and platform choice. A simple MVP can move faster; apps with custom backend infrastructure or complex integrations take longer.' },
              { q: 'Do you handle App Store and Play Store submission?', a: 'Yes — we manage the entire submission process, including developer account setup if needed, store listing creation, and responding to any review feedback from Apple or Google.' },
              { q: 'What happens if our app gets rejected during review?', a: 'We address the specific feedback and resubmit — this is a normal part of the process, not a sign something went wrong. Most rejections are minor guideline issues that get resolved within a day or two.' },
              { q: 'Do you provide ongoing maintenance after launch?', a: 'Yes. OS updates, dependency updates, and bug fixes are available as an ongoing maintenance package, since both iOS and Android require regular updates to stay compatible with new OS releases and device hardware.' },
              { q: 'Can you build the backend, or do we need our own?', a: 'We build the full backend as part of the engagement — APIs, authentication, database, and cloud infrastructure — unless you already have backend infrastructure you\'d like the app to connect to instead.' },
              { q: 'Can this work alongside our web design or SEO engagement?', a: 'Yes, and it usually should. A dedicated app landing page with proper deep linking and SEO support tends to outperform an app launched with no web presence behind it. Our teams coordinate directly when you run multiple engagements with us.' },
            ].map((faq, i) => (
              <div key={i} className="ma-fade py-2">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-5 text-left group">
                  <h3 className={`font-bold text-[14px] transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black/80 dark:text-white/80 group-hover:text-vare-purple'}`}>{faq.q}</h3>
                  <span className={`text-vare-purple text-xl leading-none flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-[400px] opacity-100 pb-5' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black/40 dark:text-white/40 text-[13px] leading-[1.8]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Start Building</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Ready to Build an App{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">People Actually Use?</span>
              </h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Get a free consultation and find out how to turn your app idea into a product users love — and stores approve.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free App Consultation
                </Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                  Talk to Our Team
                </Link>
              </div>
              <div className="flex items-center justify-center gap-6 sm:gap-10 text-black/30 dark:text-white/25 text-[12px]">
                <span>Free Consultation</span>
                <span>Full App Roadmap</span>
                <span>No Long-Term Lock-In</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
