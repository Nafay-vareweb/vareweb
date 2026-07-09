'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceBlogSection from '../ServiceBlogSection';

gsap.registerPlugin(ScrollTrigger);

const impactCategories = [
  { id: 'conversion', label: 'Conversion Rate', before: '1.4%', after: '3.8%', beforeLabel: 'Below avg.', afterLabel: 'Above avg.' },
  { id: 'ai', label: 'AI Overview Citations', before: 'Not Cited', after: 'Cited', beforeLabel: 'Invisible to AI search', afterLabel: 'Referenced by ChatGPT, AI Overviews' },
  { id: 'mobile', label: 'Mobile Experience Score', before: '54 / 100', after: '96 / 100', beforeLabel: 'Needs work', afterLabel: 'Excellent' },
  { id: 'speed', label: 'Page Load Time', before: '5.2s', after: '1.3s', beforeLabel: 'Slow', afterLabel: 'Fast' },
];

function RedesignImpactSimulator() {
  const [revealed, setRevealed] = useState<string[]>([]);
  const [active, setActive] = useState<string | null>(null);

  const reveal = (id: string) => {
    if (revealed.includes(id) || active) return;
    setActive(id);
    setTimeout(() => { setRevealed(prev => [...prev, id]); setActive(null); }, 900);
  };
  const resetAll = () => { setRevealed([]); setActive(null); };
  const allRevealed = revealed.length === impactCategories.length;

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="flex items-center gap-3"><RefreshCw className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">Before / After Impact Simulator</span></div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-black/55 dark:text-white/50">{revealed.length}/{impactCategories.length} revealed</span>
          {revealed.length > 0 && <button onClick={resetAll} className="text-[10px] text-vare-purple font-bold hover:underline">Reset</button>}
        </div>
      </div>
      <div className="p-6 space-y-3">
        {impactCategories.map((cat) => {
          const isRevealed = revealed.includes(cat.id);
          const isActive = active === cat.id;
          return (
            <div key={cat.id} onClick={() => reveal(cat.id)} className={`rounded-xl border p-4 transition-all duration-500 ${isRevealed ? 'border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/10' : 'border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] cursor-pointer hover:border-vare-purple/20'}`}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-black dark:text-white text-sm font-bold">{cat.label}</span>
                {!isRevealed && !isActive && <span className="text-[10px] text-vare-purple font-bold px-3 py-1 rounded-full border border-vare-purple/20">Click to reveal</span>}
                {isActive && <div className="w-4 h-4 rounded-full border-2 border-vare-purple border-t-transparent animate-spin" />}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className={`rounded-lg p-3 text-center transition-all duration-500 ${isRevealed ? 'bg-red-500/5 border border-red-500/15' : 'bg-gray-100 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.04]'}`}>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    {isRevealed && <TrendingDown className="w-3 h-3 text-red-400" />}
                    <span className={`text-sm font-black ${isRevealed ? 'text-red-400' : 'text-black/15 dark:text-white/10'}`}>{isRevealed ? cat.before : '- -'}</span>
                  </div>
                  <p className="text-[9px] text-black/30 dark:text-white/20 uppercase tracking-wider">Before {isRevealed && `· ${cat.beforeLabel}`}</p>
                </div>
                <div className={`rounded-lg p-3 text-center transition-all duration-500 ${isRevealed ? 'bg-emerald-500/5 border border-emerald-500/15' : 'bg-gray-100 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.04]'}`}>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    {isRevealed && <TrendingUp className="w-3 h-3 text-emerald-500" />}
                    <span className={`text-sm font-black ${isRevealed ? 'text-emerald-500' : 'text-black/15 dark:text-white/10'}`}>{isRevealed ? cat.after : '- -'}</span>
                  </div>
                  <p className="text-[9px] text-black/30 dark:text-white/20 uppercase tracking-wider">After {isRevealed && `· ${cat.afterLabel}`}</p>
                </div>
              </div>
            </div>
          );
        })}
        {allRevealed && (
          <div className="mt-4 p-5 rounded-xl bg-gradient-to-r from-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/10 dark:to-vare-pink/10 border border-vare-purple/15 text-center">
            <p className="text-black dark:text-white font-bold text-sm mb-1">This is what a redesign actually changes</p>
            <p className="text-black/60 dark:text-white/55 text-xs mb-4">Not just a new look - measurable conversion, visibility, and speed gains</p>
            <Link href="/contact" className="inline-flex px-6 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-xs font-bold rounded-full hover:shadow-lg transition-all">Get Your Free Redesign Audit</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function WebsiteRedesignLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.wr-fade').forEach((el) => {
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
              <nav className="wr-fade flex items-center gap-2 text-[13px] text-black/60 dark:text-white/60 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span><span>Web Design</span><span>/</span>
                <span className="text-black dark:text-white">Website Redesign</span>
              </nav>
              <div className="wr-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">Website Redesign Services - Dallas, TX - 2026</span>
                </span>
              </div>
              <h1 className="wr-fade text-[clamp(2rem,4vw,3rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Your Site Still &ldquo;Works.&rdquo; <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Our Website Redesign Services Fix What It&apos;s Actually Costing You.</span>
              </h1>
              <p className="wr-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[520px]">
                A professional website redesign built around what&apos;s actually losing you conversions and visibility - including the AI-search shift that has quietly made a lot of 2020-era sites invisible to how people search in 2026. Vareweb delivers website redesigning services for businesses in Dallas and across Texas and the USA, with zero average SEO equity lost across 110+ redesigns.
              </p>
              <div className="wr-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Redesign Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">See Before &amp; After</Link>
              </div>
              <div className="wr-fade flex flex-wrap items-end gap-8 sm:gap-12">
                {[{v:'110+',l:'Redesigns delivered'},{v:'Zero',l:'Avg. SEO equity lost'},{v:'+172%',l:'Avg. conversion lift'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            {/* Redesign Readiness Audit mockup */}
            <div className="wr-fade hidden lg:block">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
                <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
                  <span className="text-xs text-black/55 dark:text-white/50 ml-2">Redesign Readiness Audit</span>
                </div>
                <div className="p-5 space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {name:'Conversion Rate',sub:'vs. industry benchmark',badge:'Below Avg',bc:'bg-red-500/10 text-red-400'},
                    {name:'AI Overview Citations',sub:'Google AI Overviews, ChatGPT',badge:'Not Cited',bc:'bg-red-500/10 text-red-400'},
                    {name:'Mobile Experience Score',sub:'Core Web Vitals, mobile',badge:'Needs Work',bc:'bg-amber-500/10 text-amber-400'},
                    {name:'Existing SEO Rankings',sub:'Pages currently ranking',badge:'Preserve ✓',bc:'bg-emerald-500/10 text-emerald-500'},
                  ].map((row,i) => (
                    <div key={i} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                      <div><p className="text-black dark:text-white text-sm font-bold">{row.name}</p><p className="text-black/30 dark:text-white/20 text-[11px]">{row.sub}</p></div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${row.bc}`}>{row.badge}</span>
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
          <span className="text-xs font-bold text-black/75 dark:text-white/75 uppercase tracking-[0.15em] flex-shrink-0">Redesigns Delivered For</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['WordPress','Webflow','Shopify','WooCommerce','Custom-Coded Sites'].map(p => (
              <span key={p} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Before/After Impact Simulator ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wr-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              See What a Redesign <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Actually Moves</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 mt-4 max-w-xl mx-auto">Click each metric to reveal the typical before-and-after impact. This is the kind of measurable shift a real website redesign service engagement produces - not mockup polish, but numbers that show up in analytics.</p>
          </div>
          <div className="wr-fade"><RedesignImpactSimulator /></div>
        </div>
      </section>

      {/* ─── Six Reasons ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wr-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Reasons <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Businesses Finally Redesign</span></h2>
          </div>
          <div className="wr-fade rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">Most businesses delay a website redesign service far longer than they should - usually because the site technically &ldquo;still works&rdquo; while quietly losing conversions, visibility, and credibility in ways that are easy to ignore until a competitor&apos;s site makes the gap obvious.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'2026 Shift',t:'Your Site Was Built for a Search Engine That\'s Changing',d:'Sites built around 2020-era SEO patterns - thin meta descriptions, no structured data, content written for keyword density instead of real answers - are increasingly invisible to AI Overviews, ChatGPT research, and Perplexity, which favor clearly structured, genuinely useful content. A site that ranks acceptably in traditional search can still be completely absent from the AI-search layer that an increasing number of buyers use first.',fix:'Rebuild with AEO/GEO structure built in from the first day of design',fixd:' - schema, direct-answer content, and clean markup that AI systems can actually parse and cite. This is now a standard part of every website redesigning services engagement we run.'},
              {n:'Pain Point 02',t:'"It Still Works" Is Hiding a Slow Bleed',d:'No catastrophic failure, no broken checkout - just a quietly below-average conversion rate, a bounce rate that looks roughly normal, and a vague sense that something is off without a clear culprit the analytics dashboard will name for you. This is the most common situation we see when a professional website redesign audit runs for the first time.',fix:'Audit conversion and engagement data before any design decision gets made',fixd:', so the redesign targets the actual leak - not just delivers a visual refresh that looks different but converts at the same rate.'},
              {n:'Pain Point 03',t:'Fear of Losing Rankings You\'ve Already Earned',d:'Years of SEO work sitting on the current site, and a real, justified fear that a website redesign service handled carelessly could tank rankings overnight. This fear is valid - improper URL and redirect handling is the most common cause of a redesign destroying organic traffic. The risk is real, and ignoring it because the new design looks better is how businesses lose years of ranking work in a week.',fix:'Run a documented SEO preservation process',fixd:' - URL mapping, 301 redirects, and content parity checks - completed and verified before a single URL goes live on the new site. In 110+ redesigns, our average post-launch ranking change is zero.'},
              {n:'Pain Point 04',t:'The Brand Has Moved On. The Website Hasn\'t.',d:'New positioning, new pricing tier, new client type you\'re trying to attract - and a website still visually and tonally representing the business from three years ago. When a prospect\'s first impression of your brand is a site that looks like it predates where the company actually is, the credibility gap costs deals before a single conversation starts.',fix:'Rebuild the site to represent where the brand is today',fixd:', not where it was when the current site launched. A dallas website redesign services engagement with Vareweb starts with the current brand positioning, not just the current design.'},
              {n:'Pain Point 05',t:'Every Update Feels Like Defusing a Bomb',d:'Years of page-builder layers, abandoned plugins, and undocumented custom code mean even small content changes carry real risk of breaking something else. When a marketing team avoids touching the website because updating it feels dangerous, the site stops evolving - and a site that doesn\'t evolve quietly falls behind sites that do.',fix:'Rebuild on clean, documented architecture where routine updates are genuinely routine',fixd:'. Every web redesign company should be able to hand you a maintainable codebase after launch, not a site only they know how to safely touch.'},
              {n:'Pain Point 06',t:'A Mobile Experience That Was "Good Enough" in 2019',d:'Technically responsive, but built before mobile-first design standards matured - small tap targets, slow load times on a 4G connection, and a desktop-first layout that just happens to resize. Google\'s mobile-first indexing means this is a direct ranking problem, not just a UX complaint from the segment of your visitors on a phone.',fix:'Design mobile-first from scratch',fixd:', so the mobile layout is a genuine design decision with correct tap targets, appropriate content hierarchy, and Core Web Vitals performance benchmarked on mobile - not a desktop design that survives a resize.'},
            ].map((p,i) => (
              <div key={i} className="wr-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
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
            <div className="wr-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">A Redesign Should Fix <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">What&apos;s Broken, Not Just What&apos;s Old</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">An effective website redesign service starts with data - analytics, search performance, and user behavior - not visual preference, because the goal is fixing what&apos;s actually costing the business money. A lot of redesigns happen for the wrong reason: the owner is tired of looking at the current site. That&apos;s a legitimate feeling, but it&apos;s not a strategy.</p>
              </div>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-4">We start every web redesign services texas engagement with the same audit we&apos;d run for a new SEO client - analytics, conversion data, search visibility, and a technical review - so the new site is solving real, documented problems, not just looking different from the old one.</p>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75]">That&apos;s also how we protect what&apos;s already working. A professional website redesign doesn&apos;t mean starting from zero - it means keeping what&apos;s earning its place and rebuilding everything else around it. As a web redesign company that has managed 110+ migrations, the difference between a redesign that improves rankings and one that tanks them almost always comes down to how rigorously the pre-launch migration process was handled - not the quality of the new design. Our website redesign agency process treats SEO preservation as a non-negotiable deliverable, not a last-minute consideration.</p>
            </div>
            <div className="wr-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">Redesign Driven by Taste</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">Vareweb Redesign Approach</span></div>
                </div>
                {[
                  ['Starts with a visual mood board','Starts with an analytics and SEO audit'],
                  ['No SEO preservation plan','Documented redirect and URL mapping from day one'],
                  ['AI search visibility not considered','AEO/GEO structure built in from the start'],
                  ['Risk of losing existing rankings','Existing rankings actively protected by design'],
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

      {/* ─── Is It Time? ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wr-fade text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Is It Time?</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Five Signs Your Site <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Is Quietly Costing You</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4 max-w-2xl mx-auto">You don&apos;t need every sign present to justify website redesigning services - but if more than one or two feel familiar, the cost of waiting is probably higher than the cost of fixing it.</p>
          </div>
          <div className="wr-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
            {[
              {t:'Your last redesign happened before 2021',d:'Design standards, mobile-first expectations, Core Web Vitals as a ranking factor, and now AI-search structure have all shifted meaningfully since then. A site designed in 2019 or 2020 was built for a fundamentally different search and user environment than the one it\'s competing in today.'},
              {t:'You can\'t remember the last time the site changed',d:'If updating the site feels risky, complicated, or requires a developer for routine content edits, that\'s a sign the underlying architecture needs attention - not just the design. A website that the marketing team avoids touching is a website that\'s been quietly falling behind.'},
              {t:'Competitors\' sites look noticeably more current',d:'Visual perception is a real trust signal, and a dated site quietly undermines credibility before a prospect reads a word of copy. If you\'re regularly losing deals to competitors and your site looks a generation behind theirs, that gap is doing work against you in ways that don\'t show up cleanly in any single metric.'},
              {t:'You\'re not sure if AI tools even know your site exists',d:'If you\'ve never checked whether ChatGPT, Perplexity, or Google\'s AI Overviews reference your business for relevant queries, there\'s a reasonable chance they don\'t. Sites built without structured data, FAQ schema, and direct-answer content architecture simply don\'t appear in AI-generated research results - regardless of their traditional search rankings.'},
              {t:'Mobile traffic converts noticeably worse than desktop',d:'A meaningful gap between mobile and desktop conversion rates is one of the clearest signals of a redesign-worthy mobile experience. It means the site is reaching mobile visitors but not working for them - and since Google primarily indexes and ranks the mobile version of your site, that conversion gap is also a ranking signal problem.'},
            ].map((item,i) => (
              <div key={i} className="flex items-start gap-4 p-5 border-b border-gray-100 dark:border-white/[0.04] last:border-0">
                <div className="w-7 h-7 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0 mt-0.5 text-vare-purple text-xs font-black">{i+1}</div>
                <div><p className="text-black dark:text-white text-sm font-bold mb-1">{item.t}</p><p className="text-black/60 dark:text-white/60 text-base leading-[1.6]">{item.d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Protecting What You've Earned ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="wr-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Protecting What You&apos;ve Earned</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">A Redesign Shouldn&apos;t Mean <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Starting Your SEO Over</span></h2>
              <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-6">
                <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">The single most common cause of a website redesign service tanking search rankings is improper URL and redirect handling - not the new design itself. That&apos;s why a documented migration process matters more than almost any other part of a professional website redesign engagement, and why it runs in parallel with design and build, not as an afterthought the week before launch.</p>
              </div>
              <div className="space-y-5">
                {[
                  {code:'URL',t:'Full URL Mapping',d:'Every existing URL documented and mapped to its new location before a single redirect goes live - so no link equity bleeds out into 404 errors and no ranking page silently loses its target destination during the cutover.'},
                  {code:'301',t:'301 Redirect Implementation',d:'Proper redirects verified individually, not bulk-generated and assumed correct. Link equity passes correctly, old URLs don\'t 404 in Google\'s index, and ranking pages arrive at the right new destination on day one - not discovered broken a month after launch.'},
                  {code:'CNT',t:'Content Parity Review',d:'Ranking content preserved or improved in the new site architecture - never accidentally thinned out, deleted, or consolidated incorrectly during the redesign. Content that\'s ranking is reviewed specifically before any decision about its fate in the new structure.'},
                  {code:'MON',t:'Post-Launch Ranking Monitoring',d:'Active tracking of rankings and organic traffic in the weeks after launch, with rapid response to anything that dips unexpectedly. The first 30 days post-launch is when migration issues surface - having monitoring in place is the difference between catching and fixing a problem and discovering it in next quarter\'s traffic report.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/60 dark:text-white/55 text-[13px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="wr-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest mb-5">Migration Safety Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'URLs mapped',v:'100%',c:'text-emerald-500'},
                    {l:'301 redirects verified',v:'Yes ✓',c:'text-emerald-500'},
                    {l:'Ranking content preserved',v:'Verified ✓',c:'text-emerald-500'},
                    {l:'Post-launch ranking change',v:'0% loss',c:'text-emerald-500'},
                    {l:'Monitoring window',v:'30 days',c:'text-vare-purple'},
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
          <div className="wr-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Redesign Engagement</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Audit, design, development, and a careful migration process - built to fix what&apos;s broken without losing what&apos;s working. Every component runs as part of a single coordinated scope, not as separately billed add-ons discovered mid-project.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'AUD',t:'Analytics and SEO Audit',d:'A full review of current performance - conversion data, search visibility, technical health, and AI-search readiness - before any design or build work begins. The audit is the scope document, not the sales pitch. Everything that follows is built around what the data actually shows.'},
              {code:'UX',t:'UX and Visual Redesign',d:'Modern, mobile-first design built around your current brand direction and what the conversion audit identifies as the actual friction points. Not a visual refresh for its own sake - a redesign where every layout decision has a documented reason behind it.'},
              {code:'DEV',t:'Clean Rebuild',d:'A fresh, documented codebase replacing years of accumulated page-builder debt, plugin dependencies, and undocumented customizations - producing a site that\'s fast, maintainable, and genuinely easy to update without risk of breaking something adjacent.'},
              {code:'AEO',t:'AEO/GEO Content Structure',d:'Schema markup, structured FAQs, and content architecture built to be legible to AI Overviews, ChatGPT, and Perplexity research - not just optimized for traditional search. This is the component that most 2020-era sites are completely missing and that website redesigning services today need to build in by default.'},
              {code:'MIG',t:'SEO-Safe Migration',d:'Full URL mapping and 301 redirect implementation verified before launch, with content parity review and post-launch monitoring. In 110+ web redesign services texas and nationwide engagements, our average post-launch ranking change is zero - which is what a professional website redesign should always deliver.'},
              {code:'LCH',t:'Launch and Post-Launch Monitoring',d:'Coordinated launch with redirects verified live, followed by 30 days of active ranking and traffic monitoring. Issues that surface in the first month post-launch get caught and fixed before they compound - not discovered at the next quarterly review.'},
            ].map((c,i) => (
              <div key={i} className="wr-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Situation ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wr-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Situation</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Scope <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">For What Actually Needs Fixing</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Not every website redesign service needs to be a full rebuild. The right scope depends on what the audit actually finds - not on a default package the web redesign company recommends the same way to every client.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {tag:'Targeted',t:'Visual Refresh',d:'The structure and content are working well. The visual design feels dated against where the brand is now, and that alone is the gap worth closing.',bullets:['Updated visual design system','Existing structure largely preserved','Minimal SEO migration risk','Faster timeline, lower cost'],stat:'3–5 wks',statl:'avg. timeline'},
              {tag:'Full Rebuild',t:'Complete Redesign',d:'Design, structure, and technical foundation all need to change. The most common scope in a professional website redesign engagement, and typically the highest-impact one.',bullets:['Full UX and visual redesign','Clean technical rebuild','Full SEO migration process','AEO/GEO structure built in'],stat:'6–10 wks',statl:'avg. timeline'},
              {tag:'Platform Switch',t:'Redesign + Platform Migration',d:'Moving off an outdated or genuinely limiting platform entirely as part of the redesign. The most complex scope, and the one where SEO preservation work matters most.',bullets:['Full redesign and platform migration','Data and content migration','Extensive SEO preservation work','Parallel staging and safe cutover'],stat:'8–14 wks',statl:'avg. timeline'},
            ].map((c,i) => (
              <div key={i} className="wr-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6 flex flex-col">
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
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wr-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">to a Safe Launch</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Audit',t:'Analytics and SEO Audit',d:'A full review of current performance, rankings, AI-search visibility, and technical health before any redesign decisions get made. For dallas website redesign services clients, this includes a local competitive landscape review - because how your site needs to improve depends partly on what the sites currently outranking you are doing correctly.'},
              {n:'02 / Design',t:'UX and Visual Design',d:'Wireframes and high-fidelity designs built around audit findings - with mobile reviewed and approved before desktop, AEO content structure mapped before copy is written, and conversion intent matched to each page\'s primary user action. Reviewed and refined with you before development begins.'},
              {n:'03 / Build',t:'Development and Migration Prep',d:'Clean rebuild on staging, with URL mapping and redirect planning happening in parallel - not as an afterthought the week before launch. By the time the build is complete, every redirect is documented, verified, and ready to go live without a last-minute scramble.'},
              {n:'04 / Launch',t:'Safe Launch and Monitoring',d:'Coordinated cutover with redirects verified live and ranking monitoring active from day one. The 30 days after a website redesign service goes live is when migration issues surface - and having monitoring in place is the difference between a 48-hour fix and a quarter of degraded organic traffic.'},
            ].map((s,i) => (
              <div key={i} className="wr-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{s.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'110+',l:'Redesigns Delivered'},{v:'Zero',l:'Avg. SEO Equity Lost'},{v:'+172%',l:'Avg. Conversion Lift'},{v:'4.9/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="wr-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/55 dark:text-white/50 text-xs mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wr-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Redesigns, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Zero Rankings Lost</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">A sample of redesign engagements across retail, hospitality, and professional services clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{name:'Aurelio Home',sub:'5 year old site',badge:'Relaunched'},tag:'Furniture & Interior · Redesign',client:'Aurelio Home',s1:'+178%',s1l:'Conversion Rate',s2:'0%',s2l:'Ranking Loss',q:'"We kept every bit of SEO equity we\'d spent five years building."',qa:'Aurelio Home'},
              {mock:{name:'Epicurean Group',sub:'Brand had outgrown the site',badge:'Relaunched'},tag:'Hospitality · Redesign',client:'Epicurean Group',s1:'+120%',s1l:'Online Reservations',s2:'+18%',s2l:'Organic Traffic, Post-Launch',q:'"The new site actually grew our rankings instead of just protecting them."',qa:'Epicurean Group'},
              {mock:{name:'Right Media',sub:'Outdated agency site',badge:'Relaunched'},tag:'Agency · AEO-Focused Rebuild',client:'Right Media',s1:'+65%',s1l:'Qualified Inquiries',s2:'Cited',s2l:'In AI Overview Results',q:'"We\'re now showing up in AI search results we weren\'t even on the map for before."',qa:'Right Media'},
            ].map((cs,i) => (
              <div key={i} className="wr-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-br from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent">
                  <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4 flex items-center justify-between">
                    <div><p className="text-black dark:text-white text-sm font-bold">{cs.mock.name}</p><p className="text-black/55 dark:text-white/50 text-xs">{cs.mock.sub}</p></div>
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-500">{cs.mock.badge}</span>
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
                    <p className="text-black/60 dark:text-white/55 text-[13px] italic leading-[1.6]">{cs.q}</p>
                    <p className="text-black/55 dark:text-white/45 text-xs mt-2">- {cs.qa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center"><Link href="/portfolio" className="inline-flex px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">View All Case Studies</Link></div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wr-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">Website Redesign <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-3 text-sm">Straight answers to the questions we hear most often from businesses considering a redesign.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'Will a redesign hurt our existing SEO rankings?',a:'Not if it\'s handled correctly. The biggest risk to rankings during a website redesign service is improper URL and redirect handling, not the new design itself - which is why we run a documented URL mapping and 301 redirect process before anything goes live, and monitor closely after launch. In 110+ redesigns delivered, our average SEO equity loss is zero.'},
              {q:'How do I know if I need a visual refresh or a full rebuild?',a:'It depends on what the audit finds. If your structure and content are performing well and only the visual design feels dated, a targeted refresh is often enough. If conversion data, technical health, or AI-search visibility all point to deeper issues, a full rebuild typically delivers more lasting value. We establish this scope based on data from your actual site - not on which option generates more project revenue.'},
              {q:'What does the AI-search shift actually mean for my current site?',a:'If your site lacks structured data, clear direct-answer content, and clean technical markup, it is likely invisible to AI Overviews and AI research assistants - even if it still ranks reasonably well in traditional search. That is a newer, separate visibility problem most older sites were never built to address. A professional website redesign that includes AEO/GEO content structure directly closes this gap as part of the standard build scope.'},
              {q:'Can we keep our current CMS or platform?',a:'Often, yes. Many website redesigning services engagements rebuild on the existing platform rather than migrating. If the audit finds the platform itself is genuinely limiting performance or maintainability, we will recommend a switch - but only if it is justified by data, not by default.'},
              {q:'How long does a typical website redesign service take?',a:'A targeted visual refresh typically takes 3 to 5 weeks. A full rebuild takes 6 to 10 weeks. A redesign combined with a platform migration can take 8 to 14 weeks. You will receive a specific timeline after the initial audit, scoped around your actual project requirements rather than a generic estimate.'},
              {q:'Do we need to redo all our content too?',a:'Not necessarily. Content that is genuinely performing well gets preserved and carried forward. We only rewrite what the audit shows is actually underperforming, structurally unsuited for AI-search visibility, or in need of improvement to support the new site\'s conversion goals - not content that is already earning its place in your rankings.'},
              {q:'Are you a website redesign agency based in Dallas, Texas?',a:'Yes. Vareweb is a website redesign agency headquartered in Dallas, Texas, delivering website redesign services to businesses across Texas and the USA. As a Dallas-based web redesign company, we have completed 110+ redesign engagements across a range of industries, platforms, and business sizes - from targeted visual refreshes to full platform migrations. Reach out for a free redesign audit.'},
              {q:'Do you provide Dallas website redesign services and web redesign services in Texas?',a:'Yes. Vareweb provides dallas website redesign services and web redesign services texas-wide - for businesses in Dallas-Fort Worth, Houston, Austin, San Antonio, Plano, and across the state, as well as clients throughout the USA. Every engagement follows the same SEO-safe migration process, AI-search readiness audit, and mobile-first rebuild standard regardless of location.'},
              {q:'What makes a professional website redesign different from a template update or DIY refresh?',a:'A professional website redesign starts with an analytics and SEO audit that identifies what is actually costing you conversions and visibility - not just a visual preference for something that looks newer. It includes a documented SEO migration process to protect existing rankings, AEO/GEO structure built into the new architecture so the site is visible to AI search tools, and real conversion data guiding every layout decision. A template swap or DIY refresh addresses none of these, and can actively worsen rankings if handled without proper redirect implementation.'},
              {q:'How do I choose the right web redesign company for my project?',a:'A credible web redesign company should start with an audit, not a mood board. Ask specifically about their URL mapping and 301 redirect verification process - if they can\'t describe it in detail, that\'s a significant flag. They should understand AEO/GEO structure and be able to explain what website redesigning services now need to build in for AI-search visibility. And they should provide case studies that show post-launch ranking data, not just before-and-after design screenshots. The difference between a redesign that protects your SEO and one that damages it is almost entirely in the migration process, not the design quality.'},
            ].map((faq,i) => (
              <div key={i} className="wr-fade">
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

      <ServiceBlogSection
        keyword="website redesign"
        heading="Website Redesign"
        accentText="Insights"
        fadeClass="wr-fade"
      />

      {/* ─── CTA ─── */}
      <section className="py-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Your Redesign</span></span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What Your Site Is <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Actually Costing You</span></h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">Get a free redesign audit from a Dallas-based website redesign agency and see exactly what&apos;s holding back your conversions, rankings, and AI-search visibility - before you commit to anything.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Redesign Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Audit','SEO-Safe Migration','No Long-Term Lock-In'].map((t,i) => (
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
