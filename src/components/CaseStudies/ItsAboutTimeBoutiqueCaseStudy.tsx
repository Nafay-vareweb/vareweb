'use client';

// It's About Time Boutique WooCommerce development case study.
// Rendered inside /portfolio/[slug], which supplies the global header (Navigation),
// the <main> wrapper and the global footer, so this component renders sections only.
// SEO title/description/OG image live in data.ts (item.seo) and are applied by
// src/app/portfolio/[slug]/layout.tsx. No outbound links to the client's site by design.

import Link from 'next/link';
import { ArrowUpRight, Check, ChevronDown, Phone } from 'lucide-react';

const SLUG = 'woocommerce-its-about-time-boutique';
const PAGE_URL = `https://vareweb.com/portfolio/${SLUG}`;
const PUBLISHED = '2026-12-03';
const CLD = 'https://res.cloudinary.com/np6wf7ks/image/upload';
const FOLDER = `vareweb/portfolio/${SLUG}`;

/** Cloudinary URL for a screenshot, optionally resized to `w` pixels wide. */
const img = (name: string, w?: number) => `${CLD}/f_auto,q_auto${w ? `,c_limit,w_${w}` : ''}/${FOLDER}/${name}.webp`;
const srcSet = (name: string, widths: number[]) => widths.map((w) => `${img(name, w)} ${w}w`).join(', ');
const raw = (name: string) => `${CLD}/${FOLDER}/${name}.webp`;
const WIDE = [640, 1080, 1600, 2160];

const DESCRIPTION =
  'How Vareweb built the WooCommerce store for It’s About Time Boutique in Cartersville, GA: 40+ products, category SEO, Yoast, meta tags, alt text, WebP, caching, GTM and lead tracking, 8 blog posts and Core Web Vitals passed.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const heroStats: [string, string][] = [
  ['40+', 'Products uploaded'],
  ['8', 'Blog posts published'],
  ['3/3', 'Core Web Vitals passed'],
];

const glance: [string, string][] = [
  ['Client', 'It’s About Time Boutique'],
  ['Location', 'Historic Downtown Cartersville, GA'],
  ['Sells', 'Watches, jewelry, clocks and gifts'],
  ['Platform', 'WordPress + WooCommerce'],
];

// Twelve deliverables, one for each hour on the dial.
const hours = [
  { short: 'Store build', title: 'Store built from scratch', line: 'A WooCommerce storefront designed around the boutique’s look.' },
  { short: '40+ products', title: '40+ products uploaded', line: 'Watches, jewelry and gifts with copy, prices and photos.' },
  { short: 'Categories', title: 'Category pages optimized', line: 'Brand and product-type pages with intro copy for search.' },
  { short: 'Meta tags', title: 'Meta titles and descriptions', line: 'Unique on every page, written around real searches.' },
  { short: 'Yoast SEO', title: 'Yoast SEO configured', line: 'Sitemaps, schema, breadcrumbs and indexing rules.' },
  { short: 'Alt text', title: 'Alt text updated', line: 'Descriptive alt text on product and page images.' },
  { short: 'WebP', title: 'Images converted to WebP', line: 'Heavy JPG and PNG photos compressed and resized.' },
  { short: 'Caching', title: 'Caching plugins added', line: 'Page, browser and asset caching for faster loads.' },
  { short: 'Blog', title: '8 blog posts in a topic cluster', line: 'Each post links on to the category it supports.' },
  { short: 'GTM', title: 'Google Tag Manager setup', line: 'All tracking managed in one container.' },
  { short: 'Leads', title: 'Lead and conversion tracking', line: 'Calls, forms and store events sent to GA4.' },
  { short: 'Vitals', title: 'Core Web Vitals passed', line: 'LCP, INP and CLS all in the good range.' },
];

const events = [
  { name: 'phone_click', when: 'A visitor taps the store’s phone number', why: 'Most boutique sales start with a call.' },
  { name: 'generate_lead', when: 'The contact form is submitted', why: 'Counts enquiries for repairs, registry and special orders.' },
  { name: 'view_item', when: 'A product page is viewed', why: 'Shows which brands and pieces draw interest.' },
  { name: 'add_to_cart', when: 'A product is added to the cart', why: 'Measures buying intent by product.' },
  { name: 'begin_checkout', when: 'Checkout is started', why: 'Finds where shoppers drop off.' },
  { name: 'purchase', when: 'An order is completed', why: 'Ties revenue back to the channel that brought it.' },
];

const checklist = [
  {
    group: 'On-page SEO',
    items: ['Yoast SEO installed and configured', 'Unique meta title and description on every page', 'Category intros for each brand and product type', 'Descriptive alt text on product images', 'Clean headings and internal links'],
  },
  {
    group: 'Speed',
    items: ['Product photos converted to WebP', 'Images resized to their display size', 'Page and browser caching', 'Minified CSS and JavaScript', 'Core Web Vitals passed on all three'],
  },
];

const faqs = [
  {
    q: 'Why track phone calls on an ecommerce site?',
    a: 'For a local boutique, many customers browse online and then call or visit. Tracking taps on the phone number shows how much of that offline business the website is creating, which plain sales reports miss.',
  },
  {
    q: 'What does Google Tag Manager add to a WooCommerce store?',
    a: 'Tag Manager holds every tracking tag in one place, so GA4 events like add to cart, checkout, purchase, phone clicks and form leads can be added or changed without editing theme code.',
  },
  {
    q: 'How should a jewelry and watch store structure its category pages?',
    a: 'Give shoppers two ways in: by product type, such as watches or jewelry, and by brand, such as Luminox or Brighton. Each category page needs its own title, description and a short intro, so it can rank for searches like “Luminox watches near me”.',
  },
  {
    q: 'Does converting images to WebP really help page speed?',
    a: 'Yes. Product photos are usually the heaviest part of a store page. WebP files are much smaller at the same quality, which is one of the quickest ways to improve Largest Contentful Paint on phones.',
  },
];

const related = [
  { name: 'Honey Bee Soap Co', line: 'WooCommerce store for handmade soap and candles', href: '/portfolio/woocommerce-honey-bee-soap-co' },
  { name: 'Honey Lane Farms', line: 'WooCommerce store for a handmade soap brand', href: '/portfolio/woocommerce-honey-lane-farms' },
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
      headline: 'It’s About Time Boutique: a WooCommerce store that keeps perfect time',
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'en-US',
      articleSection: 'Case Studies',
      keywords: ['WooCommerce development', 'eCommerce development', 'WordPress', 'Yoast SEO', 'Google Tag Manager', 'GA4 conversion tracking', 'technical SEO', 'WebP images', 'Core Web Vitals', 'case study'],
      image: [raw('home-desktop'), raw('luminox-category'), raw('home-mobile')],
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL, url: PAGE_URL, isPartOf: { '@id': 'https://vareweb.com/#website' } },
      author: { '@id': 'https://vareweb.com/#organization' },
      publisher: { '@id': 'https://vareweb.com/#organization' },
      about: { '@id': `${PAGE_URL}#client` },
    },
    {
      '@type': 'Organization',
      '@id': `${PAGE_URL}#client`,
      name: 'It’s About Time Boutique',
      description: 'Watch, jewelry, clock and gift boutique in Historic Downtown Cartersville, Georgia, selling online through a WooCommerce store.',
      address: { '@type': 'PostalAddress', addressLocality: 'Cartersville', addressRegion: 'GA', addressCountry: 'US' },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com/' },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://vareweb.com/portfolio' },
        { '@type': 'ListItem', position: 3, name: 'It’s About Time Boutique', item: PAGE_URL },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

const GRAD = 'bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light';
const h2 = 'text-[1.75rem] sm:text-4xl font-black tracking-tight leading-tight text-black dark:text-white';
const frame = 'overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#0d1225] shadow-xl';

function BrowserBar({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-gray-200 dark:border-white/10 px-4 py-3">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      {label && <span className="ml-3 hidden truncate text-xs font-semibold text-gray-600 dark:text-gray-300 sm:inline">{label}</span>}
    </div>
  );
}

// A watch dial: twelve deliverables at the hours, hands set to ten past ten.
// Small dials show the hour numbers only; the list beside the dial carries the detail.
function Dial() {
  const ticks = Array.from({ length: 60 }, (_, i) => i);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div className={`absolute inset-0 rounded-full ${GRAD} p-[3px] shadow-[0_30px_80px_-30px_rgba(99,53,133,.55)]`}>
        <div className="h-full w-full rounded-full bg-white dark:bg-[#0d1225]" />
      </div>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full text-black dark:text-white" aria-hidden>
        {ticks.map((i) => {
          const major = i % 5 === 0;
          return (
            <line
              key={i}
              x1="100"
              y1={major ? 9 : 10}
              x2="100"
              y2={major ? 17 : 13}
              stroke={major ? '#a46cd0' : '#9ca3af'}
              strokeOpacity={major ? 1 : 0.5}
              strokeWidth={major ? 1.6 : 0.6}
              transform={`rotate(${i * 6} 100 100)`}
            />
          );
        })}
        {/* hands at 10:10 */}
        <line x1="100" y1="100" x2="100" y2="52" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" transform="rotate(-55 100 100)" />
        <line x1="100" y1="100" x2="100" y2="34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" transform="rotate(60 100 100)" />
        <circle cx="100" cy="100" r="4" fill="#EC008C" />
      </svg>
      {hours.map((h, i) => {
        const n = i + 1;
        const a = ((n * 30 - 90) * Math.PI) / 180;
        const r = 34;
        return (
          <span
            key={h.short}
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-gray-200 dark:border-white/15 bg-white dark:bg-[#151a33] px-2 py-0.5 text-[11px] font-bold text-black dark:text-white shadow-sm sm:px-2.5 sm:py-1"
            // Rounded so server and browser produce identical strings (float tails can differ and break hydration).
            style={{ left: `${(50 + r * Math.cos(a)).toFixed(2)}%`, top: `${(50 + r * Math.sin(a)).toFixed(2)}%` }}
          >
            <span className="font-mono text-vare-pink">{n}</span>
            <span className="ml-1 hidden sm:max-lg:inline min-[1400px]:inline">{h.short}</span>
          </span>
        );
      })}
      <div className="absolute inset-x-0 top-[60%] text-center">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 sm:text-[11px]">12 deliverables</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function ItsAboutTimeBoutiqueCaseStudy() {
  return (
    <div className="font-sans text-[#1a1028] dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pb-24 lg:pb-32 lg:pt-40">
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]" />
        <div aria-hidden className="absolute left-[10%] top-1/4 h-[360px] w-[360px] sm:h-[600px] sm:w-[600px] rounded-full bg-vare-purple/[0.06] dark:bg-vare-purple/10 blur-[150px]" />
        <div aria-hidden className="absolute -right-20 top-10 h-[300px] w-[300px] sm:h-[420px] sm:w-[420px] rounded-full bg-vare-pink/[0.05] dark:bg-vare-pink/[0.08] blur-[140px]" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <div className="min-w-0">
              <nav aria-label="Breadcrumb" className="mb-4 text-[13px] text-black dark:text-gray-300">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link href="/" className="transition-colors hover:text-vare-purple">Home</Link></li>
                  <li aria-hidden>/</li>
                  <li><Link href="/portfolio" className="transition-colors hover:text-vare-purple">Portfolio</Link></li>
                  <li aria-hidden>/</li>
                  <li aria-current="page">It’s About Time Boutique</li>
                </ol>
              </nav>
              <div className="mb-8">
                <span className="inline-flex flex-wrap items-center gap-2 rounded-full border border-gray-200 dark:border-white/10 px-4 sm:px-5 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-vare-purple motion-reduce:animate-none" />
                  <span>WooCommerce Case Study</span>
                  <span className="mx-1 text-black/20 dark:text-white/20">·</span>
                  <span>Cartersville, GA</span>
                </span>
              </div>
              <h1 className="mb-8 text-[clamp(2rem,4vw,3rem)] font-black leading-[1.08] text-black dark:text-white">
                It’s About Time Boutique: A WooCommerce Store That{' '}
                <span className={`${GRAD} bg-clip-text text-transparent`}>Keeps Perfect Time</span>
              </h1>
              <p className="mb-10 max-w-[540px] text-base sm:text-lg leading-[1.75] text-black dark:text-gray-300">
                A watch, jewelry and gift boutique in Historic Downtown Cartersville, Georgia. We built the WooCommerce store from scratch, uploaded 40+ products, handled the technical SEO and speed work, and set up Google Tag Manager to track every lead.
              </p>
              <div className="mb-14 flex flex-col sm:flex-row flex-wrap gap-4">
                <Link href="/contact" className={`rounded-full ${GRAD} px-8 py-4 text-center text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)]`}>
                  Start Your Store
                </Link>
                <Link href="/services/woocommerce-development" className="rounded-full bg-gradient-to-r from-vare-purple to-vare-pink px-8 py-4 text-center text-sm font-bold text-white transition-all duration-300 hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30">
                  WooCommerce Development Services
                </Link>
              </div>
              <dl className="flex flex-wrap items-end gap-8 sm:gap-12">
                {heroStats.map(([big, small]) => (
                  <div key={small} className="flex flex-col-reverse">
                    <dt className="mt-1.5 text-xs text-black dark:text-gray-300">{small}</dt>
                    <dd className="bg-gradient-to-r from-vare-purple to-vare-purple-light bg-clip-text text-[1.4rem] font-black leading-none text-transparent md:text-[2rem]">{big}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative min-w-0 pb-10 sm:pl-8 lg:pb-0 lg:pl-0">
              <div className={frame}>
                <BrowserBar label="It’s About Time Boutique · WooCommerce" />
                <img
                  src={img('home-desktop', 1080)}
                  srcSet={srcSet('home-desktop', WIDE)}
                  sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 100vw"
                  alt="It’s About Time Boutique WooCommerce homepage"
                  width={2160}
                  height={1950}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
              <figure className="absolute -bottom-8 -right-3 hidden w-[24%] rounded-[1.6rem] bg-black p-1.5 shadow-2xl sm:block lg:-right-8">
                <img
                  src={img('home-mobile', 400)}
                  srcSet={srcSet('home-mobile', [200, 400, 780])}
                  sizes="180px"
                  alt="It’s About Time Boutique store on a phone"
                  width={780}
                  height={1688}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full rounded-[1.3rem]"
                />
              </figure>
              <div className="absolute -left-2 top-16 hidden w-56 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0d1225] p-4 shadow-xl sm:block lg:-left-10">
                <p className="flex items-center gap-2 text-xs font-bold text-black dark:text-white">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" /> GTM tracking live
                </p>
                <ul className="mt-3 space-y-1.5 font-mono text-[11px] text-gray-600 dark:text-gray-300">
                  {['phone_click', 'generate_lead', 'purchase'].map((e) => (
                    <li key={e} className="flex justify-between">
                      <span>{e}</span>
                      <Check aria-hidden className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* At a glance */}
      <section className="bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-gray-200 dark:bg-white/10 ring-1 ring-gray-200 dark:ring-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {glance.map(([k, v]) => (
              <div key={k} className="bg-white dark:bg-[#0d1225] p-5 sm:p-6">
                <dt className="text-xs font-bold uppercase tracking-[0.15em] text-gray-500 dark:text-gray-400">{k}</dt>
                <dd className="mt-2 font-bold leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Dial */}
      <section className="bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={h2}>
              Twelve deliverables,{' '}
              <span className={`${GRAD} bg-clip-text text-transparent`}>one for every hour</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-700 dark:text-gray-300">From the first product upload to the last tracking tag, here is everything we delivered.</p>
          </div>
          <div className="mt-14 grid items-center gap-14 lg:mt-16 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <Dial />
            </div>
            <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-7">
              {hours.map((h, i) => (
                <li key={h.title} className="flex gap-4">
                  <span className="w-7 shrink-0 pt-0.5 text-right font-mono text-sm font-bold text-vare-pink">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-black leading-snug text-black dark:text-white">{h.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{h.line}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Tracking */}
      <section className="bg-[#0f0a18] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-white lg:col-span-6">
              Custom tracking with{' '}
              <span className="bg-gradient-to-r from-[#c9a7f5] via-vare-pink to-[#c9a7f5] bg-clip-text text-transparent">Google Tag Manager</span>
            </h2>
            <p className="text-base sm:text-lg text-white/70 lg:col-span-6">
              A boutique sells in the store and on the phone as much as online. We set up GTM and GA4 to record every action that leads to a sale, so the owner can see what the website actually brings in.
            </p>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 sm:mt-12">
            <div className="hidden grid-cols-12 gap-6 border-b border-white/10 bg-white/[0.03] px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white/50 md:grid">
              <span className="col-span-3">Event</span>
              <span className="col-span-5">Fires when</span>
              <span className="col-span-4">Why it matters</span>
            </div>
            {events.map((e) => (
              <div key={e.name} className="grid gap-1 border-b border-white/10 px-5 py-5 last:border-b-0 sm:px-6 md:grid-cols-12 md:gap-6 md:px-8">
                <code className="break-all font-mono text-sm font-bold text-vare-purple-light md:col-span-3">{e.name}</code>
                <p className="text-white/90 md:col-span-5">{e.when}</p>
                <p className="text-sm text-white/55 md:col-span-4">{e.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO + category */}
      <section className="bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            <div className="min-w-0 lg:col-span-6">
              <h2 className={h2}>Category pages built to rank by brand</h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                Shoppers search for watch and jewelry brands by name. Every brand and product type got its own category page with a unique title, meta description and a short intro, like the Luminox page shown here.
              </p>
              <blockquote className="mt-8 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] p-6">
                <p className="text-sm text-gray-500 dark:text-gray-400">Category intro, Luminox</p>
                <p className="mt-2 leading-relaxed text-gray-900 dark:text-gray-100">
                  “Luminox was born in 1989 (Lumi is Latin for light while Nox is Latin for night), driven by a commitment to offer cutting-edge luminescence and readability in its line of high-performance sports watches.”
                </p>
              </blockquote>
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                {checklist.map((c) => (
                  <div key={c.group}>
                    <h3 className="text-lg font-black text-black dark:text-white">{c.group}</h3>
                    <ul className="mt-4 space-y-2.5">
                      {c.items.map((t) => (
                        <li key={t} className="flex gap-2.5 text-gray-700 dark:text-gray-300">
                          <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-vare-pink" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <figure className="min-w-0 lg:col-span-6">
              <div className={frame}>
                <BrowserBar label="Luminox" />
                <img
                  src={img('luminox-category', 1080)}
                  srcSet={srcSet('luminox-category', WIDE)}
                  sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 100vw"
                  alt="Luminox watches category page on the It’s About Time Boutique WooCommerce store"
                  width={2160}
                  height={1780}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                <strong className="text-gray-900 dark:text-white">Luminox category.</strong> Brand intro, product grid with prices and the shop sidebar.
              </figcaption>
            </figure>
          </div>

          <div className={`mt-16 rounded-[2rem] ${GRAD} p-[2px] sm:mt-20`}>
            <div className="flex flex-col gap-4 rounded-[calc(2rem-2px)] bg-white dark:bg-[#0d1225] p-7 sm:flex-row sm:items-center sm:gap-6 sm:p-10">
              <p className={`${GRAD} shrink-0 bg-clip-text text-6xl font-black text-transparent`}>8</p>
              <div>
                <h3 className="text-xl font-black text-black dark:text-white">Blog posts in one topic cluster</h3>
                <p className="mt-2 max-w-3xl leading-relaxed text-gray-700 dark:text-gray-300">
                  We planned and published 8 posts around watches, jewelry and gift-giving. Each one answers a question shoppers ask before they buy and links on to the brand or category page that answers it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto max-w-3xl px-5 pb-16 sm:px-8 sm:pb-20 lg:pb-24">
          <h2 className={h2}>Questions</h2>
          <div className="mt-8 divide-y divide-gray-200 dark:divide-white/10 border-y border-gray-200 dark:border-white/10">
            {faqs.map((f, i) => (
              <details key={f.q} className="group py-5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base sm:text-lg font-bold text-black dark:text-white [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-vare-purple transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 leading-relaxed text-gray-700 dark:text-gray-300">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white dark:bg-[#0a0e1a] px-3 sm:px-5">
        <div className={`mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 rounded-[2rem] sm:rounded-[2.5rem] ${GRAD} px-6 py-12 sm:py-14 text-white sm:px-12 lg:flex-row lg:items-center lg:px-16`}>
          <div>
            <h2 className="text-[1.75rem] sm:text-4xl font-black tracking-tight text-white">It’s about time for your store too.</h2>
            <p className="mt-3 max-w-xl text-base sm:text-lg text-white/85">Build, SEO, speed and tracking, handled by one team.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-vare-purple transition hover:bg-[#f4ecfb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Start your project <ArrowUpRight aria-hidden className="h-4 w-4" />
            </Link>
            <a href="tel:+14694666031" className="inline-flex items-center gap-2 font-semibold text-white/90 hover:text-white">
              <Phone aria-hidden className="h-4 w-4" /> +1 (469) 466-6031
            </a>
          </div>
        </div>
      </section>

      {/* Related (the global footer follows) */}
      <section className="bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pb-24">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-2xl font-black tracking-tight text-black dark:text-white">More store builds</h2>
            <Link href="/services/woocommerce-development" className="font-semibold text-vare-purple dark:text-vare-purple-light hover:underline">WooCommerce development service</Link>
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="group flex items-center justify-between gap-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.02] p-6 transition hover:border-vare-purple">
                  <span>
                    <span className="block text-lg font-bold text-black dark:text-white">{r.name}</span>
                    <span className="mt-1 block text-sm text-gray-600 dark:text-gray-400">{r.line}</span>
                  </span>
                  <ArrowUpRight aria-hidden className="h-5 w-5 shrink-0 text-gray-400 transition group-hover:text-vare-purple" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
