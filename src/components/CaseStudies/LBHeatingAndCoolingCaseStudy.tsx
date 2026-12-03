'use client';

// LB Heating and Cooling home services (HVAC) SEO case study.
// Rendered inside /portfolio/[slug], which supplies the global header (Navigation),
// the <main> wrapper and the global footer, so this component renders sections only.
// SEO title/description live in data.ts (item.seo) and are applied by
// src/app/portfolio/[slug]/layout.tsx. No outbound links to the client's site by design.

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Phone } from 'lucide-react';

const SLUG = 'hvac-seo-lb-heating-and-cooling';
const PAGE_URL = `https://vareweb.com/portfolio/${SLUG}`;
const PUBLISHED = '2026-12-03';

const DESCRIPTION =
  'The HVAC SEO work Vareweb did for LB Heating and Cooling in Indianapolis over 19 months: 46 technical fixes, 16 service pages, 8 articles and 164 backlinks.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const months = [
  'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul',
  'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb',
];
// Rough HVAC demand by month in Indiana: heating (Nov–Mar), cooling (May–Sep), shoulder in between
const season = (m: string) =>
  ['Nov', 'Dec', 'Jan', 'Feb', 'Mar'].includes(m) ? 'heat' : ['May', 'Jun', 'Jul', 'Aug', 'Sep'].includes(m) ? 'cool' : 'mild';

const facts: [string, string][] = [
  ['Industry', 'Residential and light commercial HVAC'],
  ['Location', 'Indianapolis, Indiana'],
  ['Engagement', 'August 2024 to February 2026'],
  ['Scope', 'Local, technical, on-page, content, links'],
];

const inspection = [
  { n: 19, item: 'Broken internal links between service pages' },
  { n: 16, item: 'Duplicate page titles and descriptions' },
  { n: 36, item: 'Images with no alt text' },
  { n: 46, item: 'Technical SEO issues in total, including crawl, canonical, redirect and mobile problems' },
];

const workOrder: { qty: string; task: string }[] = [
  { qty: '2', task: 'Full SEO audits' },
  { qty: '5', task: 'Competing HVAC companies analyzed' },
  { qty: '320+', task: 'Keywords researched' },
  { qty: '52', task: 'Primary keywords targeted' },
  { qty: '16', task: 'Service and location pages optimized' },
  { qty: '28', task: 'Meta titles and descriptions rewritten' },
  { qty: '114', task: 'Contextual internal links added' },
  { qty: '58', task: 'Images compressed and described' },
  { qty: '4', task: 'Structured data types added' },
  { qty: '46', task: 'Technical SEO issues resolved' },
  { qty: '42', task: 'New local citations' },
  { qty: '21', task: 'Existing citations corrected' },
  { qty: '48', task: 'Google Business Profile posts' },
  { qty: '8', task: 'Blog articles published' },
  { qty: '164', task: 'Backlinks from 65 domains' },
  { qty: '19', task: 'Monthly SEO reports' },
];

const topics = [
  'Furnace repair',
  'Heating repair and maintenance',
  'AC repair',
  'Air conditioning installation',
  'Water heater services',
  'HVAC maintenance plans',
  'Emergency HVAC repair',
];

const links: { label: string; n: number; color: string }[] = [
  { label: 'Local business citations', n: 42, color: '#5C2C96' },
  { label: 'Home services and HVAC directories', n: 36, color: '#7a3ab8' },
  { label: 'Editorial links in context', n: 28, color: '#9548E0' },
  { label: 'Guest articles', n: 22, color: '#b45fc9' },
  { label: 'Community and local resources', n: 21, color: '#d256a8' },
  { label: 'Business profiles', n: 15, color: '#E04FA0' },
];
const linkMax = Math.max(...links.map((l) => l.n));
const waffle = links.flatMap((l) => Array.from({ length: l.n }, () => l.color));

const keywords = [
  'HVAC Indianapolis IN',
  'heating and cooling Indianapolis',
  'AC repair Indianapolis',
  'furnace repair Indianapolis',
  'air conditioning installation Indianapolis',
  'HVAC contractor Indianapolis',
  'furnace installation Indianapolis',
  'water heater repair Indianapolis',
  'heating repair Indianapolis',
  'AC maintenance Indianapolis',
  'emergency HVAC repair Indianapolis',
  'residential HVAC Indianapolis',
];

const faqs = [
  {
    q: 'How is SEO for HVAC companies different from other local businesses?',
    a: 'Demand swings with the weather. Furnace searches climb as temperatures drop and AC searches climb in the first hot weeks, so heating and cooling pages need to be ready and ranking before each peak, not during it. Most HVAC searches are also urgent and local, which makes the Google Business Profile and map results as important as the website.',
  },
  {
    q: 'Should an HVAC company have separate pages for each service?',
    a: 'Yes. Someone searching for furnace repair and someone searching for AC installation want different answers, prices and next steps. One page per core service, each with its own title, description and internal links, gives each search a clear match.',
  },
  {
    q: 'How do service-area businesses rank in the map pack?',
    a: 'A service-area business can hide its street address on Google Business Profile and list the cities it covers instead. Consistent name and phone across citations, real reviews that mention the work, regular posts, and location content on the website all help it show up across its service area.',
  },
  {
    q: 'Is SEO worth it for HVAC if I already run Google Local Services Ads?',
    a: 'They work together. Local Services Ads charge for each lead and stop the moment the budget runs out. Organic rankings and map visibility keep bringing in calls without a per-lead cost, and a strong profile and review count also help the ads perform.',
  },
  {
    q: 'What should an HVAC company blog about?',
    a: 'The questions homeowners ask before they call: why the furnace is blowing cold air, when to repair or replace an AC unit, how often to service a system, and what counts as an emergency. Each article should link to the matching service page so readers can book.',
  },
];

const toc: [string, string][] = [
  ['brief', 'The brief'],
  ['findings', 'What the audits found'],
  ['work', 'What we did'],
  ['content', 'Pages and articles'],
  ['links', 'Backlinks'],
  ['local', 'Local listings'],
  ['faq', 'HVAC SEO questions'],
];

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

// The Vareweb Organization and WebSite nodes are already on every page (root layout),
// so this graph references them by @id instead of repeating them.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${PAGE_URL}#article`,
      headline: 'HVAC SEO for LB Heating and Cooling in Indianapolis',
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'en-US',
      articleSection: 'Case Studies',
      keywords: ['home services SEO', 'HVAC SEO', 'local SEO', 'Google Business Profile', 'link building', 'technical SEO', 'case study'],
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL, url: PAGE_URL, isPartOf: { '@id': 'https://vareweb.com/#website' } },
      author: { '@id': 'https://vareweb.com/#organization' },
      publisher: { '@id': 'https://vareweb.com/#organization' },
      about: { '@id': `${PAGE_URL}#client` },
    },
    {
      '@type': 'HVACBusiness',
      '@id': `${PAGE_URL}#client`,
      name: 'LB Heating and Cooling LLC',
      address: { '@type': 'PostalAddress', addressLocality: 'Indianapolis', addressRegion: 'IN', addressCountry: 'US' },
      areaServed: { '@type': 'City', name: 'Indianapolis, IN' },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com/' },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://vareweb.com/portfolio' },
        { '@type': 'ListItem', position: 3, name: 'LB Heating and Cooling', item: PAGE_URL },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

// Dial ticks: 19 marks, one per month, over a 270° sweep starting bottom left.
// Computed once at module load and rounded so server and client render identical markup.
const r2 = (n: number) => Math.round(n * 100) / 100;
const TICKS = Array.from({ length: 19 }, (_, i) => {
  const a = ((135 + 15 * i) * Math.PI) / 180;
  const major = i % 6 === 0;
  const r1 = 140;
  const rr = major ? 118 : 126;
  return {
    x1: r2(200 + Math.cos(a) * r1),
    y1: r2(200 + Math.sin(a) * r1),
    x2: r2(200 + Math.cos(a) * rr),
    y2: r2(200 + Math.sin(a) * rr),
    w: major ? 6 : 4,
  };
});

function Thermostat() {
  return (
    <figure className="mx-auto w-full max-w-[340px] sm:max-w-[380px]">
      <svg viewBox="0 0 400 400" className="h-auto w-full" role="img" aria-labelledby="lbhc-th-title lbhc-th-desc">
        <title id="lbhc-th-title">A thermostat dial reading 19 months</title>
        <desc id="lbhc-th-desc">The dial has 19 marks, one for each month of the campaign, from August 2024 to February 2026.</desc>
        <defs>
          <linearGradient id="lbhc-dial" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#b98af0" />
            <stop offset="55%" stopColor="#9548E0" />
            <stop offset="100%" stopColor="#E04FA0" />
          </linearGradient>
          <radialGradient id="lbhc-face" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#efe8f8" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="#1a1028" />
        <circle cx="200" cy="200" r="168" fill="url(#lbhc-face)" />
        {TICKS.map((t, i) => (
          <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="url(#lbhc-dial)" strokeWidth={t.w} strokeLinecap="round" />
        ))}
        <text x="200" y="208" textAnchor="middle" fontSize="104" fontWeight="900" fill="#1a1028" letterSpacing="-5">19</text>
        <text x="200" y="244" textAnchor="middle" fontSize="18" fontWeight="600" fill="#6b6475">months</text>
        <text x="122" y="318" textAnchor="middle" fontSize="13" fill="#6b6475">Aug 2024</text>
        <text x="278" y="318" textAnchor="middle" fontSize="13" fill="#6b6475">Feb 2026</text>
      </svg>
    </figure>
  );
}

function Tile({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return <div className={`min-w-0 rounded-[1.5rem] sm:rounded-[1.75rem] p-6 sm:p-8 ${className}`}>{children}</div>;
}

const lightTile = 'bg-white dark:bg-white/[0.03] ring-1 ring-gray-200 dark:ring-white/10';
const tintTile = 'bg-[#faf6fe] dark:bg-vare-purple/[0.08] ring-1 ring-vare-purple/10 dark:ring-white/10';

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function LBHeatingAndCoolingCaseStudy() {
  return (
    <div className="font-sans text-[#1a1028] dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-white dark:bg-gradient-to-b dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a] pb-12 pt-36">
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-20 -z-10 h-[360px] w-[360px] sm:h-[480px] sm:w-[480px] rounded-full bg-vare-purple/10 dark:bg-vare-purple/[0.1] blur-[130px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8 text-[12px] sm:text-sm text-gray-500 dark:text-gray-400">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link href="/" className="hover:text-vare-purple">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/portfolio" className="hover:text-vare-purple">Portfolio</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-gray-800 dark:text-white">LB Heating and Cooling</li>
            </ol>
          </nav>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-[#faf6fe] dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple dark:text-vare-purple-light">Case Study · Home Services SEO</span>
            </span>
            {['HVAC SEO', 'Local SEO', 'Link Building'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 text-black dark:text-white text-[11px] font-bold">{t}</span>
            ))}
          </div>

          <h1 className="max-w-[22ch] text-[2.2rem] font-black leading-[1.02] tracking-[-0.04em] text-black dark:text-white sm:text-6xl lg:text-[5.2rem] lg:leading-[0.98]">
            HVAC SEO for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">LB Heating and Cooling</span>{' '}
            in Indianapolis
          </h1>

          <div className="mt-10 grid gap-8 border-t border-gray-200 dark:border-white/10 pt-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <p className="max-w-[60ch] text-[1rem] sm:text-lg leading-[1.8] text-gray-700 dark:text-gray-300">
                LB Heating and Cooling is a family-owned heating and cooling company serving homes and light commercial buildings in Indianapolis. From August 2024 to February 2026, Vareweb ran its SEO: 46 technical fixes, 16 optimized service and location pages, 28 new titles and descriptions, 8 articles, 164 backlinks from 65 domains and 42 new local citations.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-x-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-7 py-3.5 font-bold text-white shadow-lg shadow-vare-purple/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vare-purple"
                >
                  Book a free SEO audit <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
                <Link
                  href="/services/seo-for-home-services"
                  className="inline-flex items-center justify-center font-semibold text-gray-800 dark:text-white underline decoration-gray-300 dark:decoration-white/30 underline-offset-4 hover:decoration-vare-purple"
                >
                  Home services SEO
                </Link>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-5 self-start text-[0.95rem]">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-gray-500 dark:text-gray-400">{k}</dt>
                  <dd className="mt-0.5 font-semibold leading-snug text-black dark:text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Bento board */}
      <section aria-label="The engagement at a glance" className="bg-white dark:bg-[#0a0e1a] pb-16 sm:pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-6 md:grid-flow-row-dense lg:grid-cols-12">
            {/* Thermostat */}
            <Tile className="bg-[#1a1028] dark:bg-[#120a1f] dark:ring-1 dark:ring-white/10 text-white md:col-span-3 lg:col-span-4 lg:row-span-2">
              <Thermostat />
              <p className="mt-5 text-center text-sm leading-relaxed text-white/65">Two heating seasons and two cooling seasons, with a report after every month.</p>
            </Tile>

            {/* Backlinks */}
            <Tile className={`${tintTile} md:col-span-3 lg:col-span-5`}>
              <p className="text-5xl sm:text-6xl font-black tracking-tight">164</p>
              <p className="mt-1 font-semibold text-gray-600 dark:text-gray-300">backlinks from 65 domains</p>
              <div className="mt-6 grid grid-cols-[repeat(20,minmax(0,1fr))] lg:grid-cols-[repeat(41,minmax(0,1fr))] gap-[3px]" aria-hidden>
                {waffle.map((c, i) => (
                  <span key={i} className="block aspect-square rounded-[2px]" style={{ backgroundColor: c }} />
                ))}
              </div>
            </Tile>

            {/* Technical */}
            <Tile className="bg-gradient-to-br from-vare-purple to-vare-pink text-white md:col-span-3 lg:col-span-3">
              <p className="text-5xl sm:text-6xl font-black tracking-tight">46</p>
              <p className="mt-1 font-semibold text-white/90">technical issues resolved</p>
              <ul className="mt-5 space-y-2 text-sm text-white/90">
                {inspection.slice(0, 3).map((r) => (
                  <li key={r.item} className="flex items-start gap-2">
                    <Check size={16} strokeWidth={3} className="mt-0.5 shrink-0" aria-hidden />
                    <span>{r.n} {r.item.toLowerCase()}</span>
                  </li>
                ))}
              </ul>
            </Tile>

            {/* Seasons */}
            <Tile className={`${lightTile} md:col-span-6 lg:col-span-8`}>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="font-black text-black dark:text-white">19 months of search seasons</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
                  <li className="flex items-center gap-1.5"><span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-vare-pink" /> Heating</li>
                  <li className="flex items-center gap-1.5"><span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-vare-purple" /> Cooling</li>
                  <li className="flex items-center gap-1.5"><span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-[#ece6f3] dark:bg-white/15" /> In between</li>
                </ul>
              </div>
              <ol className="mt-5 grid grid-cols-[repeat(19,minmax(0,1fr))] items-end gap-[3px] sm:gap-1" aria-label="Campaign months from August 2024 to February 2026, by season">
                {months.map((m, i) => {
                  const s = season(m);
                  return (
                    <li key={i} className="text-center">
                      <span className={`block rounded-[4px] sm:rounded-md ${s === 'heat' ? 'h-14 sm:h-16 bg-vare-pink' : s === 'cool' ? 'h-14 sm:h-16 bg-vare-purple' : 'h-7 sm:h-8 bg-[#ece6f3] dark:bg-white/15'}`} />
                      <span className="mt-1.5 block text-[0.6rem] font-semibold text-gray-500 dark:text-gray-400 sm:text-[0.7rem]">
                        <span aria-hidden>{m.slice(0, 1)}</span>
                        <span className="sr-only">{m}, {s === 'heat' ? 'heating season' : s === 'cool' ? 'cooling season' : 'in between'}</span>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </Tile>

            {/* Content */}
            <Tile className={`${tintTile} md:col-span-3 lg:col-span-4`}>
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <p><span className="text-5xl font-black tracking-tight">8</span> <span className="font-semibold text-gray-600 dark:text-gray-300">articles</span></p>
                <p><span className="text-5xl font-black tracking-tight">16</span> <span className="font-semibold text-gray-600 dark:text-gray-300">pages</span></p>
              </div>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {topics.map((t) => (
                  <li key={t} className="rounded-full bg-white dark:bg-white/[0.06] px-3 py-1 text-xs font-semibold text-[#5C2C96] dark:text-vare-purple-light ring-1 ring-vare-purple/15 dark:ring-white/10">{t}</li>
                ))}
              </ul>
            </Tile>

            {/* On-page */}
            <Tile className={`${lightTile} md:col-span-3 lg:col-span-4`}>
              <p className="text-5xl font-black tracking-tight">28</p>
              <p className="mt-1 font-semibold text-gray-600 dark:text-gray-300">titles and descriptions rewritten</p>
              <p className="mt-5 border-t border-gray-100 dark:border-white/10 pt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Plus <strong className="text-[#1a1028] dark:text-white">114</strong> internal links and <strong className="text-[#1a1028] dark:text-white">58</strong> images compressed and described.
              </p>
            </Tile>

            {/* Local */}
            <Tile className="bg-[#1a1028] dark:bg-[#120a1f] dark:ring-1 dark:ring-white/10 text-white md:col-span-3 lg:col-span-4">
              <p className="font-black">Local listings</p>
              <dl className="mt-4 grid grid-cols-3 gap-3">
                {[
                  ['42', 'new citations'],
                  ['21', 'corrected'],
                  ['48', 'GBP posts'],
                ].map(([n, l]) => (
                  <div key={l} className="flex flex-col-reverse">
                    <dt className="mt-1 text-xs text-white/65">{l}</dt>
                    <dd className="bg-gradient-to-r from-vare-purple-light to-vare-pink bg-clip-text text-4xl font-black text-transparent">{n}</dd>
                  </div>
                ))}
              </dl>
            </Tile>

            {/* Keywords */}
            <Tile className={`${lightTile} md:col-span-6 lg:col-span-8`}>
              <p className="font-black text-black dark:text-white">Searches the pages were built for</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {keywords.map((k) => (
                  <li key={k} className="rounded-lg bg-[#f6f3fa] dark:bg-white/[0.06] px-3 py-1.5 font-mono text-xs text-gray-700 dark:text-gray-300">{k}</li>
                ))}
              </ul>
            </Tile>

            {/* CTA */}
            <Tile className="flex flex-col justify-between gap-6 bg-gradient-to-br from-vare-purple via-[#8a2a8e] to-vare-pink text-white md:col-span-6 lg:col-span-4">
              <p className="text-2xl font-black leading-tight">Want your HVAC company ready before the next season?</p>
              <Link href="/contact" className="inline-flex w-fit rounded-full bg-white px-6 py-3 font-bold text-[#5C2C96] transition hover:bg-[#f4ecfb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                Book a free SEO audit
              </Link>
            </Tile>
          </div>
        </div>
      </section>

      {/* Long read */}
      <section className="border-t border-gray-200 dark:border-white/[0.06] bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto grid max-w-7xl gap-10 sm:gap-12 px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:grid-cols-[15rem_1fr] lg:gap-20 lg:py-28">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-black text-black dark:text-white">On this page</p>
            <ul className="mt-4 space-y-2.5 border-l-2 border-gray-200 dark:border-white/10 text-[0.95rem]">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="-ml-0.5 block border-l-2 border-transparent pl-4 text-gray-600 dark:text-gray-400 hover:border-vare-purple hover:text-[#1a1028] dark:hover:text-white">{label}</a>
                </li>
              ))}
            </ul>
            <Link href="/services/seo-for-home-services" className="mt-10 inline-flex items-start gap-1.5 text-[0.95rem] font-semibold text-gray-800 dark:text-white hover:text-vare-purple">
              Home services SEO <ArrowUpRight size={15} className="mt-1 shrink-0" aria-hidden />
            </Link>
            <a href="tel:+14694666031" className="mt-4 flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-vare-purple">
              <Phone size={15} aria-hidden /> +1 (469) 466-6031
            </a>
          </aside>

          <article className="min-w-0 max-w-[70ch] text-[1rem] sm:text-[1.06rem] leading-[1.85] text-gray-700 dark:text-gray-300 [&_h2]:scroll-mt-28 [&_h2]:text-[1.75rem] sm:[&_h2]:text-3xl [&_h2]:font-black [&_h2]:leading-tight [&_h2]:tracking-tight [&_h2]:text-[#1a1028] dark:[&_h2]:text-white [&_section+section]:mt-16 sm:[&_section+section]:mt-20">
            <section>
              <h2 id="brief">The brief</h2>
              <p className="mt-5">
                HVAC search demand follows the weather. Furnace and heating searches climb as Indianapolis cools down in late fall, and AC searches climb with the first hot weeks of summer. Most of those searches are urgent and local, so a heating and cooling company has to show up in both the map results and the regular results before each peak, not during it.
              </p>
              <p className="mt-5">
                LB Heating and Cooling needed its service pages, local listings and Google Business Profile working together across the whole year. The campaign ran for 19 months, long enough for both the heating and cooling pages to go through two full seasons.
              </p>
            </section>

            <section>
              <h2 id="findings">What the audits found</h2>
              <p className="mt-5">
                Two full SEO audits and a review of five competing Indianapolis HVAC companies set the order of work. These were the problems fixed along the way:
              </p>
              <ul className="mt-7 divide-y divide-gray-200 dark:divide-white/10 border-y border-gray-200 dark:border-white/10">
                {inspection.map((r) => (
                  <li key={r.item} className="grid grid-cols-[2.75rem_1fr] sm:grid-cols-[3.5rem_1fr_auto] items-center gap-x-4 gap-y-1 py-4">
                    <span className="text-2xl font-black text-[#1a1028] dark:text-white">{r.n}</span>
                    <span className="leading-snug">{r.item}</span>
                    <span className="col-start-2 sm:col-start-auto inline-flex items-center gap-1 text-sm font-bold text-[#0f7a3d] dark:text-emerald-400">
                      <Check size={15} strokeWidth={3} aria-hidden /> Fixed
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 id="work">What we did</h2>
              <p className="mt-5">Everything delivered over the 19 months:</p>
              <dl className="mt-7 grid gap-x-10 sm:grid-cols-2">
                {workOrder.map((w) => (
                  <div key={w.task} className="flex items-baseline gap-4 border-b border-gray-100 dark:border-white/10 py-3">
                    <dt className="w-14 shrink-0 font-black text-vare-purple dark:text-vare-purple-light">{w.qty}</dt>
                    <dd className="leading-snug text-gray-800 dark:text-gray-200">{w.task}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <h2 id="content">Pages and articles</h2>
              <p className="mt-5">
                The 16 service and location pages and 8 articles covered the jobs LB is called for, from a furnace that won’t start to a new AC install, including furnace and heating repair, AC repair and installation, water heater services, maintenance plans and emergency HVAC repair. Titles and descriptions were rewritten on 28 pages to lead with the service and Indianapolis, and 114 internal links connected articles to the service pages they support.
              </p>
            </section>

            <section>
              <h2 id="links">Backlinks</h2>
              <p className="mt-5">
                A local contractor earns trust from local sources, so most of the 164 backlinks came from citations and home services directories, with editorial links and guest articles adding authority.
              </p>
              <ul className="mt-7 space-y-3">
                {links.map((l) => (
                  <li key={l.label} className="grid grid-cols-[2.5rem_1fr] items-center gap-4">
                    <span className="font-black text-[#1a1028] dark:text-white">{l.n}</span>
                    <span>
                      <span className="block text-[0.95rem]">{l.label}</span>
                      <span aria-hidden className="mt-1.5 block h-2 rounded-full" style={{ width: `${((l.n / linkMax) * 100).toFixed(2)}%`, backgroundColor: l.color }} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 id="local">Local listings</h2>
              <p className="mt-5">
                42 new citations went live on local and home services directories, and 21 existing listings with outdated or mismatched details were corrected, so the business name and phone matched everywhere. The Google Business Profile got 48 posts, roughly two or three a month across the 19 months, keeping it active through every season.
              </p>
            </section>

            <section>
              <h2 id="faq">HVAC SEO questions</h2>
              <div className="mt-7 space-y-9">
                {faqs.map((f) => (
                  <div key={f.q}>
                    <h3 className="text-lg font-black leading-snug text-[#1a1028] dark:text-white">{f.q}</h3>
                    <p className="mt-2.5">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </article>
        </div>
      </section>

      {/* More Case Studies */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0a0e1a] border-t border-gray-200 dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
            <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.25em]">More Case Studies</span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link href="/portfolio/gohighlevel-erics-pressure-washing" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">GHL Automation · Home Services</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Eric’s Pressure Washing</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">Missed-call text-back and automated review requests in GoHighLevel for a one-owner pressure washing and lawn care business.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" aria-hidden />
              </span>
            </Link>
            <Link href="/portfolio/dental-seo-little-river-family-dental" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">SEO · Healthcare</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Little River Family Dental</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">Ten months of local SEO for a Woodstock, GA family practice: 42 technical fixes, 18 service pages and 126 backlinks.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-pink to-vare-purple-light text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-pink/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" aria-hidden />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA (same card style as the other case studies; the global footer follows) */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[1.75rem] sm:rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div aria-hidden className="absolute top-0 right-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div aria-hidden className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
            <div className="relative z-10 py-12 sm:py-20 px-6 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Plan Your Next Season</span>
              </span>
              <h2 className="text-[1.75rem] sm:text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Run a heating and cooling company?{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Let’s get you ranking before the rush.</span>
              </h2>
              <p className="text-black dark:text-white max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                We’ll audit your site, your Google Business Profile and your listings, then plan the service pages and content your next heating or cooling season needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-8 sm:px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Book a Free SEO Audit
                </Link>
                <Link href="/services/seo-for-home-services" className="inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white font-bold text-sm hover:border-vare-purple hover:text-vare-purple transition-colors">
                  See Our Home Services SEO <ArrowUpRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
              <a href="tel:+14694666031" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-white/70 hover:text-vare-purple dark:hover:text-white">
                <Phone size={15} aria-hidden /> +1 (469) 466-6031
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
