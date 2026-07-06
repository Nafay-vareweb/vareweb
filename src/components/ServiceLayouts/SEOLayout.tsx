'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import {
  Search, BarChart3, TrendingUp, Globe, FileText, Share2, Target, Shield,
  Server, CheckCircle, ArrowRight, ChevronDown, Zap, Eye, Code, BookOpen,
  ArrowUpRight, Star,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const seoServices = [
  { icon: Server, title: 'Technical SEO Audit & Implementation', desc: 'Comprehensive crawl analysis, indexation fixes, schema markup, site speed optimization, and Core Web Vitals improvements.' },
  { icon: Target, title: 'Keyword Research & Content Strategy', desc: 'Data-driven keyword mapping, topic clusters, pillar pages, and content calendars aligned with search intent.' },
  { icon: Globe, title: 'On-Page & Off-Page Optimization', desc: 'Meta optimization, internal linking architecture, quality backlink acquisition through digital PR and outreach.' },
  { icon: Shield, title: 'Local SEO & Google Business Setup', desc: 'Google Business Profile optimization, local citations, review management, and location-based content strategy.' },
  { icon: Zap, title: 'AI Search & SERP Optimization', desc: 'Structured data for AI engines, featured snippet targeting, and optimization for ChatGPT, Gemini, and Perplexity.' },
  { icon: BarChart3, title: 'Monthly Reporting & Performance Analysis', desc: 'Detailed dashboards tracking rankings, traffic, conversions, and ROI with actionable strategic recommendations.' },
];

const industries = [
  { name: 'SEO for eCommerce', desc: 'Product schema, category optimization, and high-intent keyword targeting for online stores.' },
  { name: 'SEO for Real Estate', desc: 'Local SEO, property listing optimization, and neighborhood-focused content strategies.' },
  { name: 'SEO for Healthcare', desc: 'HIPAA-compliant content, medical schema markup, and patient-focused search strategies.' },
  { name: 'Local SEO', desc: 'Google Business Profile, local citations, review generation, and map pack domination.' },
];

const processSteps = [
  { num: '01', label: 'AUDIT', title: 'Audit & Competitive Analysis', desc: 'Deep technical crawl, competitor gap analysis, and keyword opportunity mapping.' },
  { num: '02', label: 'STRATEGY', title: 'Strategy & Content Plan', desc: 'Prioritized roadmap with content calendar, link targets, and technical fixes.' },
  { num: '03', label: 'EXECUTE', title: 'On-Page, Content & Links', desc: 'Implementation of optimizations, content creation, and authority building.' },
  { num: '04', label: 'REPORT', title: 'Monitor & Refine', desc: 'Continuous tracking, monthly reports, and strategy adjustments based on data.' },
];

const stats = [
  { value: '120+', label: 'Keywords Ranked' },
  { value: '340%', label: 'Avg. Traffic Growth' },
  { value: '92%', label: 'Client Retention' },
  { value: '4.9/5', label: 'Client Satisfaction' },
];

const caseStudies = [
  {
    name: 'GlobalTech Retail Redesign',
    stats: ['+150%', '+82'],
    labels: ['Traffic', 'Keywords'],
    tags: ['WEB DESIGN', 'ECOMMERCE', 'SEO'],
  },
  {
    name: 'Vanguard Realty Listings Portal',
    stats: ['+185%', '+62'],
    labels: ['Leads', 'Rankings'],
    tags: ['REAL ESTATE', 'LOCAL SEO', 'CONTENT'],
  },
  {
    name: 'CareSync Medical Platform',
    stats: ['+140%', '120+'],
    labels: ['Visibility', 'Backlinks'],
    tags: ['HEALTHCARE', 'TECHNICAL', 'AUTHORITY'],
  },
];

const blogPosts = [
  { title: 'How Google\'s AI Overviews Are Reshaping Click-Through Rates', category: 'AI & SEARCH' },
  { title: 'The Local SEO Checklist Every Multi-Location Business Needs', category: 'LOCAL SEO' },
  { title: 'Category Page SEO: The Hidden Leverage for eCommerce Sites', category: 'ECOMMERCE SEO' },
];

export default function SEOLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.seo-fade').forEach((el) => {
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
        <div className="absolute bottom-1/4 right-1/6 w-[500px] h-[500px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.03] rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-violet-500/[0.03] dark:bg-violet-500/[0.03] rounded-full blur-[180px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left column */}
            <div>
              <div className="seo-fade mb-10">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">Professional SEO Services</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">Dallas, TX</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">2026</span>
                </span>
              </div>
              <h1 className="seo-fade text-[clamp(2.2rem,4vw,4.2rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Professional SEO Services That Rank in 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light"> Google and Every AI Search Engine</span>
              </h1>
              <p className="seo-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[540px]">
                VareWeb delivers professional SEO services for businesses across Texas and the USA — technical SEO, content strategy, and authority building combined with AEO and GEO optimization for AI search engines including ChatGPT, Gemini, and Perplexity. We optimize for both the search results page and the AI answer engines reshaping discovery in 2026.
              </p>
              <div className="seo-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free SEO Audit
                </Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                  View Case Studies
                </Link>
              </div>
              {/* Stats row */}
              <div className="seo-fade flex items-end gap-12">
                <div>
                  <div className="text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">340%</div>
                  <div className="text-black/60 dark:text-white/55 text-xs mt-1.5">Avg. organic traffic lift</div>
                </div>
                <div>
                  <div className="text-[2rem] font-black text-black dark:text-white leading-none">92%</div>
                  <div className="text-black/60 dark:text-white/55 text-xs mt-1.5">Clients ranking page 1</div>
                </div>
                <div>
                  <div className="text-[2rem] font-black text-black dark:text-white leading-none">120+</div>
                  <div className="text-black/60 dark:text-white/55 text-xs mt-1.5">SEO campaigns delivered</div>
                </div>
              </div>
            </div>

            {/* Right column — Interactive ranking dashboard */}
            <div className="seo-fade hidden lg:flex flex-col items-center">
              <div className="w-full max-w-[440px] rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225]/80 backdrop-blur-sm overflow-hidden shadow-xl dark:shadow-none">

                {/* Dashboard header */}
                <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-vare-purple via-vare-pink to-vare-purple-light flex items-center justify-center">
                      <BarChart3 className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-[10px] font-bold text-black/65 dark:text-white/55 uppercase tracking-widest">Live Rankings</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-wider">Live</span>
                  </div>
                </div>

                {/* Keyword rankings */}
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { keyword: '"best digital agency"', rank: '#1', change: '+3', color: 'text-emerald-400', barW: '95%' },
                    { keyword: '"seo services near me"', rank: '#2', change: '+5', color: 'text-vare-purple', barW: '88%' },
                    { keyword: '"ecommerce seo agency"', rank: '#1', change: '+7', color: 'text-emerald-400', barW: '97%' },
                    { keyword: '"web design company"', rank: '#3', change: '+2', color: 'text-vare-purple', barW: '82%' },
                  ].map((item, i) => (
                    <div key={i} className="px-5 py-3.5 group hover:bg-gray-100/50 dark:hover:bg-white/[0.02] transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-black/60 dark:text-white/60 text-sm">{item.keyword}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">{item.change}</span>
                          <span className={`${item.color} text-sm font-black flex items-center gap-0.5`}>
                            {item.rank} <TrendingUp className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                      <div className="h-1 bg-gray-200 dark:bg-white/[0.06] rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-vare-purple to-vare-purple-light rounded-full transition-all duration-1000" style={{ width: item.barW }} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* AI visibility status */}
                <div className="px-5 py-3 border-t border-gray-200 dark:border-white/[0.06]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold text-black/35 dark:text-white/25 uppercase tracking-widest">AI Engine Visibility</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { name: 'Google AI', status: 'Cited' },
                      { name: 'ChatGPT', status: 'Indexed' },
                      { name: 'Perplexity', status: 'Cited' },
                    ].map((engine, i) => (
                      <div key={i} className="rounded-lg bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] p-2 text-center">
                        <div className="text-[9px] text-black/60 dark:text-white/55 mb-1">{engine.name}</div>
                        <div className="text-[10px] font-bold text-emerald-500 flex items-center justify-center gap-1">
                          {engine.status} <CheckCircle className="w-2.5 h-2.5" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom bar */}
                <div className="px-5 py-3 bg-gray-100/50 dark:bg-white/[0.02] border-t border-gray-200 dark:border-white/[0.06] flex items-center justify-between">
                  <p className="text-black/55 dark:text-white/50 text-xs">Tracked across Google, Bing &amp; AI engines</p>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 rounded bg-gray-200 dark:bg-white/[0.06]" />
                    <div className="w-4 h-4 rounded bg-gray-200 dark:bg-white/[0.06]" />
                    <div className="w-4 h-4 rounded bg-gray-200 dark:bg-white/[0.06]" />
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
            <span className="text-black/75 dark:text-white/75 text-xs font-bold uppercase tracking-[0.15em] whitespace-nowrap">Ranking Growth Tracked Across</span>
            <div className="hidden sm:flex items-center gap-8">
              {['Google Search Console', 'SEMrush', 'Ahrefs', 'GA4', 'Bing Webmaster'].map((name, i) => (
                <span key={i} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-[0.15em] whitespace-nowrap">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Why SEO Looks Different in 2026 ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left: label + heading + body paragraphs */}
            <div className="lg:col-span-7 seo-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white  mb-8">
                Why Professional SEO Looks Different{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">in 2026</span>
              </h2>
              <div className="space-y-6 text-base leading-[1.85]">
                <p className="text-black/70 dark:text-white/65">
                  Search engine optimization used to mean one thing: rank higher in ten blue links. That world still exists, but it&apos;s no longer the whole picture. Google now answers a growing share of queries directly through AI Overviews, and a meaningful slice of research and purchase journeys now start inside ChatGPT, Gemini, or Perplexity instead of a search box.
                </p>
                <p className="text-black/60 dark:text-white/60">
                  That shift doesn&apos;t replace traditional SEO — it raises the bar for it. The sites winning in 2026 are the ones with clean technical foundations, genuinely useful content, and clear topical authority, because that&apos;s exactly what both classic ranking algorithms and AI answer engines are trained to reward. Thin, keyword-stuffed pages lose ground on both fronts simultaneously.
                </p>
                <p className="text-black/60 dark:text-white/60">
                  Our approach treats SEO as infrastructure, not a checklist. We fix the technical layer first — crawlability, site speed, structured data — because no amount of content will rank on a foundation Google can&apos;t read. From there, we build topical depth around the questions your customers are actually asking, and we structure that content so it&apos;s eligible for citation whether the result is a blue link or an AI-generated answer.
                </p>
              </div>
            </div>

            {/* Right: Old vs New comparison table */}
            <div className="lg:col-span-5 seo-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                {/* Table header */}
                <div className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06]">
                  <div className="px-6 py-4">
                    <span className="text-black/70 dark:text-white/70 text-xs font-black uppercase tracking-[0.15em]">OLD SEO PLAYBOOK</span>
                  </div>
                  <div className="px-6 py-4">
                    <span className="text-vare-purple text-xs font-black uppercase tracking-[0.15em]">2026 AI-ERA SEO</span>
                  </div>
                </div>
                {/* Table rows */}
                {[
                  ['Keyword density & exact-match phrasing', 'Search intent & entity-based topical depth'],
                  ['Volume of backlinks over relevance', 'Authority signals & E-E-A-T credentialing'],
                  ['Optimizing for the ten blue links only', 'Optimizing for SERPs and AI answer engines'],
                  ['Generic, templated location pages', 'Genuinely differentiated, locally-relevant content'],
                  ['One-time audit, infrequent updates', 'Continuous technical monitoring & iteration'],
                ].map(([old, modern], i) => (
                  <div key={i} className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06] border-t border-gray-200 dark:border-white/[0.06]">
                    <div className="px-6 py-4">
                      <span className="text-black/55 dark:text-white/50 text-sm leading-snug">{old}</span>
                    </div>
                    <div className="px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm leading-snug">{modern}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Full-Stack SEO Engine ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="seo-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">What&apos;s Included</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white  mb-5">
              A Full-Stack SEO Service,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Not Just Keywords</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base leading-relaxed">
              Every engagement combines technical foundation, content authority, and off-page signals — the three pillars Google&apos;s current ranking systems weight most heavily.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { tag: 'SEO', title: 'Technical SEO Audit & Implementation', desc: 'Crawlability, indexability, Core Web Vitals, structured data, and rendering checks — fixed at the code level, not just flagged in a report.' },
              { tag: 'KW', title: 'Keyword Research & Content Strategy', desc: 'Search-intent mapping across informational, commercial, and transactional queries, built into a content calendar your team can execute against.' },
              { tag: 'OB', title: 'On-Page & Off-Page Optimization', desc: 'Title tags, internal linking architecture, topical clusters, and a white-hat backlink program that builds durable domain authority.' },
              { tag: 'GBP', title: 'Local SEO & Google Business Setup', desc: 'Map-pack visibility, citation cleanup, and review velocity strategy for businesses competing on local and "near me" intent.' },
              { tag: 'AI', title: 'AI Search & GEO Optimization', desc: 'Structuring content so it gets cited inside Google AI Overviews, ChatGPT, and Perplexity answers — the new front page of search.' },
              { tag: 'RPT', title: 'Monthly Reporting & Performance Analysis', desc: 'Transparent ranking, traffic, and conversion reporting tied to revenue — not vanity metrics.' },
            ].map((s, i) => (
              <div key={i} className="seo-fade group p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#1a1f35] border border-gray-200 dark:border-white/[0.08] flex items-center justify-center mb-5">
                  <span className="text-vare-purple text-[10px] font-black uppercase">{s.tag}</span>
                </div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2.5">{s.title}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SEO Built For Your Industry ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="seo-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Industry-Specific SEO</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white  mb-5">
              SEO Built for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Your Specific Industry</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base leading-relaxed">
              Generic SEO playbooks underperform. Each vertical has its own intent patterns, SERP features, and ranking factors — we build around them.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                tag: 'ECOMMERCE',
                title: 'SEO for eCommerce',
                desc: 'Product and category pages engineered to rank and convert, with merchant feed and schema fully aligned.',
                bullets: ['Product schema & rich snippets', 'Category page architecture', 'Faceted navigation crawl control', 'Shopping feed optimization'],
                stat: '+210%',
                statLabel: 'organic revenue (avg.)',
              },
              {
                tag: 'REAL ESTATE',
                title: 'SEO for Real Estate',
                desc: 'Hyperlocal visibility for listings, agents, and brokerages competing on neighborhood-level search intent.',
                bullets: ['Neighborhood landing pages', 'IDX/MLS listing indexation', 'Local map-pack optimization', 'Agent & brokerage schema'],
                stat: '+185%',
                statLabel: 'qualified lead growth',
              },
              {
                tag: 'HEALTHCARE',
                title: 'SEO for Healthcare',
                desc: 'YMYL-compliant content and E-E-A-T signals built for clinics, telehealth, and medical providers.',
                bullets: ['E-E-A-T & author credentialing', 'HIPAA-aware content review', 'Provider & service schema', 'Local patient-intent targeting'],
                stat: '+160%',
                statLabel: 'patient inquiry growth',
              },
              {
                tag: 'LOCAL BUSINESS',
                title: 'Local SEO',
                desc: 'Dominate the map pack and "near me" searches with citation, review, and on-site location strategy.',
                bullets: ['Google Business Profile optimization', 'Citation building & cleanup', 'Review velocity strategy', 'Multi-location landing pages'],
                stat: '+275%',
                statLabel: 'map-pack impressions',
              },
            ].map((ind, i) => (
              <div key={i} className="seo-fade group flex flex-col p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
                <div className="text-xs text-vare-purple uppercase tracking-[0.15em] font-bold mb-2">{ind.tag}</div>
                <h3 className="text-black dark:text-white font-bold text-base mb-3">{ind.title}</h3>
                <p className="text-black/65 dark:text-white/60 text-base leading-[1.7] mb-5">{ind.desc}</p>
                <ul className="space-y-2 mb-auto">
                  {ind.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-black/60 dark:text-white/60 text-[13px]">
                      <span className="text-vare-purple/50 mt-px">→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                  <span className="text-vare-purple text-lg font-black">{ind.stat}</span>
                  <span className="text-black/55 dark:text-white/50 text-xs ml-1.5">{ind.statLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How We Take You to Page One ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="seo-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white ">
              How Our SEO Company Takes You to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Page One</span>
            </h2>
          </div>

          {/* 4 Process Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {[
              { num: '01', label: 'AUDIT', title: 'Technical & Competitive Audit', desc: 'Full-site crawl, competitor gap analysis, and a prioritized fix list ranked by ranking impact.' },
              { num: '02', label: 'STRATEGY', title: 'Keyword & Content Strategy', desc: 'Topical map built around real search intent and your highest-margin services.' },
              { num: '03', label: 'EXECUTE', title: 'On-Page, Content & Links', desc: 'Continuous publishing, technical fixes, and authority-building link acquisition.' },
              { num: '04', label: 'REPORT', title: 'Measure & Refine', desc: 'Monthly reporting tied to rankings, traffic, and revenue — with strategy adjusted every cycle.' },
            ].map((step, i) => (
              <div key={i} className="seo-fade p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.12em] mb-5">
                  {step.num} / {step.label}
                </div>
                <h3 className="text-black dark:text-white font-bold text-base mb-3 leading-snug">{step.title}</h3>
                <p className="text-black/65 dark:text-white/60 text-base leading-[1.7]">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Stats Row */}
          <div className="seo-fade border-t border-gray-200 dark:border-white/[0.06] pt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '120+', label: 'SEO Campaigns Delivered' },
                { value: '340%', label: 'Avg. Organic Traffic Growth' },
                { value: '92%', label: 'Clients Reaching Page 1' },
                { value: '4.9/5', label: 'Average Client Rating' },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.value}</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Real Results, Real Revenue ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="seo-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Performance Portfolio</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white  mb-5">
              Real Results,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Real Revenue</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base leading-relaxed">
              A sample of ranking and revenue outcomes delivered across eCommerce, real estate, and healthcare engagements.
            </p>
          </div>

          {/* 3 Case Study Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {[
              {
                tag: 'ECOMMERCE · SEO',
                name: 'GlobalTech Retail Redesign',
                desc: 'Full technical SEO overhaul plus category page rebuild for a multi-category online retailer.',
                stats: [{ value: '+210%', label: 'Organic Revenue' }, { value: '+95', label: 'Page 1 Keywords' }],
                quote: 'Our organic channel went from an afterthought to our top revenue driver in under six months.',
                author: 'GlobalTech Retail Inc.',
              },
              {
                tag: 'REAL ESTATE · LOCAL SEO',
                name: 'Vanguard Realty Listings Portal',
                desc: 'Neighborhood-level landing pages and local map-pack strategy across 12 metro markets.',
                stats: [{ value: '+185%', label: 'Qualified Leads' }, { value: '+62', label: 'Map-Pack Rankings' }],
                quote: 'We\'re now the top-ranked agency in three of our core neighborhoods.',
                author: 'Vanguard Realty',
              },
              {
                tag: 'HEALTHCARE · E-E-A-T',
                name: 'CareSync Medical Platform',
                desc: 'E-E-A-T content rebuild and provider schema rollout for a HIPAA-compliant telehealth platform.',
                stats: [{ value: '+160%', label: 'Patient Inquiries' }, { value: '100K+', label: 'Monthly Sessions' }],
                quote: 'VareWeb understood the compliance constraints and still delivered aggressive growth.',
                author: 'CareSync Medical',
              },
            ].map((cs, i) => (
              <div key={i} className="seo-fade flex flex-col p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                {/* Tag */}
                <div className="text-xs text-vare-purple uppercase tracking-[0.15em] font-bold mb-3">{cs.tag}</div>
                {/* Name */}
                <h3 className="text-black dark:text-white font-bold text-xl mb-3">{cs.name}</h3>
                {/* Description */}
                <p className="text-black/65 dark:text-white/60 text-base leading-[1.7] mb-6">{cs.desc}</p>
                {/* Stats */}
                <div className="flex items-end gap-6 mb-6">
                  {cs.stats.map((s, j) => (
                    <div key={j}>
                      <div className="text-2xl font-black text-vare-purple leading-none">{s.value}</div>
                      <div className="text-black/25 dark:text-white/25 text-[10px] mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
                {/* Quote */}
                <div className="mt-auto pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                  <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.7]  mb-2">&ldquo;{cs.quote}&rdquo;</p>
                  <p className="text-black/55 dark:text-white/50 text-xs">— {cs.author}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="seo-fade text-center">
            <Link href="/portfolio" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
              View All Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Optimized for Google and the AI Engines ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left column */}
            <div className="lg:col-span-7 seo-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Built For 2026</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white  mb-6">
                Organic SEO and AEO/GEO{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">AI Search Optimisation Services — Both, Together</span>
              </h2>
              <p className="text-black/60 dark:text-white/45 text-base leading-[1.8] mb-10 max-w-[540px]">
                Search no longer ends at the ten blue links. We structure your content so it&apos;s eligible for citation inside AI Overviews, ChatGPT, Gemini, and Perplexity — while still winning the traditional SERP. Our AEO and GEO optimisation services are built into every engagement, not sold as a separate add-on.
              </p>
              <ul className="space-y-4">
                {[
                  'Structured data & schema markup for AI parsing and rich results',
                  'Answer-first content architecture for AI Overviews and chat engines',
                  'Entity and topical authority building that satisfies both Google and LLMs',
                  'Citation tracking across Google AI, ChatGPT, Perplexity, and Gemini',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-black/60 dark:text-white/45 text-sm">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column — status card */}
            <div className="lg:col-span-5 seo-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { label: 'Cited in Google AI Overview', value: 'Yes', color: 'text-emerald-400', dot: true },
                    { label: 'Indexed in ChatGPT Search', value: 'Yes', color: 'text-emerald-400', dot: true },
                    { label: 'Schema validation', value: 'Passed ✓', color: 'text-vare-purple', dot: false },
                    { label: 'Core Web Vitals', value: 'All green ✓', color: 'text-emerald-400', dot: false },
                    { label: 'E-E-A-T signal score', value: '94 / 100', color: 'text-vare-purple', dot: false },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm">{row.label}</span>
                      <span className={`${row.color} text-sm font-bold flex items-center gap-1.5`}>
                        {row.value}
                        {row.dot && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Latest SEO Insights (Blog) ─── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="seo-fade flex items-center justify-between mb-12">
            <div>
              <span className="text-vare-purple text-[10px] font-bold uppercase tracking-widest mb-4 block">• From Our Blog</span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-tight">
                Latest SEO <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Insights</span>
              </h2>
            </div>
            <Link href="/blog" className="hidden sm:inline-flex items-center gap-2 text-vare-purple text-sm font-bold hover:text-vare-purple-light transition-colors">
              View All Articles <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {blogPosts.map((post, i) => (
              <Link key={i} href="/blog" className="seo-fade group p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/20 transition-all">
                <div className="w-full h-40 rounded-xl bg-gradient-to-br from-vare-purple/10 to-vare-pink/5 border border-gray-100 dark:border-white/[0.04] mb-5 flex items-center justify-center">
                  <FileText className="w-8 h-8 text-vare-purple/30" />
                </div>
                <span className="text-vare-purple/60 text-[9px] font-bold uppercase tracking-widest">{post.category}</span>
                <h3 className="text-black dark:text-white font-bold mt-2 leading-snug group-hover:text-vare-purple transition-colors">{post.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SEO FAQ ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="seo-fade text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Questions &amp; Answers</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-tight">
              Professional SEO Services{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 mt-4 text-base">Straight answers to the questions businesses across Texas and the USA ask us most before getting started. If yours isn&apos;t here, <Link href="/contact" className="text-vare-purple hover:text-vare-purple-light transition-colors">reach out directly</Link>.</p>
          </div>

          {/* FAQ items — accordion open/close */}
          <div className="space-y-0 divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {
                q: 'How long does SEO take to show results?',
                a: 'Most campaigns see measurable movement — improved rankings, indexation gains, and early traffic lifts — within 60 to 90 days. Meaningful revenue impact typically builds over 4 to 6 months, depending on your starting domain authority, how competitive your niche is, and how quickly technical fixes are implemented. Businesses in competitive Texas markets like Dallas or Houston should plan for a 6-month horizon to see full ROI from professional SEO services.',
              },
              {
                q: 'Do you guarantee page-1 rankings?',
                a: 'No ethical SEO company guarantees specific rankings — Google\'s algorithm changes constantly and no agency controls it. What VareWeb guarantees is a transparent, data-driven process with full visibility into every piece of work completed each month, and a consistent track record: 92% of our clients reach page 1 for their priority keywords. If any SEO company in Texas or elsewhere promises you guaranteed specific ranking positions, that\'s a warning sign, not a selling point.',
              },
              {
                q: 'How is AI search optimisation different from regular SEO?',
                a: 'The technical foundation is the same — clean code, fast load times, well-structured data. What changes is content formatting and intent architecture. AEO (Answer Engine Optimization) and GEO (Generative Engine Optimization) require clear, answer-first writing, well-marked-up entities, and structured FAQ content that AI systems like ChatGPT, Perplexity, and Google AI Overviews can extract and confidently cite as a source. Our AEO/GEO AI search optimisation services integrate both traditional SEO and AI visibility into a single, unified strategy — not two separate engagements.',
              },
              {
                q: 'Will SEO work for my specific industry?',
                a: 'Yes — but execution varies significantly by vertical. eCommerce success depends on category-page architecture and product schema. Healthcare requires YMYL-compliant E-E-A-T content and compliance-aware strategy. Real estate runs on hyperlocal landing pages and map-pack visibility. Local businesses in Texas need citation consistency, review velocity, and location-specific content. VareWeb builds SEO strategies around your vertical\'s actual ranking factors, not a one-size-fits-all playbook deployed across every client regardless of industry.',
              },
              {
                q: 'What is included in monthly SEO reporting?',
                a: 'Every monthly report covers keyword ranking movement across tracked terms, organic traffic and conversion trends from Google Analytics 4, technical fixes completed during the period, content published and indexed, backlinks acquired, and AI search citation status across major engines. All metrics are tied to business outcomes — revenue, leads, or patient inquiries depending on your vertical — not just vanity data like raw impressions or total crawled pages.',
              },
              {
                q: 'Do I need a separate content budget on top of SEO?',
                a: 'No. Content production is built into every VareWeb search engine optimization engagement rather than billed as a separate line item. If you need a significantly higher publishing volume than your plan covers — for example, a large topical authority push before a competitive season — we scope that transparently before any extra work begins. No surprise additions to your invoice.',
              },
              {
                q: 'Can you recover a site from an SEO penalty or ranking drop?',
                a: 'Yes. Every recovery engagement starts with a full technical and backlink audit to identify the root cause — whether that\'s a Google manual action, a Helpful Content or Core Update impact, or a technical regression introduced during a site migration or redesign. We build a remediation plan based on the actual diagnosis, track recovery in monthly reporting, and don\'t declare the work done until rankings have restabilized.',
              },
              {
                q: 'Are you an SEO company in Texas?',
                a: 'Yes. VareWeb is a professional SEO services agency based in Dallas, Texas, and we work with businesses throughout the state — including clients in Houston, Austin, San Antonio, Fort Worth, Plano, and El Paso — as well as brands across the USA. If you\'re looking for a hands-on SEO company in Texas with a verified track record, transparent monthly reporting, and no long-term lock-in contracts, get in touch for a free audit of your current rankings.',
              },
              {
                q: 'What are organic search engine optimization services?',
                a: 'Organic search engine optimization services are the activities that improve a website\'s unpaid visibility in search results — as distinct from paid ads. They include technical SEO (crawlability, page speed, structured data), on-page SEO (titles, content relevance, internal linking), off-page SEO (backlinks and domain authority), content strategy (topically authoritative pages matched to what your customers search for), and increasingly, AEO and GEO to capture AI-generated answer placements. Organic SEO results don\'t stop when a budget runs out — they compound over time.',
              },
              {
                q: 'How much do professional SEO services cost?',
                a: 'Professional SEO services pricing depends on your market\'s competitiveness, the current state of your website\'s technical foundation, and the scope of content and link work required. VareWeb\'s SEO engagements typically start from $1,500 per month for focused local SEO campaigns and scale upward for enterprise, multi-location, or high-competition programs. Every engagement is scoped and quoted after an initial audit so you know exactly what you\'re paying for before signing anything — no retainer commitments before we\'ve reviewed your actual situation.',
              },
            ].map((faq, i) => (
              <div key={i} className="seo-fade py-2">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                >
                  <h3 className={`font-bold text-base transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black/80 dark:text-white/80 group-hover:text-vare-purple'}`}>{faq.q}</h3>
                  <span className={`text-vare-purple text-xl leading-none flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-[300px] opacity-100 pb-5' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black/60 dark:text-white/60 text-base leading-[1.8] max-w-2xl">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="seo-fade p-12 md:p-20 rounded-3xl bg-gradient-to-br from-gray-50 to-white dark:from-[#0d1225] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-vare-purple/[0.05] rounded-full blur-[120px]" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-black text-black dark:text-white mb-6 leading-tight">
                Ready to Own Page One —{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">in Search and AI?</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 leading-relaxed">
                We&apos;ll show you the opportunities your competitors in Texas and beyond are missing with a free SEO audit and a no-pressure strategic roadmap — specific to your site, your industry, and your market.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-xl hover:shadow-[0_10px_40px_rgba(6,182,212,0.3)] transition-all hover:-translate-y-0.5">
                  Get Free SEO Audit
                </Link>
                <Link href="/pricing" className="px-10 py-4 bg-gray-100 dark:bg-white/5 text-black/80 dark:text-white/80 font-bold text-sm rounded-xl border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                  View Our Plans <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
