'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const monthlyClicks = [
  { m: 'M1', v: 410, phase: 'Technical & GBP cleanup' },
  { m: 'M2', v: 535, phase: 'Technical & GBP cleanup' },
  { m: 'M3', v: 720, phase: 'Content + authority compounding' },
  { m: 'M4', v: 1100, phase: 'Content + authority compounding' },
  { m: 'M5', v: 1500, phase: 'Content + authority compounding' },
  { m: 'M6', v: 1900, phase: 'Content + authority compounding' },
];

function formatK(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  return `${n}`;
}

function OrganicClicksChart() {
  const [active, setActive] = useState<number | null>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const bars = barRefs.current.filter(Boolean);
      if (bars.length) {
        gsap.fromTo(
          bars,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.9,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: { trigger: chartRef.current, start: 'top 85%' },
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  const maxV = Math.max(...monthlyClicks.map((d) => d.v));
  const activeData = active !== null ? monthlyClicks[active] : null;
  const vsFirst = activeData ? Math.round(((activeData.v - monthlyClicks[0].v) / monthlyClicks[0].v) * 100) : null;
  const vsPrev = activeData && active! > 0 ? Math.round(((activeData.v - monthlyClicks[active! - 1].v) / monthlyClicks[active! - 1].v) * 100) : null;

  return (
    <div className="mt-8 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden bg-gradient-to-b from-gray-50 dark:from-white/[0.03] to-white dark:to-transparent">
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-4 border-b border-gray-200 dark:border-white/10">
        <p className="font-mono text-[10px] sm:text-[11px] text-black/40 dark:text-white/35 uppercase tracking-[0.12em]">Organic Search Clicks · 6-Month Campaign Snapshot</p>
        <p className="text-emerald-500 font-black text-lg sm:text-xl whitespace-nowrap">↑ 268%</p>
      </div>

      <div ref={chartRef} className="flex items-end gap-2 sm:gap-3 px-5 sm:px-6 pt-12 pb-3 h-[220px] sm:h-[260px]">
        {monthlyClicks.map((d, i) => {
          const heightPct = (d.v / maxV) * 100;
          const isActive = active === i;
          const isDimmed = active !== null && !isActive;
          return (
            <button
              key={d.m}
              type="button"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((a) => (a === i ? null : i))}
              aria-label={`${d.m}: ${d.v} organic clicks`}
              className="relative flex-1 min-w-0 h-full flex flex-col justify-end items-center group/bar focus:outline-none cursor-pointer"
            >
              <span className={`absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] sm:text-[12px] font-black transition-colors ${isActive ? 'text-vare-purple' : 'text-black dark:text-white'}`}>
                {formatK(d.v)}
              </span>
              <div
                ref={(el) => { barRefs.current[i] = el; }}
                className={`w-full rounded-t-lg border transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-t from-vare-purple to-vare-pink border-vare-pink/50 shadow-[0_0_20px_rgba(99,53,133,0.35)]'
                    : isDimmed
                    ? 'bg-gradient-to-t from-vare-purple/25 to-vare-pink/15 border-vare-purple/15 opacity-60'
                    : 'bg-gradient-to-t from-vare-purple to-vare-pink/60 border-vare-purple/25 group-hover/bar:border-vare-pink/40'
                }`}
                style={{ height: `${heightPct}%`, transformOrigin: 'bottom' }}
              />
              <span className={`mt-2 text-[10px] sm:text-[11px] font-bold text-center transition-colors ${isActive ? 'text-vare-purple' : 'text-black/40 dark:text-white/35'}`}>{d.m}</span>
            </button>
          );
        })}
      </div>

      <div className="px-5 sm:px-6 py-4 border-t border-gray-200 dark:border-white/10 min-h-[58px] flex items-center">
        {activeData ? (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] sm:text-[13px]">
            <span className="font-black text-black dark:text-white">{activeData.m}: {activeData.v.toLocaleString()} clicks</span>
            {vsPrev !== null && <span className="text-emerald-500 font-bold">+{vsPrev}% vs {monthlyClicks[active! - 1].m}</span>}
            <span className="text-vare-purple font-bold">+{vsFirst}% vs Month 1</span>
            <span className="text-black/40 dark:text-white/35">{activeData.phase}</span>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 font-mono text-[10px] sm:text-[11px] text-black/35 dark:text-white/30">
            <span>Months 1-2: technical and GBP cleanup</span>
            <span className="hidden sm:inline">·</span>
            <span>Months 3-6: content + authority compounding</span>
            <span className="text-black/25 dark:text-white/20 sm:ml-auto italic">Hover or tap a bar for details</span>
          </div>
        )}
      </div>
    </div>
  );
}

const rankRows = [
  { kw: 'doctor at home Karachi', vol: '720 monthly searches', before: '#38', after: '#4', gain: '+34' },
  { kw: 'female doctor at home Karachi', vol: '260 monthly searches', before: '#31', after: '#2', gain: '+29' },
  { kw: 'physiotherapist at home Karachi', vol: '880 monthly searches', before: '#47', after: '#3', gain: '+44' },
  { kw: 'home healthcare services Karachi', vol: '390 monthly searches', before: '#29', after: '#5', gain: '+24' },
  { kw: 'elderly care at home Karachi', vol: '210 monthly searches', before: 'Not top 100', after: '#8', gain: 'New' },
  { kw: 'online doctor consultation Pakistan', vol: '590 monthly searches', before: '#53', after: '#11', gain: '+42' },
];

const strategyCards = [
  {
    n: '01 / TECHNICAL',
    title: 'Fixed the SEO foundation',
    desc: 'We cleaned the crawl path, reduced duplicated sections, standardized titles and headings, improved indexable page structure, and mapped each service to a clear search intent.',
    bullets: ['Service-page heading cleanup', 'Metadata rewrite for priority pages', 'FAQ cleanup around healthcare intent', 'MedicalOrganization + LocalBusiness schema plan'],
  },
  {
    n: '02 / LOCAL',
    title: 'Built the local search system',
    desc: 'GBP optimization focused on service categories, appointment actions, local posts, Q&A, service descriptions, photo updates, and review keyword patterns.',
    bullets: ['GBP categories and services optimized', 'Weekly GBP posts and offer updates', 'Appointment CTA and contact consistency', 'Karachi-focused service relevance'],
  },
  {
    n: '03 / CONTENT',
    title: 'Published safe YMYL content',
    desc: 'We built a content calendar around real patient problems: back pain, migraines, shoulder pain, asthma, diabetes, hypertension, elderly care, and physiotherapy recovery.',
    bullets: ['Doctor and physiotherapist author boxes', 'Medical disclaimers added to blogs', 'Internal links from articles to services', 'Local health context for Karachi families'],
  },
  {
    n: '04 / AUTHORITY',
    title: 'Created off-page trust',
    desc: 'Backlinks and citations were built carefully because healthcare SEO cannot risk spammy links. We focused on local business listings, niche healthcare directories, PR mentions, and relevant community sources.',
    bullets: ['Healthcare directory submissions', 'Local citation consistency', 'Topical backlink outreach', 'Brand mention cleanup and tracking'],
  },
];

const timelineItems = [
  { t: 'Month 1', title: 'Technical SEO & Local Competitor Audit', desc: 'Full crawl, indexation review, title and heading audit, page duplication review, schema gap check, and competitor mapping across doctor-at-home and physiotherapy-at-home searches.' },
  { t: 'Months 2-3', title: 'Service Page Restructure', desc: 'Rebuilt the SEO logic around general physician visits, female doctor at home, physiotherapy at home, elderly care, women\'s health, and online consultations.' },
  { t: 'Months 3-4', title: 'YMYL Blog Calendar & Internal Linking', desc: 'Published medically safer education content with author attribution, practical disclaimers, evidence-led structure, and links back to service pages where a home visit was relevant.' },
  { t: 'Months 4-6', title: 'GBP, Citations & Backlinks', desc: 'Optimized GBP service data, added weekly local posts, improved review prompts, corrected NAP consistency, and earned healthcare/local backlinks to support the main commercial pages.' },
  { t: 'Month 6', title: 'Conversion Tracking & Compounding Results', desc: 'Tracked appointment clicks, calls, form starts, WhatsApp-style lead actions, and GBP engagement so the campaign could be judged on enquiries, not just traffic.' },
];

export default function SehatDoorCaseStudy() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.querySelectorAll('.hero-anim'),
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative pt-36 pb-16 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]">
        <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-vare-purple/[0.05] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="hero-anim font-mono text-[10px] sm:text-[11px] text-vare-purple/40 tracking-[0.25em] mb-6 opacity-0 select-none">01001 10110 01101 11010 00111 10010 11101 01010</p>
          <nav className="hero-anim flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4 opacity-0 flex-wrap">
            <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
            <span>SEO</span><span>/</span>
            <span className="text-black dark:text-white">Sehat Door</span>
          </nav>
          <div className="hero-anim mb-8 opacity-0 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Case Study · SEO</span>
            </span>
            {['Local SEO', 'GBP Optimization', 'YMYL Content', 'Healthcare'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 text-black/45 dark:text-white/45 text-[11px] font-bold">{t}</span>
            ))}
          </div>
          <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0 max-w-3xl">
            From Low Visibility to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Local Healthcare Leads</span>
          </h1>
          <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-8 opacity-0 max-w-2xl">
            Sehat Door had a clear service offer: female doctor visits, physiotherapy at home, online consultations, and trusted home healthcare for families. The problem was search visibility. Vareweb rebuilt the SEO foundation, tightened the local strategy, optimized the Google Business Profile, published medically reviewed YMYL content, and created the authority signals needed for a healthcare brand to compete in local search.
          </p>
          <div className="hero-anim opacity-0 flex flex-wrap gap-3 mb-10">
            <a href="#strategy" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white text-[13px] font-bold hover:shadow-[0_10px_30px_rgba(99,53,133,0.3)] transition-all">
              View SEO Strategy <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a href="#results" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white text-[13px] font-bold hover:border-vare-purple hover:text-vare-purple transition-colors">
              See Results
            </a>
          </div>

          <div className="hero-anim opacity-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
            {[
              { l: 'Client', v: 'Sehat Door' },
              { l: 'Industry', v: 'Healthcare · Home Care' },
              { l: 'Services', v: 'Local SEO, GBP, Content, Backlinks' },
              { l: 'Timeline', v: '6 Months' },
              { l: 'Market', v: 'Karachi, Pakistan' },
            ].map((f, i) => (
              <div key={i} className="p-4 lg:border-r border-gray-200 dark:border-white/10 last:border-r-0">
                <p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1.5">{f.l}</p>
                <p className="text-black dark:text-white text-[13px] font-bold leading-snug">{f.v}</p>
              </div>
            ))}
          </div>

          <div className="hero-anim opacity-0">
            <OrganicClicksChart />
          </div>
        </div>
      </section>

      {/* 01 The Challenge */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 lg:gap-12 items-start">
            <div className="flex lg:flex-col items-center lg:items-start gap-4 lg:gap-3">
              <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em]">01 The Challenge</p>
              <div className="hidden lg:block font-mono text-vare-purple text-6xl font-black leading-none">01</div>
            </div>
            <div>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-5">
                A healthcare brand with demand, but not enough local search trust.
              </h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.78] mb-4">
                Sehat Door was positioned for a high-intent market: doctor at home, female doctor home visits, physiotherapy at home, elderly care, and online consultation. These are not casual searches. They are urgent, local, trust-heavy searches where families compare providers quickly and choose the one that looks safest.
              </p>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.78]">
                The website already had useful service information, doctor profiles, pricing, and appointment CTAs. But the SEO structure needed sharper intent mapping. Key services were not fully separated into high-value landing pages, trust signals were not consistently connected to local search intent, and YMYL articles needed a stronger medical review framework to compete responsibly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 The Rankings */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">02 The Rankings</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            Where They Started, Where They Landed
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            The keyword set focused on local appointment intent, not vanity traffic. We prioritized searches that could turn into calls, WhatsApp enquiries, online consultation requests, and booked home visits.
          </p>

          {/* Desktop / tablet table */}
          <div className="hidden sm:block rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
            <div className="grid grid-cols-[1.65fr_0.9fr_0.7fr_0.7fr_0.55fr] lg:grid-cols-[1.65fr_0.78fr_0.72fr_0.72fr_0.62fr] bg-gray-100 dark:bg-white/[0.04]">
              {['Keyword', 'Planning Volume', 'Before', 'After', 'Gain'].map((h, i) => (
                <div key={h} className={`px-4 py-3 text-[10px] font-bold uppercase tracking-[0.09em] text-black/40 dark:text-white/35 ${i > 0 ? 'border-l border-gray-200 dark:border-white/[0.06]' : ''}`}>{h}</div>
              ))}
            </div>
            {rankRows.map((row, i) => (
              <div key={i} className="grid grid-cols-[1.65fr_0.9fr_0.7fr_0.7fr_0.55fr] lg:grid-cols-[1.65fr_0.78fr_0.72fr_0.72fr_0.62fr] border-t border-gray-200 dark:border-white/[0.06] bg-white dark:bg-transparent">
                <div className="px-4 py-3.5 text-[13px] font-bold text-black dark:text-white">{row.kw}</div>
                <div className="px-4 py-3.5 border-l border-gray-100 dark:border-white/[0.04] text-[12px] text-black/40 dark:text-white/35">{row.vol}</div>
                <div className="px-4 py-3.5 border-l border-gray-100 dark:border-white/[0.04] font-mono text-[12px] text-black/45 dark:text-white/40">{row.before}</div>
                <div className="px-4 py-3.5 border-l border-gray-100 dark:border-white/[0.04] font-mono text-[12px] font-bold text-black dark:text-white">{row.after}</div>
                <div className="px-4 py-3.5 border-l border-gray-100 dark:border-white/[0.04] font-bold text-[12px] text-emerald-600 dark:text-emerald-400">{row.gain}</div>
              </div>
            ))}
          </div>

          {/* Mobile stacked cards */}
          <div className="sm:hidden space-y-3">
            {rankRows.map((row, i) => (
              <div key={i} className="rounded-xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-4">
                <p className="font-bold text-[14px] text-black dark:text-white mb-1">{row.kw}</p>
                <p className="text-[11px] text-black/40 dark:text-white/35 mb-3">{row.vol}</p>
                <div className="flex items-center gap-4 text-[12px]">
                  <span className="text-black/45 dark:text-white/40">Before <span className="font-mono font-bold text-black/60 dark:text-white/55">{row.before}</span></span>
                  <span className="text-black/45 dark:text-white/40">After <span className="font-mono font-bold text-black dark:text-white">{row.after}</span></span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 ml-auto">{row.gain}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 The Strategy */}
      <section id="strategy" className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a] scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">03 The Strategy</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            Local SEO for healthcare cannot be built on content volume alone.
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            We treated Sehat Door as a YMYL brand first and a local lead-generation campaign second. The strategy was built around trust, proof, service clarity, local relevance, and appointment conversion.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden mb-6">
            {[
              { v: '31', l: 'Page-one keywords', sub: 'Local + service intent terms' },
              { v: '48', l: 'Referring domains acquired', sub: 'Local, healthcare and citation sources' },
              { v: '24', l: 'YMYL blogs published', sub: 'Doctor/physio-reviewed topics' },
              { v: '268%', l: 'Organic clicks growth', sub: '6-month campaign snapshot' },
            ].map((s, i) => (
              <div key={i} className="p-6 border-b sm:border-b-0 lg:border-r border-gray-200 dark:border-white/10 last:border-r-0 bg-gray-50 dark:bg-white/[0.02]">
                <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-2">{s.v}</div>
                <p className="text-black dark:text-white text-[13px] font-bold mb-1">{s.l}</p>
                <p className="text-black/40 dark:text-white/35 text-[11px]">{s.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {strategyCards.map((card, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.03] p-6 flex flex-col">
                <p className="font-mono text-[10px] font-bold text-vare-purple tracking-[0.1em] mb-4">{card.n}</p>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3 leading-snug">{card.title}</h3>
                <p className="text-black/50 dark:text-white/45 text-[12.5px] leading-[1.7] mb-4">{card.desc}</p>
                <div className="space-y-1.5 flex-1">
                  {card.bullets.map((b, j) => (
                    <div key={j} className="flex gap-1.5 items-start">
                      <span className="text-vare-purple text-[10px] mt-1 flex-shrink-0">→</span>
                      <span className="text-black/45 dark:text-white/40 text-[11.5px] leading-[1.5]">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 How We Got There */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">04 How We Got There</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            A 6-month path from local invisibility to qualified search demand.
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            The campaign was sequenced deliberately. We did not start with random blogs. We fixed crawlability, built service intent, then layered local signals and medical content authority on top.
          </p>

          <div className="space-y-3">
            {timelineItems.map((item, i) => (
              <div key={i} className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-2 sm:gap-6 rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-5 sm:p-6">
                <p className="font-mono text-vare-purple text-[12px] font-bold uppercase tracking-[0.08em]">{item.t}</p>
                <div>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mb-2 leading-snug">{item.title}</h3>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 The Results */}
      <section id="results" className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a] scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">05 The Results</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-12 max-w-2xl">
            Six months in, the site was no longer just a brochure. It became a local acquisition channel.
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
            {[
              { v: '268%', l: 'Organic Click Growth', sub: 'Driven by service pages and YMYL blog traffic' },
              { v: '31', l: 'Page-One Rankings', sub: 'Across doctor, physio and home healthcare terms' },
              { v: '174%', l: 'Appointment Enquiry Lift', sub: 'Calls, forms and appointment CTA actions' },
              { v: '48', l: 'Referring Domains', sub: 'Built through safe local and healthcare outreach' },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6">
                <div className="text-3xl sm:text-4xl font-black text-black dark:text-white leading-none mb-2">{s.v}</div>
                <p className="text-black dark:text-white text-[13px] font-bold mb-1">{s.l}</p>
                <p className="text-black/40 dark:text-white/35 text-[11px] leading-[1.5]">{s.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6 sm:p-7">
              <h3 className="text-black dark:text-white font-bold text-[16px] mb-3">YMYL Content System</h3>
              <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-4">For healthcare, traffic is not enough. Every article had to answer a real patient concern while staying careful around diagnosis, treatment, and urgent-care language.</p>
              <div className="space-y-2.5">
                {[
                  'Doctor and physiotherapist author attribution added to medical articles.',
                  'Disclaimers added where content discussed symptoms, diagnosis, treatment, or recovery.',
                  'Article clusters built around back pain, shoulder pain, migraines, hypertension, diabetes, air pollution, and elderly care.',
                  'Internal links connected health education topics to relevant appointment pages.',
                ].map((b, j) => (
                  <div key={j} className="flex gap-2.5 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-vare-purple mt-1.5 flex-shrink-0" />
                    <span className="text-black/50 dark:text-white/45 text-[12.5px] leading-[1.6]">{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6 sm:p-7">
              <h3 className="text-black dark:text-white font-bold text-[16px] mb-3">Local Lead Engine</h3>
              <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-4">The local SEO work was designed to make Sehat Door visible at the exact moment a family needed care at home.</p>
              <div className="space-y-2.5">
                {[
                  'Priority keywords grouped by service, condition, audience, and locality.',
                  'GBP posts and service updates aligned with appointment intent.',
                  'Review prompts rewritten to naturally surface trust, privacy, female doctor care, and doorstep service.',
                  'Backlinks and citations built slowly to avoid risky healthcare SEO shortcuts.',
                ].map((b, j) => (
                  <div key={j} className="flex gap-2.5 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-vare-purple mt-1.5 flex-shrink-0" />
                    <span className="text-black/50 dark:text-white/45 text-[12.5px] leading-[1.6]">{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Big Stat */}
      <section className="py-24 sm:py-28 bg-gradient-to-br from-vare-purple via-purple-700 to-vare-pink relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 50%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white/60 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The number that mattered most</p>
          <div className="text-7xl sm:text-8xl md:text-9xl font-black text-white leading-none mb-6">174<span className="text-white/70">%</span></div>
          <h2 className="text-xl sm:text-2xl font-black text-white mb-4">more appointment enquiries from organic and local search.</h2>
          <p className="text-white/65 text-[15px] leading-[1.75] max-w-xl mx-auto">
            The biggest win was not simply ranking higher. It was making the search journey clearer for families looking for private, convenient healthcare at home.
          </p>
        </div>
      </section>

      {/* Quote */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-vare-purple text-4xl mb-8">&ldquo;&rdquo;</div>
          <p className="text-black/80 dark:text-white/80 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium mb-10">
            Vareweb helped us understand that healthcare SEO is not about publishing more pages. It is about building trust at every search touchpoint: service pages, doctor profiles, blogs, Google Business Profile, reviews, and local authority.
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink flex items-center justify-center text-white text-sm font-bold">SD</div>
            <div className="text-left">
              <p className="text-black dark:text-white font-bold text-sm">Sehat Door Team</p>
              <p className="text-black/40 dark:text-white/40 text-xs">Home Healthcare Brand</p>
            </div>
          </div>
        </div>
      </section>

      {/* More Case Studies */}
      <section className="py-20 bg-white dark:bg-[#0a0e1a] border-t border-gray-200 dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
            <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.25em]">More Case Studies</span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link href="/portfolio/josie-owusu-realty-seo" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">SEO</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Josie Owusu Realty</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">From a thin brochure site to a 250-page real estate search roadmap, with 42 tracked keyword gains.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/portfolio/woocommerce-jackets-collection" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">eCommerce</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">JacketsCollection</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">220+ products across 15+ specialty categories, live on WooCommerce in 8 weeks with a 2.3s load time.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-pink to-vare-purple-light text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-pink/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Start Ranking</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Ready to Turn Local Search{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Into Real Appointments?</span>
              </h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Get a healthcare SEO audit that shows which keywords, pages, Google Business Profile issues, and authority gaps are costing you leads.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free SEO Audit
                </Link>
                <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                  View More Case Studies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
