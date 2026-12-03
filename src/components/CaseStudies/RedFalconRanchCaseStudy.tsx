'use client';

// Red Falcon Ranch Shopify development case study.
// Rendered inside /portfolio/[slug], which supplies the global header (Navigation),
// the <main> wrapper and the global footer, so this component renders sections only.
// SEO title/description/OG image live in data.ts (item.seo) and are applied by
// src/app/portfolio/[slug]/layout.tsx. No outbound links to the client's site by design.

import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const SLUG = 'shopify-red-falcon-ranch';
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
  'How Vareweb built the Shopify store for Red Falcon Ranch, an Idaho family ranch: storefront design, catalog setup with 369 variants, and Core Web Vitals passed.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const glance: [string, string][] = [
  ['Client', 'Red Falcon Ranch, Idaho'],
  ['Platform', 'Shopify'],
  ['Sells', 'Mohair socks and blankets, ranch apparel, coffee and mugs'],
  ['Our work', 'Store build, catalog setup, Core Web Vitals'],
];

type Pin = { x: number; y: number; title: string; body: string };

const productPins: Pin[] = [
  { x: 26, y: 55, title: 'Photo-led gallery', body: 'Large, uncropped product photography shot on the ranch. The mohair throw alone carries 18 images.' },
  { x: 55.5, y: 33.3, title: 'Reviews in the buy box', body: 'Star rating and review count sit right under the price, where a $625 purchase decision is made.' },
  { x: 55.5, y: 52, title: 'Key points block', body: 'Three short reasons to buy, set apart in the ranch’s rust color before the shopper picks a variant.' },
  { x: 55.5, y: 67.5, title: 'Color swatches as buttons', body: 'Variants show as clear pill buttons instead of a dropdown, so every option is visible at once.' },
  { x: 55.5, y: 82.7, title: 'Tabs for the details', body: 'Details, materials and care, and shipping are one click away without making the page longer.' },
];

const collectionPins: Pin[] = [
  { x: 50, y: 47, title: 'Scalloped section edges', body: 'A wavy edge between sections that carries through the whole store and gives it a hand-made feel.' },
  { x: 10.5, y: 52.6, title: 'Filter and sort', body: 'Filter and sort controls let shoppers narrow and reorder a collection without leaving the page.' },
  { x: 87.5, y: 61.3, title: 'Seconds and sale badges', body: '“Almost Perfect” seconds and sale items are marked on the image itself, so a deal is visible before the click.' },
];

const variants: [string, number][] = [
  ['The Ranch Friends Hoodie Sweatshirt', 35],
  ['The Boots Hoodie Sweatshirt', 35],
  ['The Chronicle Hoodie Sweatshirt', 35],
  ['The Patterned Casual Crew Sock', 30],
  ['The Solid Casual Crew Sock', 24],
  ['The Casual Knee High Sock', 24],
];

const catalogStats: [string, string][] = [
  ['30', 'products'],
  ['268', 'product photos'],
  ['12', 'collections'],
];

const vitals = [
  { name: 'Largest Contentful Paint', short: 'LCP', target: '2.5 s or less', body: 'How fast the main content appears. The homepage opens on a full-width video, so the first frame and image sizes had to be handled carefully.' },
  { name: 'Interaction to Next Paint', short: 'INP', target: '200 ms or less', body: 'How quickly the page responds to a tap or click. Email signup, social feed and tracking scripts were kept from blocking the main thread.' },
  { name: 'Cumulative Layout Shift', short: 'CLS', target: '0.1 or less', body: 'How much the layout jumps while loading. Every image and media block reserves its space before it loads.' },
];

const faqs = [
  {
    q: 'What are Core Web Vitals and why do they matter for a Shopify store?',
    a: 'Core Web Vitals are Google’s three measures of real-world page experience: loading (LCP), responsiveness (INP) and visual stability (CLS). They are part of how Google ranks pages, and they track closely with what shoppers feel. A store that loads its product images fast and doesn’t jump around while loading keeps more visitors on the page.',
  },
  {
    q: 'Why do Shopify stores fail Core Web Vitals?',
    a: 'The usual causes are oversized images, a hero video or slideshow without a light first frame, and app scripts that all load on every page. Each app adds its own code, so a store with email popups, reviews, social feeds and tracking can slow down even on a fast theme.',
  },
  {
    q: 'How should apparel variants be set up in Shopify?',
    a: 'Use options for the things a shopper actually chooses, usually size and color, and give each color its own photos so the image changes with the selection. A hoodie in five colors and seven sizes is 35 variants, so naming and SKU conventions need to be decided before the products go in.',
  },
  {
    q: 'Can a small brand’s Shopify store still feel unique?',
    a: 'Yes. Most of what makes a store feel like a brand is its photography, type, color and copy, plus a few signature details carried through every page. For Red Falcon Ranch that meant ranch photography, rust and cream colors, and the scalloped edges between sections.',
  },
  {
    q: 'How many photos should a product have?',
    a: 'Enough to answer the questions a shopper would ask in person: the full product, close-ups of texture and stitching, the product in use and one shot for scale. Premium items like a mohair throw earn more, because the photos have to do the work of touching the fabric.',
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
      headline: 'Shopify store development for Red Falcon Ranch',
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'en-US',
      articleSection: 'Case Studies',
      keywords: ['Shopify development', 'eCommerce development', 'Shopify store build', 'Core Web Vitals', 'Shopify variants', 'case study'],
      image: [raw('home-desktop'), raw('product-page'), raw('collection-page')],
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL, url: PAGE_URL, isPartOf: { '@id': 'https://vareweb.com/#website' } },
      author: { '@id': 'https://vareweb.com/#organization' },
      publisher: { '@id': 'https://vareweb.com/#organization' },
      about: { '@id': `${PAGE_URL}#client` },
    },
    {
      '@type': 'Organization',
      '@id': `${PAGE_URL}#client`,
      name: 'Red Falcon Ranch',
      address: { '@type': 'PostalAddress', addressRegion: 'ID', addressCountry: 'US' },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com/' },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://vareweb.com/portfolio' },
        { '@type': 'ListItem', position: 3, name: 'Red Falcon Ranch', item: PAGE_URL },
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
        <span className="ml-4 hidden flex-1 truncate rounded-full bg-white px-4 py-1 text-xs text-gray-500 sm:block">redfalconranch.com</span>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

function Tour({ name, alt, width, height, pins }: { name: string; alt: string; width: number; height: number; pins: Pin[] }) {
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
      <BrowserFrame>
        <img
          src={img(name, 1600)}
          srcSet={srcSet(name, WIDE)}
          sizes="(min-width: 1280px) 740px, (min-width: 1024px) 58vw, 100vw"
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
        {pins.map((p, i) => (
          <span
            key={p.title}
            aria-hidden
            className="absolute hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-vare-purple to-vare-pink text-sm font-black text-white shadow-[0_0_0_6px_rgba(149,72,224,0.25)] sm:grid"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            {i + 1}
          </span>
        ))}
      </BrowserFrame>
      <ol className="space-y-7">
        {pins.map((p, i) => (
          <li key={p.title} className="flex gap-4">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-vare-purple to-vare-pink text-sm font-black text-white">{i + 1}</span>
            <div>
              <h3 className="font-black text-black dark:text-white">{p.title}</h3>
              <p className="mt-1.5 leading-[1.7] text-gray-600 dark:text-gray-300">{p.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function RedFalconRanchCaseStudy() {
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
              <li aria-current="page" className="text-gray-800 dark:text-white">Red Falcon Ranch</li>
            </ol>
          </nav>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-white/60 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple dark:text-vare-purple-light">Case Study · eCommerce</span>
            </span>
            {['Shopify Development', 'Catalog Setup', 'Core Web Vitals'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-transparent text-black dark:text-white text-[11px] font-bold">{t}</span>
            ))}
          </div>

          <div className="grid items-end gap-8 sm:gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <h1 className="text-[2.1rem] font-black leading-[1.04] tracking-[-0.035em] text-black dark:text-white sm:text-6xl lg:text-[4.4rem]">
              Shopify store development for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Red Falcon Ranch</span>
            </h1>
            <div className="min-w-0">
              <p className={`${body} sm:text-lg sm:leading-[1.75]`}>
                Red Falcon Ranch is a family ranch in the mountains of Idaho that raises angora goats and sells its own mohair goods, ranch apparel and coffee. Vareweb built its Shopify store, set up a catalog of 30 products and 369 variants, and tuned the store until it passed Core Web Vitals.
              </p>
              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-x-7">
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

          <div className="relative mt-12 sm:mt-16 lg:mt-20">
            <BrowserFrame>
              <img
                src={img('home-desktop', 1600)}
                srcSet={srcSet('home-desktop', WIDE)}
                sizes="(min-width: 1280px) 1216px, 100vw"
                alt="Red Falcon Ranch Shopify homepage on desktop, with the Welcome Home hero video of the ranch’s goats and guardian dogs"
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
                  alt="Red Falcon Ranch Shopify homepage on a phone"
                  width={780}
                  height={1690}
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

      {/* The job */}
      <section className="bg-white dark:bg-[#0a0e1a] pb-16 sm:pb-20 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-8 sm:gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className={h2}>A store that feels like the ranch</h2>
          <div className={`max-w-[64ch] space-y-5 ${body}`}>
            <p>
              Red Falcon Ranch sells three very different things: $34 socks and $60 hoodies, coffee and hand-thrown mugs, and a $625 mohair throw made from its own goats’ fiber. A buyer of each needs something different from the store, but all of them are buying into the same story of a family ranch and its animals.
            </p>
            <p>
              So the store had to do two jobs. It had to look and read like the ranch, with its own photography, earthy colors and a hand-made feel. And it had to stay fast and easy to shop on a phone, with a catalog where every size and color is easy to find.
            </p>
          </div>
        </div>
      </section>

      {/* Product tour */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className={`${h2} max-w-3xl`}>The product page, built to sell a $625 blanket</h2>
          <p className={`mt-5 max-w-[62ch] ${body}`}>
            Premium products need more convincing than a $34 pair of socks. The product page puts the photos, the reviews and the reasons to buy in front of the shopper before the add-to-cart button.
          </p>
          <div className="mt-10 sm:mt-14">
            <Tour
              name="product-page"
              alt="Red Falcon Ranch product page for the Mohair Throw Blanket with gallery, reviews, color options and details tabs"
              width={2160}
              height={1446}
              pins={productPins}
            />
          </div>
        </div>
      </section>

      {/* Collection tour */}
      <section className="bg-white dark:bg-[#0a0e1a] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className={`${h2} max-w-3xl`}>Collections that browse like a shop counter</h2>
          <p className={`mt-5 max-w-[62ch] ${body}`}>
            Each collection opens on a lifestyle banner, then a clean grid with rounded product images. The same shapes and colors repeat on every page, so the store feels like one place.
          </p>
          <div className="mt-10 sm:mt-14">
            <Tour
              name="collection-page"
              alt="Red Falcon Ranch Caprine Goods collection page with banner, filter and sort, and mohair sock product cards"
              width={2160}
              height={1956}
              pins={collectionPins}
            />
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="bg-[#0a0612] py-16 sm:py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 sm:gap-14 px-4 sm:px-6 lg:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-white">A catalog with 369 variants, set up to stay tidy</h2>
            <p className="mt-6 max-w-[56ch] text-[1rem] sm:text-[1.05rem] leading-[1.8] text-white/70">
              Apparel and socks multiply fast. One hoodie in five colors and seven sizes is 35 variants, each needing the right photo, price and stock count. We loaded the catalog with consistent option names, matched photos to colors and grouped everything into collections shoppers actually browse by.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-4 sm:gap-6 border-t border-white/10 pt-8">
              {catalogStats.map(([n, l]) => (
                <div key={l} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-white/55">{l}</dt>
                  <dd className="bg-gradient-to-r from-vare-purple-light to-vare-pink bg-clip-text text-3xl sm:text-4xl font-black text-transparent">{n}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-[1.5rem] sm:rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 sm:p-9">
            <h3 className="text-lg font-black text-white">Where the variants pile up</h3>
            <ul className="mt-6 space-y-4">
              {variants.map(([name, n]) => (
                <li key={name}>
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="text-white/85">{name}</span>
                    <span className="font-mono text-white/55">{n}</span>
                  </div>
                  <div aria-hidden className="mt-2 h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink" style={{ width: `${(n / 35) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Core Web Vitals */}
      <section className="bg-white dark:bg-[#0a0e1a] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className={h2}>Core Web Vitals: passed</h2>
            <p className={`mt-5 ${body}`}>
              A video hero, hundreds of product photos, and apps for email, social and tracking are exactly what slows most Shopify stores down. The store passes all three Core Web Vitals, which Google uses to judge real-world page experience.
            </p>
          </div>
          <div className="mt-10 sm:mt-14 grid gap-5 md:grid-cols-3">
            {vitals.map((v) => (
              <article key={v.short} className="rounded-[1.5rem] sm:rounded-[1.75rem] border border-gray-200 dark:border-white/10 dark:bg-white/[0.02] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-3xl font-black tracking-tight text-black dark:text-white">{v.short}</span>
                  <span className="rounded-full bg-[#e7f7ee] dark:bg-emerald-500/15 px-3 py-1 text-sm font-bold text-[#0f7a3d] dark:text-emerald-300">Good</span>
                </div>
                <h3 className="mt-4 font-bold text-black dark:text-white">{v.name}</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Google’s target: {v.target}</p>
                <p className="mt-4 leading-[1.7] text-gray-700 dark:text-gray-300">{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 sm:gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className={`${h2} lg:sticky lg:top-28 lg:self-start`}>Shopify build questions we get asked</h2>
          <div className="divide-y divide-vare-purple/10 dark:divide-white/10 border-y border-vare-purple/10 dark:border-white/10">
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
            <Link href="/portfolio/shopify-viking-coffee-co" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">eCommerce · Shopify</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Viking Coffee Co</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">A roast-to-order coffee brand built on Shopify in six weeks, with subscriptions, roast discovery and a wholesale lead path.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" aria-hidden />
              </span>
            </Link>
            <Link href="/portfolio/shopify-frost-buttercream" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">eCommerce · Shopify</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Frost Buttercream</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">A gourmet frosting brand’s Shopify store, built around product education, reviews and an easy checkout.</p>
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
                Planning a Shopify store{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">for your brand?</span>
              </h2>
              <p className="text-black dark:text-white max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Tell us what you sell and how many products you have. We’ll plan the store, the catalog and the speed work with you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-8 sm:px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Book a Free Strategy Call
                </Link>
                <Link href="/services/shopify-development" className="inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white font-bold text-sm hover:border-vare-purple hover:text-vare-purple transition-colors">
                  See Our Shopify Services <ArrowUpRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
