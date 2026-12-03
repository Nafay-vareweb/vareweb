'use client';

// Honey Lane Farms WooCommerce development case study.
// Rendered inside /portfolio/[slug], which supplies the global header (Navigation),
// the <main> wrapper and the global footer, so this component renders sections only.
// SEO title/description/OG image live in data.ts (item.seo) and are applied by
// src/app/portfolio/[slug]/layout.tsx. No outbound links to the client's site by design.

import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const SLUG = 'woocommerce-honey-lane-farms';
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
  'How Vareweb built the WooCommerce store for Honey Lane Farms, a Kentucky goat milk soap maker, and passed Core Web Vitals on shared hosting with LiteSpeed Cache.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const glance: [string, string][] = [
  ['Client', 'Honey Lane Farms, Louisville, Kentucky'],
  ['Platform', 'WordPress and WooCommerce'],
  ['Catalog', '41 products in 14 categories'],
  ['Hosting', 'Shared hosting with LiteSpeed'],
];

const stack = [
  { name: 'Cloudflare', job: 'DNS and a CDN in front of the site, so static files are served close to the shopper.' },
  { name: 'LiteSpeed Cache', job: 'Full-page caching, CSS and JavaScript optimization, and browser caching, tuned so cart and checkout are never cached.' },
  { name: 'Yoast SEO', job: 'Titles, meta descriptions, breadcrumbs, XML sitemaps and structured data for products and the business.' },
  { name: 'WooCommerce', job: 'Catalog, cart and checkout, with Apple Pay and Google Pay buttons on the product page.' },
  { name: 'WordPress', job: 'The content side: farm story, product benefits, testimonials and contact pages.' },
  { name: 'Shared hosting', job: 'A LiteSpeed web server on an affordable shared plan. No dedicated server needed.' },
];

const vitals = [
  { short: 'LCP', name: 'Largest Contentful Paint', target: '2.5 s or less' },
  { short: 'INP', name: 'Interaction to Next Paint', target: '200 ms or less' },
  { short: 'CLS', name: 'Cumulative Layout Shift', target: '0.1 or less' },
];

const speedWork = [
  'Page caching through LiteSpeed Cache, with cart, checkout and account pages excluded so shoppers always see live prices and stock.',
  'Product photos compressed and served at the size each screen needs, with images below the fold loading only when scrolled to.',
  'CSS and JavaScript combined and deferred where safe, so the page builder and WooCommerce scripts don’t hold back the first screen.',
  'Image dimensions set everywhere, so cards and banners don’t jump as photos arrive.',
  'Cloudflare in front of the server to take load off the shared plan.',
];

const tree = [
  { name: 'Soap Bars', kids: ['Goat Milk Soap Bars', 'Vegan Soap Bars', 'Soap Savers'] },
  { name: 'Skin Care', kids: ['Body Butter', 'Lotion', 'Chapstick'] },
  { name: 'Bath & Shower', kids: ['Bath Bombs', 'Sugar Scrubs'] },
  { name: 'Men’s', kids: ['Beard', 'Skincare', 'Soaps'] },
  { name: 'Honey', kids: [] as string[] },
];

const catalogStats: [string, string][] = [
  ['41', 'products'],
  ['14', 'categories'],
  ['84', 'product photos'],
];

const faqs = [
  {
    q: 'Can a WooCommerce store pass Core Web Vitals on shared hosting?',
    a: 'Yes, if the host runs LiteSpeed or a similar fast web server and the site is built carefully. Full-page caching does most of the heavy lifting for product and category pages. The rest comes from properly sized images, deferred scripts and a CDN in front of the server. Expensive hosting can’t fix a heavy page, and a light page doesn’t need it.',
  },
  {
    q: 'What should LiteSpeed Cache exclude on a WooCommerce site?',
    a: 'Cart, checkout and my-account pages should never be cached, and the cart fragments that update the mini cart need to stay dynamic. Product and category pages can be cached safely, with the cache cleared when a price or stock level changes.',
  },
  {
    q: 'Is WooCommerce or Shopify better for a small handmade brand?',
    a: 'Shopify is simpler to run and handles hosting for you. WooCommerce has no monthly platform fee, gives you full control of the site and content, and fits brands that also want a strong blog or story pages on WordPress. For a farm with a story to tell and a modest catalog, WooCommerce on good shared hosting is very cost-effective.',
  },
  {
    q: 'Do I need Yoast SEO on a WooCommerce store?',
    a: 'You need what it does: clear titles and descriptions, breadcrumbs, sitemaps and product structured data. Yoast handles these well for most stores. Whichever plugin you choose, use only one SEO plugin so they don’t output conflicting tags.',
  },
  {
    q: 'How do Apple Pay and Google Pay work on WooCommerce?',
    a: 'They are enabled through the payment gateway, such as WooPayments or Stripe. Once the domain is verified, the buttons appear on product, cart and checkout pages, letting shoppers pay with a saved card in a couple of taps, which helps most on mobile.',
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
      headline: 'WooCommerce store development for Honey Lane Farms',
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'en-US',
      articleSection: 'Case Studies',
      keywords: ['WooCommerce development', 'eCommerce development', 'WordPress', 'LiteSpeed Cache', 'Core Web Vitals', 'Yoast SEO', 'case study'],
      image: [raw('home-desktop'), raw('product-page'), raw('category-page'), raw('bestsellers')],
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL, url: PAGE_URL, isPartOf: { '@id': 'https://vareweb.com/#website' } },
      author: { '@id': 'https://vareweb.com/#organization' },
      publisher: { '@id': 'https://vareweb.com/#organization' },
      about: { '@id': `${PAGE_URL}#client` },
    },
    {
      '@type': 'Organization',
      '@id': `${PAGE_URL}#client`,
      name: 'Honey Lane Farms, LLC',
      address: { '@type': 'PostalAddress', addressLocality: 'Louisville', addressRegion: 'KY', addressCountry: 'US' },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com/' },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://vareweb.com/portfolio' },
        { '@type': 'ListItem', position: 3, name: 'Honey Lane Farms', item: PAGE_URL },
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

function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[1rem] sm:rounded-[1.25rem] bg-white shadow-[0_50px_120px_-40px_rgba(10,6,18,0.6)] ring-1 ring-black/10 dark:ring-white/10">
      <div className="flex items-center gap-2 border-b border-black/5 bg-[#f3f1ee] px-3 py-2.5 sm:px-4 sm:py-3">
        <span aria-hidden className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#ff5f57]" />
        <span aria-hidden className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#febc2e]" />
        <span aria-hidden className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#28c840]" />
      </div>
      {children}
    </div>
  );
}

function Shot({ name, alt, width, height, caption, sizes }: { name: string; alt: string; width: number; height: number; caption: string; sizes: string }) {
  return (
    <figure className="min-w-0">
      <BrowserFrame>
        <img
          src={img(name, 1080)}
          srcSet={srcSet(name, WIDE)}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </BrowserFrame>
      <figcaption className="mt-4 max-w-[60ch] text-[0.95rem] leading-relaxed text-gray-600 dark:text-gray-400">{caption}</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function HoneyLaneFarmsCaseStudy() {
  return (
    <div className="font-sans text-[#1a1028] dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f4ecfb] via-[#faf6fe] to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a] pt-36">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-0 -z-10 h-[420px] w-[420px] sm:h-[560px] sm:w-[560px] rounded-full bg-vare-purple/20 dark:bg-vare-purple/10 blur-[140px]" />
        <div aria-hidden className="pointer-events-none absolute -right-40 top-40 -z-10 h-[400px] w-[400px] sm:h-[520px] sm:w-[520px] rounded-full bg-vare-pink/15 dark:bg-vare-pink/[0.08] blur-[140px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8 text-[12px] sm:text-sm text-gray-500 dark:text-gray-400">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link href="/" className="hover:text-vare-purple">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/portfolio" className="hover:text-vare-purple">Portfolio</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-gray-800 dark:text-white">Honey Lane Farms</li>
            </ol>
          </nav>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-white/60 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple dark:text-vare-purple-light">Case Study · eCommerce</span>
            </span>
            {['WooCommerce Development', 'LiteSpeed Cache', 'Core Web Vitals'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-transparent text-black dark:text-white text-[11px] font-bold">{t}</span>
            ))}
          </div>

          <div className="grid items-end gap-8 sm:gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <h1 className="text-[2.1rem] font-black leading-[1.04] tracking-[-0.035em] text-black dark:text-white sm:text-6xl lg:text-[4.4rem]">
              WooCommerce store development for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Honey Lane Farms</span>
            </h1>
            <div className="min-w-0">
              <p className={`${body} sm:text-lg sm:leading-[1.75]`}>
                Honey Lane Farms is a family farm in Louisville, Kentucky that makes goat milk soap, body butter, lotion and honey. Vareweb built its WooCommerce store, set up 41 products in 14 categories, configured Yoast SEO, and got the site passing Core Web Vitals on shared hosting with LiteSpeed Cache.
              </p>
              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-x-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-7 py-3.5 font-bold text-white shadow-lg shadow-vare-purple/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vare-purple"
                >
                  Start your WooCommerce build <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
                <Link
                  href="/services/woocommerce-development"
                  className="inline-flex items-center justify-center font-semibold text-gray-800 dark:text-white underline decoration-gray-300 dark:decoration-white/30 underline-offset-4 hover:decoration-vare-purple"
                >
                  WooCommerce development services
                </Link>
              </div>
            </div>
          </div>

          <div className="relative mt-12 sm:mt-16 lg:mt-20">
            <BrowserFrame>
              <img
                src={img('home-desktop', 1600)}
                srcSet={srcSet('home-desktop', WIDE)}
                sizes="(min-width: 1280px) 1216px, 100vw"
                alt="Honey Lane Farms WooCommerce homepage on desktop, with the Farm-Fresh Skincare hero and goat milk soap banner"
                width={2160}
                height={1350}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full"
              />
            </BrowserFrame>
            <div className="absolute -bottom-12 right-3 w-[28%] max-w-[260px] sm:-bottom-16 sm:right-10 lg:-bottom-24 lg:right-16">
              <div className="overflow-hidden rounded-[1.1rem] sm:rounded-[2.2rem] border-[4px] sm:border-[7px] border-[#1a1028] bg-[#1a1028] shadow-[0_40px_90px_-30px_rgba(10,6,18,0.7)]">
                <img
                  src={img('home-mobile', 520)}
                  srcSet={srcSet('home-mobile', [260, 520, 780])}
                  sizes="(min-width: 1024px) 260px, 28vw"
                  alt="Honey Lane Farms WooCommerce homepage on a phone"
                  width={780}
                  height={1660}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full rounded-[0.8rem] sm:rounded-[1.6rem]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* At a glance */}
      <section className="bg-white dark:bg-[#0a0e1a] pb-12 sm:pb-16 pt-24 sm:pt-28 lg:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid gap-x-10 gap-y-6 sm:gap-y-8 border-y border-gray-200 dark:border-white/10 py-8 sm:py-10 sm:grid-cols-2 lg:grid-cols-4">
            {glance.map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-gray-500 dark:text-gray-400">{k}</dt>
                <dd className="mt-1.5 text-lg font-bold leading-snug text-black dark:text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Inside the store */}
      <section className="bg-white dark:bg-[#0a0e1a] pb-16 sm:pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className={h2}>Inside the store</h2>
            <p className={`mt-5 ${body}`}>
              Warm farm colors, the goat logo and soft cream product cards carry from the homepage through every category and product page, so the store feels handmade without getting in the way of shopping.
            </p>
          </div>
          <div className="mt-10 sm:mt-14 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
            <Shot
              name="product-page"
              alt="Honey Lane Farms product page for Barber Shop goat milk soap with sale price, Apple Pay and Google Pay buttons and product tabs"
              width={2160}
              height={1660}
              sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
              caption="Product pages put the price, quantity and Add to Cart up top, with Apple Pay and Google Pay for one-tap checkout. Tabs hold the description, full ingredients and a list of what the products leave out."
            />
            <div className="grid content-start gap-12">
              <Shot
                name="category-page"
                alt="Honey Lane Farms Soap Bars category page with product cards and sale badges"
                width={2160}
                height={1330}
                sizes="(min-width: 1280px) 520px, (min-width: 1024px) 42vw, 100vw"
                caption="Category pages use the same cream cards, sale badges and full-width Add to Cart buttons, so shoppers can buy straight from the grid."
              />
              <Shot
                name="bestsellers"
                alt="Honey Lane Farms homepage bestsellers section with three products"
                width={2160}
                height={1440}
                sizes="(min-width: 1280px) 520px, (min-width: 1024px) 42vw, 100vw"
                caption="A bestsellers row right under the hero gets the most popular bars in front of new visitors on their first screen."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="bg-[#0a0612] py-16 sm:py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 sm:gap-14 px-4 sm:px-6 lg:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <h2 className="text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-white">What runs the store</h2>
            <p className="mt-6 max-w-[52ch] text-[1rem] sm:text-[1.05rem] leading-[1.8] text-white/70">
              A small farm doesn’t need an expensive server. It needs each layer set up to do its job well. Read it top to bottom, from what a shopper’s browser reaches first to the server underneath. The earlier a request can be answered, the faster the page loads.
            </p>
          </div>
          <ol className="space-y-3">
            {stack.map((l, i) => (
              <li
                key={l.name}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 sm:[margin-left:var(--ml)] sm:[margin-right:var(--mr)]"
                style={{ '--ml': `${i * 2}%`, '--mr': `${(stack.length - 1 - i) * 2}%` } as React.CSSProperties}
              >
                <h3 className="bg-gradient-to-r from-vare-purple-light to-vare-pink bg-clip-text text-lg font-black text-transparent">{l.name}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-white/70">{l.job}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Core Web Vitals */}
      <section className="bg-white dark:bg-[#0a0e1a] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className={`${h2} max-w-3xl`}>Core Web Vitals passed, on shared hosting</h2>
          <div className="mt-10 sm:mt-12 grid divide-y divide-gray-200 dark:divide-white/10 border-y border-gray-200 dark:border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {vitals.map((v) => (
              <div key={v.short} className="py-8 md:px-8 md:first:pl-0">
                <div className="flex items-baseline gap-3">
                  <span className="bg-gradient-to-r from-vare-purple to-vare-pink bg-clip-text text-5xl sm:text-6xl font-black tracking-tight text-transparent">{v.short}</span>
                  <span className="rounded-full bg-[#e7f7ee] dark:bg-emerald-500/15 px-3 py-1 text-sm font-bold text-[#0f7a3d] dark:text-emerald-300">Good</span>
                </div>
                <p className="mt-3 font-semibold text-black dark:text-white">{v.name}</p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Google’s target: {v.target}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 sm:mt-14 grid gap-8 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <h3 className="text-xl sm:text-2xl font-black leading-snug text-black dark:text-white">How we got there without upgrading the server</h3>
            <ul className="space-y-5">
              {speedWork.map((t) => (
                <li key={t} className="flex gap-4 leading-[1.75] text-gray-700 dark:text-gray-300">
                  <span aria-hidden className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 sm:gap-14 px-4 sm:px-6 lg:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <h2 className={h2}>41 products, organized the way people shop for soap</h2>
            <p className={`mt-6 max-w-[54ch] ${body}`}>
              Shoppers come looking for a type of product, not a product name. We set the catalog up as five main categories with subcategories under them, so the menu, the breadcrumbs on each product and Yoast’s category pages all follow the same structure. A product can sit in more than one place, so the Barber Shop bar shows up under both Soap Bars and Men’s.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-4 sm:gap-6 border-t border-vare-purple/15 dark:border-white/10 pt-8">
              {catalogStats.map(([n, l]) => (
                <div key={l} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-gray-500 dark:text-gray-400">{l}</dt>
                  <dd className="bg-gradient-to-r from-vare-purple to-vare-pink bg-clip-text text-3xl sm:text-4xl font-black text-transparent">{n}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {tree.map((c) => (
              <div key={c.name}>
                <h3 className="text-xl font-black text-black dark:text-white">{c.name}</h3>
                {c.kids.length > 0 && (
                  <ul className="mt-3 border-l-2 border-vare-purple/25 pl-5">
                    {c.kids.map((k) => (
                      <li key={k} className="relative py-1.5 text-gray-700 dark:text-gray-300 before:absolute before:-left-5 before:top-1/2 before:h-0.5 before:w-3 before:bg-vare-purple/25">
                        {k}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white dark:bg-[#0a0e1a] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 sm:gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className={`${h2} lg:sticky lg:top-28 lg:self-start`}>WooCommerce questions we get asked</h2>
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
            <Link href="/portfolio/woocommerce-jackets-collection" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">eCommerce · WooCommerce</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">JacketsCollection</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">A 220-product WooCommerce store for a jacket brand, with a custom taxonomy, mega menu and mobile-first build, live in eight weeks.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" aria-hidden />
              </span>
            </Link>
            <Link href="/portfolio/shopify-red-falcon-ranch" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">eCommerce · Shopify</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Red Falcon Ranch</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">An Idaho family ranch’s Shopify store for its mohair goods, with a 369-variant catalog and Core Web Vitals passed.</p>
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
                Want a WooCommerce store{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">that’s fast on any budget?</span>
              </h2>
              <p className="text-black dark:text-white max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Tell us what you sell and where you host. We’ll plan the build, the catalog and the speed work around it.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-8 sm:px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Book a Free Strategy Call
                </Link>
                <Link href="/services/woocommerce-development" className="inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white font-bold text-sm hover:border-vare-purple hover:text-vare-purple transition-colors">
                  See Our WooCommerce Services <ArrowUpRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
