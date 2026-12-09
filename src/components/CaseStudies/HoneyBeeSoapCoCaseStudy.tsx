'use client';

// Honey Bee Soap Co WooCommerce development case study.
// Rendered inside /portfolio/[slug], which supplies the global header (Navigation),
// the <main> wrapper and the global footer, so this component renders sections only.
// SEO title/description/OG image live in data.ts (item.seo) and are applied by
// src/app/portfolio/[slug]/layout.tsx. No outbound links to the client's site by design.

import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  DatabaseZap,
  FileText,
  Gauge,
  ImageDown,
  LayoutGrid,
  PackagePlus,
  Phone,
  ScanText,
  Search,
  Store,
  Tags,
} from 'lucide-react';

const SLUG = 'woocommerce-honey-bee-soap-co';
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
  'How Vareweb built the WooCommerce store for Honey Bee Soap Co: 40+ products uploaded, category pages and meta tags optimized, Rank Math, alt text, WebP images, caching, an 8-post topic cluster and Core Web Vitals passed.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const heroStats: [string, string][] = [
  ['40+', 'Products uploaded'],
  ['8', 'Blog posts published'],
  ['3/3', 'Core Web Vitals passed'],
];

const glance: [string, string][] = [
  ['Client', 'Honey Bee Soap Co'],
  ['Sells', 'Handmade soap and soy candles'],
  ['Platform', 'WordPress + WooCommerce'],
  ['Scope', 'Build, catalog, SEO, speed, content'],
];

// Ten cells of the honeycomb: everything that shipped.
const cells = [
  { icon: Store, title: 'Store build', line: 'WooCommerce designed from scratch' },
  { icon: PackagePlus, title: '40+ products', line: 'Uploaded with copy, prices and photos' },
  { icon: LayoutGrid, title: 'Category pages', line: 'Optimized for search' },
  { icon: Tags, title: 'Meta tags', line: 'Unique titles and descriptions' },
  { icon: Search, title: 'Rank Math', line: 'Schema, sitemaps, redirects' },
  { icon: ScanText, title: 'Alt text', line: 'Descriptive on every image' },
  { icon: ImageDown, title: 'WebP images', line: 'Heavy JPG and PNG converted' },
  { icon: DatabaseZap, title: 'Caching', line: 'Page and browser caching' },
  { icon: FileText, title: 'Topic cluster', line: '8 blog posts, linked to products' },
  { icon: Gauge, title: 'Core Web Vitals', line: 'Passed on all three' },
];

const underTheHood = [
  { area: 'SEO plugin', did: 'Installed and configured Rank Math: XML sitemaps, Product and Organization schema, breadcrumbs and redirects.', why: 'Gives Google and AI assistants structured facts about every product.' },
  { area: 'Meta titles and descriptions', did: 'Wrote a unique title and description for the homepage, every category and every product.', why: 'Controls how each page shows in search and stops pages competing with each other.' },
  { area: 'Category pages', did: 'Added intro copy, clean headings and internal links to the soap and candle categories.', why: 'Category pages rank for broad searches like “handmade soap bars”.' },
  { area: 'Image alt text', did: 'Replaced file names and blanks with short, descriptive alt text on product and page images.', why: 'Helps image search and screen readers, and adds context for Google.' },
  { area: 'Image format', did: 'Converted heavy JPG and PNG product photos to WebP and resized them to display size.', why: 'Smaller files are the biggest single win for mobile load time.' },
  { area: 'Caching', did: 'Set up caching plugins for page caching, browser caching and minified CSS and JavaScript.', why: 'Pages are served ready-made instead of rebuilt on every visit.' },
];

const cluster: [string, string][] = [
  ['Pillar post', 'The main guide on handmade soap and candles'],
  ['Supporting posts', 'Each covering one shopper question in depth'],
  ['Category and product pages', 'Where every post sends its readers'],
];

const faqs = [
  {
    q: 'Is WooCommerce good for a small handmade soap business?',
    a: 'Yes. WooCommerce runs on WordPress, so the store, blog and SEO tools live in one place with no monthly platform fee. It suits small catalogs that need strong content and search visibility, as long as hosting, caching and images are handled properly.',
  },
  {
    q: 'What does Rank Math do on a WooCommerce store?',
    a: 'Rank Math manages meta titles and descriptions, generates XML sitemaps, adds Product and Organization schema, handles redirects and adds breadcrumbs. It turns the SEO basics into settings instead of code.',
  },
  {
    q: 'Why convert product images to WebP?',
    a: 'WebP files are usually far smaller than JPG or PNG at the same visual quality. On a store where product photos are most of the page weight, that cuts load time on phones and helps pass Largest Contentful Paint.',
  },
  {
    q: 'How do blog posts help a WooCommerce store rank?',
    a: 'When posts are planned as a topic cluster around one subject and each links to the relevant category or product, they rank for questions shoppers ask before buying and pass that traffic to pages that sell.',
  },
];

const related = [
  { name: 'Honey Lane Farms', line: 'WooCommerce store for a handmade soap brand', href: '/portfolio/woocommerce-honey-lane-farms' },
  { name: 'Soaps by a Chemist', line: 'Shopify store for a San Diego soap maker', href: '/portfolio/shopify-soaps-by-a-chemist' },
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
      headline: 'Honey Bee Soap Co: a WooCommerce store with all the buzz',
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'en-US',
      articleSection: 'Case Studies',
      keywords: ['WooCommerce development', 'eCommerce development', 'WordPress', 'Rank Math', 'technical SEO', 'WebP images', 'topic cluster', 'Core Web Vitals', 'case study'],
      image: [raw('home-desktop'), raw('candles-page'), raw('product-grid'), raw('home-mobile')],
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL, url: PAGE_URL, isPartOf: { '@id': 'https://vareweb.com/#website' } },
      author: { '@id': 'https://vareweb.com/#organization' },
      publisher: { '@id': 'https://vareweb.com/#organization' },
      about: { '@id': `${PAGE_URL}#client` },
    },
    {
      '@type': 'Organization',
      '@id': `${PAGE_URL}#client`,
      name: 'Honey Bee Soap Co',
      description: 'Maker of handmade soap and soy candles, selling online through a WooCommerce store.',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com/' },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://vareweb.com/portfolio' },
        { '@type': 'ListItem', position: 3, name: 'Honey Bee Soap Co', item: PAGE_URL },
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

const h2 = 'text-[1.75rem] sm:text-4xl font-black tracking-tight leading-tight text-black dark:text-white';
const HEX = 'polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)';

function Hex({ icon: Icon, title, line }: { icon: typeof Store; title: string; line: string }) {
  return (
    <div className="relative aspect-[1/0.866] w-full bg-gradient-to-br from-vare-purple via-vare-pink to-vare-purple-light p-[2px]" style={{ clipPath: HEX }}>
      <div className="flex h-full w-full flex-col items-center justify-center bg-white dark:bg-[#0d1225] px-[18%] text-center" style={{ clipPath: HEX }}>
        <Icon aria-hidden className="h-6 w-6 text-vare-pink" />
        <h3 className="mt-2 text-[15px] font-black leading-tight text-black dark:text-white">{title}</h3>
        <p className="mt-1 text-[12px] leading-snug text-gray-600 dark:text-gray-300">{line}</p>
      </div>
    </div>
  );
}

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

const frame = 'overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#0d1225] shadow-xl';

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function HoneyBeeSoapCoCaseStudy() {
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
                  <li aria-current="page">Honey Bee Soap Co</li>
                </ol>
              </nav>
              <div className="mb-8">
                <span className="inline-flex flex-wrap items-center gap-2 rounded-full border border-gray-200 dark:border-white/10 px-4 sm:px-5 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-vare-purple motion-reduce:animate-none" />
                  <span>WooCommerce Case Study</span>
                  <span className="mx-1 text-black/20 dark:text-white/20">·</span>
                  <span>Soap &amp; Candles</span>
                </span>
              </div>
              <h1 className="mb-8 text-[clamp(2rem,4vw,3rem)] font-black leading-[1.08] text-black dark:text-white">
                Honey Bee Soap Co: A WooCommerce Store With{' '}
                <span className="bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light bg-clip-text text-transparent">All the Buzz</span>
              </h1>
              <p className="mb-10 max-w-[540px] text-base sm:text-lg leading-[1.75] text-black dark:text-gray-300">
                We built Honey Bee Soap Co’s WooCommerce store from scratch, uploaded 40+ products and did the technical SEO end to end: Rank Math, meta tags, alt text, WebP images, caching and an 8-post blog topic cluster. The store passed all three Core Web Vitals.
              </p>
              <div className="mb-14 flex flex-col sm:flex-row flex-wrap gap-4">
                <Link href="/contact" className="rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-8 py-4 text-center text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)]">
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

            {/* Cascaded screens */}
            <div className="relative min-w-0 pb-10 sm:pb-12 sm:pt-10 lg:pb-0">
              <div className="absolute right-0 top-0 hidden w-[72%] opacity-95 sm:block">
                <div className={frame}>
                  <BrowserBar />
                  <img
                    src={img('candles-page', 640)}
                    srcSet={srcSet('candles-page', [640, 1080])}
                    sizes="420px"
                    alt="Honey Bee Soap Co candles category page"
                    width={2160}
                    height={1450}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </div>
              </div>
              <div className="relative sm:mr-[12%] sm:mt-24">
                <div className={frame}>
                  <BrowserBar label="Honey Bee Soap Co · WooCommerce" />
                  <img
                    src={img('home-desktop', 1080)}
                    srcSet={srcSet('home-desktop', WIDE)}
                    sizes="(min-width: 1280px) 520px, (min-width: 1024px) 42vw, (min-width: 640px) 88vw, 100vw"
                    alt="Honey Bee Soap Co WooCommerce homepage"
                    width={2160}
                    height={1390}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </div>
              </div>
              <figure className="absolute -bottom-4 -left-4 hidden w-[24%] rounded-[1.6rem] bg-black p-1.5 shadow-2xl sm:block lg:-bottom-10 lg:-left-8">
                <img
                  src={img('home-mobile', 400)}
                  srcSet={srcSet('home-mobile', [200, 400, 780])}
                  sizes="180px"
                  alt="Honey Bee Soap Co store on a phone"
                  width={780}
                  height={1688}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full rounded-[1.3rem]"
                />
              </figure>
              <div className="absolute bottom-6 right-2 hidden items-center gap-2 rounded-full border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0d1225] px-4 py-2 text-xs font-bold shadow-lg sm:inline-flex">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Core Web Vitals passed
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

      {/* Honeycomb */}
      <section className="bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={h2}>
              Everything that went into the{' '}
              <span className="bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light bg-clip-text text-transparent">hive</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-700 dark:text-gray-300">Ten pieces of work, built to fit together: the store, the catalog, the SEO and the speed.</p>
          </div>

          {/* Wide screens: interlocking honeycomb, five columns of two */}
          <div className="mx-auto mt-16 hidden max-w-[1040px] xl:block">
            <div className="flex justify-center">
              {[0, 1, 2, 3, 4].map((col) => (
                <div key={col} className={`flex w-[236px] shrink-0 flex-col gap-2 ${col ? '-ml-[52px]' : ''} ${col % 2 ? 'translate-y-[103px]' : ''}`}>
                  <Hex {...cells[col * 2]} />
                  <Hex {...cells[col * 2 + 1]} />
                </div>
              ))}
            </div>
            <div className="h-[103px]" />
          </div>

          {/* Phones to laptops: simple tiles */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 xl:hidden">
            {cells.map(({ icon: Icon, title, line }) => (
              <div key={title} className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4 sm:p-5">
                <Icon aria-hidden className="h-5 w-5 text-vare-pink" />
                <h3 className="mt-3 font-black leading-tight text-black dark:text-white">{title}</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Under the hood */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className={`${h2} lg:col-span-6`}>Technical SEO, under the hood</h2>
            <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 lg:col-span-6">WordPress gives you a lot of SEO control, but only if it is set up. This is what we changed and why each one matters.</p>
          </div>
          <div className="mt-10 sm:mt-12 overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0d1225]">
            <div className="hidden grid-cols-12 gap-6 border-b border-gray-200 dark:border-white/10 px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-gray-500 dark:text-gray-400 md:grid">
              <span className="col-span-3">Area</span>
              <span className="col-span-5">What we did</span>
              <span className="col-span-4">Why it matters</span>
            </div>
            {underTheHood.map((r) => (
              <div key={r.area} className="grid gap-2 border-b border-gray-100 dark:border-white/5 px-5 py-6 last:border-b-0 sm:px-6 md:grid-cols-12 md:gap-6 md:px-8">
                <h3 className="font-black text-black dark:text-white md:col-span-3">{r.area}</h3>
                <p className="leading-relaxed text-gray-800 dark:text-gray-200 md:col-span-5">{r.did}</p>
                <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400 md:col-span-4">{r.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content + product grid */}
      <section className="bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className={h2}>A topic cluster that sends readers to the shop</h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                We planned and published 8 blog posts around one subject: handmade, natural soap and candles. Each post answers a question shoppers ask before buying and links on to the category or product that answers it.
              </p>
              <ol className="mt-10 space-y-3">
                {cluster.map(([t, d], i) => (
                  <li key={t}>
                    <div className="flex items-center gap-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-vare-purple to-vare-pink text-sm font-black text-white">{i + 1}</span>
                      <span>
                        <span className="block font-bold text-black dark:text-white">{t}</span>
                        <span className="block text-sm text-gray-600 dark:text-gray-400">{d}</span>
                      </span>
                    </div>
                    {i < cluster.length - 1 && <ArrowRight aria-hidden className="mx-auto my-1 h-4 w-4 rotate-90 text-vare-pink" />}
                  </li>
                ))}
              </ol>
            </div>
            <figure className="min-w-0 lg:col-span-7">
              <div className={frame}>
                <BrowserBar label="Soaps" />
                <img
                  src={img('product-grid', 1080)}
                  srcSet={srcSet('product-grid', WIDE)}
                  sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
                  alt="Honey Bee Soap Co soap products with sale pricing"
                  width={2160}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                <strong className="text-gray-900 dark:text-white">Product grid.</strong> Every bar with a clear name, sale price and an image converted to WebP with descriptive alt text.
              </figcaption>
            </figure>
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
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-vare-purple via-vare-pink to-vare-purple-light px-6 py-12 sm:py-14 text-white sm:px-12 lg:flex-row lg:items-center lg:px-16">
          <div>
            <h2 className="text-[1.75rem] sm:text-4xl font-black tracking-tight text-white">Ready to build your store?</h2>
            <p className="mt-3 max-w-xl text-base sm:text-lg text-white/85">WooCommerce or Shopify, built, optimized and fast, by one team.</p>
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
