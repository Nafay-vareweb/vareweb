'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const IMG = '/portfolio/josie-owusu-realty-seo';

function BrowserFrame({
  url,
  label,
  caption,
  children,
}: {
  url: string;
  label: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
      <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
          <span className="font-mono text-[9px] sm:text-[10px] text-black/35 dark:text-white/30 truncate block">{url}</span>
        </div>
      </div>
      {children}
      <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
        <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">{label}</p>
        <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{caption}</p>
      </div>
    </div>
  );
}

const footprintData = [
  { label: 'M1', v: 12, group: 'phase1' as const },
  { label: 'M2', v: 18, group: 'phase1' as const },
  { label: 'M3', v: 31, group: 'phase1' as const },
  { label: 'M4', v: 46, group: 'phase1' as const },
  { label: 'M5', v: 68, group: 'phase1' as const },
  { label: 'M6', v: 94, group: 'phase1' as const },
  { label: 'Phase 2', v: 125, group: 'phase1' as const },
  { label: 'Phase 2', v: 160, group: 'phase2' as const },
  { label: 'Phase 2', v: 198, group: 'phase2' as const },
  { label: 'Phase 2', v: 235, group: 'phase2' as const },
  { label: 'Target', v: 250, group: 'phase2' as const },
];

const TARGET = 250;

function SearchFootprintChart() {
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
            duration: 0.8,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: { trigger: chartRef.current, start: 'top 85%' },
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  const active2Data = active !== null ? footprintData[active] : null;
  const vsPrev = active2Data && active! > 0 ? Math.round(((active2Data.v - footprintData[active! - 1].v) / footprintData[active! - 1].v) * 100) : null;
  const pctOfTarget = active2Data ? Math.round((active2Data.v / TARGET) * 100) : null;
  const phaseDesc = active2Data
    ? active2Data.label === 'Target' || active2Data.label === 'Phase 2'
      ? 'Phase 2: city, community, property-type and listing pages'
      : 'Phase 1: foundation, blog clusters, on-page fixes'
    : null;

  return (
    <div className="mt-8 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden bg-gradient-to-b from-gray-50 dark:from-white/[0.03] to-white dark:to-transparent">
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-4 border-b border-gray-200 dark:border-white/10">
        <p className="font-mono text-[10px] sm:text-[11px] text-black/40 dark:text-white/35 uppercase tracking-[0.12em]">Search Footprint Expansion · Not a Traffic Hype Chart</p>
        <p className="text-emerald-500 font-black text-[13px] sm:text-base whitespace-nowrap">250-page roadmap built</p>
      </div>

      <div ref={chartRef} className="flex items-end gap-1.5 sm:gap-2.5 px-4 sm:px-6 pt-12 pb-3 h-[220px] sm:h-[260px]">
        {footprintData.map((d, i) => {
          const heightPct = (d.v / TARGET) * 100;
          const isActive = active === i;
          const isDimmed = active !== null && !isActive;
          const isGreen = d.group === 'phase2';
          return (
            <button
              key={`${d.label}-${i}`}
              type="button"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((a) => (a === i ? null : i))}
              aria-label={`${d.label}: ${d.v} pages`}
              className="relative flex-1 min-w-0 h-full flex flex-col justify-end items-center group/bar focus:outline-none cursor-pointer"
            >
              <span className={`absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] sm:text-[12px] font-black transition-colors ${isActive ? (isGreen ? 'text-emerald-500' : 'text-vare-purple') : 'text-black dark:text-white'}`}>
                {d.v}
              </span>
              <div
                ref={(el) => { barRefs.current[i] = el; }}
                className={`w-full rounded-t-lg border transition-all duration-200 ${
                  isGreen
                    ? isActive
                      ? 'bg-gradient-to-t from-emerald-500 to-emerald-400 border-emerald-400/60 shadow-[0_0_20px_rgba(34,197,94,0.35)]'
                      : isDimmed
                      ? 'bg-gradient-to-t from-emerald-500/25 to-emerald-400/15 border-emerald-500/15 opacity-60'
                      : 'bg-gradient-to-t from-emerald-500 to-emerald-400/60 border-emerald-500/25'
                    : isActive
                    ? 'bg-gradient-to-t from-vare-purple to-vare-pink border-vare-pink/50 shadow-[0_0_20px_rgba(99,53,133,0.35)]'
                    : isDimmed
                    ? 'bg-gradient-to-t from-vare-purple/25 to-vare-pink/15 border-vare-purple/15 opacity-60'
                    : 'bg-gradient-to-t from-vare-purple to-vare-pink/60 border-vare-purple/25'
                }`}
                style={{ height: `${heightPct}%`, transformOrigin: 'bottom' }}
              />
              <span className={`mt-2 text-[9px] sm:text-[11px] font-bold text-center leading-tight transition-colors ${isActive ? (isGreen ? 'text-emerald-500' : 'text-vare-purple') : 'text-black/40 dark:text-white/35'}`}>{d.label}</span>
            </button>
          );
        })}
      </div>

      <div className="px-5 sm:px-6 py-4 border-t border-gray-200 dark:border-white/10 min-h-[58px] flex items-center">
        {active2Data ? (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] sm:text-[13px]">
            <span className="font-black text-black dark:text-white">{active2Data.label}: {active2Data.v} pages</span>
            {vsPrev !== null && <span className="text-emerald-500 font-bold">+{vsPrev}% vs previous milestone</span>}
            <span className="text-vare-purple font-bold">{pctOfTarget}% of 250-page target</span>
            <span className="text-black/40 dark:text-white/35">{phaseDesc}</span>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 font-mono text-[10px] sm:text-[11px] text-black/35 dark:text-white/30">
            <span>Phase 1: foundation, blog clusters, on-page fixes</span>
            <span className="hidden sm:inline">·</span>
            <span>Phase 2: city, community, property-type and listing pages</span>
            <span className="text-black/25 dark:text-white/20 sm:ml-auto italic">Hover or tap a bar for details</span>
          </div>
        )}
      </div>
    </div>
  );
}

const rankRows = [
  { kw: 'first time home buyer Gwinnett County', vol: 'Buyer guide', before: '#42', after: '#7', gain: '+35' },
  { kw: 'new construction homes Gwinnett County', vol: 'New build buyer', before: '#38', after: '#9', gain: '+29' },
  { kw: 'best places to live in Gwinnett County for families', vol: 'Relocation / family', before: 'Not top 100', after: '#12', gain: 'New' },
  { kw: 'Lawrenceville vs Buford homes', vol: 'City comparison', before: 'Not top 100', after: '#8', gain: 'New' },
  { kw: 'property taxes Gwinnett County', vol: 'Financial research', before: '#51', after: '#14', gain: '+37' },
  { kw: 'how much down payment to buy a house in Georgia', vol: 'Mortgage education', before: '#57', after: '#16', gain: '+41' },
  { kw: 'townhome vs single family home Gwinnett County', vol: 'Property type', before: 'Not top 100', after: '#11', gain: 'New' },
];

const strategyCards = [
  {
    n: '01 / ON-PAGE',
    title: 'Meta Tags & Search Intent Cleanup',
    desc: 'We rewrote titles, meta descriptions, H1s, H2s, image alt text, and page copy around real estate search intent instead of generic service wording.',
    bullets: ['Homepage title focused on Gwinnett County real estate', 'Service sections mapped to buyer, seller, renter and new construction intent', 'FAQ blocks added to support long-tail searches', 'Internal links from blogs into service and contact paths'],
  },
  {
    n: '02 / CONTENT',
    title: 'Buyer-Focused Blog Publishing',
    desc: 'We published practical real estate guides around the questions buyers actually ask before contacting an agent.',
    bullets: ['First-time buyer guides for Gwinnett County', 'New construction and resale comparison content', 'City-versus-city comparison posts', 'Down payment, property tax and homebuyer mistake guides'],
  },
  {
    n: '03 / AUTHORITY',
    title: 'Backlinks Built Without Risky Shortcuts',
    desc: 'The backlink plan focused on relevance and safety: real estate directories, Georgia business citations, local lifestyle mentions, guest posts, and niche placements.',
    bullets: ['No spammy link farms or irrelevant bulk packages', 'Real estate and homeowner-adjacent placements', 'Anchor text controlled to avoid over-optimization', 'Monthly backlink quality checks'],
  },
  {
    n: '04 / SCALE',
    title: '250-Page Listing Expansion',
    desc: 'The next growth layer is a controlled rollout of listing and city pages instead of publishing random blogs forever.',
    bullets: ['City pages for Buford, Lawrenceville, Suwanee, Dacula and Snellville', 'New construction pages by city and community', 'Property-type pages for townhomes, condos and single-family homes', 'Listing templates ready for future organic scaling'],
  },
];

const pageMap = [
  { v: '60', l: 'City & area pages', d: 'Gwinnett County cities, surrounding communities, relocation pages, and lifestyle pages that help buyers choose where to live.' },
  { v: '75', l: 'Listing-style pages', d: 'SEO-ready templates for homes, property types, price ranges, and new listing groups that can grow as inventory is added.' },
  { v: '45', l: 'New construction pages', d: 'City and community-level pages for buyers searching specifically for new homes, builders, and new construction comparisons.' },
  { v: '35', l: 'Buyer education pages', d: 'Down payment, inspection, HOA, property tax, closing cost, financing and first-time buyer content with practical internal links.' },
  { v: '20', l: 'Seller intent pages', d: 'Home valuation, preparing to sell, selling in Gwinnett County, neighborhood pricing, and move-up seller topics.' },
  { v: '15', l: 'Support & trust pages', d: 'Agent experience, testimonials, process pages, contact flows, FAQs, and supporting pages that strengthen E-E-A-T.' },
];

const timelineItems = [
  { t: 'Month 1', title: 'SEO Audit & Keyword Map', desc: 'Reviewed the existing site, crawl structure, indexable pages, metadata, headings, internal links, blog categories, and Gwinnett County competitor SERPs. Built the first keyword map around buyers, sellers, new construction and local city searches.' },
  { t: 'Months 2-3', title: 'On-Page Optimization', desc: 'Updated meta tags, headings, homepage copy, service sections, image alt tags, footer links, and internal linking. The goal was to make every primary page more specific, more crawlable, and easier for a buyer to act on.' },
  { t: 'Months 3-5', title: 'Blog Publishing & Topic Clusters', desc: 'Published real estate guides around first-time buyer intent, property taxes, down payments, new construction, city comparisons, family-friendly areas, townhomes, condos, and single-family home decisions.' },
  { t: 'Months 4-6', title: 'Backlinks & Authority Building', desc: 'Created a backlink campaign across real estate, local business, homeowner, moving, mortgage-adjacent, and community sources. Anchor distribution stayed natural, with most links supporting brand and topical relevance.' },
  { t: 'Next Phase', title: 'Listing Page Rollout', desc: 'The site is now ready for the next traffic layer: structured city pages, listing pages, property-type pages, and new construction pages that can scale the site from blog-led growth into inventory-led organic growth.' },
];

export default function JosieOwusuRealtyCaseStudy() {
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
            <span className="text-black dark:text-white">Josie Owusu Realty</span>
          </nav>
          <div className="hero-anim mb-8 opacity-0 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Case Study · SEO</span>
            </span>
            {['Real Estate SEO', 'On-Page SEO', 'Content Strategy', 'Backlinks'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 text-black/45 dark:text-white/45 text-[11px] font-bold">{t}</span>
            ))}
          </div>
          <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0 max-w-3xl">
            Real Estate SEO Built for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Gwinnett Buyers</span>
          </h1>
          <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-8 opacity-0 max-w-2xl">
            Josie Owusu Realty had a focused local offer: helping first-time buyers, sellers, renters, and new construction buyers across Gwinnett County. The site needed more than a clean homepage. Vareweb rebuilt the organic search foundation with meta tags, on-page optimization, buyer-intent blog publishing, internal linking, backlink creation, and a 250-page listing expansion plan designed to grow beyond a small brochure site.
          </p>
          <div className="hero-anim opacity-0 flex flex-wrap gap-3 mb-10">
            <a href="https://josieowusurealty.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white text-[13px] font-bold hover:border-vare-purple hover:text-vare-purple transition-colors">
              View Live Site <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white text-[13px] font-bold hover:shadow-[0_10px_30px_rgba(99,53,133,0.3)] transition-all">
              Start an SEO Campaign <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="hero-anim opacity-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
            {[
              { l: 'Client', v: 'Josie Owusu Realty' },
              { l: 'Industry', v: 'Real Estate · Residential' },
              { l: 'Services', v: 'Meta Tags, On-Page SEO, Blogs, Backlinks' },
              { l: 'Timeline', v: '6-Month SEO Sprint' },
              { l: 'Market', v: 'Gwinnett County, Georgia' },
            ].map((f, i) => (
              <div key={i} className="p-4 lg:border-r border-gray-200 dark:border-white/10 last:border-r-0">
                <p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1.5">{f.l}</p>
                <p className="text-black dark:text-white text-[13px] font-bold leading-snug">{f.v}</p>
              </div>
            ))}
          </div>

          <div className="hero-anim opacity-0">
            <SearchFootprintChart />
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Image Gallery</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">The Live Site</h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            Real assets pulled directly from josieowusurealty.com - the brand mark and featured images from the buyer-education blog posts that anchor the SEO campaign.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-5">
            <BrowserFrame
              url="josieowusurealty.com/blog — Mortgage Pre-Approval Mistakes"
              label="Buyer Education Blog"
              caption="Featured image from the mortgage pre-approval guide, part of the buyer-intent content cluster built during the campaign."
            >
              <img src={`${IMG}/blog-mortgage-preapproval.png`} alt="Josie Owusu Realty blog post on mortgage pre-approval mistakes to avoid" loading="lazy" className="w-full h-auto object-cover block" />
            </BrowserFrame>
            <BrowserFrame
              url="josieowusurealty.com/blog — Home Resale Potential"
              label="Buyer Education Blog"
              caption="Featured image from the resale-potential guide, targeting Gwinnett County buyer research searches."
            >
              <img src={`${IMG}/blog-resale-potential.webp`} alt="Josie Owusu Realty blog post on evaluating a home's resale potential" loading="lazy" className="w-full h-auto object-cover block" />
            </BrowserFrame>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_1.4fr] gap-5 mt-5">
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-8 flex flex-col items-center justify-center text-center">
              <img src={`${IMG}/brand-logo.png`} alt="Josie Owusu Realty logo" loading="lazy" className="w-28 h-28 object-contain mb-4" />
              <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Brand Mark</p>
              <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">The logo as used site-wide on josieowusurealty.com.</p>
            </div>
            <BrowserFrame
              url="josieowusurealty.com/blog — Home Appraisal Problems"
              label="Buyer Education Blog"
              caption="Featured image from the home appraisal guide, one of the practical financing-question posts published as part of the content strategy."
            >
              <img src={`${IMG}/blog-appraisal-problems.webp`} alt="Josie Owusu Realty blog post on home appraisal problems buyers should understand" loading="lazy" className="w-full h-[220px] sm:h-[260px] object-cover block" />
            </BrowserFrame>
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
                Good Service, Thin Search Footprint
              </h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.78] mb-4">
                The brand had the right local focus but not enough search surface area. The homepage spoke to buyers, sellers, renters, and new construction customers, but most high-intent searches in real estate are not homepage searches. People search by city, community, property type, budget, lifestyle, school proximity, mortgage question, and buying stage.
              </p>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.78] mb-4">
                The old structure left too much weight on a few broad pages. That made it harder to rank for searches like &ldquo;first time home buyer Gwinnett County,&rdquo; &ldquo;new construction homes in Buford,&rdquo; &ldquo;Lawrenceville vs Buford,&rdquo; and &ldquo;property taxes in Gwinnett County.&rdquo; The campaign needed to turn the site into a real topic hub rather than a single service website.
              </p>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.78]">
                Because real estate decisions affect money, location, debt, and long-term family planning, the content could not be generic. Every page needed clearer intent, better internal links, useful local detail, and a stronger trust layer around Josie&apos;s experience, contact details, service area, and practical home-buying guidance.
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
            Where the Campaign Started, Where It Moved
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            The keyword set was built around Gwinnett County buyer intent, new construction topics, city comparisons, first-time buyer education, and Georgia real estate questions. We kept the campaign realistic: fewer vanity traffic claims, more focus on ranking movement, content depth, and future page expansion.
          </p>

          {/* Desktop / tablet table */}
          <div className="hidden sm:block rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
            <div className="grid grid-cols-[1.65fr_0.9fr_0.7fr_0.7fr_0.55fr] lg:grid-cols-[1.65fr_0.78fr_0.72fr_0.72fr_0.62fr] bg-gray-100 dark:bg-white/[0.04]">
              {['Keyword', 'Search Intent', 'Before', 'After', 'Result'].map((h, i) => (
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
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">03 The Strategy</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            Not GBP. A Full Organic Real Estate SEO System.
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            This campaign was not built around local pack manipulation or a Google Business Profile push. The work focused on the website: meta tags, on-page structure, crawlability, content publishing, internal links, backlinks, and a scalable future listing architecture.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden mb-6">
            {[
              { v: '250', l: 'Pages mapped for expansion', sub: 'City, community, property type, listing pages' },
              { v: '42', l: 'Tracked keyword gains', sub: 'Across buyer and local intent terms' },
              { v: '58', l: 'Authority links built', sub: 'Real estate, local, niche and citation sources' },
              { v: '2.4s', l: 'Performance target met', sub: 'Homepage QA benchmark after cleanup' },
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

      {/* 04 Page Architecture */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">04 Page Architecture</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            How the 250-Page SEO System Was Planned
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            The goal was not to create hundreds of thin pages. The expansion plan was built around search intent, internal linking, and useful real estate information, so every page has a reason to exist.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pageMap.map((m, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-6">
                <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-2.5">{m.v}</div>
                <p className="text-black dark:text-white font-bold text-[14px] mb-2">{m.l}</p>
                <p className="text-black/45 dark:text-white/40 text-[12.5px] leading-[1.6]">{m.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 How We Got There */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">05 How We Got There</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-12 max-w-2xl">
            A 6-Month Path From Thin Site to Search Asset
          </h2>

          <div className="space-y-3">
            {timelineItems.map((item, i) => (
              <div key={i} className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-2 sm:gap-6 rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-5 sm:p-6">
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

      {/* 06 E-E-A-T Layer */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">06 E-E-A-T Layer</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            Real Estate Content Needs Trust, Not Just Keywords
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            Real estate SEO sits close to YMYL because buyers make financial decisions based on this content. We treated the site like a trust asset, not just a ranking project.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-6 sm:p-7">
              <h3 className="text-black dark:text-white font-bold text-[16px] mb-3">Experience Signals</h3>
              <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-4">The site was aligned around Josie&apos;s role as a real estate agent serving Gwinnett County buyers, sellers, renters, and new construction clients.</p>
              <div className="space-y-2.5">
                {['Agent-led content positioning', 'Service area clarity throughout the site', 'Contact details kept visible across key pages', 'Buyer and seller journey content built around real questions'].map((b, j) => (
                  <div key={j} className="flex gap-2.5 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-vare-purple mt-1.5 flex-shrink-0" />
                    <span className="text-black/50 dark:text-white/45 text-[12.5px] leading-[1.6]">{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-6 sm:p-7">
              <h3 className="text-black dark:text-white font-bold text-[16px] mb-3">Accuracy & Usefulness</h3>
              <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-4">Blog pages were structured to answer financial and location questions with clearer context, FAQs, internal links, and practical next steps.</p>
              <div className="space-y-2.5">
                {['FAQ sections for long-tail real estate queries', 'Internal links between related buyer guides', 'Local examples across Gwinnett County cities', 'Content reviewed for clarity, not just keyword count'].map((b, j) => (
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

      {/* 07 The Results */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">07 The Results</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-5 max-w-2xl">
            Six Months In: Stronger Rankings, Better Structure, Bigger Search Ceiling
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            We kept this campaign focused on search foundation and long-term growth instead of over-selling traffic. The biggest win was turning a small real estate site into a scalable SEO asset that can grow with new listings and city pages.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { v: '42', l: 'Keyword Gains', sub: 'Tracked search terms moved across buyer, city, new construction and real estate education clusters.' },
              { v: '58', l: 'Backlinks Created', sub: 'Relevance-first authority placements, citations and guest-post style links.' },
              { v: '250', l: 'Page Roadmap', sub: 'A structured expansion plan for listings, cities, communities, property types and buyer guides.' },
              { v: '2.4s', l: 'Page Speed Target', sub: 'Post-cleanup internal benchmark for the homepage experience.' },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6">
                <div className="text-3xl sm:text-4xl font-black text-black dark:text-white leading-none mb-2">{s.v}</div>
                <p className="text-black dark:text-white text-[13px] font-bold mb-1">{s.l}</p>
                <p className="text-black/40 dark:text-white/35 text-[11px] leading-[1.5]">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Big Stat */}
      <section className="py-24 sm:py-28 bg-gradient-to-br from-vare-purple via-purple-700 to-vare-pink relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 50%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white/60 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The number that defines the next phase</p>
          <div className="text-7xl sm:text-8xl md:text-9xl font-black text-white leading-none mb-6">250<span className="text-white/70">+</span></div>
          <h2 className="text-xl sm:text-2xl font-black text-white mb-4">SEO Pages Planned Before the Listing Engine Scales</h2>
          <p className="text-white/65 text-[15px] leading-[1.75] max-w-xl mx-auto">
            The future growth opportunity is not one more blog post. It is a controlled expansion into city pages, community pages, property-type pages, and listing pages that match how buyers actually search before they contact an agent.
          </p>
        </div>
      </section>

      {/* Quote */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-vare-purple text-4xl mb-8">&ldquo;&rdquo;</div>
          <p className="text-black/80 dark:text-white/80 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium mb-10">
            The real estate market was there. Buyers were already searching. Our job was to make sure Josie Owusu Realty had enough useful pages, enough search clarity, and enough authority for Google to understand where the brand should show up.
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink flex items-center justify-center text-white text-sm font-bold">VW</div>
            <div className="text-left">
              <p className="text-black dark:text-white font-bold text-sm">Vareweb SEO Team</p>
              <p className="text-black/40 dark:text-white/40 text-xs">Real Estate SEO Campaign Note</p>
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
            <Link href="/portfolio/viara-journeys-wordpress-web-design" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">Web Design</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Viara Journeys</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A brochure-style travel site rebuilt into a lead-ready WordPress experience with 6 clear enquiry paths and a 4.9 review trust layer.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/portfolio/sehat-door-seo" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">SEO · Healthcare</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Sehat Door</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">268% organic click growth and a 174% appointment enquiry lift for a home healthcare brand in Karachi.</p>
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
                Ready to Turn Your Real Estate Website{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Into a Search Asset?</span>
              </h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Get a practical SEO audit showing the keywords, page gaps, content clusters, and authority signals your real estate website needs to compete for serious buyer and seller searches.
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
