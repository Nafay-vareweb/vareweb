'use client';

// Wapsie Realty real estate SEO case study.
// Rendered inside /portfolio/[slug], which supplies the global header (Navigation),
// the <main> wrapper and the global footer, so this component renders sections only.
// SEO title/description/OG image live in data.ts (item.seo) and are applied by
// src/app/portfolio/[slug]/layout.tsx. No outbound links to the client's site by design.

import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const SLUG = 'wapsie-realty-real-estate-seo';
const PAGE_URL = `https://vareweb.com/portfolio/${SLUG}`;
const PUBLISHED = '2026-12-03';
const IMG = `https://res.cloudinary.com/np6wf7ks/image/upload/f_auto,q_auto/vareweb/portfolio/${SLUG}`;
const IMG_RAW = `https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/${SLUG}`;

const DESCRIPTION =
  'How Vareweb ran SEO for Wapsie Realty in Independence, Iowa: on-page and metadata rewrites, technical fixes, eight blog posts a month and 500 backlinks.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

// Live titles and meta descriptions from the client's site (checked December 2026).
const snippets = [
  {
    crumb: 'wapsierealty.com',
    title: 'Independence, IA Real Estate | Explore Wapsie Realty',
    desc: 'Explore Independence, IA real estate with Wapsie Realty’s experienced team and attentive guidance for buyers and sellers. View listings or contact us today.',
  },
  {
    crumb: 'wapsierealty.com › neighborhoods › buchanan-county',
    title: 'Buchanan County, IA Neighborhood Guide | Search Homes',
    desc: 'Buchanan County, IA neighborhood guide with local real estate insights, community details, and homes for sale. …',
  },
  {
    crumb: 'wapsierealty.com › home-valuation',
    title: 'Home Valuation in Independence, IA | Get Yours Free',
    desc: 'Home valuation in Independence, IA with a more accurate estimate than major portals. Check your home’s value now and plan your next move today.',
  },
  {
    crumb: 'wapsierealty.com › blog',
    title: 'Buchanan County Utility Rates by Town: What a Winter Bill Costs',
    desc: 'Independence, Jesup, Winthrop, Fairbank and rural Buchanan County each get power and heat from a different utility. …',
  },
];

const facts: [string, string][] = [
  ['Office', 'Independence, Iowa'],
  ['Broker/owner', 'Heather Federspiel'],
  ['Coverage', 'Seven counties in Northeast and Eastern Iowa'],
  ['Website', 'Luxury Presence'],
];

const counties = [
  { name: 'Buchanan', seat: 'Independence', home: true },
  { name: 'Black Hawk', seat: 'Waterloo' },
  { name: 'Linn', seat: 'Cedar Rapids' },
  { name: 'Bremer', seat: 'Waverly' },
  { name: 'Delaware', seat: 'Manchester' },
  { name: 'Fayette', seat: 'West Union' },
  { name: 'Benton', seat: 'Vinton' },
];

const course = [
  {
    title: 'Audit and keyword map',
    body: 'We started by matching every page on the site to the searches it should answer: the brokerage’s name, Independence real estate, each county the office covers, home valuations and the questions buyers ask before moving to a small town. Pages that were fighting over the same search were split or merged.',
  },
  {
    title: 'On-page content, titles and meta descriptions',
    body: 'Each core page got a title that leads with the place and the service, and a description that reads like an answer instead of a slogan. The county guides got local writing on top of the census and listing data the platform supplies, so they say something no other site says about Buchanan or Bremer County.',
  },
  {
    title: 'Technical fixes',
    body: 'We cleaned up crawl and indexing problems around the listing search pages, fixed broken internal links, removed duplicate titles, added structured data for the brokerage and its agents, and trimmed heavy images that were slowing the first screen on phones.',
  },
  {
    title: 'Eight blog posts a month',
    body: 'Posts cover what someone moving to Eastern Iowa actually wants to know: utility costs by town, property taxes on newer homes, where new houses are going up, and what a winter weekend looks like. They go out under the broker’s own name, so every post adds to the trust signals of a licensed local expert.',
  },
  {
    title: '500 backlinks from PR, guest posts and local sources',
    body: 'Press releases and digital PR earned mentions from news and media sites, guest posts placed the brokerage on real estate and home sites, and local listings tied the business name and address to Independence. Every link points somewhere useful: the homepage, a county guide or a blog post.',
  },
];

const linkTypes = [
  { title: 'Press releases and digital PR', body: 'Announcements and local stories picked up by news and media sites, which carry the most authority per link.' },
  { title: 'Guest posts', body: 'Articles on real estate, home and lifestyle sites, each with a natural link back to a relevant page.' },
  { title: 'Local listings and directories', body: 'Consistent name, address and phone on Iowa and real estate directories, which supports the map listing as much as the website.' },
];

const posts = [
  'Same House Price, Different Winter Bill: How the Town Line Sets Your Utilities in Buchanan County',
  'How Long Will the Low Tax Bill on a Newer Waterloo Home Last?',
  'Waterloo’s New Houses Are Going Up on Old School Grounds',
  'Snowshoes at Hartman, Skis From UNI: Where Black Hawk County Gears Up for Winter Trails',
];

const outcomes = [
  'Every core page has a title and description written for the search it should win.',
  'Seven county guides with local writing, not just census tables and listings.',
  'A site Google can crawl cleanly, with listing pages that no longer crowd out the pages that matter.',
  'A steady stream of local posts under a licensed broker’s name.',
  'A link profile of 500 backlinks from press, guest posts and local sources.',
  'Brand, address and phone that match across the site, the map listing and directories.',
];

const faqs = [
  {
    q: 'Is SEO worth it for a real estate office in a small town?',
    a: 'Usually more than in a big city. In a market like Independence there are only a handful of local brokerages online, so the real competition is the national portals. A local site with good county pages and useful posts can rank alongside them for town-level searches far sooner than it could in a metro.',
  },
  {
    q: 'Should a rural brokerage build county pages or town pages?',
    a: 'Start with county pages if the office covers a wide area, because buyers relocating to rural Iowa often search by county first. Add town pages for the places that get real search volume, such as the county seat and the larger towns nearby.',
  },
  {
    q: 'Can a Luxury Presence website rank well in Google?',
    a: 'Yes. The platform handles the basics, but titles, descriptions, page copy, internal links and indexing of the listing pages still need attention. Most of the gains come from what you write on the pages, not from the platform.',
  },
  {
    q: 'Do press releases still help real estate SEO?',
    a: 'They help when there is a real story behind them, such as a new office, a community project or local market news. Pickups on news sites build authority and brand searches. A press release with nothing to say does very little.',
  },
  {
    q: 'Why publish blog posts under the broker’s name?',
    a: 'Real estate advice affects people’s money, so Google looks for content from people with real experience. A licensed broker’s byline, with the license shown, tells readers and search engines who stands behind the advice.',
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
      headline: 'Real estate SEO for Wapsie Realty in Independence, Iowa',
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'en-US',
      articleSection: 'Case Studies',
      keywords: ['real estate SEO', 'small-town real estate SEO', 'local SEO', 'Independence Iowa real estate', 'Luxury Presence SEO', 'case study'],
      image: [
        `${IMG_RAW}/cover-independence-aerial.jpg`,
        `${IMG_RAW}/homepage.jpg`,
        `${IMG_RAW}/buchanan-county-guide.jpg`,
        `${IMG_RAW}/blog-post-utilities.jpg`,
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL, url: PAGE_URL, isPartOf: { '@id': 'https://vareweb.com/#website' } },
      author: { '@id': 'https://vareweb.com/#organization' },
      publisher: { '@id': 'https://vareweb.com/#organization' },
      about: { '@id': `${PAGE_URL}#client` },
    },
    {
      '@type': 'RealEstateAgent',
      '@id': `${PAGE_URL}#client`,
      name: 'Wapsie Realty',
      image: `${IMG_RAW}/cover-independence-aerial.jpg`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '119 1st St E',
        addressLocality: 'Independence',
        addressRegion: 'IA',
        postalCode: '50644',
        addressCountry: 'US',
      },
      areaServed: counties.map((c) => ({
        '@type': 'AdministrativeArea',
        name: `${c.name} County, Iowa`,
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com/' },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://vareweb.com/portfolio' },
        { '@type': 'ListItem', position: 3, name: 'Wapsie Realty', item: PAGE_URL },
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

// A gently winding line, repeated down the page: the Wapsipinicon River.
const river =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='160' viewBox='0 0 40 160'%3E%3Cpath d='M20 0 C 36 40, 4 80, 20 80 S 4 120, 20 160' fill='none' stroke='%23B98AF0' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E\")";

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

const h2 = 'text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-black dark:text-white';
const body = 'text-[1rem] sm:text-[1.05rem] leading-[1.8] text-gray-700 dark:text-gray-300';

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function WapsieRealtyCaseStudy() {
  return (
    <div className="font-sans text-[#1a1028] dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#f4ecfb] dark:bg-gradient-to-b dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a] pb-16 pt-36 lg:pb-28">
        <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-32 -z-10 h-[420px] w-[420px] sm:h-[520px] sm:w-[520px] rounded-full bg-vare-purple/20 dark:bg-vare-purple/10 blur-[130px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8 text-[12px] sm:text-sm text-gray-500 dark:text-gray-400">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link href="/" className="hover:text-vare-purple">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/portfolio" className="hover:text-vare-purple">Portfolio</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-gray-800 dark:text-white">Wapsie Realty</li>
            </ol>
          </nav>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-white/60 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple dark:text-vare-purple-light">Case Study · SEO</span>
            </span>
            {['Real Estate SEO', 'Small-Town SEO', 'Link Building'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-transparent text-black dark:text-white text-[11px] font-bold">{t}</span>
            ))}
          </div>

          <h1 className="max-w-[20ch] text-[2.1rem] font-black leading-[1.04] tracking-[-0.035em] text-black dark:text-white sm:text-6xl lg:text-[4.75rem]">
            Real estate SEO for Wapsie Realty in{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Independence, Iowa</span>
          </h1>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="min-w-0">
              <p className={`max-w-[56ch] ${body} sm:text-lg sm:leading-[1.75]`}>
                Wapsie Realty is a broker-owned office in Independence, Iowa, run by Heather Federspiel and covering seven counties across Northeast and Eastern Iowa. Vareweb handled its SEO. We rewrote the on-page content, titles and meta descriptions, fixed technical issues on its Luxury Presence site, published eight blog posts a month under the broker’s byline and built 500 backlinks through press releases, guest posts and local listings.
              </p>

              <dl className="mt-10 grid grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-6 border-t border-vare-purple/15 dark:border-white/10 pt-8">
                {facts.map(([k, v]) => (
                  <div key={k} className="min-w-0">
                    <dt className="text-sm text-gray-500 dark:text-gray-400">{k}</dt>
                    <dd className="mt-1 font-semibold text-gray-900 dark:text-white">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-x-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-7 py-3.5 font-bold text-white shadow-lg shadow-vare-purple/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vare-purple"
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

            {/* Search-result style preview of the rewritten titles and descriptions */}
            <figure className="min-w-0">
              <div className="rounded-[1.5rem] sm:rounded-[1.75rem] bg-white p-5 shadow-[0_40px_90px_-45px_rgba(92,44,150,0.55)] ring-1 ring-vare-purple/10 dark:ring-white/10 sm:p-8">
                <ol className="space-y-6 sm:space-y-7">
                  {snippets.map((s) => (
                    <li key={s.crumb + s.title}>
                      <span className="flex items-center gap-3">
                        <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f4ecfb] text-xs font-black text-vare-purple">W</span>
                        <span className="min-w-0">
                          <span className="block text-sm text-gray-800">Wapsie Realty</span>
                          <span className="block truncate text-xs text-gray-500">{s.crumb}</span>
                        </span>
                      </span>
                      <span className="mt-2 block text-[1.05rem] leading-snug text-[#5b2bb5] sm:text-xl">{s.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-gray-600">{s.desc}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <figcaption className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                Titles and descriptions from the live site, as they read in search results.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Live site gallery */}
      <section className="py-16 sm:py-24 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple dark:text-vare-purple-light text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Image Gallery</p>
          <h2 className={`${h2} mb-4`}>The live site</h2>
          <p className={`${body} max-w-2xl mb-10 sm:mb-12`}>
            Screenshots from Wapsie Realty’s website: the homepage over downtown Independence, a county guide, the home valuation page and the blog the campaign kept filling every month.
          </p>

          <BrowserFrame
            url="wapsierealty.com"
            label="Homepage"
            caption="“Your Independence, IA Real Estate Professionals.” The homepage title now leads with the town and the service: Independence, IA Real Estate | Explore Wapsie Realty."
          >
            <img
              src={`${IMG}/homepage.jpg`}
              alt="Wapsie Realty homepage with an aerial photo of downtown Independence, Iowa and a home search bar"
              width={1440}
              height={900}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </BrowserFrame>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            <BrowserFrame
              url="wapsierealty.com/neighborhoods/buchanan-county"
              label="County guide"
              caption="One of seven county guides, each targeting buyers who search by county before they search by town."
            >
              <img
                src={`${IMG}/buchanan-county-guide.jpg`}
                alt="Wapsie Realty Buchanan County neighborhood guide with a river landscape and property listings search"
                width={1440}
                height={740}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </BrowserFrame>
            <BrowserFrame
              url="wapsierealty.com/home-valuation"
              label="Seller page"
              caption="The home valuation page, retitled to answer “home value Independence IA” searches from would-be sellers."
            >
              <img
                src={`${IMG}/home-valuation.jpg`}
                alt="Wapsie Realty home valuation page asking how much your home is worth, with an address search box"
                width={1440}
                height={740}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </BrowserFrame>
            <BrowserFrame
              url="wapsierealty.com/blog/…utilities-in-buchanan-county"
              label="Blog post"
              caption="A local post on how utility bills change from town to town in Buchanan County, published under the broker’s byline."
            >
              <img
                src={`${IMG}/blog-post-utilities.jpg`}
                alt="Wapsie Realty blog post titled Same House Price, Different Winter Bill about utilities in Buchanan County"
                width={1440}
                height={740}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </BrowserFrame>
            <BrowserFrame
              url="wapsierealty.com/blog"
              label="Blog index"
              caption="Eight posts a month on local topics: land values along the Wapsi, Waterloo errands, new houses on old school grounds."
            >
              <img
                src={`${IMG}/blog-index.jpg`}
                alt="Wapsie Realty blog index showing local Eastern Iowa posts with photos"
                width={1440}
                height={560}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full md:h-full md:object-cover md:object-top"
              />
            </BrowserFrame>
          </div>
        </div>
      </section>

      {/* Market */}
      <section className="bg-[#0a0612] py-16 sm:py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:px-8 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <h2 className="text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-white">A small office with a big map</h2>
            <div className="mt-6 max-w-[58ch] space-y-5 text-[1rem] sm:text-[1.05rem] leading-[1.8] text-white/70">
              <p>
                Wapsie Realty takes its name from the Wapsipinicon River, which runs through Independence. The office is small, but its buyers and sellers are spread across seven counties, from Fayette County in the north to Linn and Benton in the south.
              </p>
              <p>
                In a market like this, the competition in search isn’t the brokerage across the street. It’s the national listing portals, plus larger offices in Waterloo and Cedar Rapids. To win, the site had to be the most useful local answer for each county it serves, not just for Independence.
              </p>
            </div>
          </div>

          <ul className="border-t border-white/15">
            {counties.map((c) => (
              <li key={c.name} className="flex flex-col gap-1 border-b border-white/15 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className={`text-2xl font-black tracking-tight sm:text-3xl ${c.home ? 'bg-gradient-to-r from-vare-purple-light to-vare-pink bg-clip-text text-transparent' : 'text-white'}`}>
                  {c.name} County
                </span>
                <span className="text-sm text-white/45 sm:shrink-0">{c.home ? 'Home office in Independence' : c.seat}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Course of the work */}
      <section className="py-16 sm:py-20 lg:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className={`${h2} max-w-2xl`}>How the work ran, from audit to links</h2>
          <p className={`mt-6 max-w-[60ch] ${body}`}>
            Each stage built on the one before it. There was no point building links to pages that didn’t yet answer the search, or publishing posts with nowhere useful to link.
          </p>

          <ol className="relative mt-12 sm:mt-16">
            <span aria-hidden className="absolute bottom-0 left-0 top-0 w-10 opacity-60" style={{ backgroundImage: river, backgroundRepeat: 'repeat-y' }} />
            {course.map((step) => (
              <li key={step.title} className="relative pb-12 pl-14 last:pb-0 sm:pb-14 sm:pl-20">
                <span aria-hidden className="absolute left-[11px] top-1 h-[18px] w-[18px] rounded-full border-4 border-white dark:border-[#0a0e1a] bg-gradient-to-br from-vare-purple to-vare-pink shadow-[0_0_0_2px_rgba(149,72,224,0.25)]" />
                <h3 className="text-xl font-black text-black dark:text-white sm:text-2xl">{step.title}</h3>
                <p className="mt-3 max-w-[64ch] text-[1rem] sm:text-[1.02rem] leading-[1.8] text-gray-700 dark:text-gray-300">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Links */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-6 sm:gap-8 lg:grid-cols-[auto_1fr] lg:gap-16">
            <p aria-hidden className="bg-gradient-to-br from-vare-purple via-vare-pink to-vare-purple-light bg-clip-text text-[6rem] font-black leading-[0.85] tracking-[-0.06em] text-transparent sm:text-[10rem] lg:text-[13rem]">
              500
            </p>
            <div className="pb-2">
              <h2 className={h2}>500 backlinks, and where they came from</h2>
              <p className={`mt-5 max-w-[56ch] ${body}`}>
                A small-town brokerage doesn’t need links from everywhere. It needs links that tell Google it is a real business in a real place, with something worth citing.
              </p>
            </div>
          </div>
          <div className="mt-12 sm:mt-14 grid gap-px overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] bg-vare-purple/15 dark:bg-white/10 md:grid-cols-3">
            {linkTypes.map((t) => (
              <div key={t.title} className="bg-white dark:bg-[#0d1225] p-6 sm:p-8">
                <h3 className="text-lg font-black text-black dark:text-white">{t.title}</h3>
                <p className="mt-3 leading-[1.75] text-gray-700 dark:text-gray-300">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 sm:py-20 lg:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto grid max-w-7xl gap-10 sm:gap-12 px-4 sm:px-6 lg:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <h2 className={h2}>Posts that read like a neighbor wrote them</h2>
            <p className={`mt-6 max-w-[54ch] ${body}`}>
              Eight posts a month only helps if people want to read them. The blog skips generic buying tips and covers the local details someone relocating to Eastern Iowa can’t easily find, each one signed by Heather Federspiel with her broker license shown.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-vare-purple dark:text-vare-purple-light">Recent posts</p>
            <ul className="mt-3 divide-y divide-gray-100 dark:divide-white/10 border-y border-gray-100 dark:border-white/10">
              {posts.map((title) => (
                <li key={title} className="flex items-start gap-4 py-5">
                  <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink" />
                  <span className="text-[1.05rem] sm:text-lg font-bold leading-snug text-black dark:text-white">{title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Where it stands */}
      <section className="pb-16 sm:pb-20 lg:pb-28 bg-white dark:bg-[#0a0e1a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[1.75rem] sm:rounded-[2.25rem] border border-vare-purple/15 dark:border-white/10 dark:bg-white/[0.02] p-6 sm:p-12 lg:p-16">
            <h2 className={`${h2} max-w-2xl`}>What Wapsie Realty has now</h2>
            <ul className="mt-8 sm:mt-10 grid gap-x-12 gap-y-5 sm:gap-y-6 md:grid-cols-2">
              {outcomes.map((t) => (
                <li key={t} className="flex gap-4 leading-[1.7] text-gray-700 dark:text-gray-300">
                  <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className={`${h2} max-w-2xl`}>Questions small-market brokers ask about SEO</h2>
          <div className="mt-10 sm:mt-14 grid gap-x-16 gap-y-10 sm:gap-y-12 md:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-black leading-snug text-black dark:text-white">{f.q}</h3>
                <p className="mt-3 max-w-[60ch] leading-[1.8] text-gray-700 dark:text-gray-300">{f.a}</p>
              </div>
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
            <Link href="/portfolio/agency-iowa-real-estate-seo" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">SEO · Real Estate</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Agency Iowa</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">Real estate SEO for an Ankeny brokerage across Greater Des Moines: city pages, 96 blog posts, 400 backlinks and 200 keyword gains.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" aria-hidden />
              </span>
            </Link>
            <Link href="/portfolio/josie-owusu-realty-seo" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">SEO · Real Estate</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Josie Owusu Realty</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">Real estate SEO for a buyer’s agent in Gwinnett County, Georgia: from a thin brochure site to a 250-page search roadmap.</p>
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
                Run a brokerage outside{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">the big metros?</span>
              </h2>
              <p className="text-black dark:text-white max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                We’ll look at your county and town pages, titles, blog and links, and show you where your site can outrank the portals.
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
