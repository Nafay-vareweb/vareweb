'use client';

// Soaps by a Chemist Shopify development case study.
// Rendered inside /portfolio/[slug], which supplies the global header (Navigation),
// the <main> wrapper and the global footer, so this component renders sections only.
// SEO title/description/OG image live in data.ts (item.seo) and are applied by
// src/app/portfolio/[slug]/layout.tsx. No outbound links to the client's site by design.

import Link from 'next/link';
import { ArrowUpRight, ChevronDown, Gauge, LayoutGrid, Network, PackagePlus, Phone, Store, Tags } from 'lucide-react';

const SLUG = 'shopify-soaps-by-a-chemist';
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
  'How Vareweb built the Shopify store for Soaps by a Chemist, a San Diego handmade soap maker: 150+ products uploaded, collection pages and meta tags optimized for SEO and AEO, an 8-post blog topic cluster and Core Web Vitals passed.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const details: [string, string][] = [
  ['Client', 'Soaps by a Chemist'],
  ['Location', 'San Diego, California'],
  ['Industry', 'Handmade bath and body'],
  ['Platform', 'Shopify'],
];

const work = [
  { icon: Store, title: 'Store built from scratch', body: 'A clean Shopify storefront in the brand’s teal and serif type, with menus grouped the way people shop for soap.' },
  { icon: PackagePlus, title: '150+ products uploaded', body: 'Artisan bars, gift sets, lip balm, clay masks and soap dishes, each with photos, scent, full ingredients and price.' },
  { icon: LayoutGrid, title: 'Collection pages for SEO and AEO', body: 'Every collection got a plain-language intro that answers what it is, how it’s made and who it’s for.' },
  { icon: Tags, title: 'Meta titles and descriptions', body: 'Rewritten across collections and key pages: search term first, brand last, each one unique.' },
  { icon: Network, title: 'Topic cluster with 8 blog posts', body: 'Soap chemistry, solid dish soap and gift guides, each post linking to the collection it supports.' },
  { icon: Gauge, title: 'Core Web Vitals passed', body: 'Image sizing, load order and app scripts tuned so a photo-heavy store stays fast on phones.' },
];

const heroStats: [string, string][] = [
  ['150+', 'Products uploaded'],
  ['8', 'Blog posts published'],
  ['3/3', 'Core Web Vitals passed'],
];

const faqs = [
  {
    q: 'How do you optimize Shopify collection pages for SEO and AEO?',
    a: 'Give each collection a unique meta title and description built around what people search, then add a short intro above the products that says what they are, how they’re made and who they suit. Plain, factual sentences rank in Google and are easy for AI assistants to quote.',
  },
  {
    q: 'What is a topic cluster for an online store’s blog?',
    a: 'A set of posts on one subject that link to each other and to the collection or product the subject leads to. It shows search engines the store covers that subject in depth and sends readers straight to the catalog.',
  },
  {
    q: 'Can a photo-heavy Shopify store pass Core Web Vitals?',
    a: 'Yes. Serve images at the size they’re shown, load the first image on each page early, reserve space so nothing shifts, and keep app scripts off pages that don’t use them.',
  },
];

const related = [
  { name: 'Meanwhile Back on the Farm', line: 'Shopify store for a Virginia bag maker', href: '/portfolio/shopify-meanwhile-back-on-the-farm' },
  { name: 'Red Falcon Ranch', line: 'Shopify store build for an Idaho ranch', href: '/portfolio/shopify-red-falcon-ranch' },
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
      headline: 'Shopify ecommerce development for Soaps by a Chemist',
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'en-US',
      articleSection: 'Case Studies',
      keywords: ['Shopify development', 'eCommerce development', 'ecommerce SEO', 'AEO', 'collection page SEO', 'topic cluster', 'Core Web Vitals', 'case study'],
      image: [raw('home-desktop'), raw('gift-sets-collection'), raw('product-page'), raw('blog-article')],
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL, url: PAGE_URL, isPartOf: { '@id': 'https://vareweb.com/#website' } },
      author: { '@id': 'https://vareweb.com/#organization' },
      publisher: { '@id': 'https://vareweb.com/#organization' },
      about: { '@id': `${PAGE_URL}#client` },
    },
    {
      '@type': 'Organization',
      '@id': `${PAGE_URL}#client`,
      name: 'Soaps by a Chemist',
      description: 'San Diego maker of small-batch, cold process handmade soap, gift sets and bath and body products.',
      address: { '@type': 'PostalAddress', addressLocality: 'San Diego', addressRegion: 'CA', addressCountry: 'US' },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com/' },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://vareweb.com/portfolio' },
        { '@type': 'ListItem', position: 3, name: 'Soaps by a Chemist', item: PAGE_URL },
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
/* Page                                                                */
/* ------------------------------------------------------------------ */

const h2 = 'text-[1.75rem] sm:text-4xl font-black tracking-tight text-black dark:text-white';
const shot = 'overflow-hidden rounded-2xl ring-1 ring-black/10 dark:ring-white/10 bg-white';

export default function SoapsByAChemistCaseStudy() {
  return (
    <div className="font-sans text-[#1a1028] dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pb-24 lg:pb-28 lg:pt-40">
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
                  <li aria-current="page">Soaps by a Chemist</li>
                </ol>
              </nav>
              <div className="mb-8">
                <span className="inline-flex flex-wrap items-center gap-2 rounded-full border border-gray-200 dark:border-white/10 px-4 sm:px-5 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-vare-purple motion-reduce:animate-none" />
                  <span>Shopify Case Study</span>
                  <span className="mx-1 text-black/20 dark:text-white/20">·</span>
                  <span>San Diego, CA</span>
                  <span className="mx-1 text-black/20 dark:text-white/20">·</span>
                  <span>Handmade Soap</span>
                </span>
              </div>
              <h1 className="mb-8 text-[clamp(2rem,4vw,3rem)] font-black leading-[1.08] text-black dark:text-white">
                Shopify Ecommerce Development for{' '}
                <span className="bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light bg-clip-text text-transparent">Soaps by a Chemist</span>
              </h1>
              <p className="mb-10 max-w-[540px] text-base sm:text-lg leading-[1.75] text-black dark:text-gray-300">
                A Shopify store built from scratch for a San Diego chemist who makes small-batch, cold process soap. We uploaded 150+ products, optimized every collection page and meta tag for SEO and AEO, published a blog topic cluster and passed Core Web Vitals.
              </p>
              <div className="mb-14 flex flex-col sm:flex-row flex-wrap gap-4">
                <Link href="/contact" className="rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-8 py-4 text-center text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)]">
                  Start Your Shopify Store
                </Link>
                <Link href="/services/shopify-development" className="rounded-full bg-gradient-to-r from-vare-purple to-vare-pink px-8 py-4 text-center text-sm font-bold text-white transition-all duration-300 hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30">
                  Shopify Development Services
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

            <div className="relative min-w-0 pb-10 lg:pb-0">
              <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#0d1225] shadow-xl">
                <div className="flex items-center gap-2 border-b border-gray-200 dark:border-white/10 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 hidden text-xs font-semibold text-gray-600 dark:text-gray-300 sm:inline">Soaps by a Chemist · Shopify</span>
                  <span className="ml-auto inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-50 dark:bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Core Web Vitals passed
                  </span>
                </div>
                <img
                  src={img('home-desktop', 1080)}
                  srcSet={srcSet('home-desktop', WIDE)}
                  sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw"
                  alt="Soaps by a Chemist Shopify homepage"
                  width={2160}
                  height={1382}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
              <figure className="absolute -bottom-6 -left-6 hidden w-[24%] rounded-[1.6rem] bg-black p-1.5 shadow-2xl sm:block lg:-bottom-12 lg:-left-10">
                <img
                  src={img('home-mobile', 400)}
                  srcSet={srcSet('home-mobile', [200, 400, 780])}
                  sizes="200px"
                  alt="Soaps by a Chemist Shopify homepage on a phone"
                  width={780}
                  height={1688}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full rounded-[1.3rem]"
                />
              </figure>
              <div className="absolute -right-3 -top-5 hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0d1225] px-4 py-3 shadow-lg sm:block">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-gray-500 dark:text-gray-400">Products uploaded</p>
                <p className="bg-gradient-to-r from-vare-purple to-vare-pink bg-clip-text text-2xl font-black text-transparent">150+</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h2 className={h2}>The brief</h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                Charlotte Smith has a master’s in chemistry and runs Soaps by a Chemist on her own. Every bar cures for four to six weeks, so she needed a store that sells, explains and gets found without her: a full catalog online, collection pages that rank for gift and scent searches, and content that shows a chemist’s expertise.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-2xl bg-gray-200 dark:bg-white/10 ring-1 ring-gray-200 dark:ring-white/10 lg:col-span-5">
              {details.map(([k, v]) => (
                <div key={k} className="bg-white dark:bg-[#0d1225] p-4 sm:p-5">
                  <dt className="text-sm text-gray-500 dark:text-gray-400">{k}</dt>
                  <dd className="mt-1 font-bold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* What we did */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className={h2}>What we did</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {work.map(({ icon: Icon, title, body }) => (
              <article key={title} className="rounded-2xl bg-white dark:bg-white/[0.03] p-6 ring-1 ring-vare-purple/10 dark:ring-white/10 transition hover:ring-vare-purple/40">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-vare-purple to-vare-pink text-white">
                  <Icon aria-hidden className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-black dark:text-white">{title}</h3>
                <p className="mt-2 leading-relaxed text-gray-600 dark:text-gray-300">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <h2 className={h2}>Inside the store</h2>
          <div className="mt-10 grid items-start gap-8 lg:gap-6 lg:grid-cols-2">
            <figure>
              <div className={shot}>
                <img
                  src={img('gift-sets-collection', 1080)}
                  srcSet={srcSet('gift-sets-collection', WIDE)}
                  sizes="(min-width: 1152px) 560px, (min-width: 1024px) 48vw, 100vw"
                  alt="Gift Sets collection page with an SEO and AEO intro"
                  width={2160}
                  height={1680}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm text-gray-600 dark:text-gray-400"><strong className="text-gray-900 dark:text-white">Gift Sets collection.</strong> The intro names every gift occasion shoppers search for.</figcaption>
            </figure>
            <figure>
              <div className={shot}>
                <img
                  src={img('product-page', 1080)}
                  srcSet={srcSet('product-page', WIDE)}
                  sizes="(min-width: 1152px) 560px, (min-width: 1024px) 48vw, 100vw"
                  alt="Tea Tree Peppermint Charcoal soap product page"
                  width={2160}
                  height={1700}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm text-gray-600 dark:text-gray-400"><strong className="text-gray-900 dark:text-white">Product page.</strong> Scent, method, full ingredients and local pickup on every listing.</figcaption>
            </figure>
            <figure className="lg:col-span-2">
              <div className={`relative aspect-[16/10] sm:aspect-[21/10] ${shot}`}>
                <img
                  src={img('blog-article', 1600)}
                  srcSet={srcSet('blog-article', [640, 1080, 1600, 2144])}
                  sizes="(min-width: 1152px) 1150px, 100vw"
                  alt="Soap chemistry article on the Learning with the Chemist blog"
                  width={2144}
                  height={1500}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 text-sm text-gray-600 dark:text-gray-400"><strong className="text-gray-900 dark:text-white">Blog.</strong> Chemistry posts that link readers on to the soap collections.</figcaption>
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
            <h2 className="text-[1.75rem] sm:text-4xl font-black tracking-tight text-white">Planning a Shopify store?</h2>
            <p className="mt-3 max-w-xl text-base sm:text-lg text-white/85">Store build, product upload, SEO and page speed, handled by one team.</p>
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
            <Link href="/services/shopify-development" className="font-semibold text-vare-purple dark:text-vare-purple-light hover:underline">Shopify development service</Link>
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
