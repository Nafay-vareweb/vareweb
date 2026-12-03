'use client';

// Little River Family Dental healthcare (dental) SEO case study.
// Rendered inside /portfolio/[slug], which supplies the global header (Navigation),
// the <main> wrapper and the global footer, so this component renders sections only.
// SEO title/description live in data.ts (item.seo) and are applied by
// src/app/portfolio/[slug]/layout.tsx. No outbound links to the client's site by design.

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';

const SLUG = 'dental-seo-little-river-family-dental';
const PAGE_URL = `https://vareweb.com/portfolio/${SLUG}`;
const PUBLISHED = '2026-12-03';

const DESCRIPTION =
  'The dental SEO work Vareweb did for Little River Family Dental in Woodstock, GA: 42 technical fixes, 18 service pages, 8 patient articles and 126 backlinks over 10 months.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const chart: [string, string][] = [
  ['Practice', 'Little River Family Dental'],
  ['Location', 'Woodstock, Georgia'],
  ['Treatment period', 'August 2025 to May 2026'],
  ['Plan', 'Local, technical and on-page SEO, content, links'],
  ['Areas', 'Woodstock, Canton, Holly Springs, Acworth, Marietta'],
];

const findings = [
  { n: '23', label: 'broken internal links', note: 'Dead ends between treatment pages, the exact paths patients use to compare options.' },
  { n: '18', label: 'duplicate titles and descriptions', note: 'Service pages that looked the same in Google, so none of them stood out.' },
  { n: '47', label: 'images without alt text', note: 'Missed accessibility and image search, on a site where photos build trust.' },
  { n: '18', label: 'citations with wrong details', note: 'Name, address or phone that didn’t match across directories, which weakens map rankings.' },
];

const procedures = [
  {
    area: 'Technical',
    items: [
      ['42', 'technical SEO issues resolved'],
      ['4', 'structured data types: Dentist, Organization, Breadcrumb, WebSite'],
      ['65', 'images compressed and described'],
    ],
    body: 'XML sitemap, crawlability, canonical tags, redirects and mobile usability were cleaned up so every treatment page could be found and indexed.',
  },
  {
    area: 'On-page',
    items: [
      ['18', 'service pages optimized'],
      ['32', 'meta titles and descriptions rewritten'],
      ['96', 'contextual internal links added'],
    ],
    body: 'Service pages got localized headings, treatment FAQs, dentist credentials and trust signals, with links between related treatments.',
  },
  {
    area: 'Local',
    items: [
      ['35', 'new local citations'],
      ['18', 'existing citations corrected'],
      ['30', 'Google Business Profile posts'],
    ],
    body: 'GBP categories and services were set up properly, local structured data was added, and a review request routine was put in place.',
  },
  {
    area: 'Research',
    items: [
      ['250+', 'keywords researched'],
      ['45', 'primary keywords targeted'],
      ['5', 'competing practices analyzed'],
    ],
    body: 'One full audit to start, then a monthly report for each of the ten months, so the practice always knew what had been done.',
  },
];

const articles = [
  { t: 'How to Choose the Right Family Dentist in Woodstock, GA', i: 'Choosing a dentist' },
  { t: 'When Should You Visit an Emergency Dentist?', i: 'Urgent' },
  { t: 'Invisalign vs. Traditional Braces: Which Is Right for You?', i: 'Comparing treatments' },
  { t: 'How Often Should You Get a Professional Dental Cleaning?', i: 'Learning' },
  { t: 'Dental Implants vs. Dentures: Understanding Your Options', i: 'Comparing treatments' },
  { t: 'Early Signs of Gum Disease You Should Never Ignore', i: 'Learning' },
  { t: 'What to Expect During Your First Dental Visit', i: 'New patients' },
  { t: 'Signs You May Need a Root Canal Treatment', i: 'Learning' },
];

const links: { label: string; n: number; color: string }[] = [
  { label: 'Local business citations', n: 35, color: '#5C2C96' },
  { label: 'Healthcare and dental directories', n: 24, color: '#7a3ab8' },
  { label: 'Editorial links in context', n: 22, color: '#9548E0' },
  { label: 'Guest articles', n: 18, color: '#b45fc9' },
  { label: 'Community and local resources', n: 15, color: '#d256a8' },
  { label: 'Business profiles', n: 12, color: '#E04FA0' },
];
const linkTotal = links.reduce((a, l) => a + l.n, 0);

const cities = ['Woodstock', 'Canton', 'Holly Springs', 'Acworth', 'Marietta'];

const keywords = [
  'dentist Woodstock GA',
  'family dentist Woodstock GA',
  'dental clinic Woodstock GA',
  'emergency dentist Woodstock GA',
  'cosmetic dentist Woodstock GA',
  'Invisalign Woodstock GA',
  'dental implants Woodstock GA',
  'pediatric dentist Woodstock GA',
  'teeth cleaning Woodstock GA',
  'root canal Woodstock GA',
  'dental crowns Woodstock GA',
  'affordable dentist Woodstock GA',
];

const faqs = [
  {
    q: 'Why is SEO for dentists different from other local businesses?',
    a: 'Dental content is health advice, so Google holds it to a higher standard. Pages need clear authorship, real dentist credentials and accurate, carefully reviewed information. A practice also competes in the local map pack, where its Google Business Profile, reviews and consistent citations matter as much as the website.',
  },
  {
    q: 'Can a dental practice respond to Google reviews?',
    a: 'Yes, and it should, but replies must never confirm that the reviewer is a patient or mention any treatment details. That would disclose protected health information under HIPAA. A short, general thank-you or an invitation to call the office keeps responses safe.',
  },
  {
    q: 'What schema should a dental website use?',
    a: 'At minimum, the Dentist type with the practice’s name, address, phone, opening hours and location, plus Organization, BreadcrumbList and WebSite. These help search engines connect the website to the practice and its Google Business Profile.',
  },
  {
    q: 'What should a dental practice blog about?',
    a: 'The questions patients ask at the front desk: how often to get a cleaning, what happens at a first visit, when a toothache is an emergency, and how treatments compare. Each article should link to the matching service page and be reviewed by a dentist before it goes live.',
  },
  {
    q: 'How long does dental SEO take to work?',
    a: 'Technical fixes and Google Business Profile changes can show up within weeks. Service pages and local rankings usually take three to six months to build, which is why a dental campaign is best planned over most of a year rather than a month or two.',
  },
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
      headline: 'Dental SEO for Little River Family Dental in Woodstock, Georgia',
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'en-US',
      articleSection: 'Case Studies',
      keywords: ['healthcare SEO', 'dental SEO', 'local SEO', 'Google Business Profile', 'link building', 'technical SEO', 'case study'],
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL, url: PAGE_URL, isPartOf: { '@id': 'https://vareweb.com/#website' } },
      author: { '@id': 'https://vareweb.com/#organization' },
      publisher: { '@id': 'https://vareweb.com/#organization' },
      about: { '@id': `${PAGE_URL}#client` },
    },
    {
      '@type': 'Dentist',
      '@id': `${PAGE_URL}#client`,
      name: 'Little River Family Dental',
      address: { '@type': 'PostalAddress', addressLocality: 'Woodstock', addressRegion: 'GA', addressCountry: 'US' },
      areaServed: cities.map((c) => ({ '@type': 'City', name: `${c}, GA` })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com/' },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://vareweb.com/portfolio' },
        { '@type': 'ListItem', position: 3, name: 'Little River Family Dental', item: PAGE_URL },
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

const h2 = 'text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-black dark:text-white';
const body = 'text-[1rem] sm:text-[1.05rem] leading-[1.8] text-gray-700 dark:text-gray-300';

/* Tooth chart: 32 teeth, one for each page whose title and description were rewritten. */

function toothSize(i: number): [number, number] {
  // i: 0..15 across one arch, molars at both ends
  const d = Math.min(i, 15 - i);
  if (d <= 2) return [38, 40]; // molars
  if (d <= 4) return [30, 34]; // premolars
  if (d === 5) return [26, 40]; // canines
  return [26, 36]; // incisors
}

// Computed once at module load; rounded so server and client render identical markup.
const r2 = (n: number) => Math.round(n * 100) / 100;
const TEETH = (() => {
  const cx = 320;
  const out: { x: number; y: number; w: number; h: number; rot: number; key: string }[] = [];
  for (let arch = 0; arch < 2; arch++) {
    const cy = arch === 0 ? 252 : 308;
    for (let i = 0; i < 16; i++) {
      const t = (i + 0.5) / 16;
      const ang = Math.PI * (1 - t); // 180° .. 0°
      const x = cx + Math.cos(ang) * 215;
      const y = arch === 0 ? cy - Math.sin(ang) * 215 : cy + Math.sin(ang) * 215;
      const [w, h] = toothSize(i);
      // Tangent to the arch, computed with exact arithmetic (multiples of 5.625°) instead of
      // atan2, whose last-bit differences between Node and the browser broke hydration.
      const deg = 180 * (1 - t);
      let up = 270 - deg;
      if (up > 180) up -= 360;
      const rot = arch === 0 ? up : -up;
      out.push({ x: r2(x), y: r2(y), w, h, rot: r2(rot), key: `${arch}-${i}` });
    }
  }
  return out;
})();

function ToothChart() {
  return (
    <svg viewBox="0 0 640 560" className="h-auto w-full" role="img" aria-labelledby="tc-title tc-desc">
      <title id="tc-title">A full set of 32 teeth</title>
      <desc id="tc-desc">Two dental arches of 16 teeth each. Every tooth stands for one page whose meta title and description were rewritten: 32 in total.</desc>
      <defs>
        <linearGradient id="lrfd-tooth" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9548E0" />
          <stop offset="100%" stopColor="#E04FA0" />
        </linearGradient>
      </defs>
      {TEETH.map((t) => (
        <rect
          key={t.key}
          x={r2(t.x - t.w / 2)}
          y={r2(t.y - t.h / 2)}
          width={t.w}
          height={t.h}
          rx={r2(t.w / 2.4)}
          fill="url(#lrfd-tooth)"
          transform={`rotate(${t.rot} ${t.x} ${t.y})`}
        />
      ))}
      <text x={320} y={278} textAnchor="middle" fontSize="88" fontWeight="900" letterSpacing="-4" className="fill-[#1a1028] dark:fill-white">32</text>
      <text x={320} y={312} textAnchor="middle" fontSize="16" className="fill-[#6b6475] dark:fill-gray-400">pages, a full set</text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function LittleRiverFamilyDentalCaseStudy() {
  return (
    <div className="font-sans text-[#1a1028] dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#f4ecfb] dark:bg-gradient-to-b dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a] pb-16 sm:pb-20 pt-36 lg:pb-28">
        <div aria-hidden className="pointer-events-none absolute -left-32 bottom-0 -z-10 h-[360px] w-[360px] sm:h-[480px] sm:w-[480px] rounded-full bg-vare-pink/15 dark:bg-vare-pink/[0.08] blur-[130px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8 text-[12px] sm:text-sm text-gray-500 dark:text-gray-400">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link href="/" className="hover:text-vare-purple">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/portfolio" className="hover:text-vare-purple">Portfolio</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-gray-800 dark:text-white">Little River Family Dental</li>
            </ol>
          </nav>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-white/60 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple dark:text-vare-purple-light">Case Study · Healthcare SEO</span>
            </span>
            {['Dental SEO', 'Local SEO', 'Link Building'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-transparent text-black dark:text-white text-[11px] font-bold">{t}</span>
            ))}
          </div>

          <div className="grid grid-cols-1 items-center gap-12 sm:gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <div className="min-w-0">
              <h1 className="text-[2.1rem] font-black leading-[1.04] tracking-[-0.035em] text-black dark:text-white sm:text-6xl lg:text-[4.2rem]">
                Dental SEO for{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Little River Family Dental</span>{' '}
                in Woodstock, Georgia
              </h1>
              <p className={`mt-7 sm:mt-8 max-w-[58ch] ${body} sm:text-lg sm:leading-[1.75]`}>
                Little River Family Dental is a family practice in Woodstock, Georgia. From August 2025 to May 2026, Vareweb ran its SEO. We resolved 42 technical issues, optimized 18 service pages and 32 meta titles and descriptions, published 8 patient-focused articles, built 126 backlinks from 48 domains, and cleaned up the practice’s local listings across five nearby cities.
              </p>
              <div className="mt-9 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-x-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-7 py-3.5 font-bold text-white shadow-lg shadow-vare-purple/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vare-purple"
                >
                  Grow your practice <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
                <Link
                  href="/services/healthcare-seo"
                  className="inline-flex items-center justify-center font-semibold text-gray-800 dark:text-white underline decoration-gray-300 dark:decoration-white/30 underline-offset-4 hover:decoration-vare-purple"
                >
                  Healthcare SEO services
                </Link>
              </div>
            </div>

            <aside aria-label="Engagement summary" className="relative rounded-[1.5rem] sm:rounded-[1.75rem] bg-white dark:bg-white/[0.04] p-6 shadow-[0_40px_90px_-45px_rgba(92,44,150,0.55)] ring-1 ring-vare-purple/10 dark:ring-white/10 sm:p-8">
              <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink" />
              <h2 className="text-lg font-black text-black dark:text-white">Treatment plan</h2>
              <dl className="mt-5 divide-y divide-gray-100 dark:divide-white/10">
                {chart.map(([k, v]) => (
                  <div key={k} className="py-3">
                    <dt className="text-sm text-gray-500 dark:text-gray-400">{k}</dt>
                    <dd className="mt-0.5 font-semibold leading-snug text-black dark:text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Diagnosis */}
      <section className="bg-white dark:bg-[#0a0e1a] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className={h2}>The diagnosis</h2>
            <p className={`mt-5 ${body}`}>
              Every campaign started with a full audit and a look at five competing practices. For Little River, the audit found a site that patients could use, but that search engines found hard to read and hard to trust.
            </p>
          </div>
          <div className="mt-10 sm:mt-12 grid gap-px overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] bg-gray-200 dark:bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {findings.map((f) => (
              <div key={f.label} className="bg-white dark:bg-[#0c0f1e] p-6 sm:p-7">
                <p className="text-5xl font-black tracking-tight text-[#1a1028] dark:text-white">{f.n}</p>
                <p className="mt-2 font-bold text-black dark:text-white">{f.label}</p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-gray-600 dark:text-gray-400">{f.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Procedures */}
      <section className="bg-[#0a0612] py-16 sm:py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-3xl text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-white">Procedures performed over ten months</h2>
          <div className="mt-10 sm:mt-14 grid gap-5 md:grid-cols-2">
            {procedures.map((p) => (
              <article key={p.area} className="rounded-[1.5rem] sm:rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 sm:p-9">
                <h3 className="bg-gradient-to-r from-vare-purple-light to-vare-pink bg-clip-text text-2xl font-black text-transparent">{p.area}</h3>
                <dl className="mt-6 space-y-3">
                  {p.items.map(([n, l]) => (
                    <div key={l} className="flex items-baseline gap-4 border-b border-white/10 pb-3">
                      <dt className="w-[4.5rem] shrink-0 text-2xl font-black">{n}</dt>
                      <dd className="text-white/80">{l}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 leading-[1.75] text-white/60">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tooth chart */}
      <section className="bg-white dark:bg-[#0a0e1a] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 sm:gap-12 px-4 sm:px-6 lg:px-8 lg:grid-cols-2 lg:gap-20">
          <figure className="mx-auto w-full max-w-[560px]">
            <ToothChart />
          </figure>
          <div>
            <h2 className={h2}>32 titles and descriptions, a full set</h2>
            <p className={`mt-6 max-w-[54ch] ${body}`}>
              An adult mouth has 32 teeth, and we rewrote the meta title and description on 32 pages. Each one leads with the treatment and Woodstock, explains what the patient gets, and ends with a reason to book, so it reads like an answer in the search results instead of a page label.
            </p>
            <p className={`mt-5 max-w-[54ch] ${body}`}>
              The 18 duplicate titles and descriptions found in the audit were all replaced as part of this work.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 sm:gap-12 px-4 sm:px-6 lg:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className={h2}>Eight articles that answered the front-desk questions</h2>
            <p className={`mt-6 max-w-[52ch] ${body}`}>
              Each article took a question patients actually ask and linked it to the matching treatment page. Content covered dental service FAQs, dentist credentials and patient trust signals, and was reviewed for medical accuracy before publishing.
            </p>
          </div>
          <ul className="divide-y divide-vare-purple/10 dark:divide-white/10 border-y border-vare-purple/10 dark:border-white/10">
            {articles.map((a) => (
              <li key={a.t} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="text-[1.05rem] sm:text-lg font-bold leading-snug text-black dark:text-white">{a.t}</span>
                <span className="w-fit shrink-0 rounded-full bg-white dark:bg-white/[0.06] px-3 py-1 text-xs font-semibold text-gray-600 dark:text-gray-300 ring-1 ring-vare-purple/15 dark:ring-white/10">{a.i}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Links */}
      <section className="bg-white dark:bg-[#0a0e1a] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className={h2}>126 backlinks from 48 domains</h2>
            <p className={`mt-5 ${body}`}>
              Healthcare links need to come from sources a patient would trust. Most came from local and dental sources, with editorial links and guest articles adding authority.
            </p>
          </div>
          <div className="mt-10 sm:mt-12">
            <div
              className="flex h-10 sm:h-14 overflow-hidden rounded-full"
              role="img"
              aria-label="Backlinks by type: 35 local business citations, 24 healthcare and dental directories, 22 editorial links in context, 18 guest articles, 15 community and local resources, 12 business profiles"
            >
              {links.map((l) => (
                <span key={l.label} className="h-full" style={{ width: `${((l.n / linkTotal) * 100).toFixed(3)}%`, backgroundColor: l.color }} />
              ))}
            </div>
            <ul className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {links.map((l) => (
                <li key={l.label} className="flex items-center gap-4">
                  <span aria-hidden className="h-4 w-4 shrink-0 rounded-full" style={{ backgroundColor: l.color }} />
                  <span className="w-10 shrink-0 text-xl font-black text-black dark:text-white">{l.n}</span>
                  <span className="text-gray-700 dark:text-gray-300">{l.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Local + keywords */}
      <section className="bg-[#0a0612] py-16 sm:py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 sm:gap-14 px-4 sm:px-6 lg:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-white">Built for five cities, not just one</h2>
            <p className="mt-6 max-w-[52ch] text-[1rem] sm:text-[1.05rem] leading-[1.8] text-white/70">
              Families drive in from around Woodstock, so the local work covered the practice’s whole catchment area: location-based service content, local structured data, corrected listings and regular Google Business Profile posts.
            </p>
            <ul className="mt-8 sm:mt-10 flex flex-wrap gap-3">
              {cities.map((c, i) => (
                <li key={c} className={`rounded-full px-5 py-2.5 font-bold ${i === 0 ? 'bg-gradient-to-r from-vare-purple to-vare-pink' : 'border border-white/20 text-white/85'}`}>{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-black text-white">Searches the pages were built for</h3>
            <p className="mt-3 text-white/60">12 of the 45 primary keywords, each matched to its own service page.</p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {keywords.map((k) => (
                <li key={k} className="rounded-xl bg-white/[0.06] px-3.5 py-2 font-mono text-[13px] sm:text-sm text-white/80 ring-1 ring-white/10">{k}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white dark:bg-[#0a0e1a] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 sm:gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className={`${h2} lg:sticky lg:top-28 lg:self-start`}>Dental SEO questions practices ask us</h2>
          <div className="divide-y divide-gray-200 dark:divide-white/10 border-y border-gray-200 dark:border-white/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5 sm:py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[1.05rem] sm:text-lg font-bold text-black dark:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vare-purple [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-vare-purple/30 text-vare-purple dark:text-vare-purple-light transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-[64ch] leading-[1.8] text-gray-700 dark:text-gray-300">{f.a}</p>
              </details>
            ))}
          </div>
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
            <Link href="/portfolio/sehat-door-seo" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">SEO · Healthcare</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Sehat Door</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">Local healthcare SEO that turned low local visibility into a patient acquisition channel for a home healthcare brand.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" aria-hidden />
              </span>
            </Link>
            <Link href="/portfolio/agency-iowa-real-estate-seo" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">SEO · Real Estate</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Agency Iowa</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">A year of real estate SEO for an Ankeny brokerage: city pages, 96 blog posts, 400 backlinks and 200 keyword gains.</p>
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
                <span className="text-vare-purple">Grow Your Practice</span>
              </span>
              <h2 className="text-[1.75rem] sm:text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Want more patients{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">finding your practice?</span>
              </h2>
              <p className="text-black dark:text-white max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                We’ll audit your site, your Google Business Profile and your listings, then build a treatment plan around the patients you want more of.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-8 sm:px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Book a Free SEO Audit
                </Link>
                <Link href="/services/healthcare-seo" className="inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white font-bold text-sm hover:border-vare-purple hover:text-vare-purple transition-colors">
                  See Our Healthcare SEO Services <ArrowUpRight className="w-4 h-4" aria-hidden />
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
