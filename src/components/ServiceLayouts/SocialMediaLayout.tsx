'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import {
  CheckCircle, ArrowRight, ChevronDown, ArrowUpRight,
  Target, BarChart3, Users, Share2, TrendingUp, Star,
  FileText, Megaphone, PenTool, Eye, Zap,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DAYS = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
type PostType = 'ig' | 'reel' | 'linkedin';
const POST_COLORS: Record<PostType, string> = { ig: 'bg-vare-purple', reel: 'bg-vare-pink', linkedin: 'bg-gray-400 dark:bg-white/30' };

const CALENDAR_DATA: Record<number, PostType[]> = {
  1: [], 2: ['ig'], 3: [], 4: ['ig', 'reel'], 5: ['ig'], 6: [], 7: ['ig'],
  8: ['reel'], 9: ['ig'], 10: ['ig', 'reel'], 11: ['ig'], 12: [], 13: ['linkedin'], 14: ['ig', 'reel'],
  15: [], 16: ['ig'], 17: ['ig', 'reel'], 18: ['ig', 'linkedin'], 19: [], 20: ['linkedin'], 21: ['ig'],
  22: ['ig', 'reel'], 23: ['ig'], 24: [], 25: ['ig', 'reel', 'linkedin'], 26: ['ig'], 27: [], 28: ['ig'],
};

function CalendarWidget() {
  const POST_LABELS: Record<PostType, string> = { ig: 'Instagram Post', reel: 'Story / Reel', linkedin: 'LinkedIn / Facebook' };
  const firstDay = 6;
  const daysInMonth = 28;

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-black dark:text-white font-black text-xl">February 2026</h3>
        <div className="flex gap-1.5">
          <div className="w-7 h-7 rounded-full border border-gray-200 dark:border-white/[0.08] flex items-center justify-center text-black/30 dark:text-white/30 text-xs">←</div>
          <div className="w-7 h-7 rounded-full border border-gray-200 dark:border-white/[0.08] flex items-center justify-center text-black/30 dark:text-white/30 text-xs">→</div>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS.map(d => <div key={d} className="text-center text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-wider py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const posts = CALENDAR_DATA[day] || [];
          const hasContent = posts.length > 0;
          return (
            <div key={day} className="group relative">
              <div className={`aspect-square rounded-lg flex flex-col items-center justify-center text-[11px] transition-all duration-200 ${
                hasContent
                  ? 'bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black dark:text-white font-medium hover:border-vare-purple/40 hover:bg-vare-purple/5 dark:hover:bg-vare-purple/10 hover:scale-110 cursor-pointer'
                  : 'text-black/30 dark:text-white/20'
              }`}>
                <span>{day}</span>
                {posts.length > 0 && (
                  <div className="flex gap-0.5 mt-0.5">
                    {posts.map((p, j) => <span key={j} className={`w-1.5 h-1.5 rounded-full ${POST_COLORS[p]}`} />)}
                  </div>
                )}
              </div>
              {hasContent && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-md bg-black dark:bg-white text-white dark:text-black text-[8px] font-bold opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-20 shadow-lg text-center leading-tight max-w-[100px]">
                  {posts.map(p => POST_LABELS[p]).join(', ')}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-gray-100 dark:border-white/[0.06]">
        <div className="text-center"><div className="text-2xl font-black text-vare-purple">16</div><div className="text-[8px] text-black/30 dark:text-white/25 uppercase tracking-widest font-bold">Posts Scheduled</div></div>
        <div className="text-center"><div className="text-2xl font-black text-vare-purple">8</div><div className="text-[8px] text-black/30 dark:text-white/25 uppercase tracking-widest font-bold">Stories / Reels</div></div>
        <div className="text-center"><div className="text-2xl font-black text-vare-purple">6</div><div className="text-[8px] text-black/30 dark:text-white/25 uppercase tracking-widest font-bold">Cross-Platform</div></div>
      </div>
    </div>
  );
}

export default function SocialMediaLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.sm-fade').forEach((el) => {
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
              <div className="sm-fade mb-10">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">Paid Social Advertising</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/40 dark:text-white/40">2026</span>
                </span>
              </div>
              <h1 className="sm-fade text-[clamp(2.5rem,5vw,4.5rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Ad Spend That Pays<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">For Itself, and Then Some</span>
              </h1>
              <p className="sm-fade text-black/60 dark:text-white/45 text-[17px] leading-[1.75] mb-10 max-w-[540px]">
                We plan, launch, and optimize paid social campaigns across Meta, TikTok, and LinkedIn — built on real conversion tracking and continuous creative testing, not a boosted post and a hope.
              </p>
              <div className="sm-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Ad Account Audit
                </Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                  See Results
                </Link>
              </div>
              {/* Stats */}
              <div className="sm-fade flex items-end gap-12">
                <div>
                  <div className="text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">$8.4M+</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">Ad spend managed</div>
                </div>
                <div>
                  <div className="text-[2rem] font-black text-black dark:text-white leading-none">4.1x</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">Avg. client ROAS</div>
                </div>
                <div>
                  <div className="text-[2rem] font-black text-black dark:text-white leading-none">-34%</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">Avg. CPA reduction</div>
                </div>
              </div>
            </div>

            {/* Right — Ads Manager Dashboard mockup */}
            <div className="sm-fade hidden lg:flex justify-end">
              <div className="w-full max-w-[440px] rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225]/80 overflow-hidden shadow-xl dark:shadow-none">
                {/* Browser bar */}
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="flex-1 mx-2 px-3 py-1 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/[0.06] rounded-md text-[9px] text-black/35 dark:text-white/25 font-mono">
                    Ads Manager — Performance Overview
                  </div>
                </div>

                {/* KPI row */}
                <div className="p-4">
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {[
                      { label: 'ROAS', value: '4.1x' },
                      { label: 'CPA', value: '$18.40' },
                      { label: 'CTR', value: '2.8%' },
                    ].map((kpi, i) => (
                      <div key={i} className="p-3 rounded-xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06]">
                        <div className="text-[9px] text-black/35 dark:text-white/30 uppercase tracking-wider mb-1">{kpi.label}</div>
                        <div className="text-lg font-black text-vare-purple">{kpi.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Chart area */}
                  <div className="rounded-xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] p-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] text-black/40 dark:text-white/30">Spend vs. Conversions — Last 30 Days</span>
                      <span className="text-[10px] text-vare-purple font-bold">↑ 22%</span>
                    </div>
                    {/* Bars */}
                    <div className="flex items-end gap-1.5 h-16 mb-4">
                      {[35, 45, 30, 55, 40, 65, 50, 70, 60, 75, 55, 80].map((h, i) => (
                        <div key={i} className="flex-1 bg-vare-purple/20 dark:bg-vare-purple/30 rounded-sm" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                    {/* Campaign rows */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-[11px] text-black/60 dark:text-white/50">
                          <span className="w-2 h-2 rounded-full bg-vare-purple" /> Meta — Retargeting
                        </span>
                        <span className="text-vare-purple text-[11px] font-bold">5.2x ROAS</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-[11px] text-black/60 dark:text-white/50">
                          <span className="w-2 h-2 rounded-full bg-vare-purple-light" /> TikTok — Cold Prospecting
                        </span>
                        <span className="text-vare-purple text-[11px] font-bold">3.4x ROAS</span>
                      </div>
                    </div>
                  </div>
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
            <span className="text-black/20 dark:text-white/20 text-[11px] font-bold uppercase tracking-[0.2em]">Campaigns Managed On</span>
            <div className="hidden sm:flex items-center gap-8">
              {['Meta Ads', 'TikTok Ads', 'LinkedIn Ads', 'Google Ads', 'Pinterest'].map((name, i) => (
                <span key={i} className="text-black/40 dark:text-white/40 text-[11px] font-bold uppercase tracking-[0.15em]">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ─── Content Calendar ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade text-center mb-16">
            <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.2em] mb-4 block">Content Calendar</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-black dark:text-white leading-tight">
              EVERY DAY.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">PLANNED &amp; PUBLISHED.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left — Info card */}
            <div className="sm-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-8 flex flex-col justify-between">
              <div>
                <p className="text-black/50 dark:text-white/45 text-[14px] leading-relaxed mb-8">
                  We map out a full 30-day content roadmap every month — themes, creative, copy, timing. You approve, we execute. Zero stress on your end.
                </p>
                <ul className="space-y-4 mb-10">
                  {['30-day editorial roadmap', 'Platform-specific creative formats', 'Copy and captions included', 'Client approval before publishing'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-black/60 dark:text-white/60 text-[13px]">
                      <CheckCircle className="w-5 h-5 text-vare-purple flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2 pt-6 border-t border-gray-100 dark:border-white/[0.06]">
                <div className="flex items-center gap-2 text-[11px]"><span className="w-2.5 h-2.5 rounded-full bg-vare-purple" /> <span className="text-black/50 dark:text-white/50 uppercase tracking-wider font-bold">Instagram Post</span></div>
                <div className="flex items-center gap-2 text-[11px]"><span className="w-2.5 h-2.5 rounded-full bg-vare-pink" /> <span className="text-black/50 dark:text-white/50 uppercase tracking-wider font-bold">Story / Reel</span></div>
                <div className="flex items-center gap-2 text-[11px]"><span className="w-2.5 h-2.5 rounded-full bg-gray-400 dark:bg-white/30" /> <span className="text-black/50 dark:text-white/50 uppercase tracking-wider font-bold">LinkedIn / Facebook</span></div>
              </div>
            </div>

            {/* Right — Interactive Calendar */}
            <div className="sm-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 overflow-hidden">
              <CalendarWidget />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Our Approach ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 sm-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-8">
                &ldquo;Boosting a Post&rdquo; Is Not{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">a Media Buying Strategy</span>
              </h2>
              <div className="space-y-6 text-[15px] leading-[1.85]">
                <p className="text-black/50 dark:text-white/50">
                  Most businesses&apos; first experience with paid social is hitting &ldquo;Boost Post&rdquo; inside the platform&apos;s own app. It feels like advertising, and it spends money like advertising — but without proper audience structure, conversion tracking, or creative testing, it&apos;s closer to throwing money at the algorithm and hoping.
                </p>
                <p className="text-black/40 dark:text-white/40">
                  Real paid social media marketing is media buying: structured campaigns, audience and funnel segmentation, server-side conversion tracking, and a disciplined testing process that kills underperforming creative fast and scales what&apos;s actually working. The difference shows up directly in cost per acquisition, not just impressions.
                </p>
                <p className="text-black/40 dark:text-white/40">
                  Our job is to run your ad accounts the way a performance marketing team would — with weekly optimization, full attribution visibility, and budget decisions backed by data, not platform defaults.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 sm-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06]">
                  <div className="px-6 py-4"><span className="text-black/70 dark:text-white/70 text-xs font-black uppercase tracking-[0.15em]">&ldquo;Boost Post&rdquo; Approach</span></div>
                  <div className="px-6 py-4"><span className="text-vare-purple text-xs font-black uppercase tracking-[0.15em]">VareWeb Media Buying</span></div>
                </div>
                {[
                  ['No audience or funnel structure', 'Full-funnel audience & campaign structure'],
                  ['Browser-pixel tracking only', 'Server-side + browser conversion tracking'],
                  ['One ad running until it "stops working"', 'Continuous creative testing & rotation'],
                  ['Budget set once and left alone', 'Budget reallocated weekly toward ROAS'],
                ].map(([old, pro], i) => (
                  <div key={i} className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06] border-t border-gray-200 dark:border-white/[0.06]">
                    <div className="px-6 py-4"><span className="text-black/35 dark:text-white/35 text-[13px] leading-snug">{old}</span></div>
                    <div className="px-6 py-4"><span className="text-black/60 dark:text-white/60 text-[13px] leading-snug">{pro}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Tracking & Signal Quality ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 sm-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Tracking &amp; Signal Quality</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-6">
                Your Results Are Only as Good{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">as Your Tracking</span>
              </h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.8] mb-10 max-w-[520px]">
                Since browser-based tracking lost significant accuracy after iOS 14.5 and growing ad-blocker adoption, the platforms that win are the ones feeding clean, server-side conversion data back into Meta and TikTok&apos;s own optimization systems. Better signal quality means their algorithm finds better customers, faster.
              </p>
              <div className="space-y-6">
                {[
                  { tag: 'CAPI', title: 'Conversion API / Server-Side Tracking', desc: 'Purchase and lead events sent directly from your server, bypassing browser tracking limitations entirely.' },
                  { tag: '1PD', title: 'First-Party Data Matching', desc: 'Hashed customer data fed back into ad platforms to improve targeting and lookalike audience quality.' },
                  { tag: 'UTM', title: 'Clean UTM & Landing Page Mapping', desc: 'Every campaign mapped to a matching landing page, so attribution stays accurate from click to conversion.' },
                  { tag: 'DDA', title: 'Data-Driven Attribution Review', desc: 'Monthly review of which touchpoints are actually driving conversions, not just claiming the last click.' },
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
            <div className="lg:col-span-5 sm-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-white/[0.06]">
                  <span className="text-black/50 dark:text-white/40 text-[10px] font-bold uppercase tracking-[0.15em]">Tracking Health Check</span>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { label: 'Meta Conversion API', value: 'Connected ✓', color: 'text-emerald-500' },
                    { label: 'Server-side event match quality', value: '8.4 / 10', color: 'text-vare-purple' },
                    { label: 'TikTok Events API', value: 'Connected ✓', color: 'text-emerald-500' },
                    { label: 'UTM coverage across campaigns', value: '100%', color: 'text-vare-purple' },
                    { label: 'Landing page-to-ad match', value: 'Verified ✓', color: 'text-emerald-500' },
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

      {/* ─── What We Run ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">What We Run</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              Full-Funnel Paid Social,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Not Just Boosted Posts</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px]">
              Every campaign covers creative strategy, audience building, conversion tracking, and continuous optimization.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.features.map((f, i) => (
              <div key={i} className="sm-fade group p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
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
          <div className="sm-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15]">
              From Strategy to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Scale</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {service.process.map((step, i) => (
              <div key={i} className="sm-fade p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.12em] mb-5">
                  {step.num} / {step.title.split(' ')[0].toUpperCase()}
                </div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3 leading-snug">{step.title}</h3>
                <p className="text-black/35 dark:text-white/35 text-[13px] leading-[1.7]">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="sm-fade border-t border-gray-200 dark:border-white/[0.06] pt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '$8.4M+', label: 'Ad Spend Managed' },
                { value: '4.1x', label: 'Avg. Client ROAS' },
                { value: '-34%', label: 'Avg. CPA Reduction' },
                { value: '120+', label: 'Campaigns Launched' },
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

      {/* ─── Tech Stack ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade text-center mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Platforms &amp; Tools</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15]">
              Built On{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Industry Leaders</span>
            </h2>
          </div>
          <div className="sm-fade flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {service.technologies.map((tech, i) => (
              <span key={i} className="px-5 py-2.5 rounded-full bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] text-black/50 dark:text-white/50 text-xs font-bold uppercase tracking-wider hover:border-vare-purple/30 dark:hover:border-vare-purple/20 hover:text-vare-purple transition-all cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Platform Specialties ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Platform Specialties</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              The Right Ad Platform{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">For Your Funnel</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px]">Every platform buys attention differently. We match the platform — and the budget split — to where your customers actually convert.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { tag: 'META', title: 'Facebook & Instagram Ads', desc: 'The broadest targeting and retargeting infrastructure available. Ideal for both cold prospecting and warm conversion.', bullets: ['Advantage+ & manual campaign structure', 'Dynamic retargeting catalogs', 'Conversion API implementation', 'Creative testing at scale'], stat: '4.1x', statLabel: 'avg. client ROAS' },
              { tag: 'TIKTOK', title: 'TikTok Ads', desc: 'Native, fast-moving creative built for the For You page — where production speed matters as much as targeting.', bullets: ['Spark Ads & creator partnerships', 'TikTok Events API setup', 'Rapid creative iteration cycles', 'Cold-audience prospecting at scale'], stat: '-41%', statLabel: 'avg. CPA vs. cold Meta' },
              { tag: 'LINKEDIN', title: 'LinkedIn Ads', desc: 'The highest-cost, highest-precision platform for reaching specific job titles, industries, and company sizes in B2B.', bullets: ['Job title & company targeting', 'Lead Gen Forms setup', 'Account-based marketing campaigns', 'Sponsored content & InMail'], stat: '+95%', statLabel: 'avg. lead quality score' },
              { tag: 'MULTI-PLATFORM', title: 'Cross-Platform Strategy', desc: 'Budget allocated dynamically across platforms based on where the marginal dollar is currently performing best.', bullets: ['Unified attribution & reporting', 'Cross-platform retargeting sequences', 'Incrementality & budget testing', 'Single point of account management'], stat: '+28%', statLabel: 'blended ROAS vs. single platform' },
            ].map((item, i) => (
              <div key={i} className="sm-fade group flex flex-col p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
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
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              Real Spend,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Real Returns</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px]">A sample of paid social engagements across eCommerce, B2B SaaS, and local service clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {[
              { kpis: [{ l: 'ROAS', v: '5.8x' }, { l: 'CPA', v: '-52%' }], cat: 'ECOMMERCE · META + TIKTOK', name: 'GlobalTech Retail', stats: [{ v: '5.8x', l: 'Blended ROAS' }, { v: '-52%', l: 'CPA Reduction' }], quote: 'We finally know exactly which dollar of ad spend is making us money.', author: 'GlobalTech Retail Inc.' },
              { kpis: [{ l: 'Leads', v: '+140%' }, { l: 'CPL', v: '-29%' }], cat: 'B2B SAAS · LINKEDIN', name: 'InsightFlow Analytics', stats: [{ v: '+140%', l: 'Qualified Leads' }, { v: '-29%', l: 'Cost Per Lead' }], quote: 'LinkedIn ads went from a budget drain to our most predictable pipeline source.', author: 'InsightFlow Analytics' },
              { kpis: [{ l: 'Bookings', v: '+95%' }, { l: 'ROAS', v: '3.6x' }], cat: 'HOSPITALITY · META ADS', name: 'Epicurean Group', stats: [{ v: '+95%', l: 'Online Bookings' }, { v: '3.6x', l: 'Return on Ad Spend' }], quote: 'Retargeting alone paid for the entire monthly ad budget within weeks.', author: 'Epicurean Group' },
            ].map((cs, i) => (
              <div key={i} className="sm-fade flex flex-col rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] overflow-hidden">
                <div className="p-5 bg-gray-50 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/[0.06]">
                  <div className="flex gap-3">{cs.kpis.map((k, j) => (
                    <div key={j} className="px-3 py-2 rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06]">
                      <div className="text-[8px] text-black/30 dark:text-white/25 uppercase">{k.l}</div>
                      <div className="text-base font-black text-vare-purple">{k.v}</div>
                    </div>
                  ))}</div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-[10px] text-vare-purple uppercase tracking-[0.15em] font-bold mb-2">{cs.cat}</div>
                  <h3 className="text-black dark:text-white font-bold text-[17px] mb-6">{cs.name}</h3>
                  <div className="flex items-end gap-6 mb-6">{cs.stats.map((s, j) => (
                    <div key={j}><div className="text-2xl font-black text-vare-purple leading-none">{s.v}</div><div className="text-black/25 dark:text-white/25 text-[10px] mt-1">{s.l}</div></div>
                  ))}</div>
                  <div className="mt-auto pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                    <p className="text-black/40 dark:text-white/40 text-[12px] leading-[1.7]  mb-2">&ldquo;{cs.quote}&rdquo;</p>
                    <p className="text-black/25 dark:text-white/25 text-[11px]">— {cs.author}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="sm-fade text-center">
            <Link href="/portfolio" className="inline-flex items-center px-8 py-3.5 rounded-full border border-gray-200 dark:border-white/[0.1] text-black/70 dark:text-white/70 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all">View All Case Studies</Link>
          </div>
        </div>
      </section>

      {/* ─── Connected To Marketing ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 sm-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Connected To The Rest Of Your Marketing</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-6">
                Paid Social Works Best{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">With a Landing Page That Converts</span>
              </h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.8] mb-10 max-w-[520px]">
                The best ad campaign in the world can&apos;t fix a landing page that doesn&apos;t load fast or doesn&apos;t match what the ad promised. We coordinate paid social directly with our web design and SEO teams, so traffic lands somewhere built to convert it — not a generic homepage.
              </p>
              <ul className="space-y-4">
                {['Dedicated, ad-matched landing pages', 'Page speed optimized for paid traffic', 'Coordinated with our organic social & SEO teams', 'Shared first-party data across channels'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-black/45 dark:text-white/45 text-[13px]">
                    <CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 sm-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { label: 'Landing page load time', value: '< 1.5s', color: 'text-vare-purple-light' },
                    { label: 'Ad-to-page message match', value: 'Verified ✓', color: 'text-emerald-500' },
                    { label: 'Mobile conversion rate', value: 'Optimized ✓', color: 'text-emerald-500' },
                    { label: 'Cross-channel attribution', value: 'Active', color: 'text-emerald-500', dot: true },
                    { label: 'Reporting cadence', value: 'Weekly', color: 'text-vare-purple-light' },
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

      {/* ─── Creative Testing ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Creative Testing In Practice</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              We Don&apos;t Guess Which Ad Wins.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">We Test Until We Know.</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px]">Every campaign launches with multiple creative variants running in parallel against the same audience. Underperformers get killed early; winners get scaled — usually within the first two weeks of spend.</p>
          </div>
          <div className="sm-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] overflow-hidden">
            <div className="grid grid-cols-[1fr_80px_80px_100px] sm:grid-cols-[1fr_100px_100px_120px] text-[10px] text-black/40 dark:text-white/30 uppercase tracking-widest font-bold px-5 py-3 border-b border-gray-200 dark:border-white/[0.06]">
              <span>Creative Variant</span><span className="text-center">CTR</span><span className="text-center">CPA</span><span className="text-center">Status</span>
            </div>
            {[
              { name: 'UGC Testimonial — Hook A', sub: '15 sec vertical video', ctr: '3.4%', cpa: '$14.80', status: 'SCALED', sColor: 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30' },
              { name: 'Product Demo — Static', sub: 'Single image carousel', ctr: '1.9%', cpa: '$31.20', status: 'KILLED', sColor: 'bg-gray-200 dark:bg-white/[0.06] text-black/40 dark:text-white/30 border-gray-300 dark:border-white/[0.08]' },
              { name: 'Founder Story — Hook B', sub: '30 sec vertical video', ctr: '2.6%', cpa: '$22.10', status: 'TESTING', sColor: 'bg-vare-purple/10 text-vare-purple border-vare-purple/20' },
              { name: 'Before/After — Carousel', sub: '4 slide carousel', ctr: '3.1%', cpa: '$16.50', status: 'SCALED', sColor: 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30' },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-[1fr_80px_80px_100px] sm:grid-cols-[1fr_100px_100px_120px] items-center px-5 py-4 border-b border-gray-200 dark:border-white/[0.06] last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] flex-shrink-0" />
                  <div>
                    <p className="text-black dark:text-white text-[13px] font-bold">{row.name}</p>
                    <p className="text-black/30 dark:text-white/25 text-[10px]">{row.sub}</p>
                  </div>
                </div>
                <span className={`text-center text-[13px] font-bold ${row.status === 'KILLED' ? 'text-black/30 dark:text-white/25' : 'text-vare-purple'}`}>{row.ctr}</span>
                <span className={`text-center text-[13px] font-bold ${row.status === 'KILLED' ? 'text-black/30 dark:text-white/25' : 'text-black dark:text-white'}`}>{row.cpa}</span>
                <div className="flex justify-center"><span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider border ${row.sColor}`}>{row.status}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Blog ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade flex items-center justify-between mb-12">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">From The Blog</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15]">
                Paid Social{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Insights</span>
              </h2>
            </div>
            <Link href="/blog" className="hidden sm:inline-flex items-center px-6 py-2.5 rounded-full border border-gray-200 dark:border-white/[0.1] text-black/60 dark:text-white/60 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all">View All Articles</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { tag: 'TRACKING', tagColor: 'from-vare-purple/20 to-vare-purple-light/10', category: 'CONVERSION TRACKING', title: 'Why Your Meta Pixel Numbers Don\'t Match Your Real Sales', desc: 'What iOS privacy changes broke in browser-based tracking — and why Conversion API is no longer optional.', time: '8 min read' },
              { tag: 'CREATIVE TESTING', tagColor: 'from-vare-pink/20 to-vare-purple/10', category: 'STRATEGY', title: 'How Many Ad Variants Should You Actually Be Testing?', desc: 'The real math behind creative testing budgets, and why testing too little is more common than testing too much.', time: '6 min read' },
              { tag: 'PLATFORM STRATEGY', tagColor: 'from-vare-purple-light/20 to-vare-purple/10', category: 'MEDIA BUYING', title: 'Meta vs. TikTok vs. LinkedIn: Where Should Your Budget Actually Go?', desc: 'A practical framework for splitting ad budget across platforms based on funnel stage and customer type.', time: '9 min read' },
            ].map((post, i) => (
              <Link key={i} href="/blog" className="sm-fade group rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] overflow-hidden hover:border-vare-purple/20 transition-all">
                <div className={`w-full h-36 bg-gradient-to-br ${post.tagColor} flex items-center justify-center`}>
                  <span className="text-vare-purple text-[10px] font-black uppercase tracking-widest">{post.tag}</span>
                </div>
                <div className="p-5">
                  <span className="text-[9px] font-bold text-black/30 dark:text-white/30 uppercase tracking-widest">{post.category}</span>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mt-1.5 mb-3 leading-snug group-hover:text-vare-purple transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-black/40 dark:text-white/40 text-[12px] leading-[1.7] line-clamp-3 mb-4">{post.desc}</p>
                  <div className="flex items-center gap-3 text-[10px] text-black/25 dark:text-white/25"><span>{post.time}</span><span>Paid Media Team</span></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Questions &amp; Answers</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-tight">
              Paid Social{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 mt-4 text-[15px]">Straight answers to the questions we hear most often from new clients.</p>
          </div>
          <div className="space-y-0 divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              { q: 'How much should I budget for paid social?', a: 'It depends on your average order value, sales cycle, and goals — but most clients see meaningful data within a $3,000 to $5,000 monthly ad spend, which is the minimum needed for the algorithm to exit the learning phase efficiently. We\'ll recommend a specific number after reviewing your numbers.' },
              { q: 'How is this different from just boosting our posts ourselves?', a: 'Boosting a post uses minimal targeting and no real conversion tracking — it optimizes for engagement, not sales. We build full-funnel campaigns with proper audience structure, server-side tracking, and continuous creative testing, which is a fundamentally different (and far more measurable) approach.' },
              { q: 'Do you manage the ad account, or do we need our own?', a: 'We work inside your business\'s own ad accounts — you retain full ownership of the account, pixel data, and historical performance. We never run client campaigns through a shared or agency-owned account.' },
              { q: 'How long until we see results?', a: 'Initial data typically comes in within the first 1 to 2 weeks of spend, but campaigns usually need 3 to 4 weeks to exit the learning phase and reach stable performance. Meaningful optimization compounds from there over 60 to 90 days.' },
              { q: 'Will you create the ad creative, or do we need to provide it?', a: 'We produce ad creative — static, video, and UGC-style — as part of the engagement. If you have existing brand or product footage, we\'ll incorporate it; if not, we handle production from concept to final asset.' },
              { q: 'What\'s a realistic ROAS to expect?', a: 'It varies significantly by industry, margin, and average order value — a realistic target for one business might be a poor result for another. We\'ll set a specific, honest benchmark based on your numbers rather than quoting an industry-wide average that may not apply to you.' },
              { q: 'Can this work alongside our SEO or organic social engagement?', a: 'Yes, and it typically performs better when it does. Paid social drives immediate, trackable traffic while SEO and organic social build longer-term brand recognition — and shared first-party data across channels improves targeting on the paid side. Our teams coordinate directly when you run multiple engagements with us.' },
            ].map((faq, i) => (
              <div key={i} className="sm-fade py-2">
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
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Start Scaling</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Stop Guessing.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Start Tracking ROAS.</span>
              </h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Get a free ad account audit and see exactly where your current campaigns are leaking budget — and what fixing it could be worth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Ad Account Audit
                </Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                  Talk to Our Team
                </Link>
              </div>
              <div className="flex items-center justify-center gap-6 sm:gap-10 text-black/30 dark:text-white/25 text-[12px]">
                <span>Free Account Audit</span>
                <span>Transparent Reporting</span>
                <span>No Long-Term Lock-In</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
