'use client';

// Agency Iowa real estate SEO case study.
// Rendered inside /portfolio/[slug], which supplies the global header (Navigation),
// the <main> wrapper and the global footer, so this component renders sections only.
// SEO title/description/OG image live in data.ts (item.seo) and are applied by
// src/app/portfolio/[slug]/layout.tsx.

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, FileText, Gauge, Link2, MapPin, Wrench } from 'lucide-react';

const SLUG = 'agency-iowa-real-estate-seo';
const PAGE_URL = `https://vareweb.com/portfolio/${SLUG}`;
const PUBLISHED = '2026-12-03';
const IMG = `https://res.cloudinary.com/np6wf7ks/image/upload/f_auto,q_auto/vareweb/portfolio/${SLUG}`;
const IMG_RAW = `https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/${SLUG}`;

const DESCRIPTION =
  'How Vareweb ran SEO for Agency Iowa, an Ankeny brokerage: city and community pages, 96 blog posts, 400 backlinks, technical fixes and 200 keyword gains in a year.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const facts: [string, React.ReactNode][] = [
  ['Client', 'Agency Iowa'],
  ['Based in', 'Ankeny, Iowa'],
  ['Market', 'Greater Des Moines and central Iowa'],
  ['Engagement', 'January to December 2025'],
  ['Work', 'Local SEO, content, link building, technical SEO, page speed'],
  ['Website', 'Lead City IDX platform'],
];

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

type Place = { name: string; x: number; y: number; slug: string; lx?: number; ly?: number; anchor?: 'start' | 'middle' | 'end' };

// Positions are projected from real latitude/longitude; one grid square = one square mile.
const suburbs: Place[] = [
  { name: 'Ankeny', x: 688, y: 83, slug: 'ankeny,ia', lx: 14, ly: 5 },
  { name: 'Johnston', x: 504, y: 233, slug: 'johnston,ia', lx: 14, ly: 5 },
  { name: 'Waukee', x: 130, y: 396, slug: 'waukee,ia', lx: 0, ly: -16, anchor: 'middle' },
  { name: 'Clive', x: 372, y: 410, slug: 'clive,ia', lx: 0, ly: -16, anchor: 'middle' },
  { name: 'Windsor Heights', x: 484, y: 428, slug: 'windsor-heights,ia', lx: 0, ly: -16, anchor: 'middle' },
  { name: 'West Des Moines', x: 400, y: 512, slug: 'west-des-moines,ia', lx: 0, ly: 26, anchor: 'middle' },
];

const dmAreas: Place[] = [
  { name: 'Downtown', x: 655, y: 468, slug: 'downtown,ia', lx: 12, ly: -8 },
  { name: 'N.West', x: 596, y: 392, slug: 'des-moines-n.west,ia', lx: 0, ly: -13, anchor: 'middle' },
  { name: 'N.East', x: 716, y: 388, slug: 'des-moines-n.east,ia', lx: 0, ly: -13, anchor: 'middle' },
  { name: 'West', x: 584, y: 474, slug: 'des-moines-west,ia', lx: 0, ly: 22, anchor: 'middle' },
  { name: 'East', x: 740, y: 470, slug: 'des-moines-east,ia', lx: 12, ly: 5 },
  { name: 'S.West', x: 604, y: 548, slug: 'des-moines-s.west,ia', lx: 0, ly: 22, anchor: 'middle' },
  { name: 'S.East', x: 716, y: 548, slug: 'des-moines-s.east,ia', lx: 0, ly: 22, anchor: 'middle' },
];

const workstreams = [
  {
    icon: MapPin,
    title: 'City and community pages',
    body: [
      'Agency Iowa’s site generates a search page for every city and Des Moines area it covers. Out of the box, each one was a grid of listing cards and little else. The same listings appear on every other brokerage site fed by the same MLS, so Google had no reason to prefer these pages.',
      'We wrote an original introduction for each page: what the housing stock looks like, who tends to buy there, how the area connects to the rest of the metro, and what to ask before making an offer. Every page links to its neighbors, so a buyer comparing Clive with Windsor Heights moves between them without going back to search.',
    ],
  },
  {
    icon: FileText,
    title: 'Eight blog posts a month',
    body: [
      'Posts followed the way people actually move through a purchase in central Iowa: first-time buyer guides for the suburbs, moving from one suburb to another, relocation into Des Moines, and seller preparation timed to the spring market.',
      'Each post was written to support one city or community page and links back to it. That keeps the blog from becoming a separate island and sends its authority to the pages that bring in buyer leads.',
    ],
  },
  {
    icon: Link2,
    title: '400 backlinks',
    body: [
      'Links came from sources a local brokerage should be cited by: Iowa business directories, community and local news sites, home-service businesses that work with buyers and sellers, and real estate publications. No paid link networks and no private blog networks.',
    ],
  },
  {
    icon: Wrench,
    title: 'Technical fixes',
    body: [
      'The IDX platform creates pages for every city, area, ZIP code and street, plus a page for every listing, many of which expire within weeks. We set indexing rules so the city, area and community pages stay in Google’s index while thin combinations and expired listings stay out, cleaned up the XML sitemaps, fixed broken internal links and added structured data for the brokerage, its agents and the page hierarchy.',
    ],
  },
  {
    icon: Gauge,
    title: 'Page speed',
    body: [
      'Listing pages are photo-heavy, and third-party scripts for search widgets, chat and tracking stacked up on every load. We compressed and lazy-loaded images, set image dimensions to stop the layout jumping as photos arrived, and deferred scripts that are not needed for the first screen.',
    ],
  },
];

const queries = [
  { q: 'agency iowa real estate', page: '/', label: 'Homepage', intent: 'Someone looking for the brokerage by name' },
  { q: 'ankeny homes for sale', page: '/homes-for-sale/ankeny,ia', label: 'Ankeny', intent: 'Buyers browsing the brokerage’s home market' },
  { q: 'des moines homes for sale', page: '/homes-for-sale/des-moines,ia', label: 'Des Moines', intent: 'Buyers browsing the city as a whole' },
  { q: 'west des moines homes for sale', page: '/homes-for-sale/west-des-moines,ia', label: 'West Des Moines', intent: 'Buyers focused on one suburb' },
  { q: 'waukee homes for sale', page: '/homes-for-sale/waukee,ia', label: 'Waukee', intent: 'Buyers looking at the western suburbs' },
  { q: 'des moines realtor', page: '/our-team', label: 'Our People', intent: 'Choosing an agent before choosing a house' },
  { q: 'iowa real estate agents', page: '/our-team', label: 'Our People and Work For Us', intent: 'Mixed: clients looking for an agent and agents looking for a brokerage' },
];

const faqs = [
  {
    q: 'How long does real estate SEO take to show results?',
    a: 'City and community pages usually start picking up impressions within three to six months of being rewritten and indexed. Broad metro searches like “des moines homes for sale” take longer because every brokerage and the big portals compete for them. That is why a twelve-month engagement made sense for Agency Iowa: the suburb pages moved first and supported the harder terms later.',
  },
  {
    q: 'Can a brokerage with an IDX website rank in Google?',
    a: 'Yes, but not with the IDX pages as they come. Listing feeds are shared by every brokerage on the same MLS, so they are duplicate content by nature. Rankings come from the pages you control: city and community pages with original writing, agent profiles, reviews and a blog, with indexing rules that keep thousands of thin auto-generated URLs out of the way.',
  },
  {
    q: 'Do city pages need unique content if they already show listings?',
    a: 'They do. Listings change daily and appear on dozens of other sites. A few hundred words that only your agents could write, covering who buys in the area, what the homes are like and how it connects to the rest of the metro, is the part of the page Google cannot find anywhere else.',
  },
  {
    q: 'How many blog posts should a real estate website publish?',
    a: 'Consistency matters more than volume. Agency Iowa published eight a month because it covers a wide area with many communities. A smaller team covering one or two cities can do well with two to four posts a month, as long as each one links to the city page it supports.',
  },
  {
    q: 'What kind of backlinks help a real estate brokerage?',
    a: 'Local relevance beats raw authority. A link from a chamber of commerce, a local news site or a home inspector in the same county tells Google where the brokerage operates. Bulk links from unrelated sites do little and can cause problems.',
  },
  {
    q: 'How do you handle SEO for a brokerage with a generic name?',
    a: 'Make the brand unmistakable everywhere it appears. Use the full name with “real estate” and the city in title tags, keep the name, address and phone identical across Google Business Profile and directories, and mark up the business with structured data so search engines connect the name to one brokerage in Ankeny.',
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
      headline: 'Real estate SEO for Agency Iowa, an Ankeny brokerage selling across Greater Des Moines',
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'en-US',
      articleSection: 'Case Studies',
      keywords: ['real estate SEO', 'IDX SEO', 'local SEO', 'Des Moines real estate', 'Ankeny real estate', 'case study'],
      image: [
        `${IMG_RAW}/cover-office-exterior.jpg`,
        `${IMG_RAW}/homepage.jpg`,
        `${IMG_RAW}/city-page-ankeny.jpg`,
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL, url: PAGE_URL, isPartOf: { '@id': 'https://vareweb.com/#website' } },
      author: { '@id': 'https://vareweb.com/#organization' },
      publisher: { '@id': 'https://vareweb.com/#organization' },
      about: { '@id': `${PAGE_URL}#client` },
    },
    {
      '@type': 'RealEstateAgent',
      '@id': `${PAGE_URL}#client`,
      name: 'Agency Iowa',
      image: `${IMG_RAW}/cover-office-exterior.jpg`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '1551 SW Prairie Trail Pkwy',
        addressLocality: 'Ankeny',
        addressRegion: 'IA',
        postalCode: '50023',
        addressCountry: 'US',
      },
      areaServed: ['Ankeny', 'Des Moines', 'West Des Moines', 'Waukee', 'Clive', 'Johnston', 'Windsor Heights', 'North Liberty'].map((name) => ({
        '@type': 'City',
        name,
        containedInPlace: { '@type': 'State', name: 'Iowa' },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com/' },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://vareweb.com/portfolio' },
        { '@type': 'ListItem', position: 3, name: 'Agency Iowa', item: PAGE_URL },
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

function BrowserFrame({ url, label, caption, children }: { url: string; label: string; caption: string; children: React.ReactNode }) {
  return (
    <figure className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
      <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <div className="flex-1 min-w-0 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center">
          <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">{url}</span>
        </div>
      </div>
      <div className="flex-1 bg-white">{children}</div>
      <figcaption className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
        <p className="font-mono text-[9px] font-bold text-vare-purple dark:text-vare-purple-light uppercase tracking-[0.1em] mb-1">{label}</p>
        <p className="text-black dark:text-white text-[12px] leading-[1.6]">{caption}</p>
      </figcaption>
    </figure>
  );
}

function PostCalendar() {
  return (
    <figure className="rounded-[2rem] bg-white dark:bg-white/[0.03] p-5 shadow-[0_30px_80px_-40px_rgba(92,44,150,0.45)] ring-1 ring-vare-purple/10 dark:ring-white/10 sm:p-9">
      <div className="grid grid-cols-12 gap-1 sm:gap-3" role="img" aria-label="Twelve columns of eight dots: eight blog posts published each month from January to December 2025">
        {months.map((m, i) => (
          <div key={m} className="flex flex-col items-center gap-1 sm:gap-2">
            {Array.from({ length: 8 }).map((_, j) => (
              <span
                key={j}
                className="block aspect-square w-full max-w-[18px] rounded-full"
                style={{ backgroundColor: `color-mix(in oklab, var(--color-vare-purple) ${100 - i * 7}%, var(--color-vare-pink))` }}
              />
            ))}
            <span aria-hidden className="mt-2 text-[10px] font-semibold text-gray-500 dark:text-gray-400 sm:text-xs">
              <span className="sm:hidden">{m[0]}</span>
              <span className="hidden sm:inline">{m}</span>
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-6 border-t border-gray-100 dark:border-white/10 pt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
        Every dot is one published post. Eight a month from January to December 2025, 96 in all.
      </figcaption>
    </figure>
  );
}

function MetroMap() {
  const cell = 38.8; // one mile at this projection
  return (
    <svg viewBox="0 0 900 620" className="h-auto w-full min-w-[640px] md:min-w-0" role="img" aria-labelledby="ai-map-title ai-map-desc">
      <title id="ai-map-title">Agency Iowa’s search pages across Greater Des Moines</title>
      <desc id="ai-map-desc">
        Map of the Des Moines metro on a one-mile survey grid, marking the suburb pages for Ankeny, Johnston, Waukee, Clive, Windsor Heights and West Des Moines, the seven Des Moines area pages, and the brokerage office in Ankeny.
      </desc>
      <defs>
        <pattern id="ai-section-grid" width={cell} height={cell} patternUnits="userSpaceOnUse">
          <path d={`M ${cell} 0 L 0 0 0 ${cell}`} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        </pattern>
        <radialGradient id="ai-dm-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-vare-purple)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--color-vare-purple)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="900" height="620" fill="url(#ai-section-grid)" />

      {/* Rivers */}
      <path d="M 560 110 C 600 220, 640 320, 650 400 S 655 455, 660 472 S 760 560, 900 610" fill="none" stroke="rgba(185,138,240,0.35)" strokeWidth="5" strokeLinecap="round" />
      <path d="M 0 470 C 120 455, 230 450, 340 468 S 520 505, 600 494 S 645 480, 660 472" fill="none" stroke="rgba(185,138,240,0.25)" strokeWidth="4" strokeLinecap="round" />
      <text x="566" y="190" fill="rgba(255,255,255,0.38)" fontSize="12" fontStyle="italic" transform="rotate(68 566 190)">Des Moines River</text>
      <text x="170" y="448" fill="rgba(255,255,255,0.3)" fontSize="12" fontStyle="italic">Raccoon River</text>

      {/* Des Moines city area */}
      <circle cx="656" cy="470" r="150" fill="url(#ai-dm-glow)" />
      <circle cx="656" cy="470" r="128" fill="none" stroke="rgba(255,255,255,0.18)" strokeDasharray="4 6" />
      <text x="656" y="327" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">Des Moines</text>

      {/* Office */}
      <g>
        <rect x="633" y="127" width="14" height="14" transform="rotate(45 640 134)" fill="var(--color-vare-pink)" />
        <text x="656" y="139" fill="rgba(255,255,255,0.75)" fontSize="12">Agency Iowa office</text>
      </g>

      {/* Suburb pages */}
      {suburbs.map((p) => (
        <g key={p.slug}>
          <circle cx={p.x} cy={p.y} r="15" fill="var(--color-vare-purple)" opacity="0.25" />
          <circle cx={p.x} cy={p.y} r="7" fill="#fff" stroke="var(--color-vare-purple-light)" strokeWidth="3" />
          <text x={p.x + (p.lx ?? 0)} y={p.y + (p.ly ?? 0)} textAnchor={p.anchor ?? 'start'} fill="#fff" fontSize="14" fontWeight="700">
            {p.name}
          </text>
        </g>
      ))}

      {/* Des Moines area pages */}
      {dmAreas.map((p) => (
        <g key={p.slug}>
          <circle cx={p.x} cy={p.y} r="5.5" fill="var(--color-vare-pink)" />
          <text x={p.x + (p.lx ?? 0)} y={p.y + (p.ly ?? 0)} textAnchor={p.anchor ?? 'start'} fill="rgba(255,255,255,0.8)" fontSize="12" fontWeight="600">
            {p.name}
          </text>
        </g>
      ))}

      {/* North Liberty, off-map */}
      <g>
        <path d="M 838 250 L 880 250 M 868 240 L 880 250 L 868 260" stroke="var(--color-vare-purple-light)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <text x="880" y="282" textAnchor="end" fill="#fff" fontSize="14" fontWeight="700">North Liberty</text>
        <text x="880" y="300" textAnchor="end" fill="rgba(255,255,255,0.5)" fontSize="11">east, near Iowa City</text>
      </g>

      {/* Scale */}
      <g transform="translate(40 580)">
        <line x1="0" y1="0" x2={cell * 5} y2="0" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
        <line x1="0" y1="-5" x2="0" y2="5" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
        <line x1={cell * 5} y1="-5" x2={cell * 5} y2="5" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
        <text x="0" y="-12" fill="rgba(255,255,255,0.6)" fontSize="11">5 miles</text>
      </g>
    </svg>
  );
}

const h2 = 'text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-black dark:text-white';
const body = 'text-[1rem] sm:text-[1.05rem] leading-[1.8] text-gray-700 dark:text-gray-300';

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function AgencyIowaCaseStudy() {
  return (
    <div className="font-sans text-[#1a1028] dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f4ecfb] via-[#faf6fe] to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a] pb-16 pt-36 lg:pb-24">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-32 -z-10 h-[420px] w-[420px] sm:h-[520px] sm:w-[520px] rounded-full bg-vare-pink/15 dark:bg-vare-pink/10 blur-[130px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8 text-[12px] sm:text-sm text-gray-500 dark:text-gray-400">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link href="/" className="hover:text-vare-purple">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/portfolio" className="hover:text-vare-purple">Portfolio</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-gray-800 dark:text-white">Agency Iowa</li>
            </ol>
          </nav>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple dark:text-vare-purple-light">Case Study · SEO</span>
            </span>
            {['Real Estate SEO', 'Local SEO', 'IDX Websites'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 text-black dark:text-white text-[11px] font-bold">{t}</span>
            ))}
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
            <div className="min-w-0">
              <h1 className="max-w-[18ch] text-[2rem] font-black leading-[1.08] tracking-tight text-black dark:text-white sm:text-5xl lg:text-[3.6rem]">
                Real estate SEO for Agency Iowa, an Ankeny brokerage selling across{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Greater Des Moines</span>
              </h1>
              <p className={`mt-6 sm:mt-8 max-w-[62ch] ${body} sm:text-lg sm:leading-[1.75]`}>
                Agency Iowa is a locally owned brokerage in Ankeny with around 30 agents and listings from Ames to North Liberty. Through 2025, Vareweb ran its SEO. We rewrote the city and community pages, published eight blog posts a month, built 400 backlinks, fixed technical problems on the IDX site and made pages load faster. By December the site had gained rankings on 200 keywords.
              </p>
              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-x-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-7 py-3.5 text-[0.95rem] font-bold text-white shadow-lg shadow-vare-purple/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vare-purple"
                >
                  Start an SEO campaign <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center gap-1.5 font-semibold text-gray-800 dark:text-white underline decoration-gray-300 dark:decoration-white/30 underline-offset-4 hover:decoration-vare-purple"
                >
                  See more case studies
                </Link>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-vare-purple/15 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] p-5 sm:p-7 backdrop-blur-sm">
              <dl>
                {facts.map(([k, v], i) => (
                  <div key={k} className={`grid grid-cols-[5.75rem_1fr] sm:grid-cols-[6.5rem_1fr] gap-3 py-3.5 text-[0.92rem] sm:text-[0.95rem] ${i ? 'border-t border-gray-100 dark:border-white/10' : ''}`}>
                    <dt className="text-gray-500 dark:text-gray-400">{k}</dt>
                    <dd className="font-medium text-gray-900 dark:text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Live site gallery */}
      <section className="py-16 sm:py-24 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple dark:text-vare-purple-light text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Image Gallery</p>
          <h2 className={`${h2} mb-4`}>The live site</h2>
          <p className={`${body} max-w-2xl mb-10 sm:mb-12`}>
            Screenshots taken from agencyiowa.com: the brokerage’s Ankeny office on the homepage, one of the city search pages the campaign was built around, and the agent profiles that support “realtor” searches.
          </p>

          <BrowserFrame
            url="agencyiowa.com"
            label="Homepage"
            caption="The homepage hero features the brokerage’s office at 1551 SW Prairie Trail Pkwy in Ankeny, the address used consistently across the site, Google Business Profile and directory listings."
          >
            <img
              src={`${IMG}/homepage.jpg`}
              alt="Agency Iowa homepage showing an aerial photo of the brokerage’s office building in Ankeny, Iowa"
              width={1340}
              height={900}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </BrowserFrame>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-[0.8fr_1.2fr]">
            <BrowserFrame
              url="agencyiowa.com/homes-for-sale/ankeny,ia"
              label="City search page"
              caption="The Ankeny search page with live listings mapped across the city. Pages like this one are the targets for “[city] homes for sale” searches."
            >
              <img
                src={`${IMG}/city-page-ankeny.jpg`}
                alt="Agency Iowa’s Ankeny homes for sale page with a map of listing prices across Ankeny"
                width={720}
                height={900}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full md:h-full md:object-cover md:object-top"
              />
            </BrowserFrame>
            <BrowserFrame
              url="agencyiowa.com/our-team"
              label="Agent profiles"
              caption="The Our People page, with broker and agent bios, licence numbers and contact details. It is the page that answers “des moines realtor” and “iowa real estate agents”."
            >
              <img
                src={`${IMG}/our-people.jpg`}
                alt="Agency Iowa Our People page with the broker-owner’s profile, licence number and contact details"
                width={1440}
                height={900}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full md:h-full md:object-cover md:object-top"
              />
            </BrowserFrame>
          </div>
        </div>
      </section>

      {/* Output */}
      <section className="py-16 sm:py-20 lg:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="min-w-0">
            <h2 className={h2}>A year of steady output</h2>
            <p className={`mt-6 max-w-[58ch] ${body}`}>
              Real estate search rewards sites that keep showing up. Instead of a launch-and-wait project, Agency Iowa got the same amount of work every month, so each new page and post had something to link to and something linking back.
            </p>
            <dl className="mt-10 divide-y divide-gray-100 dark:divide-white/10 border-y border-gray-100 dark:border-white/10">
              {[
                ['96', 'blog posts, each tied to a city or community page'],
                ['400', 'backlinks from local and real estate sources'],
                ['200', 'keywords gained by December'],
              ].map(([n, l]) => (
                <div key={l} className="flex items-baseline gap-4 sm:gap-5 py-5">
                  <dt className="w-20 sm:w-24 shrink-0 bg-gradient-to-r from-vare-purple to-vare-pink bg-clip-text text-3xl sm:text-4xl font-black text-transparent">{n}</dt>
                  <dd className="text-gray-700 dark:text-gray-300">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <PostCalendar />
        </div>
      </section>

      {/* Map */}
      <section className="bg-[#0a0612] py-16 sm:py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-white">One page for every place buyers search</h2>
            <p className="mt-6 text-[1rem] sm:text-[1.05rem] leading-[1.8] text-white/70">
              Buyers don’t search for homes in Iowa. They search for Ankeny, Waukee or the north side of Des Moines. Agency Iowa’s site already had a page for each of those places, and 64 community pages beyond them, from Ames to Bettendorf. We turned them from bare listing grids into pages that could rank.
            </p>
          </div>

          <div className="mt-12 sm:mt-14 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            <figure className="min-w-0 rounded-[1.5rem] sm:rounded-[2rem] border border-white/10 bg-white/[0.03] p-3 sm:p-6">
              <div className="overflow-x-auto overscroll-x-contain" tabIndex={0} aria-label="Map of Agency Iowa’s search pages, scrollable on small screens">
                <MetroMap />
              </div>
              <p className="mt-3 px-2 text-xs text-white/40 md:hidden">Swipe sideways to see the whole map.</p>
              <figcaption className="mt-4 px-2 text-sm leading-relaxed text-white/50">
                Iowa is laid out on a one-mile survey grid, so each square here is one square mile. Large dots are suburb pages, small dots are Des Moines area pages.
              </figcaption>
            </figure>

            <div className="space-y-10 min-w-0">
              <div>
                <h3 className="text-lg font-black text-white">Suburb pages</h3>
                <ul className="mt-4 space-y-2.5">
                  {[...suburbs, { name: 'North Liberty', slug: 'north-liberty,ia' } as Place].map((p) => (
                    <li key={p.slug} className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2.5">
                      <span className="font-semibold shrink-0">{p.name}</span>
                      <span className="truncate font-mono text-xs text-white/40">/homes-for-sale/{p.slug}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-black text-white">Des Moines areas</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {dmAreas.map((p) => (
                    <li key={p.slug} className="inline-block rounded-full border border-white/15 px-4 py-1.5 text-sm font-medium text-white/80">
                      {p.name === 'Downtown' ? 'Downtown' : `Des Moines ${p.name}`}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Starting point */}
      <section className="py-16 sm:py-20 lg:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto grid max-w-7xl gap-8 sm:gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className={`${h2} lg:sticky lg:top-28 lg:self-start`}>Where the site stood in January</h2>
          <div className={`max-w-[64ch] space-y-6 ${body}`}>
            <p>
              Agency Iowa had what most small brokerages want: experienced agents, a strong base of five-star reviews and an office in one of the fastest-growing suburbs in the state. Search didn’t reflect any of that.
            </p>
            <p>
              The name was the first problem. “Agency Iowa” shares its words with insurance agencies and state government agencies, so a search for the brokerage by name returned a mix of all three. Google needed clearer signals that this agency sells houses in Ankeny.
            </p>
            <p>
              The second was the website platform. Lead City’s IDX system builds a page for every city, area, ZIP code and street, plus one for every listing. That adds up to thousands of URLs, most of them showing the same MLS listings as every competitor. Google had plenty to crawl and very little worth ranking.
            </p>
            <p>
              The third was that the questions buyers and sellers ask before they call an agent had no real home on the site, so it only showed up for people who already knew the brokerage’s name.
            </p>
          </div>
        </div>
      </section>

      {/* Work */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className={`${h2} max-w-2xl`}>What we did over the year</h2>
          <div className="mt-10 sm:mt-14 divide-y divide-vare-purple/10 dark:divide-white/10 border-y border-vare-purple/10 dark:border-white/10">
            {workstreams.map(({ icon: Icon, title, body: paras }) => (
              <article key={title} className="grid gap-5 py-8 sm:py-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-vare-purple to-vare-pink text-white">
                    <Icon size={20} aria-hidden />
                  </span>
                  <h3 className="pt-1.5 text-xl font-black text-black dark:text-white">{title}</h3>
                </div>
                <div className="max-w-[64ch] space-y-4 text-[1rem] sm:text-[1.02rem] leading-[1.8] text-gray-700 dark:text-gray-300">
                  {paras.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Queries */}
      <section className="py-16 sm:py-20 lg:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className={h2}>Searches the pages were built for</h2>
            <p className={`mt-6 ${body}`}>
              Each important search got one page that answers it, so the site’s own pages never compete with each other. The last row shows why intent matters: people searching for Iowa real estate agents are sometimes clients and sometimes agents looking for a new brokerage.
            </p>
          </div>

          {/* Tablet / desktop table */}
          <div className="mt-12 hidden md:block">
            <table className="w-full border-collapse text-left text-[0.95rem]">
              <thead>
                <tr className="border-b-2 border-[#1a1028] dark:border-white/60 text-sm">
                  <th scope="col" className="py-3 pr-6 font-bold">Search</th>
                  <th scope="col" className="py-3 pr-6 font-bold">Page that answers it</th>
                  <th scope="col" className="py-3 font-bold">What the searcher wants</th>
                </tr>
              </thead>
              <tbody>
                {queries.map((r) => (
                  <tr key={r.q} className="border-b border-gray-100 dark:border-white/10 align-top">
                    <th scope="row" className="py-4 pr-6 font-semibold">{r.q}</th>
                    <td className="py-4 pr-6">
                      <span className="font-medium text-vare-purple dark:text-vare-purple-light">{r.label}</span>
                      <span className="mt-0.5 block font-mono text-xs text-gray-400">{r.page}</span>
                    </td>
                    <td className="py-4 text-gray-700 dark:text-gray-300">{r.intent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile stacked cards */}
          <ul className="mt-10 space-y-3 md:hidden">
            {queries.map((r) => (
              <li key={r.q} className="rounded-2xl border border-gray-200 dark:border-white/10 p-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-gray-400">Search</p>
                <p className="mt-0.5 font-semibold text-black dark:text-white">{r.q}</p>
                <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-gray-400">Page that answers it</p>
                <span className="mt-0.5 block font-medium text-vare-purple dark:text-vare-purple-light">{r.label}</span>
                <span className="block break-all font-mono text-xs text-gray-400">{r.page}</span>
                <p className="mt-3 text-[0.95rem] text-gray-700 dark:text-gray-300">{r.intent}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Results */}
      <section className="pb-16 sm:pb-20 lg:pb-28 bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] bg-gradient-to-br from-vare-purple via-[#7a2f9e] to-vare-pink p-6 text-white sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:p-16">
            <div>
              <h2 className="text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-white">Where things stood in December</h2>
              <div className="mt-6 max-w-[60ch] space-y-5 text-[1rem] sm:text-[1.05rem] leading-[1.8] text-white/85">
                <p>
                  The site finished the year with 200 keyword gains. Organic clicks and impressions grew through the year as the rewritten pages and new posts were indexed and the links built up behind them.
                </p>
                <p>
                  Just as important, the site now has a structure that keeps working. New communities get a page that fits the existing pattern, and every post has a page to support.
                </p>
              </div>
            </div>
            <div className="rounded-[1.25rem] sm:rounded-[1.5rem] bg-white/10 p-5 sm:p-7 ring-1 ring-white/20">
              <h3 className="text-lg font-black text-white">What we would do next</h3>
              <ul className="mt-5 list-disc space-y-4 pl-5 text-[0.98rem] leading-relaxed text-white/85 marker:text-white/50">
                <li>Give the fast-growing suburbs like Grimes, Bondurant and Norwalk the same depth as Ankeny and Waukee.</li>
                <li>Add short neighborhood video tours to the top city pages.</li>
                <li>Ask every closed client for a Google review that names the town they bought in.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 sm:gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className={`${h2} lg:sticky lg:top-28 lg:self-start`}>Real estate SEO questions brokers ask us</h2>
          <div className="divide-y divide-vare-purple/10 dark:divide-white/10 border-y border-vare-purple/10 dark:border-white/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5 sm:py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 sm:gap-6 text-[1.05rem] sm:text-lg font-bold text-black dark:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vare-purple [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-vare-purple/30 text-vare-purple dark:text-vare-purple-light transition group-open:rotate-45">+</span>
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
            <Link href="/portfolio/josie-owusu-realty-seo" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">SEO · Real Estate</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Josie Owusu Realty</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">Real estate SEO for a buyer’s agent in Gwinnett County, Georgia: from a thin brochure site to a 250-page search roadmap.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" aria-hidden />
              </span>
            </Link>
            <Link href="/portfolio/wapsie-realty-real-estate-seo" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">SEO · Real Estate</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Wapsie Realty</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">Small-town real estate SEO for a broker-owned office in Independence, Iowa: on-page rewrites, eight posts a month and 500 backlinks.</p>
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
                <span className="text-vare-purple">Start Ranking</span>
              </span>
              <h2 className="text-[1.75rem] sm:text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Get a search plan for{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">your brokerage</span>
              </h2>
              <p className="text-black dark:text-white max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                We’ll review your city pages, IDX setup and Google Business Profile, then show you where the quickest ranking gains are.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-8 sm:px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Book a Free SEO Audit
                </Link>
                <Link href="/services/search-engine-optimization" className="inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white font-bold text-sm hover:border-vare-purple hover:text-vare-purple transition-colors">
                  See Our SEO Services <ArrowUpRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
