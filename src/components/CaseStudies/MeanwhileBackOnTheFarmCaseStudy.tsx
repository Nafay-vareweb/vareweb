'use client';

// Meanwhile Back on the Farm Shopify development case study.
// Rendered inside /portfolio/[slug], which supplies the global header (Navigation),
// the <main> wrapper and the global footer, so this component renders sections only.
// SEO title/description/OG image live in data.ts (item.seo) and are applied by
// src/app/portfolio/[slug]/layout.tsx. No outbound links to the client's site by design.

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';

const SLUG = 'shopify-meanwhile-back-on-the-farm';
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
  'How Vareweb built the Shopify store for Meanwhile Back on the Farm, a Virginia bag maker: store build, 50+ products uploaded, collection pages optimized for SEO and AEO, Core Web Vitals passed and 8 blog posts.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const tag: [string, string][] = [
  ['Client', 'Meanwhile Back on the Farm'],
  ['Made in', 'Lynchburg, Virginia'],
  ['Sells', 'Waxed canvas and leather bags, small goods, apparel'],
  ['Platform', 'Shopify'],
  ['Our work', 'Store build, product upload, collection SEO and AEO, Core Web Vitals, blog'],
];

const pieces = [
  {
    id: 'A',
    name: 'The storefront',
    body: 'We built the store from scratch on Shopify and shaped an Online Store 2.0 theme around the brand: the rooster logo centered over a split menu, a blush announcement bar, and photography given room to lead. Navigation follows how people shop for bags, with Bags, Small Goods, Apparel, Small Batch and a seasonal Holiday Shop.',
    span: 'lg:col-span-7',
  },
  {
    id: 'B',
    name: 'The catalog',
    body: 'We uploaded 50+ products with full descriptions, carry options, photo galleries and pricing, and set up add-on items on the product page so a leather conditioner or bag charm can join the order in one click.',
    span: 'lg:col-span-5',
  },
  {
    id: 'C',
    name: 'Collection pages',
    body: 'Each collection got its own title tag, meta description, H1 and a short intro that says what the bags are made of and where they are made. Plain, quotable sentences are what search engines and AI answer engines lift into results.',
    span: 'lg:col-span-5',
  },
  {
    id: 'D',
    name: 'Page speed',
    body: 'Big lifestyle photos, a holiday hero and several apps are a heavy load for any Shopify store. We tuned images, loading order and app scripts until the store passed all three Core Web Vitals.',
    span: 'lg:col-span-4',
  },
  {
    id: 'E',
    name: 'The journal',
    body: 'We wrote and published 8 posts for The Handcrafted Edit, the brand’s blog, built around travel, style and gift questions that lead back to the bags.',
    span: 'lg:col-span-3',
  },
];

const collections = [
  {
    name: 'Backpacks',
    path: '/collections/backpacks',
    title: 'Backpacks | American Made Backpacks',
    meta: 'Shop leather backpacks and wax canvas backpacks. Meanwhile Back on the Farm sells quality, hand sewn backpack purses and leather backpacks. Handcrafted in Lynchburg, Va.',
    intro:
      'One collection. Two silhouettes. Three ways to carry. From our iconic Original Backpack to the compact Backpack 2.0, every style is handcrafted in Virginia and designed to do more. Available in premium leather and signature waxed canvas.',
  },
  {
    name: 'Tote Bags',
    path: '/collections/totes',
    title: 'Tote Bags | Virginia Made Tote Bags',
    meta: 'Shop leather American made tote bags and wax canvas tote bags. Meanwhile Back on the Farm sells quality, hand sewn bags that are made in the USA.',
    intro: null,
  },
];

const collectionRules = [
  'Title tags pair the product type with a place or origin: American made, Virginia made.',
  'Descriptions name both materials, leather and waxed canvas, because shoppers search for each.',
  'Intros answer what, how and where in three short sentences an assistant can quote whole.',
];

const ledger: [string, string][] = [
  ['Product name', 'Camel Leather Convertible Backpack 2.0'],
  ['Material', 'Full-grain leather, named in the first line of the description'],
  ['Use', 'Three ways to carry: backpack, tote or crossbody'],
  ['Fit', 'Sized for up to a 14-inch laptop'],
  ['Price', '$330.00'],
  ['Add-ons', 'Leather conditioner, tassel bag charm and a striped FARM tote, discounted at checkout'],
  ['Long details', 'Behind a “Read Full Details” link, so the buy box stays short'],
];

const vitals = [
  { short: 'LCP', name: 'Largest Contentful Paint', target: '2.5 s or less' },
  { short: 'INP', name: 'Interaction to Next Paint', target: '200 ms or less' },
  { short: 'CLS', name: 'Cumulative Layout Shift', target: '0.1 or less' },
];

const faqs = [
  {
    q: 'How do you optimize Shopify collection pages for SEO?',
    a: 'Give every collection a unique title tag and meta description built around what people search, such as “leather backpacks” or “tote bags”, then add a short intro above the products that names the materials, the use and where the products are made. Keep product names descriptive, because the product grid is also content Google reads.',
  },
  {
    q: 'What is AEO and how does it apply to an online store?',
    a: 'AEO, answer engine optimization, is making pages easy for AI assistants and answer boxes to quote. For a store that means clear, factual sentences on collection and product pages: what the item is, what it is made of, what it fits and how it is carried. Vague brand copy gets skipped; specific statements get cited.',
  },
  {
    q: 'Can a Shopify store with large lifestyle photos pass Core Web Vitals?',
    a: 'Yes. Serve images at the size they are shown, keep the first image on each page light and loaded first, reserve space for every image so nothing jumps, and stop app scripts from loading on pages that don’t use them. Photography-heavy stores pass when the loading order is managed.',
  },
  {
    q: 'How many products should be uploaded before a Shopify store launches?',
    a: 'Enough to fill every collection in the menu with real choice. For Meanwhile Back on the Farm we uploaded 50+ products so each bag style, small goods category and apparel line had full listings with photos, descriptions and pricing on launch.',
  },
  {
    q: 'Does a blog help a Shopify store rank?',
    a: 'It does when the posts answer questions shoppers already ask, such as which bag fits under an airplane seat or what to give as a gift, and link to the products that solve them. Those posts rank for searches a collection page never could and send readers straight to the catalog.',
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
      headline: 'Shopify ecommerce development for Meanwhile Back on the Farm',
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'en-US',
      articleSection: 'Case Studies',
      keywords: ['Shopify development', 'eCommerce development', 'Shopify store build', 'collection page SEO', 'AEO', 'Core Web Vitals', 'case study'],
      image: [raw('home-desktop'), raw('collection-page'), raw('product-page'), raw('journal-article')],
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL, url: PAGE_URL, isPartOf: { '@id': 'https://vareweb.com/#website' } },
      author: { '@id': 'https://vareweb.com/#organization' },
      publisher: { '@id': 'https://vareweb.com/#organization' },
      about: { '@id': `${PAGE_URL}#client` },
    },
    {
      '@type': 'Organization',
      '@id': `${PAGE_URL}#client`,
      name: 'Meanwhile Back on the Farm',
      description: 'Maker of hand-sewn waxed canvas and leather bags, small goods and apparel.',
      address: { '@type': 'PostalAddress', addressLocality: 'Lynchburg', addressRegion: 'VA', addressCountry: 'US' },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com/' },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://vareweb.com/portfolio' },
        { '@type': 'ListItem', position: 3, name: 'Meanwhile Back on the Farm', item: PAGE_URL },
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

const SADDLE = '#a0662f';
const h2 = 'text-[1.75rem] sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight text-black dark:text-white';
const body = 'text-[1rem] sm:text-[1.05rem] leading-[1.8] text-gray-700 dark:text-gray-300';
const shot = 'overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-30px_rgba(42,20,56,.5)] ring-1 ring-black/5 dark:ring-white/10';

// A cutting mat: fine grid with a heavier line every 5th cell. The base color comes from classes (light/dark).
const matStyle: CSSProperties = {
  backgroundImage:
    'linear-gradient(rgba(149,72,224,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(149,72,224,.2) 1px, transparent 1px), linear-gradient(rgba(149,72,224,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(149,72,224,.08) 1px, transparent 1px)',
  backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px',
};

function Tape({ className }: { className: string }) {
  return <span aria-hidden className={`absolute z-10 h-6 w-20 sm:h-7 sm:w-24 bg-white/70 shadow-sm backdrop-blur-[1px] ${className}`} />;
}

function Stamp() {
  return (
    <svg viewBox="0 0 200 200" className="h-auto w-full max-w-[18rem] sm:max-w-[22rem]" role="img" aria-label="Core Web Vitals passed: 3 of 3 metrics good">
      <defs>
        <path id="mbotf-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="#B98AF0" strokeWidth="2" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="#B98AF0" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="100" cy="100" r="56" fill="#9548E0" />
      <text fill="#e9dcf8" fontSize="13" fontWeight="700" letterSpacing="2" className="font-mono">
        <textPath href="#mbotf-ring" textLength="458" lengthAdjust="spacing">CORE WEB VITALS · PASSED · CORE WEB VITALS · PASSED ·</textPath>
      </text>
      <text x="100" y="98" textAnchor="middle" fill="#fff" fontSize="34" fontWeight="900">3/3</text>
      <text x="100" y="120" textAnchor="middle" fill="#f1e6fd" fontSize="12" fontWeight="600">metrics good</text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function MeanwhileBackOnTheFarmCaseStudy() {
  return (
    <div className="font-sans text-[#1a1028] dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f4ecfb] via-[#faf6fe] to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a] pt-36 pb-4">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-0 -z-10 h-[420px] w-[420px] sm:h-[560px] sm:w-[560px] rounded-full bg-vare-purple/20 dark:bg-vare-purple/10 blur-[140px]" />
        <div aria-hidden className="pointer-events-none absolute -right-40 top-40 -z-10 h-[400px] w-[400px] sm:h-[520px] sm:w-[520px] rounded-full bg-vare-pink/15 dark:bg-vare-pink/[0.08] blur-[140px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8 text-[12px] sm:text-sm text-gray-500 dark:text-gray-400">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link href="/" className="hover:text-vare-purple">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/portfolio" className="hover:text-vare-purple">Portfolio</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-gray-800 dark:text-white">Meanwhile Back on the Farm</li>
            </ol>
          </nav>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-white/60 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple dark:text-vare-purple-light">Case Study · eCommerce</span>
            </span>
            {['Shopify Development', 'Ecommerce SEO', 'Core Web Vitals'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-transparent text-black dark:text-white text-[11px] font-bold">{t}</span>
            ))}
          </div>

          <div className="grid items-end gap-8 sm:gap-10 lg:grid-cols-12">
            <h1 className="text-[2.1rem] font-black leading-[1.04] tracking-[-0.035em] text-black dark:text-white sm:text-6xl lg:col-span-8 lg:text-[4.4rem]">
              Shopify ecommerce development for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Meanwhile Back on the Farm</span>
            </h1>
            <div className="min-w-0 lg:col-span-4 lg:pb-3">
              <p className={`${body} sm:text-lg sm:leading-[1.75]`}>
                Meanwhile Back on the Farm hand sews waxed canvas and leather bags in Lynchburg, Virginia. We built their Shopify store, loaded the catalog, wrote collection pages that search and answer engines can read, got the store through Core Web Vitals and started their blog.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-x-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-7 py-3.5 font-bold text-white shadow-lg shadow-vare-purple/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vare-purple"
                >
                  Start your Shopify build <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
                <Link
                  href="/services/shopify-development"
                  className="inline-flex items-center justify-center font-semibold text-gray-800 dark:text-white underline decoration-gray-300 dark:decoration-white/30 underline-offset-4 hover:decoration-vare-purple"
                >
                  Shopify development services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workbench: screenshots laid on a cutting mat, with the project hang tag */}
      <section aria-label="Store screenshots" className="bg-white dark:bg-[#0a0e1a] px-3 pt-10 sm:px-6 sm:pt-14">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] bg-[#efe5f9] dark:bg-[#150d24] px-4 pb-12 pt-10 sm:px-10 sm:pb-20 lg:px-14 lg:pb-24 lg:pt-16" style={matStyle}>
          {/* ruler ticks */}
          <div aria-hidden className="absolute inset-x-0 top-0 h-3" style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgba(149,72,224,.5) 0 1px, transparent 1px 24px)' }} />
          <div aria-hidden className="absolute inset-y-0 left-0 w-3" style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(149,72,224,.5) 0 1px, transparent 1px 24px)' }} />

          <div className="relative grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Hang tag */}
            <div className="relative order-2 lg:order-1 lg:col-span-4 lg:pt-24">
              <svg aria-hidden viewBox="0 0 120 110" className="absolute -top-2 left-24 hidden h-28 w-32 lg:block">
                <path d="M10 2 C 40 40, 70 50, 60 108" fill="none" stroke={SADDLE} strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <div
                className="relative mx-auto max-w-sm rotate-[-2deg] lg:rotate-[-3deg] rounded-[1.4rem] bg-[#fffdfa] p-6 pt-12 sm:p-7 sm:pt-12 text-[#1a1028] shadow-[0_18px_40px_-18px_rgba(42,20,56,.45)]"
                style={{ outline: `2px dashed ${SADDLE}`, outlineOffset: '-12px' }}
              >
                <span aria-hidden className="absolute left-1/2 top-5 h-4 w-4 -translate-x-1/2 rounded-full bg-[#efe5f9] ring-2 ring-[#a0662f] shadow-[inset_0_1px_2px_rgba(0,0,0,.25)]" />
                <p className="text-center text-xl font-black">Project tag</p>
                <dl className="mt-5 space-y-3.5">
                  {tag.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-3 text-sm">
                      <dt className="font-mono text-gray-500">{k}</dt>
                      <dd className="font-semibold leading-snug">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Prints laid on the mat */}
            <div className="relative order-1 lg:order-2 lg:col-span-8">
              <figure className="relative rotate-[0.6deg] sm:rotate-[1.2deg] bg-white p-1.5 shadow-[0_30px_60px_-28px_rgba(42,20,56,.55)] sm:p-3">
                <Tape className="-top-3 left-6 sm:left-10 -rotate-6" />
                <Tape className="-top-3 right-6 sm:right-10 rotate-6" />
                <img
                  src={img('home-desktop', 1600)}
                  srcSet={srcSet('home-desktop', WIDE)}
                  sizes="(min-width: 1400px) 860px, (min-width: 1024px) 62vw, 100vw"
                  alt="Meanwhile Back on the Farm Shopify homepage with the Holiday Shop and gift collections"
                  width={2160}
                  height={1580}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </figure>
              <figure className="absolute -bottom-10 -right-1 hidden w-[25%] -rotate-[4deg] rounded-[1.6rem] bg-[#1a1028] p-1.5 shadow-[0_30px_50px_-20px_rgba(42,20,56,.7)] sm:block lg:-right-6">
                <img
                  src={img('home-mobile', 520)}
                  srcSet={srcSet('home-mobile', [260, 520, 780])}
                  sizes="(min-width: 1024px) 220px, 25vw"
                  alt="Meanwhile Back on the Farm Shopify homepage on a phone"
                  width={780}
                  height={1688}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full rounded-[1.3rem]"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* The pattern */}
      <section className="bg-white dark:bg-[#0a0e1a] py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className={h2}>Five pieces, cut to fit one store</h2>
            <p className={`mt-5 ${body} sm:text-lg`}>
              A bag is cut from pattern pieces and sewn into one thing. So was this store. Each piece below was a separate stream of work, and each one had to line up with the others.
            </p>
          </div>

          <div className="mt-12 sm:mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {pieces.map((p, i) => (
              <article
                key={p.id}
                className={`relative rounded-[1.2rem] bg-[#faf6fe] dark:bg-white/[0.03] p-7 pt-8 sm:p-8 sm:pt-9 ${p.span} ${i === 0 ? 'sm:col-span-2' : ''}`}
                style={{ outline: `1.5px dashed ${SADDLE}`, outlineOffset: '-10px' }}
              >
                {/* notches */}
                <span aria-hidden className="absolute -left-px top-1/2 h-0 w-0 -translate-y-1/2 border-y-[9px] border-l-[11px] border-y-transparent border-l-white dark:border-l-[#0a0e1a]" />
                <span aria-hidden className="absolute -right-px top-1/2 h-0 w-0 -translate-y-1/2 border-y-[9px] border-r-[11px] border-y-transparent border-r-white dark:border-r-[#0a0e1a]" />
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-black dark:text-white">{p.name}</h3>
                  <span className="shrink-0 font-mono text-sm text-[#a0662f] dark:text-[#d39a62]">Piece {p.id}</span>
                </div>
                <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Collection pages */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className={`${h2} lg:col-span-7`}>Collection pages written for shoppers, search engines and answer engines</h2>
            <p className={`${body} sm:text-lg lg:col-span-5`}>
              Collection pages are where most bag searches land. Shoppers see the photo banner and the grid. Google and AI assistants read the fields set out next to it.
            </p>
          </div>

          <div className="mt-12 sm:mt-14 grid gap-8 lg:grid-cols-12">
            <figure className="lg:col-span-7">
              <div className={shot}>
                <img
                  src={img('collection-page', 1600)}
                  srcSet={srcSet('collection-page', WIDE)}
                  sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
                  alt="Backpacks collection page on the Meanwhile Back on the Farm Shopify store"
                  width={2160}
                  height={1760}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm text-gray-500 dark:text-gray-400">The Backpacks collection: intro copy beside a lifestyle banner, filters, then the product grid.</figcaption>
            </figure>

            <div className="min-w-0 space-y-5 lg:col-span-5">
              {collections.map((c) => (
                <div key={c.name} className="rounded-2xl bg-white dark:bg-white/[0.03] p-5 sm:p-6 ring-1 ring-vare-purple/15 dark:ring-white/10">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="text-xl font-black text-black dark:text-white">{c.name}</h3>
                    <span className="font-mono text-xs text-gray-400">{c.path}</span>
                  </div>
                  <dl className="mt-4 space-y-4 text-sm">
                    <div>
                      <dt className="font-mono text-xs text-vare-purple dark:text-vare-purple-light">title</dt>
                      <dd className="mt-1 text-base font-semibold text-[#1a0dab] dark:text-[#8ab4f8]">{c.title}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-vare-purple dark:text-vare-purple-light">meta description</dt>
                      <dd className="mt-1 leading-relaxed text-gray-700 dark:text-gray-300">{c.meta}</dd>
                    </div>
                    {c.intro && (
                      <div>
                        <dt className="font-mono text-xs text-vare-purple dark:text-vare-purple-light">on-page intro</dt>
                        <dd className="mt-1 border-l-2 border-vare-purple-light pl-3 leading-relaxed text-gray-700 dark:text-gray-300">{c.intro}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              ))}
              <ul className="space-y-3 pt-2 text-gray-700 dark:text-gray-300">
                {collectionRules.map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-vare-purple dark:text-vare-purple-light" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Product listings */}
      <section className="bg-white dark:bg-[#0a0e1a] py-16 sm:py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="min-w-0 lg:col-span-4">
            <p className="text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink sm:text-8xl">50+</p>
            <h2 className="mt-3 text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-black dark:text-white">products uploaded, each one complete</h2>
            <p className={`mt-5 ${body}`}>
              A handmade bag sells on details: the leather, the size, the way it carries. Every listing we uploaded follows the same standard, shown here on the Camel Leather Convertible Backpack 2.0.
            </p>
            <dl className="mt-8 divide-y divide-gray-200 dark:divide-white/10 border-y border-gray-200 dark:border-white/10">
              {ledger.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] sm:grid-cols-[7.5rem_1fr] gap-4 py-3 text-sm">
                  <dt className="font-mono text-gray-500 dark:text-gray-400">{k}</dt>
                  <dd className="font-medium leading-snug text-black dark:text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="lg:col-span-8">
            <div className={shot}>
              <img
                src={img('product-page', 1600)}
                srcSet={srcSet('product-page', WIDE)}
                sizes="(min-width: 1280px) 820px, (min-width: 1024px) 64vw, 100vw"
                alt="Camel Leather Convertible Backpack 2.0 product page on the Meanwhile Back on the Farm Shopify store"
                width={2160}
                height={1800}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-sm text-gray-500 dark:text-gray-400">Product page with the add-on block above Add to Cart.</figcaption>
          </figure>
        </div>
      </section>

      {/* Core Web Vitals */}
      <section className="bg-[#22102f] dark:bg-[#0a0612] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-8 lg:py-28">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight text-white">Heavy on photography, light on load time</h2>
            <p className="mt-5 max-w-2xl text-[1rem] sm:text-lg leading-relaxed text-white/75">
              The store opens on full-bleed lifestyle photos and runs apps for email, rewards and add-ons. It still passes all three Core Web Vitals, the measures Google uses to judge real-world page experience.
            </p>
            <ul className="mt-10 sm:mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-3">
              {vitals.map((v) => (
                <li key={v.short} className="bg-[#22102f] dark:bg-[#0a0612] p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-sm text-vare-purple-light">{v.short}</p>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">Good</span>
                  </div>
                  <p className="mt-2 font-bold">{v.name}</p>
                  <p className="mt-3 text-sm text-white/60">Good at {v.target}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-white/60">
              The work: images served at display size, the first photo on each page loaded first, space reserved for every image, and app scripts kept off pages that don’t use them.
            </p>
          </div>
          <div className="flex justify-center lg:col-span-5">
            <Stamp />
          </div>
        </div>
      </section>

      {/* Journal */}
      <section className="bg-white dark:bg-[#0a0e1a] py-16 sm:py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <figure className="lg:col-span-7">
            <div className={shot}>
              <img
                src={img('journal-article', 1600)}
                srcSet={srcSet('journal-article', [640, 1080, 1600, 1752])}
                sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
                alt="A travel bag guide on The Handcrafted Edit, the Meanwhile Back on the Farm blog"
                width={1752}
                height={1100}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </div>
          </figure>
          <div className="min-w-0 lg:col-span-5">
            <h2 className="text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-black dark:text-white">8 blog posts that start with a question and end at a bag</h2>
            <p className={`mt-5 ${body}`}>
              The Handcrafted Edit is the store’s journal. We wrote posts around things shoppers ask before they buy: which bags work as airline carry-ons, what a hands-free bag looks like for travel, and what to give as a gift. Each post links to the collections and products that answer the question.
            </p>
            <p className={`mt-4 ${body}`}>
              Posts rank for searches no collection page would, and bring readers to the catalog already knowing what they want.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className={`${h2} max-w-2xl`}>Questions about Shopify builds and store SEO</h2>
          <dl className="mt-10 sm:mt-12 divide-y divide-vare-purple/15 dark:divide-white/10 border-y border-vare-purple/15 dark:border-white/10">
            {faqs.map((f) => (
              <div key={f.q} className="grid gap-3 py-7 sm:py-8 lg:grid-cols-12 lg:gap-10">
                <dt className="text-[1.05rem] sm:text-lg font-bold leading-snug text-black dark:text-white lg:col-span-5">{f.q}</dt>
                <dd className="leading-[1.8] text-gray-700 dark:text-gray-300 lg:col-span-7">{f.a}</dd>
              </div>
            ))}
          </dl>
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
            <Link href="/portfolio/shopify-red-falcon-ranch" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">eCommerce · Shopify</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Red Falcon Ranch</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">A Shopify store for an Idaho family ranch, with a 369-variant catalog and Core Web Vitals passed.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" aria-hidden />
              </span>
            </Link>
            <Link href="/portfolio/woocommerce-honey-lane-farms" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">eCommerce · WooCommerce</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Honey Lane Farms</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">A WooCommerce store for a Kentucky goat milk soap farm, passing Core Web Vitals on shared hosting.</p>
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
                <span className="text-vare-purple">Start Selling</span>
              </span>
              <h2 className="text-[1.75rem] sm:text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Selling something made by hand?{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Let’s build the store for it.</span>
              </h2>
              <p className="text-black dark:text-white max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Store build, product upload, collection SEO and page speed, from the team that built Meanwhile Back on the Farm.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-8 sm:px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Book a Free Strategy Call
                </Link>
                <Link href="/services/shopify-development" className="inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white font-bold text-sm hover:border-vare-purple hover:text-vare-purple transition-colors">
                  See Our Shopify Services <ArrowUpRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
              <a href="tel:+14694666031" className="mt-6 inline-block text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-vare-purple">
                Or call +1 (469) 466-6031
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
