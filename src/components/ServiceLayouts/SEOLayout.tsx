// SEOLayout.tsx (from SeoServicesLayout.tsx)
// Full-page layout for /services/search-engine-optimization, rendered by
// ServiceDetailClient inside the site's global header and footer. Title and
// description come from services/[slug]/data.ts; this layout ships its own
// JSON-LD (ownSchema: true).
//
// The idea behind the page: SEO sold as a list you can count. The packages are
// one short boxed table, and the case studies count the work the same way.
//
// Layout pieces used only on this page: a "this month's work" card in the hero,
// four situations a site owner will recognise, a five-step chevron band for
// what SEO services include, the packages as one boxed table, a climb chart
// answering how long SEO takes, a drawn monthly report, case studies as
// scorecards, a
// Google result next to an AI answer, and a search bar as the call to action.
// Same fonts and brand colours as the rest of vareweb.com.
//
// Server component. No hooks, no client JS. The only motion is the chart
// drawing in once, off under prefers-reduced-motion.

import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowRight, ArrowUpRight, Check, EyeOff, ListChecks, MousePointerClick, Phone, Plus, Search, Sparkles, TrendingDown, Wrench,
} from 'lucide-react';

const PAGE_URL = 'https://vareweb.com/services/search-engine-optimization';

// Update whenever facts on this page change. Schema only.
const LAST_REVIEWED = '2026-12-11';

const cld = (path: string, w: number) =>
  `https://res.cloudinary.com/np6wf7ks/image/upload/f_auto,q_auto,c_limit,w_${w}/${path}`;
const pf = (path: string, w: number) => cld(`vareweb/portfolio/${path}`, w);

/* ------------------------------------------------------------------ */
/* Packages. Confirm every figure before publishing.                   */
/* ------------------------------------------------------------------ */

const plans: { name: string; price: number; featured?: boolean }[] = [
  { name: 'Startup', price: 799 },
  { name: 'Growth', price: 999, featured: true },
  { name: 'Authority', price: 1399 },
];

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

// 'yes' renders a tick. key rows are the counted deliverables.
type Row = { label: string; v: [string, string, string]; key?: boolean };
const ALL: [string, string, string] = ['yes', 'yes', 'yes'];

const rows: Row[] = [
  { label: 'Pages optimized', v: ['30', '50', '80'], key: true },
  { label: 'Mixed backlinks a month', v: ['30', '45', '70'], key: true },
  { label: 'Blog posts a month', v: ['8', '12', '16'], key: true },
  { label: 'Target keywords', v: ['30', '50', '80'], key: true },
  { label: 'Competitors analyzed', v: ['3', '5', '8'], key: true },
  { label: 'Meta titles, descriptions and headings', v: ALL },
  { label: 'Image optimization and alt texts', v: ALL },
  { label: 'Page speed and Core Web Vitals', v: ALL },
  { label: 'Technical audit and fixes', v: ALL },
  { label: 'Schema markup', v: ALL },
  { label: 'AI search optimization (AEO and GEO)', v: ALL },
  { label: 'Search Console and GA4 tracking', v: ALL },
  { label: 'SEO report', v: ['Monthly', 'Monthly', 'Every 2 weeks'] },
];

const keyRows = rows.filter((r) => r.key);

/* ------------------------------------------------------------------ */
/* FAQ (page + JSON-LD)                                                */
/* ------------------------------------------------------------------ */

// Shown as its own section with the chart, and included in the FAQ schema.
const howLong = {
  q: 'How long does SEO take to work?',
  a: 'Google’s own guidance is four months to a year from the time changes start until the benefits show. Technical fixes and page updates usually show first. Backlinks and content build on top of them, month after month.',
};

const faqs: { q: string; a: string }[] = [
  {
    q: 'How much do SEO services cost?',
    a: 'Ours cost $799 a month for Startup, $999 for Growth and $1,399 for Authority. Each package states how many pages we optimize, how many backlinks we build and how many blog posts we publish, so you can compare it line by line with any other quote.',
  },
  {
    q: 'Do you guarantee first-page rankings?',
    a: 'No, and Google says nobody can guarantee a number one ranking. What we commit to is the work in your package, delivered and listed in your report.',
  },
  {
    q: 'Should I hire an SEO agency or a freelancer?',
    a: 'A freelancer can be a good fit for a single job, such as an audit. Ongoing SEO needs a writer, a technical person, someone building links and someone reporting, every month. An SEO agency gives you all four for one fee, with one point of contact.',
  },
  {
    q: 'What is the difference between SEO, AEO and GEO?',
    a: 'SEO gets your pages ranked in search results. AEO, answer engine optimization, gets your content used in direct answers such as Google’s AI Overviews. GEO, generative engine optimization, gets your brand named by tools like ChatGPT and Perplexity. The work overlaps, so every package includes all three.',
  },
  {
    q: 'What kind of backlinks do you build?',
    a: 'A mix: guest posts on relevant sites, business directories, profile links and brand mentions. We don’t buy links or use link farms, and every link is listed in your report with its URL.',
  },
  {
    q: 'Who writes the blog posts?',
    a: 'Our writers, around the keywords your customers search for. Each post gets a featured image and metadata, and we publish it on your site for you.',
  },
  {
    q: 'Is local SEO included?',
    a: 'No. These packages cover organic search for one website. Local SEO, which is your Google Business Profile and map rankings, is a separate service with its own plans.',
  },
  {
    q: 'Will you work on my platform?',
    a: 'Yes. We do SEO on WordPress, Shopify, WooCommerce, Wix, Webflow and custom-built sites, and we make the technical changes ourselves, so you don’t need a developer.',
  },
  {
    q: 'Is SEO worth it for a small business?',
    a: 'Usually, if people search for what you sell. A page that ranks keeps bringing visitors without a cost per click, so the cost per lead falls over time. It does take months to start, so if you need leads this week, run ads alongside it.',
  },
  {
    q: 'What is in the SEO report?',
    a: 'Rankings for your target keywords, clicks and impressions from Search Console, traffic and conversions from GA4, and a list of the pages, backlinks and posts we delivered. Startup and Growth get it monthly. Authority gets it every two weeks.',
  },
];

/* ------------------------------------------------------------------ */
/* JSON-LD. No aggregateRating.                                        */
/* ------------------------------------------------------------------ */

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'SEO Services',
      isPartOf: { '@id': 'https://vareweb.com/#website' },
      about: { '@id': `${PAGE_URL}#service` },
      dateModified: LAST_REVIEWED,
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      name: 'SEO Services',
      serviceType: 'Search engine optimization',
      description:
        'Search engine optimization services sold as monthly plans with counted deliverables: on-page SEO, technical SEO, content, link building, AEO and GEO for AI search, and monthly reporting.',
      url: PAGE_URL,
      provider: { '@id': 'https://vareweb.com/#organization' },
      areaServed: { '@type': 'Country', name: 'United States' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'SEO packages',
        itemListElement: [
          { '@type': 'Offer', price: 0, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'Free SEO audit' } },
          ...plans.map((p, i) => ({
            '@type': 'Offer',
            priceSpecification: { '@type': 'UnitPriceSpecification', price: p.price, priceCurrency: 'USD', unitText: 'MONTH' },
            itemOffered: {
              '@type': 'Service',
              name: `${p.name} SEO`,
              description: keyRows.map((r) => `${r.v[i]} ${r.label.toLowerCase()}`).join(', '),
            },
          })),
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://vareweb.com/services' },
        { '@type': 'ListItem', position: 3, name: 'SEO Services', item: PAGE_URL },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: [howLong, ...faqs].map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Page-scoped CSS                                                     */
/* ------------------------------------------------------------------ */

const pageCss = `
@keyframes sv-wipe{from{clip-path:inset(-24px 100% -24px -24px)}to{clip-path:inset(-24px -24px -24px -24px)}}
.sv-wipe{animation:sv-wipe 1.7s cubic-bezier(.4,0,.2,1) .25s both}
@keyframes sv-rise{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:none}}
.sv-rise{animation:sv-rise .9s cubic-bezier(.2,.8,.2,1) .15s both}
@media (prefers-reduced-motion:reduce){.sv-wipe,.sv-rise{animation:none}}
@media (min-width:1024px){
  .sv-chev{clip-path:polygon(0 0,calc(100% - 20px) 0,100% 50%,calc(100% - 20px) 100%,0 100%,20px 50%);margin-left:-8px;padding-left:40px}
  li:first-child > .sv-chev{clip-path:polygon(0 0,calc(100% - 20px) 0,100% 50%,calc(100% - 20px) 100%,0 100%);margin-left:0;padding-left:24px;border-radius:1rem 0 0 1rem}
}
.sv-faq summary::-webkit-details-marker{display:none}
.sv-faq[open] .sv-plus{transform:rotate(45deg)}
`;

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

const H2 = 'text-[1.9rem] font-black leading-[1.1] tracking-[-0.03em] md:text-[2.5rem]';
const LEAD = 'text-lg leading-[1.75] text-gray-600 dark:text-white/60';

function A({ href, children, onDark = false }: { href: string; children: ReactNode; onDark?: boolean }) {
  return (
    <Link
      href={href}
      className={
        onDark
          ? 'font-semibold text-white underline decoration-white/50 underline-offset-4 transition-colors hover:decoration-white'
          : 'font-semibold text-vare-purple underline decoration-vare-purple/30 underline-offset-4 transition-colors hover:decoration-vare-purple dark:text-vare-purple-light'
      }
    >
      {children}
    </Link>
  );
}

function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-8 py-4 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(236,0,140,0.4)]"
    >
      {children}
      <ArrowRight size={16} aria-hidden />
    </Link>
  );
}

// The page's call to action: a search bar that leads to the audit form.
function SearchBar({ big = false }: { big?: boolean }) {
  return (
    <Link
      href="/contact"
      aria-label="Get a free SEO audit of your website"
      className={`group flex w-full items-center gap-3 rounded-full bg-white text-left text-black shadow-[0_24px_60px_-28px_rgba(26,16,40,0.55)] ring-1 ring-black/10 transition-transform hover:-translate-y-0.5 ${
        big ? 'max-w-xl py-2.5 pl-7 pr-2.5' : 'max-w-lg py-2 pl-6 pr-2'
      }`}
    >
      <Search size={big ? 22 : 20} aria-hidden className="shrink-0 text-gray-400" />
      <span className={`min-w-0 flex-1 truncate text-gray-400 ${big ? 'text-lg' : 'text-base'}`}>yourwebsite.com</span>
      <span
        className={`inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light font-bold text-white ${
          big ? 'px-7 py-4 text-sm' : 'px-6 py-3.5 text-sm'
        }`}
      >
        Audit my site free <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

function CtaRow({ line, onDark = false }: { line: string; onDark?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-x-12 gap-y-6 border-t pt-12 ${onDark ? 'border-white/15' : 'border-gray-200 dark:border-white/10'}`}>
      <p className="max-w-md text-[1.35rem] font-extrabold leading-snug tracking-tight md:text-[1.6rem]">{line}</p>
      <SearchBar />
    </div>
  );
}

function Cell({ v }: { v: string }) {
  if (v === 'yes') {
    return (
      <span className="mx-auto grid h-5 w-5 place-items-center rounded-full bg-vare-purple/10 text-vare-purple sm:h-6 sm:w-6">
        <Check size={13} strokeWidth={3.5} aria-hidden />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (v === 'no') {
    return (
      <span className="text-gray-300">
        <span aria-hidden>—</span>
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <>{v}</>;
}

/* ------------------------------------------------------------------ */
/* Hero drawing: one month of work on the Startup package              */
/* ------------------------------------------------------------------ */

const spark: [number, number][] = [[0, 96], [60, 91], [120, 81], [190, 63], [260, 45], [330, 27], [400, 12]];

function WorkCard() {
  const done: [string, string][] = [
    ['Pages optimized', '30'],
    ['Backlinks built', '30'],
    ['Blog posts published', '8'],
  ];
  const line = smooth(spark);
  return (
    <div
      role="img"
      aria-label="Illustration of one month on the Startup package: 30 pages optimized, 30 backlinks built, 8 blog posts published and the report sent, with the site found on Google and named in AI answers"
      className="relative mx-auto w-full max-w-[470px]"
    >
      <div aria-hidden>
        <div className="absolute left-1/2 top-1/2 -z-10 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-vare-purple-light/30 to-vare-pink/30 blur-[80px]" />

        <div className="sv-rise rounded-[2rem] bg-white p-7 pt-9 text-black shadow-[0_50px_100px_-40px_rgba(99,53,133,0.65)] ring-1 ring-black/5 sm:p-9">
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-lg font-extrabold tracking-tight sm:text-xl">This month’s work</p>
            <p className="shrink-0 whitespace-nowrap rounded-full bg-vare-purple/10 px-3.5 py-1.5 text-xs font-bold text-vare-purple">Startup package</p>
          </div>

          <div className="relative mb-6 h-28 overflow-hidden rounded-2xl bg-gradient-to-b from-[#f4eefc] to-[#fbf8ff]">
            <p className="absolute left-4 top-3 text-xs font-bold text-[#1a1028]/60">Organic clicks</p>
            <svg viewBox="0 0 400 110" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id="sv-spark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ec008c" stopOpacity="0.32" />
                  <stop offset="1" stopColor="#7c4dbb" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${line} L400,110 L0,110 Z`} fill="url(#sv-spark)" />
              <path d={line} fill="none" stroke="#ec008c" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>

          <ul className="divide-y divide-gray-100">
            {done.map(([label, n]) => (
              <li key={label} className="flex items-center justify-between gap-4 py-3.5">
                <span className="font-semibold text-gray-700">{label}</span>
                <span className="flex items-center gap-3">
                  <span className="text-xl font-black tracking-tight text-vare-purple">{n}</span>
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#1f9d48] text-white">
                    <Check size={12} strokeWidth={3.5} />
                  </span>
                </span>
              </li>
            ))}
            <li className="flex items-center justify-between gap-4 pt-3.5">
              <span className="font-semibold text-gray-700">Report</span>
              <span className="flex items-center gap-3">
                <span className="font-bold text-vare-purple">Sent</span>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#1f9d48] text-white">
                  <Check size={12} strokeWidth={3.5} />
                </span>
              </span>
            </li>
          </ul>
        </div>

        <p className="absolute -top-5 left-5 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-black shadow-[0_18px_40px_-16px_rgba(26,16,40,0.5)] ring-1 ring-black/5 sm:-left-8">
          <Search size={15} className="text-vare-purple" /> Found on Google
        </p>
        <p className="absolute -bottom-5 right-5 flex items-center gap-2 rounded-full bg-[#0a0612] px-4 py-2.5 text-sm font-bold text-white shadow-[0_18px_40px_-14px_rgba(236,0,140,0.7)] sm:-right-7 lg:-right-3 xl:-right-7">
          <Sparkles size={15} className="text-[#ff8fcf]" /> Named in AI answers
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Climb chart: the work, pinned along the months                      */
/* ------------------------------------------------------------------ */

const CW = 1200;
const CH = 360;

// Month 0 to month 12, 100 units a month.
const curve: [number, number][] = [
  [0, 334], [100, 328], [200, 316], [300, 298], [400, 270], [600, 198], [800, 124], [1000, 66], [1200, 28],
];

// Catmull-Rom through the points, written as cubic Beziers.
function smooth(p: [number, number][]) {
  let d = `M${p[0][0]},${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

const pins: { x: number; y: number; when: string; what: string; width: string }[] = [
  { x: 100, y: 328, when: 'Month 1', what: 'Audit and action plan', width: 'lg:w-[15.5%]' },
  { x: 300, y: 298, when: 'Months 1 to 3', what: 'Technical fixes and first pages', width: 'lg:w-[23%]' },
  { x: 600, y: 198, when: 'Every month', what: 'Pages, backlinks and blog posts', width: 'lg:w-[30%]' },
  { x: 1000, y: 66, when: 'Months 4 to 12', what: 'Rankings and traffic build', width: 'lg:w-[16%]' },
];

function ClimbChart() {
  const line = smooth(curve);
  const area = `${line} L${CW},${CH} L0,${CH} Z`;
  return (
    <div
      role="img"
      aria-label="Illustration of a typical SEO campaign over twelve months. Month 1: audit and action plan. Months 1 to 3: technical fixes and first pages. Every month: pages, backlinks and blog posts. Months 4 to 12: rankings and traffic build."
    >
      <div aria-hidden>
        <div className="sv-wipe relative h-[170px] sm:h-[230px] lg:h-[270px]">
          <svg viewBox={`0 0 ${CW} ${CH}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            <defs>
              <linearGradient id="sv-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ec008c" stopOpacity="0.3" />
                <stop offset="1" stopColor="#7c4dbb" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="sv-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#633585" />
                <stop offset="1" stopColor="#ec008c" />
              </linearGradient>
            </defs>
            {[90, 180, 270].map((y) => (
              <line key={y} x1="0" x2={CW} y1={y} y2={y} stroke="#633585" strokeOpacity="0.12" strokeDasharray="4 8" vectorEffect="non-scaling-stroke" />
            ))}
            <path d={area} fill="url(#sv-area)" />
            {pins.map((p) => (
              <line key={p.x} x1={p.x} x2={p.x} y1={p.y} y2={CH} stroke="#633585" strokeOpacity="0.4" strokeDasharray="3 6" vectorEffect="non-scaling-stroke" />
            ))}
            <path d={line} fill="none" stroke="url(#sv-line)" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {pins.map((p) => (
            <span
              key={p.x}
              className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-vare-pink shadow-[0_6px_16px_rgba(236,0,140,0.6)]"
              style={{ left: `${(p.x / CW) * 100}%`, top: `${(p.y / CH) * 100}%` }}
            />
          ))}
        </div>
        <ol className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-vare-purple/15 pt-5 lg:relative lg:mt-0 lg:block lg:h-[88px]">
          {pins.map((p) => (
            <li key={p.x} className={`lg:absolute lg:top-5 ${p.width}`} style={{ left: `${(p.x / CW) * 100}%` }}>
              <span className="block text-sm font-bold text-vare-pink">{p.when}</span>
              <span className="block font-bold leading-snug text-[#1a1028]">{p.what}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Report drawing: the counts, then the keywords                       */
/* ------------------------------------------------------------------ */

function ReportCard() {
  const done: [string, string][] = [
    ['Pages optimized', '30'],
    ['Backlinks built', '30'],
    ['Blog posts published', '8'],
  ];
  const words: [string, string, string][] = [
    ['your main service', '18', '9'],
    ['your service + your city', '24', '11'],
    ['how much does it cost', '41', '17'],
  ];
  return (
    <div
      role="img"
      aria-label="Example of the monthly report layout: the pages, backlinks and blog posts delivered that month, followed by keyword positions last month and this month"
      className="relative mx-auto w-full max-w-[560px]"
    >
      <div aria-hidden className="-rotate-1 rounded-[2rem] bg-white p-7 text-black shadow-[0_40px_80px_-35px_rgba(26,16,40,0.5)] ring-1 ring-black/5 sm:p-9">
        <div className="mb-7 flex items-baseline justify-between gap-4">
          <p className="text-2xl font-black tracking-tight">Monthly report</p>
          <p className="text-sm font-bold text-vare-pink">Startup package</p>
        </div>
        <ul className="mb-7 space-y-4">
          {done.map(([label, n]) => (
            <li key={label}>
              <p className="mb-2 flex items-baseline justify-between gap-4 font-bold">
                {label} <span className="text-vare-purple">{n}</span>
              </p>
              <span className="block h-2.5 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink" />
            </li>
          ))}
        </ul>
        <div className="rounded-2xl bg-gray-50 p-5">
          <p className="mb-3 grid grid-cols-[1fr_auto_auto] gap-x-5 text-xs font-bold text-gray-500">
            <span>Keyword</span>
            <span>Last month</span>
            <span>Now</span>
          </p>
          <ul className="space-y-2.5">
            {words.map(([k, a, b]) => (
              <li key={k} className="grid grid-cols-[1fr_auto_auto] items-center gap-x-5 text-[0.95rem] font-semibold">
                <span className="truncate">{k}</span>
                <span className="w-[4.6rem] text-center text-gray-400">{a}</span>
                <span className="w-9 rounded-md bg-[#1f9d48]/15 py-0.5 text-center font-extrabold text-[#167a37]">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-6 text-center text-sm text-gray-500 dark:text-white/45">An example of the layout, not client data</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* AI section drawings                                                 */
/* ------------------------------------------------------------------ */

function GooglePanel() {
  return (
    <div className="rounded-3xl bg-white p-6 text-black shadow-[0_40px_80px_-40px_rgba(26,16,40,0.5)] ring-1 ring-black/5 sm:p-7">
      <p className="mb-4 text-sm font-bold text-gray-500">Search results</p>
      <p className="mb-6 flex items-center gap-2.5 rounded-full bg-gray-100 px-4 py-2.5 text-sm font-semibold">
        <Search size={15} className="text-gray-500" /> what your customers search for
      </p>
      <div className="mb-5">
        <span className="mb-2 block h-2 w-24 rounded-full bg-gray-200" />
        <span className="mb-2 block h-3 w-52 rounded-full bg-gray-300" />
        <span className="block h-2 w-full rounded-full bg-gray-200" />
      </div>
      <div className="-mx-3 mb-5 rounded-2xl bg-vare-purple/[0.07] px-3 py-3.5 ring-1 ring-vare-purple/25">
        <p className="mb-1 text-xs text-gray-600">yourwebsite.com</p>
        <p className="mb-1 font-extrabold leading-snug text-vare-purple">A title written to be clicked</p>
        <p className="text-sm leading-snug text-gray-600">A description that answers the search and gives a reason to choose you.</p>
      </div>
      <div>
        <span className="mb-2 block h-2 w-20 rounded-full bg-gray-200" />
        <span className="mb-2 block h-3 w-44 rounded-full bg-gray-300" />
        <span className="block h-2 w-4/5 rounded-full bg-gray-200" />
      </div>
    </div>
  );
}

function AiPanel() {
  return (
    <div className="rounded-3xl bg-[#0a0612] p-6 text-white shadow-[0_40px_80px_-30px_rgba(236,0,140,0.55)] sm:p-7">
      <p className="mb-4 flex items-center gap-2 text-sm font-bold text-[#ff8fcf]">
        <Sparkles size={15} /> AI answer
      </p>
      <p className="mb-4 text-[0.95rem] leading-relaxed text-white/85">
        For most businesses the better choice is the one that states its prices and shows its work.{' '}
        <span className="rounded bg-white/15 px-1.5 py-0.5 font-bold text-white">Your Business</span> does both, and
        its guide explains the steps in plain English.
      </p>
      <span className="mb-2 block h-2 w-full rounded-full bg-white/15" />
      <span className="mb-6 block h-2 w-3/4 rounded-full bg-white/15" />
      <p className="mb-2.5 text-xs font-bold text-white/55">Sources</p>
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink px-3.5 py-1.5 text-xs font-bold">yourwebsite.com</span>
        <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/60">another site</span>
        <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/60">another site</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const situations: { icon: 'drop' | 'new' | 'clicks' | 'ai'; title: string; why: string; first: string }[] = [
  {
    icon: 'drop',
    title: 'Traffic dropped and you don’t know why',
    why: 'It’s usually a technical fault, a Google update or pages that have gone stale.',
    first: 'A full audit to find the cause.',
  },
  {
    icon: 'new',
    title: 'The site is new and ranks for nothing',
    why: 'Google hasn’t been given a reason to trust it yet.',
    first: 'Keyword mapping, on-page basics and your first backlinks.',
  },
  {
    icon: 'clicks',
    title: 'You rank, but the phone doesn’t ring',
    why: 'You’re ranking for searches that don’t lead to a sale, or the page doesn’t convince.',
    first: 'Pages aimed at buyer keywords, with titles worth clicking.',
  },
  {
    icon: 'ai',
    title: 'Competitors show up in AI answers and you don’t',
    why: 'AI tools quote sites that answer clearly and have a known name.',
    first: 'Answer-first rewrites, FAQ schema and brand mentions.',
  },
];

const reasons: { icon: 'list' | 'dev' | 'ai'; title: string; text: string }[] = [
  {
    icon: 'list',
    title: 'The work is counted',
    text: 'Your package says how many pages, backlinks and blog posts you get. Your report shows whether you got them.',
  },
  {
    icon: 'dev',
    title: 'Developers on the same team',
    text: 'A lot of SEO advice dies in a developer’s queue. We build websites too, so technical fixes get made, not just recommended.',
  },
  {
    icon: 'ai',
    title: 'Google and AI search together',
    text: 'One package covers rankings, AI Overviews and assistants like ChatGPT. You don’t pay twice for the same pages.',
  },
];

const surfaces: string[] = ['Google', 'Bing', 'ChatGPT', 'Gemini', 'Perplexity', 'Google AI Overviews'];

const stages: { stage: string; bg: string; service: string; why: string }[] = [
  {
    stage: 'Found',
    bg: 'bg-[#2a1540]',
    service: 'Technical SEO',
    why: 'Google has to crawl, load and index a page before anything else counts.',
  },
  {
    stage: 'Understood',
    bg: 'bg-[#4a2670]',
    service: 'On-page SEO',
    why: 'Each page is matched to one search and says so clearly.',
  },
  {
    stage: 'Trusted',
    bg: 'bg-vare-purple',
    service: 'Link building',
    why: 'Google ranks the pages that other sites vouch for.',
  },
  {
    stage: 'Chosen',
    bg: 'bg-[#a8309b]',
    service: 'Content',
    why: 'A page still has to answer the question better than the one above it.',
  },
  {
    stage: 'Quoted',
    bg: 'bg-vare-pink',
    service: 'AEO and GEO',
    why: 'AI answers name a few sources. We work on making you one of them.',
  },
];

const cases: { name: string; slug: string; where: string; img: string; alt: string; months: string; stats: [string, string][] }[] = [
  {
    name: 'LB Heating and Cooling',
    slug: 'hvac-seo-lb-heating-and-cooling',
    where: 'Heating and cooling · Indianapolis, IN',
    img: pf('hvac-seo-lb-heating-and-cooling/cover-ac-service.jpg', 1000),
    alt: 'Technician servicing an air conditioning unit',
    months: '19 months',
    stats: [['46', 'technical fixes'], ['16', 'pages optimized'], ['164', 'backlinks']],
  },
  {
    name: 'Little River Family Dental',
    slug: 'dental-seo-little-river-family-dental',
    where: 'Dental practice · Woodstock, GA',
    img: pf('dental-seo-little-river-family-dental/cover-dentist-patient.jpg', 1000),
    alt: 'Dentist talking with a patient',
    months: '10 months',
    stats: [['42', 'technical fixes'], ['18', 'pages optimized'], ['126', 'backlinks']],
  },
  {
    name: 'Agency Iowa',
    slug: 'agency-iowa-real-estate-seo',
    where: 'Real estate brokerage · Ankeny, IA',
    img: pf('agency-iowa-real-estate-seo/cover-office-exterior.jpg', 1000),
    alt: 'Agency Iowa office exterior in Ankeny',
    months: '12 months',
    stats: [['96', 'blog posts'], ['400', 'backlinks'], ['200', 'keywords gained']],
  },
];

const reportAnswers: [string, string][] = [
  ['What did you do?', 'Every page we optimized, every backlink with its URL and every post we published.'],
  ['Is it working?', 'Rankings for your target keywords, clicks and impressions from Search Console, and conversions from GA4.'],
  ['What happens next?', 'The plan for next month, in order of priority.'],
];

const related: [string, string][] = [
  ['Local SEO', '/services/local-seo'],
  ['Ecommerce SEO', '/services/ecommerce-seo'],
  ['Healthcare SEO', '/services/healthcare-seo'],
  ['Real estate SEO', '/services/real-estate-seo'],
  ['SEO for home services', '/services/seo-for-home-services'],
];

const aiJobs: string[] = [
  'Key pages rewritten to answer the question in the first lines',
  'Your site opened up to AI crawlers, with your brand details consistent everywhere',
  'JSON-LD schema added and validated: Organization, Service, Product and Article',
  'FAQ sections that AI tools can lift an answer from',
];

// All four images are 1.9:1, so they fill their frames without cropping.
const posts: { href: string; topic: string; title: string; img: string; alt: string }[] = [
  {
    href: '/blogs/how-to-choose-an-seo-company',
    topic: 'Before you hire',
    title: 'How to Choose an SEO Company',
    img: cld('v1793511082/vareweb/featured/2026/11/1814446e-e1f2-4e95-ab42-22d9aa1611ba.webp', 800),
    alt: 'Choosing an SEO company',
  },
  {
    href: '/blogs/entity-seo-how-to-get-google-and-ai-models-to-recognize-your-brand',
    topic: 'AI search',
    title: 'Entity SEO: How to Get Google and AI Models to Recognize Your Brand',
    img: cld('v1794538296/vareweb/featured/2026/11/421b569f-8a83-4393-b6cd-90e586cd0dc4.webp', 800),
    alt: 'Getting Google and AI models to recognize your brand',
  },
  {
    href: '/blogs/how-to-migrate-your-website-without-losing-seo-rankings',
    topic: 'Technical SEO',
    title: 'How to Migrate Your Website Without Losing SEO Rankings',
    img: cld('v1785281209/vareweb/legacy-uploads/legacy/2026/07/how-to-migrate-your-website-without-losing-seo-rankings.webp', 800),
    alt: 'Migrating a website without losing rankings',
  },
  {
    href: '/blogs/why-web-designers-and-seos-should-work-together',
    topic: 'Design and SEO',
    title: 'Why Web Designers and SEOs Should Work Together',
    img: cld('v1785281124/vareweb/legacy-uploads/legacy/2026/06/why-web-designers-and-seos-should-work-together.webp', 800),
    alt: 'Web designers and SEOs working together',
  },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function SEOLayout(_props: { service?: unknown }) {
  return (
    <div className="bg-white text-black dark:bg-[#0a0612] dark:text-white">
      <style dangerouslySetInnerHTML={{ __html: pageCss }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ================= HERO: the promise, and one month of work ================= */}
      <section className="overflow-hidden pt-36 pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <div>
              <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-500 dark:text-white/45">
                <Link href="/" className="hover:text-vare-purple">Home</Link>
                <span className="mx-2">/</span>
                <Link href="/services" className="hover:text-vare-purple">Services</Link>
                <span className="mx-2">/</span>
                <span className="text-gray-800 dark:text-white/75">SEO</span>
              </nav>

              <p className="mb-6 flex w-fit items-center gap-2 rounded-full bg-vare-purple/10 py-1.5 pl-1.5 pr-4 text-[0.95rem] font-bold text-vare-purple dark:bg-white/10 dark:text-white">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-vare-purple text-white">
                  <Search size={15} aria-hidden />
                </span>
                SEO agency for US businesses
              </p>

              <h1 className="mb-7 text-[clamp(2.3rem,4.2vw,3.5rem)] font-black leading-[1.07] tracking-[-0.035em]">
                SEO services that get you found on Google{' '}
                <span className="bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light bg-clip-text text-transparent">
                  and in AI answers.
                </span>
              </h1>

              <p className={`mb-9 max-w-xl ${LEAD}`}>
                Every month we optimize your pages, build backlinks and publish blog posts, and send a report that
                counts all of it. You see the work as well as the rankings.
              </p>

              <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                <PrimaryButton href="/contact">Get a free SEO audit</PrimaryButton>
                <Link href="#plans" className="font-bold underline decoration-2 underline-offset-[6px] transition-colors hover:text-vare-purple">
                  See packages from $799 a month
                </Link>
              </div>

              <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-[0.95rem] font-semibold text-gray-700 dark:text-white/65">
                {['Free audit first', 'Every deliverable counted', 'No bought links'].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-vare-purple text-white">
                      <Check size={12} strokeWidth={3.5} aria-hidden />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <WorkCard />
          </div>

          <div className="mt-20 flex flex-wrap items-center gap-x-2.5 gap-y-2.5 border-t border-gray-200 pt-9 dark:border-white/10">
            <p className="mr-4 font-bold text-gray-500 dark:text-white/55">Where we get you found</p>
            {surfaces.map((s) => (
              <span key={s} className="rounded-full bg-gray-100 px-4 py-2 text-[0.95rem] font-semibold text-gray-800 dark:bg-white/10 dark:text-white">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SITUATIONS: which one is yours ================= */}
      <section className="bg-gray-50 py-20 sm:py-28 dark:bg-[#0d1225]/50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <h2 className={`mb-5 ${H2}`}>Which of these sounds like your site?</h2>
            <p className={LEAD}>
              Most businesses come to an SEO company with one of four problems. Each has a different first fix, and
              the free audit tells us which one is yours.
            </p>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {situations.map((c) => (
              <li key={c.title} className="flex flex-col rounded-[1.75rem] bg-white p-7 text-black shadow-[0_24px_50px_-40px_rgba(26,16,40,0.6)] ring-1 ring-black/5">
                <span className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-vare-purple/10 text-vare-purple">
                  {c.icon === 'drop' && <TrendingDown size={22} aria-hidden />}
                  {c.icon === 'new' && <EyeOff size={22} aria-hidden />}
                  {c.icon === 'clicks' && <MousePointerClick size={22} aria-hidden />}
                  {c.icon === 'ai' && <Sparkles size={22} aria-hidden />}
                </span>
                <h3 className="mb-3 text-[1.15rem] font-extrabold leading-snug tracking-tight text-black">{c.title}</h3>
                <p className="mb-6 leading-[1.65] text-gray-600">{c.why}</p>
                <p className="mt-auto border-t border-gray-100 pt-5 text-[0.95rem] leading-snug">
                  <span className="mb-1 block font-bold text-vare-pink">We start with</span>
                  <span className="font-semibold text-gray-800">{c.first}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= WHAT IT INCLUDES: five steps, left to right ================= */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className={`mb-5 ${H2}`}>What do SEO services include?</h2>
            <p className={LEAD}>
              SEO services, short for search engine optimization services, cover five kinds of work: technical fixes,
              on-page optimization, link building, content and
              optimization for AI answers. Each one gets your site past a point where it’s losing customers today. As
              a full-service SEO agency, we do all five on every plan.
            </p>
          </div>

          <ol className="grid gap-3 lg:grid-cols-5 lg:gap-0">
            {stages.map((s) => (
              <li key={s.stage} className="lg:contents">
                <p className={`sv-chev rounded-xl px-5 py-3.5 text-lg font-extrabold tracking-tight text-white lg:row-start-1 lg:rounded-none lg:py-4 ${s.bg}`}>
                  {s.stage}
                </p>
                <div className="px-1 pb-5 pt-4 lg:row-start-2 lg:pb-0 lg:pr-9 lg:pt-9">
                  <h3 className="mb-2.5 text-xl font-extrabold leading-tight tracking-tight">{s.service}</h3>
                  <p className="leading-[1.7] text-gray-600 dark:text-white/60">{s.why}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-20">
            <CtaRow line="Which step is your site stuck on?" />
          </div>
        </div>
      </section>

      {/* ================= PACKAGES: one boxed table ================= */}
      <section id="plans" className="scroll-mt-24 bg-[#f4eefc] py-20 sm:py-32 dark:bg-[#150b24]">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <h2 className={`mb-5 ${H2}`}>SEO packages with every number written down</h2>
            <p className="text-lg leading-[1.75] text-gray-700 dark:text-white/65">
              Our SEO services cost $799, $999 or $1,399 a month. Every package covers the same work. What changes is
              how much of it we do.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-vare-purple/25 bg-white text-black shadow-[0_40px_90px_-55px_rgba(99,53,133,0.9)]">
            <table className="w-full table-fixed border-collapse text-left text-[13.5px] leading-snug sm:text-base">
              <caption className="sr-only">Vareweb SEO packages compared: Startup, Growth and Authority</caption>
              <colgroup>
                <col className="w-[33%] min-[400px]:w-[37%] sm:w-[43%]" />
                <col />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr className="bg-vare-purple text-white">
                  <th scope="col" className="px-3.5 py-4 font-bold sm:px-7 sm:py-5 sm:text-lg">What you get</th>
                  {plans.map((p) => (
                    <th key={p.name} scope="col" className="border-l border-white/20 px-0.5 py-4 text-center text-[12.5px] font-bold min-[400px]:px-1 min-[400px]:text-[13.5px] sm:py-5 sm:text-lg">
                      {p.name}
                    </th>
                  ))}
                </tr>
                <tr className="bg-[#faf7fe]">
                  <th scope="row" className="px-2.5 py-5 font-bold hyphens-auto min-[400px]:px-3.5 sm:px-7 sm:py-6">Price a month</th>
                  {plans.map((p) => (
                    <td key={p.name} className="border-l border-gray-200 px-1 py-5 text-center text-[1.05rem] font-black tracking-tight text-vare-purple min-[400px]:text-[1.2rem] sm:py-6 sm:text-[1.9rem]">
                      {usd(p.price)}
                    </td>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t border-gray-200">
                    <th scope="row" className={`px-2.5 py-3.5 hyphens-auto min-[400px]:px-3.5 sm:px-7 sm:py-4 ${r.key ? 'font-bold' : 'font-medium text-gray-700'}`}>
                      {r.label}
                    </th>
                    {r.v.map((v, i) => (
                      <td
                        key={i}
                        className={`border-l border-gray-200 px-1 py-3.5 text-center sm:py-4 ${
                          r.key ? 'text-[1.05rem] font-black text-vare-purple sm:text-xl' : 'font-semibold'
                        }`}
                      >
                        <Cell v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot className="hidden lg:table-footer-group">
                <tr className="border-t border-gray-200 bg-[#faf7fe]">
                  <td className="px-7 py-6 text-[0.95rem] text-gray-600">Every package starts with a free audit.</td>
                  {plans.map((p) => (
                    <td key={p.name} className="border-l border-gray-200 px-3 py-6 text-center">
                      <Link
                        href="/contact"
                        className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-5 py-3 text-sm font-bold transition-all hover:-translate-y-0.5 ${
                          p.featured
                            ? 'bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white hover:shadow-[0_10px_40px_rgba(236,0,140,0.4)]'
                            : 'border-2 border-black hover:bg-black hover:text-white'
                        }`}
                      >
                        Get started <ArrowRight size={15} aria-hidden />
                      </Link>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="mt-8 flex justify-center lg:hidden">
            <PrimaryButton href="/contact">Start with a free audit</PrimaryButton>
          </div>

          <p className="mx-auto mt-9 max-w-3xl text-center leading-[1.75] text-gray-600 dark:text-white/55">
            One website per package. Selling products online? See{' '}
            <A href="/services/ecommerce-seo">ecommerce SEO</A>. Serving one town or city? See{' '}
            <A href="/services/local-seo">local SEO</A>.
          </p>
        </div>
      </section>

      {/* ================= WHY US: three reasons ================= */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className={`mx-auto mb-16 max-w-3xl text-center ${H2}`}>Why businesses pick Vareweb as their SEO agency</h2>
          <ul className="grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-gray-200 dark:md:divide-white/10">
            {reasons.map((r) => (
              <li key={r.title} className="md:px-10 md:first:pl-0 md:last:pr-0">
                <span className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-vare-purple to-vare-pink text-white">
                  {r.icon === 'list' && <ListChecks size={22} aria-hidden />}
                  {r.icon === 'dev' && <Wrench size={22} aria-hidden />}
                  {r.icon === 'ai' && <Sparkles size={22} aria-hidden />}
                </span>
                <h3 className="mb-3 text-[1.3rem] font-extrabold leading-snug tracking-tight">{r.title}</h3>
                <p className={LEAD}>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= HOW LONG: the answer, then the chart ================= */}
      <section className="bg-gray-50 py-20 sm:py-28 dark:bg-[#0d1225]/50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <h2 className={`mb-5 ${H2}`}>{howLong.q}</h2>
            <p className={LEAD}>{howLong.a}</p>
          </div>

          <div className="rounded-[2rem] bg-gradient-to-b from-[#f4eefc] to-white px-6 pb-7 pt-8 ring-1 ring-vare-purple/10 sm:px-12 sm:pb-9 sm:pt-11">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 text-[#1a1028]">
              <p className="text-lg font-extrabold tracking-tight">What a campaign looks like, month by month</p>
              <p className="text-sm text-[#1a1028]/55">Illustration, not client data</p>
            </div>
            <ClimbChart />
          </div>
        </div>
      </section>

      {/* ================= THE REPORT: three questions, answered monthly ================= */}
      <section className="overflow-hidden py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24">
          <div className="order-2 lg:order-1">
            <ReportCard />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className={`mb-6 ${H2}`}>A report you can check line by line</h2>
            <p className={`mb-10 ${LEAD}`}>
              As your SEO agency, we send one report a month in plain English, or every two weeks on Authority. It
              answers the three questions every client ends up asking.
            </p>
            <dl className="space-y-7">
              {reportAnswers.map(([q, a]) => (
                <div key={q} className="border-l-4 border-vare-pink pl-6">
                  <dt className="mb-1 text-[1.2rem] font-extrabold leading-snug tracking-tight">{q}</dt>
                  <dd className="leading-[1.7] text-gray-600 dark:text-white/60">{a}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <PrimaryButton href="/contact">Get a free SEO audit</PrimaryButton>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CASES: scorecards ================= */}
      <section id="work" className="scroll-mt-24 bg-[#0a0612] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16 grid items-end gap-6 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <h2 className={`text-white ${H2}`}>Campaigns you can check</h2>
            <p className="text-lg leading-[1.75] text-white/65">
              Three clients, with the work counted the same way your report will be. Each case study lists what we
              did, month by month.
            </p>
          </div>

          <div className="grid gap-7 lg:grid-cols-3">
            {cases.map((c) => (
              <article key={c.slug} className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-white/[0.06] ring-1 ring-white/10 transition-colors hover:bg-white/[0.1]">
                <div className="relative aspect-[16/10] overflow-hidden bg-white/10">
                  { }
                  <img src={c.img} alt={c.alt} loading="lazy" width={1000} height={625} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                  <p className="absolute left-4 top-4 rounded-full bg-[#0a0612]/80 px-4 py-1.5 text-sm font-bold backdrop-blur-sm">{c.months}</p>
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <p className="mb-2 text-sm font-bold text-[#ff8fcf]">{c.where}</p>
                  <h3 className="mb-7 text-[1.4rem] font-extrabold leading-tight tracking-tight text-white">
                    <Link href={`/portfolio/${c.slug}`} className="after:absolute after:inset-0">
                      {c.name}
                    </Link>
                  </h3>
                  <dl className="mb-7 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
                    {c.stats.map(([n, label]) => (
                      <div key={label} className="flex flex-col-reverse justify-end">
                        <dt className="mt-1.5 text-sm leading-snug text-white/65">{label}</dt>
                        <dd className="bg-gradient-to-r from-[#c9a6ff] to-[#ff8fcf] bg-clip-text text-[2rem] font-black leading-none tracking-[-0.03em] text-transparent">
                          {n}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-auto inline-flex items-center gap-1.5 font-bold">
                    Read the case study <ArrowUpRight size={17} aria-hidden className="transition-transform group-hover:rotate-45" />
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-x-3 gap-y-3">
            <p className="mr-4 font-bold text-white/60">SEO for your kind of business</p>
            {related.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-2.5 text-[0.95rem] font-semibold transition-colors hover:border-white hover:bg-white hover:text-[#0a0612]"
              >
                {label} <ArrowUpRight size={15} aria-hidden />
              </Link>
            ))}
          </div>

          <div className="mt-16">
            <CtaRow onDark line="Want your numbers on a card like these?" />
          </div>
        </div>
      </section>

      {/* ================= AI SEARCH: a result next to an answer ================= */}
      <section className="overflow-hidden py-20 sm:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div>
            <h2 className={`mb-6 ${H2}`}>Ranked on Google. Quoted by AI.</h2>
            <p className="mb-5 text-lg leading-[1.75] text-gray-800 dark:text-white/75">
              People now ask ChatGPT, Gemini and Google’s AI Overviews the questions they used to type into a search
              box. Those tools answer in a paragraph and name a few sources. Getting named is called answer engine
              optimization (AEO) or generative engine optimization (GEO), and it’s part of every plan.
            </p>
            <p className="mb-9 leading-[1.75] text-gray-600 dark:text-white/55">
              In Ahrefs’ study of 75,000 brands (May 2025), mentions of a brand across the web tracked AI Overview
              visibility about three times more closely than backlinks did. So we work on where your name appears,
              not only on who links to you. More on{' '}
              <A href="/blogs/how-to-get-your-website-cited-by-ai-search-engines">getting cited by AI search engines</A>.
            </p>
            <ul className="space-y-4">
              {aiJobs.map((t) => (
                <li key={t} className="flex items-start gap-3.5 font-semibold leading-snug">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-vare-purple text-white">
                    <Check size={14} strokeWidth={3.5} aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div
            role="img"
            aria-label="Illustration of the same business in two places: as a result in Google search, and named as a source inside an AI answer"
            className="relative"
          >
            <div aria-hidden className="relative mx-auto max-w-[620px] pb-10 sm:pb-0">
              <div className="absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-vare-purple-light/25 to-vare-pink/25 blur-[80px]" />
              <div className="w-[82%] -rotate-2 sm:w-[60%]">
                <GooglePanel />
              </div>
              <div className="-mt-24 ml-auto w-[82%] rotate-2 sm:-mt-56 sm:w-[56%]">
                <AiPanel />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= QUESTIONS: two columns ================= */}
      <section className="border-t border-gray-200 py-20 sm:py-28 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className={`mb-12 ${H2}`}>Questions before you hire an SEO agency</h2>
          <div className="grid items-start gap-x-8 gap-y-4 md:grid-cols-2">
            {faqs.map((f, i) => (
              <details key={f.q} open={i < 2} className="sv-faq rounded-2xl bg-gray-50 px-7 py-5 open:bg-[#f4eefc] dark:bg-white/[0.06] dark:open:bg-white/[0.1]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[1.1rem] font-bold leading-snug tracking-tight text-[#1a1028] dark:text-white">
                  {f.q}
                  <Plus size={20} aria-hidden className="sv-plus shrink-0 text-vare-purple transition-transform duration-200" />
                </summary>
                <p className="mt-3.5 leading-[1.75] text-gray-700 dark:text-white/65">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 text-gray-700 dark:text-white/65">
            Want to track things yourself between reports? Here’s{' '}
            <A href="/blogs/what-weekly-seo-metrics-should-you-measure">what to measure every week</A>.
          </p>
        </div>
      </section>

      {/* ================= READING: four in a row ================= */}
      <section className="bg-gray-50 py-20 sm:py-28 dark:bg-[#0d1225]/50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <h2 className={`max-w-3xl ${H2}`}>Read these before you choose an SEO company</h2>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 rounded-full border-2 border-black px-6 py-3 text-sm font-bold transition-colors hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black"
            >
              All articles <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>

          <div className="-mx-6 flex snap-x snap-mandatory gap-7 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-x-7 md:gap-y-12 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
            {posts.map((m) => (
              <article key={m.href} className="group relative w-[80%] shrink-0 snap-center md:w-auto">
                <div className="mb-5 aspect-[1200/630] overflow-hidden rounded-2xl bg-[#e9e2f3] shadow-[0_24px_50px_-34px_rgba(26,16,40,0.6)]">
                  { }
                  <img
                    src={m.img}
                    alt={m.alt}
                    loading="lazy"
                    width={800}
                    height={420}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <p className="mb-2 text-sm font-bold text-vare-pink">{m.topic}</p>
                <h3 className="text-[1.15rem] font-bold leading-snug tracking-tight transition-colors group-hover:text-vare-purple dark:group-hover:text-vare-purple-light">
                  <Link href={m.href} className="after:absolute after:inset-0">
                    {m.title}
                  </Link>
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CLOSING: the search bar, full size ================= */}
      <section className="relative overflow-hidden bg-vare-purple py-24 text-white sm:py-32">
        <div aria-hidden className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-vare-pink/60 blur-[140px]" />
        <div aria-hidden className="absolute -bottom-52 -left-40 h-[520px] w-[520px] rounded-full bg-[#2a1540] blur-[120px]" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-6 text-[clamp(2.1rem,4.4vw,3.5rem)] font-black leading-[1.05] tracking-[-0.035em] text-white">
            See what’s holding your site back.
          </h2>
          <p className="mx-auto mb-11 max-w-2xl text-lg leading-[1.75] text-white/85">
            Send us your website and we’ll send back a free audit: what’s broken, what’s missing and which plan fits.
            We’re an SEO agency based in Dallas, working with businesses across the United States.
          </p>
          <div className="flex justify-center">
            <SearchBar big />
          </div>
          <a href="tel:+14694666031" className="mt-8 inline-flex items-center gap-2 text-lg font-bold underline decoration-white/40 underline-offset-[6px] transition-colors hover:decoration-white">
            <Phone size={17} aria-hidden /> Or call +1 (469) 466-6031
          </a>
        </div>
      </section>
    </div>
  );
}
