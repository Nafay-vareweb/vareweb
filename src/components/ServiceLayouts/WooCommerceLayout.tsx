// WooCommerceLayout.tsx (from WooCommerceDevelopmentLayout.tsx)
// Full-page layout for /services/woocommerce-development, rendered by ServiceDetailClient
// inside the site's global header and footer. Title/description come from
// services/[slug]/data.ts; this layout ships its own JSON-LD (ownSchema: true).
//
// Same fonts and brand colours as the rest of vareweb.com. A deliberately neat,
// light layout: white background, hairline borders, one accent colour. A split
// hero with a drawn speed gauge, services as a ruled grid, a four-step speed fix
// (hosting, caching, images and scripts, plugins and database), default versus
// rebuilt category and blog layouts drawn as wireframes, case studies as a dark
// bento of bleeding screenshots, pricing as three aligned columns plus two real tables. It shares
// no structure with the Shopify, ecommerce development or ecommerce SEO pages.
//
// Server component. No hooks, no client JS. FAQ uses <details>. The only motion
// is the gauge needle sweeping once, off under prefers-reduced-motion.

import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  CodeXml,
  Database,
  Gauge,
  Image as ImageIcon,
  Paintbrush,
  Plus,
  Server,
  ShieldCheck,
  Store,
  Zap,
} from 'lucide-react';

const PAGE_URL = 'https://vareweb.com/services/woocommerce-development';

// Update whenever facts on this page change. Schema only; nothing visible shows a year.
const LAST_REVIEWED = '2026-12-10';

const cld = (path: string, w: number) =>
  `https://res.cloudinary.com/np6wf7ks/image/upload/f_auto,q_auto,c_limit,w_${w}/${path}`;
const pf = (path: string, w: number) => cld(`vareweb/portfolio/${path}`, w);

/* ------------------------------------------------------------------ */
/* FAQ (page + JSON-LD)                                                */
/* ------------------------------------------------------------------ */

const faqs: { q: string; a: string }[] = [
  {
    q: 'How much does WooCommerce development cost?',
    a: 'Our WooCommerce packages have fixed prices. A Store Tune-Up for a live store is $499, a Full Store with up to 1,000 products and 100 category pages is $999, and a Custom Store with a migration or custom features costs up to $2,000. Single fixes start at $99.',
  },
  {
    q: 'What is included in the $999 WooCommerce store package?',
    a: 'The Full Store package covers WordPress and WooCommerce set up on your hosting, theme design in your branding, up to 1,000 products uploaded, up to 100 SEO-optimized category pages, custom category and blog layouts, caching and image optimization, payments, shipping and taxes, up to 10 plugins, two rounds of revisions and 30 days of support.',
  },
  {
    q: 'What is not included in the package prices?',
    a: 'Hosting, your domain, paid plugins or extensions, a paid theme licence, product photography and writing product descriptions from scratch are not included. You send product details in a spreadsheet and we upload them.',
  },
  {
    q: 'How long does it take to build a WooCommerce store?',
    a: 'A Full Store takes 6 to 8 weeks from kickoff to launch and a Custom Store takes 8 to 12 weeks. A Store Tune-Up takes 15 days, and most single fixes take 2 to 3 days.',
  },
  {
    q: 'Why is my WooCommerce store so slow?',
    a: 'It is rarely WooCommerce itself. The usual causes are hosting that is too small for the store, no caching, heavy images and scripts, and too many plugins with a bloated database behind them. An audit normally finds the main cause in the first review.',
  },
  {
    q: 'Do I need special hosting for WooCommerce?',
    a: 'Not always. We recommend hosting built for WooCommerce over generic shared plans for busy stores, but a small catalog can pass Core Web Vitals on shared hosting when caching is set up properly. We work with your current host if it is a good fit and recommend a move if it is the limit.',
  },
  {
    q: 'How many plugins does a WooCommerce store need?',
    a: 'Fewer than most stores have. Around 10 to 15 well-maintained plugins cover what a typical store needs, with a little custom code in place of plugins that do one small thing badly.',
  },
  {
    q: 'Should I hire a WooCommerce development agency or a freelancer?',
    a: 'A freelancer is fine for a single fix. A WooCommerce development agency makes sense when the job needs several skills at once, such as design, development, speed and SEO, and someone to maintain the store afterwards. With us you get one team and a fixed price.',
  },
  {
    q: 'Should I use WooCommerce or Shopify?',
    a: 'WooCommerce is the better fit if content, blogging, custom logic or avoiding platform fees matter to you. Shopify is simpler if you mainly want low-maintenance product sales. We build on both and will tell you which one suits your store.',
  },
  {
    q: 'Can you migrate my store from Shopify to WooCommerce?',
    a: 'Yes, and in the other direction too. We move products, customers and content, then map every old URL to its new one with redirects so your search rankings carry over.',
  },
  {
    q: 'Do you handle updates and security after launch?',
    a: 'Yes. A monthly care plan covers WordPress, WooCommerce and plugin updates, backups, security checks and small fixes, because a self-hosted store needs regular maintenance.',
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
      name: 'WooCommerce Development Services',
      isPartOf: { '@id': 'https://vareweb.com/#website' },
      about: { '@id': `${PAGE_URL}#service` },
      dateModified: LAST_REVIEWED,
      mentions: [
        { '@type': 'SoftwareApplication', name: 'WooCommerce', sameAs: 'https://en.wikipedia.org/wiki/WooCommerce' },
        { '@type': 'SoftwareApplication', name: 'WordPress', sameAs: 'https://en.wikipedia.org/wiki/WordPress' },
      ],
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      name: 'WooCommerce Development Services',
      serviceType: 'WooCommerce development',
      description:
        'Vareweb is a WooCommerce development agency offering store builds, theme customization, speed optimization with hosting and caching setup, custom category and blog layouts, migrations, custom features and ongoing maintenance.',
      url: PAGE_URL,
      provider: { '@id': 'https://vareweb.com/#organization' },
      areaServed: { '@type': 'Country', name: 'United States' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'WooCommerce development services',
        itemListElement: [
          { '@type': 'Offer', price: 0, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'Free WooCommerce audit' } },
          { '@type': 'Offer', price: 499, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'WooCommerce Store Tune-Up: speed, caching and SEO for up to 50 category pages and 500 products' } },
          { '@type': 'Offer', price: 999, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'Full WooCommerce Store: up to 1,000 products and 100 SEO-optimized category pages' } },
          {
            '@type': 'Offer',
            priceSpecification: { '@type': 'PriceSpecification', maxPrice: 2000, priceCurrency: 'USD' },
            itemOffered: { '@type': 'Service', name: 'Custom WooCommerce Store: up to 3,000 products, migration and custom features' },
          },
          {
            '@type': 'Offer',
            priceSpecification: { '@type': 'PriceSpecification', minPrice: 99, priceCurrency: 'USD' },
            itemOffered: { '@type': 'Service', name: 'Single WooCommerce fixes and small jobs' },
          },
          { '@type': 'Offer', price: 349, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'WooCommerce speed optimization' } },
          { '@type': 'Offer', price: 199, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'WooCommerce monthly care plan' } },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://vareweb.com/services' },
        { '@type': 'ListItem', position: 3, name: 'WooCommerce Development Services', item: PAGE_URL },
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
/* Page-scoped CSS                                                     */
/* ------------------------------------------------------------------ */

const ring = 'radial-gradient(farthest-side,transparent calc(100% - 40px),#000 calc(100% - 39px))';
const pageCss = `
@keyframes wc-sweep{from{transform:rotate(-82deg)}to{transform:rotate(58deg)}}
.wc-ring{mask:${ring};-webkit-mask:${ring}}
.wc-track{background:rgba(255,255,255,.75)}
.wc-arc{background:conic-gradient(from 270deg,#d9c8f5 0deg,#7c4dbb 70deg,#ec008c 180deg,transparent 180deg)}
.wc-needle{transform:rotate(58deg);animation:wc-sweep 1.7s cubic-bezier(.2,.8,.2,1) .25s both}
@media (prefers-reduced-motion:reduce){.wc-needle{animation:none}}
`;

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

function A({ href, children, onDark = false }: { href: string; children: ReactNode; onDark?: boolean }) {
  return (
    <Link
      href={href}
      className={
        onDark
          ? 'font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white'
          : 'font-semibold text-vare-purple underline decoration-vare-purple/30 underline-offset-4 transition-colors hover:decoration-vare-purple dark:text-vare-purple-light'
      }
    >
      {children}
    </Link>
  );
}

const H2 = ({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) => (
  <h2 id={id} className={`scroll-mt-32 text-[2.1rem] font-black leading-[1.08] tracking-[-0.03em] md:text-[2.9rem] ${className}`}>
    {children}
  </h2>
);

function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-8 py-4 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(236,0,140,0.35)]"
    >
      {children}
      <ArrowRight size={16} aria-hidden />
    </Link>
  );
}

function GhostButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-7 py-4 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20 dark:hover:bg-white/10 dark:hover:text-white"
    >
      {children}
    </Link>
  );
}

/** Light call to action bar at the end of a section. */
function CtaBar({ title, note, button }: { title: string; note: string; button: string }) {
  return (
    <div className="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 rounded-3xl bg-vare-purple/[0.06] px-8 py-8 sm:px-10 dark:bg-white/[0.06]">
      <p>
        <span className="block text-2xl font-black leading-tight tracking-tight">{title}</span>
        <span className="mt-1.5 block text-lg text-gray-600 dark:text-white/60">{note}</span>
      </p>
      <PrimaryButton href="/contact">{button}</PrimaryButton>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero illustration: a speed gauge with the four fixes around it      */
/* ------------------------------------------------------------------ */

function SpeedPanel() {
  const chips: { icon: ReactNode; label: string; pos: string }[] = [
    { icon: <Server size={16} />, label: 'Hosting', pos: 'left-5 top-6 sm:left-8 sm:top-9' },
    { icon: <Zap size={16} />, label: 'Caching', pos: 'right-5 top-6 sm:right-8 sm:top-9' },
    { icon: <ImageIcon size={16} />, label: 'Images', pos: 'bottom-6 left-5 sm:bottom-9 sm:left-8' },
    { icon: <Database size={16} />, label: 'Plugins', pos: 'bottom-6 right-5 sm:bottom-9 sm:right-8' },
  ];
  return (
    <div
      role="img"
      aria-label="Illustration: a speed gauge with its needle in the fast range and Core Web Vitals passed, surrounded by the four things we fix: hosting, caching, images and plugins"
      className="relative isolate flex min-h-[460px] items-center justify-center overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#eadcfb] via-[#f8dff0] to-[#ffe6f3] px-6 py-24 sm:min-h-[540px] dark:from-vare-purple/50 dark:via-[#2a1238] dark:to-vare-pink/30"
    >
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-white/60 blur-[70px] dark:bg-white/10" />
      <div aria-hidden className="w-full max-w-[400px] text-[#1a1028]">
        <div className="relative aspect-[2/1] w-full overflow-hidden">
          <div className="wc-ring wc-track absolute inset-x-0 top-0 aspect-square rounded-full" />
          <div className="wc-ring wc-arc absolute inset-x-0 top-0 aspect-square rounded-full" />
          <div className="wc-needle absolute bottom-0 left-1/2 -ml-[3px] h-[74%] w-1.5 origin-bottom rounded-full bg-[#1a1028]" />
          <div className="absolute -bottom-4 left-1/2 h-8 w-8 -translate-x-1/2 rounded-full bg-[#1a1028] ring-[5px] ring-white" />
        </div>
        <p className="mt-3 flex justify-between px-1 text-xs font-bold text-[#1a1028]/55">
          <span>Slow</span>
          <span>Fast</span>
        </p>
        <div className="mt-5 rounded-3xl bg-white px-6 py-5 text-center shadow-[0_30px_60px_-30px_rgba(99,53,133,0.5)]">
          <p className="mb-1 text-sm font-semibold text-gray-500">Core Web Vitals</p>
          <p className="mb-4 flex items-center justify-center gap-2.5 text-3xl font-black tracking-tight">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#1f9d48] text-white">
              <Check size={16} strokeWidth={3.5} />
            </span>
            Passed
          </p>
          <p className="flex justify-center gap-2 text-xs font-bold">
            {['Loads fast', 'Responds fast', 'Stays steady'].map((v) => (
              <span key={v} className="rounded-full bg-[#e7f6ec] px-2.5 py-1 text-[#157a35]">{v}</span>
            ))}
          </p>
        </div>
      </div>
      {chips.map((c) => (
        <span
          key={c.label}
          aria-hidden
          className={`absolute ${c.pos} flex items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4 text-sm font-bold text-[#1a1028] shadow-[0_14px_30px_-14px_rgba(99,53,133,0.55)]`}
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-vare-purple text-white">{c.icon}</span>
          {c.label}
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Wireframes: default layout versus the one we build                  */
/* ------------------------------------------------------------------ */

const bar = 'block h-2 rounded-full';

function Frame({ label, ours = false, children }: { label: string; ours?: boolean; children: ReactNode }) {
  return (
    <div className="flex-1">
      <p className={ours ? 'mb-3 text-sm font-bold text-vare-purple dark:text-vare-purple-light' : 'mb-3 text-sm font-bold text-gray-500 dark:text-white/50'}>
        {label}
      </p>
      <div
        className={
          ours
            ? 'h-[340px] overflow-hidden rounded-2xl border-2 border-vare-purple/60 bg-white p-4'
            : 'h-[340px] overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 p-4'
        }
      >
        {children}
      </div>
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="mb-1.5 inline-block rounded bg-vare-purple px-1.5 py-0.5 text-[9px] font-bold leading-none text-white">{children}</span>
  );
}

function CategoryWireframes() {
  const tiles = [0, 1, 2, 3, 4, 5];
  return (
    <div aria-hidden className="flex gap-4 sm:gap-6">
      <Frame label="Default layout">
        <span className={`${bar} mb-5 w-1/2 bg-gray-300`} />
        <div className="grid grid-cols-3 gap-2.5">
          {tiles.map((i) => (
            <span key={i}>
              <span className="mb-2 block aspect-square rounded-lg bg-gray-200" />
              <span className={`${bar} w-3/4 bg-gray-200`} />
            </span>
          ))}
        </div>
        <span className="mt-6 flex justify-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-gray-300" />
          <span className="h-2 w-2 rounded-full bg-gray-200" />
          <span className="h-2 w-2 rounded-full bg-gray-200" />
        </span>
      </Frame>
      <Frame label="What we build" ours>
        <span className={`${bar} mb-2 w-1/2 bg-gray-800`} />
        <Tag>Intro copy</Tag>
        <span className={`${bar} mb-1.5 w-full bg-vare-purple/25`} />
        <span className={`${bar} mb-3 w-4/5 bg-vare-purple/25`} />
        <Tag>Clean filters</Tag>
        <span className="mb-3 flex gap-1.5">
          <span className="h-4 w-10 rounded-full bg-gray-200" />
          <span className="h-4 w-12 rounded-full bg-gray-200" />
          <span className="h-4 w-9 rounded-full bg-gray-200" />
        </span>
        <div className="mb-3 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <span key={i}>
              <span className="mb-1.5 block aspect-[4/3] rounded-md bg-gray-200" />
              <span className={`${bar} mb-1 w-3/4 bg-gray-300`} />
              <span className={`${bar} w-1/2 bg-vare-pink/50`} />
            </span>
          ))}
        </div>
        <Tag>FAQ with schema</Tag>
        <span className="mb-1.5 flex items-center justify-between rounded bg-gray-100 px-2 py-1.5">
          <span className={`${bar} w-2/3 bg-gray-300`} />
          <Plus size={10} className="text-gray-400" />
        </span>
        <span className="flex items-center justify-between rounded bg-gray-100 px-2 py-1.5">
          <span className={`${bar} w-1/2 bg-gray-300`} />
          <Plus size={10} className="text-gray-400" />
        </span>
      </Frame>
    </div>
  );
}

function BlogWireframes() {
  return (
    <div aria-hidden className="flex gap-4 sm:gap-6">
      <Frame label="Default layout">
        <span className={`${bar} mb-2 w-3/4 bg-gray-300`} />
        <span className={`${bar} mb-6 w-1/4 bg-gray-200`} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <span key={i} className={`${bar} mb-2.5 bg-gray-200 ${i % 4 === 3 ? 'w-2/3' : 'w-full'}`} />
        ))}
      </Frame>
      <Frame label="What we build" ours>
        <span className={`${bar} mb-2.5 w-3/4 bg-gray-800`} />
        <span className="mb-3 flex items-center gap-2">
          <span className="h-4 w-4 rounded-full bg-vare-purple/40" />
          <span className={`${bar} w-1/3 bg-gray-300`} />
        </span>
        <Tag>Short answer</Tag>
        <span className="mb-3 block rounded-lg bg-vare-purple/10 p-2.5">
          <span className={`${bar} mb-1.5 w-full bg-vare-purple/30`} />
          <span className={`${bar} w-3/5 bg-vare-purple/30`} />
        </span>
        <Tag>Contents</Tag>
        <span className={`${bar} mb-1.5 w-2/5 bg-gray-300`} />
        <span className={`${bar} mb-3 w-1/3 bg-gray-300`} />
        <span className={`${bar} mb-2 w-full bg-gray-200`} />
        <span className={`${bar} mb-3 w-4/5 bg-gray-200`} />
        <Tag>Product link</Tag>
        <span className="flex items-center gap-2.5 rounded-lg border border-gray-200 p-2">
          <span className="h-8 w-8 shrink-0 rounded-md bg-gray-200" />
          <span className="flex-1">
            <span className={`${bar} mb-1.5 w-3/4 bg-gray-300`} />
            <span className={`${bar} w-1/3 bg-vare-pink/50`} />
          </span>
        </span>
      </Frame>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const services: { icon: ReactNode; title: string; body: string }[] = [
  {
    icon: <Store size={22} aria-hidden />,
    title: 'WooCommerce store development',
    body: 'A new store on WordPress, from hosting and theme to products, payments and launch.',
  },
  {
    icon: <Paintbrush size={22} aria-hidden />,
    title: 'Theme and layout customization',
    body: 'Category, product and blog templates rebuilt around how people shop and search.',
  },
  {
    icon: <Gauge size={22} aria-hidden />,
    title: 'WooCommerce speed optimization',
    body: 'Hosting, caching, images and plugins tuned until the store passes Core Web Vitals.',
  },
  {
    icon: <CodeXml size={22} aria-hidden />,
    title: 'Custom WooCommerce development',
    body: 'Subscriptions, bookings, wholesale pricing and other features a plugin can’t handle cleanly.',
  },
  {
    icon: <ArrowLeftRight size={22} aria-hidden />,
    title: 'WooCommerce migration',
    body: 'A move from Shopify, Wix or Squarespace with products, customers and redirects intact.',
  },
  {
    icon: <ShieldCheck size={22} aria-hidden />,
    title: 'Maintenance and security',
    body: 'Updates, backups and security checks every month, so nothing breaks quietly.',
  },
];

const speedSteps: { icon: ReactNode; name: string; problem: string; fix: string }[] = [
  {
    icon: <Server size={22} aria-hidden />,
    name: 'Hosting',
    problem: 'Cheap shared plans put hundreds of sites on one server, so every page waits on a slow first response.',
    fix: 'We test the server first. If the host is the limit, we move the store to hosting sized for WooCommerce on a current PHP version.',
  },
  {
    icon: <Zap size={22} aria-hidden />,
    name: 'Caching',
    problem: 'Without caching, WordPress rebuilds every page from the database for every visitor.',
    fix: 'Page caching for home, category and product pages, with cart, checkout and account left out so they stay correct. Object caching and a CDN on top.',
  },
  {
    icon: <ImageIcon size={22} aria-hidden />,
    name: 'Images and scripts',
    problem: 'Oversized photos and scripts from every plugin load on every page, needed or not.',
    fix: 'Images converted to WebP, resized and lazy-loaded. Scripts deferred and loaded only on the pages that use them.',
  },
  {
    icon: <Database size={22} aria-hidden />,
    name: 'Plugins and database',
    problem: 'Stores collect plugins for years. Each one adds code, queries and clutter in the database.',
    fix: 'We cut the list to the 10 to 15 that earn their place, clean the database and turn on High-Performance Order Storage.',
  },
];

const categoryPoints = [
  'Intro copy above the grid that says what the category is and who it’s for',
  'Filters that don’t create thousands of duplicate URLs',
  'Product cards with price, stock and review stars backed by schema',
  'A short buying guide and FAQ below the grid, with FAQ schema',
  'Links to related categories and guides',
];

const blogPoints = [
  'A short answer at the top of every post, where AI engines look first',
  'A table of contents with jump links',
  'The author’s name and a last-updated date',
  'Product and category links inside the post',
  'An FAQ block with schema, and related posts by topic',
];

const stores: { name: string; slug: string; place: string; img: string; alt: string; line: string; facts: [string, string][] }[] = [
  {
    name: 'Honey Lane Farms',
    slug: 'woocommerce-honey-lane-farms',
    place: 'Louisville, KY',
    img: pf('woocommerce-honey-lane-farms/home-desktop.webp', 1400),
    alt: 'Honey Lane Farms WooCommerce store home page',
    line: 'A family farm’s store that passes Core Web Vitals on shared hosting, with LiteSpeed Cache doing the work.',
    facts: [
      ['41', 'products'],
      ['14', 'categories'],
      ['3/3', 'Core Web Vitals'],
    ],
  },
  {
    name: 'Honey Bee Soap Co',
    slug: 'woocommerce-honey-bee-soap-co',
    place: 'Soap and candles',
    img: pf('woocommerce-honey-bee-soap-co/home-desktop.webp', 1000),
    alt: 'Honey Bee Soap Co WooCommerce store home page',
    line: 'Built from scratch with Rank Math schema, WebP images, and page and browser caching.',
    facts: [
      ['40+', 'products'],
      ['3/3', 'Core Web Vitals'],
    ],
  },
  {
    name: 'It’s About Time Boutique',
    slug: 'woocommerce-its-about-time-boutique',
    place: 'Cartersville, GA',
    img: pf('woocommerce-its-about-time-boutique/luminox-category.webp', 1000),
    alt: 'Luminox category page on the It’s About Time Boutique WooCommerce store',
    line: 'Brand and product-type category pages with intro copy, plus tracking for calls, leads and purchases.',
    facts: [
      ['40+', 'products'],
      ['3/3', 'Core Web Vitals'],
    ],
  },
];

// Confirm every figure, limit and inclusion here before publishing.
const planRows = [
  'Best for',
  'Products',
  'SEO-optimized category pages',
  'Custom layouts',
  'Speed setup',
  'Hosting',
  'Plugins set up',
  'Migration with redirects',
  'Custom features',
  'Revisions',
  'Support after launch',
];

const plans: { name: string; price: string; time: string; cta: string; featured?: boolean; cells: string[] }[] = [
  {
    name: 'Store Tune-Up',
    price: '$499',
    time: 'Done in 15 days',
    cta: 'Book a tune-up',
    cells: [
      'A live store that is slow or untidy',
      'Up to 500 optimized',
      'Up to 50',
      'Category page layout',
      'Caching, images, plugin audit',
      'Review and advice',
      'Clean-up of what’s there',
      'Not included',
      'Not included',
      '1 round',
      '14 days',
    ],
  },
  {
    name: 'Full Store',
    price: '$999',
    time: 'Live in 6 to 8 weeks',
    cta: 'Start my store',
    featured: true,
    cells: [
      'A new store or a rebuild',
      'Up to 1,000 uploaded',
      'Up to 100',
      'Category and blog layouts',
      'Caching, images, lean plugin list',
      'Setup on your host',
      'Up to 10',
      'Add for $699',
      'Add from $149 each',
      '2 rounds',
      '30 days',
    ],
  },
  {
    name: 'Custom Store',
    price: 'Up to $2,000',
    time: 'Live in 8 to 12 weeks',
    cta: 'Request a quote',
    cells: [
      'A bigger catalog, a platform move or custom features',
      'Up to 3,000 uploaded',
      'Up to 250',
      'Category, product and blog layouts',
      'Plus object caching and a CDN',
      'Setup or move to a new host',
      'Up to 15',
      'Included',
      'Up to 5, such as subscriptions or wholesale',
      '3 rounds',
      '60 days',
    ],
  },
];

const singleJobs: [string, string, string][] = [
  ['Bug or plugin conflict fix', 'One issue found and fixed', '$99'],
  ['Plugin setup', 'One plugin installed, configured and tested', '$99'],
  ['Hosting migration', 'Your store moved to a new host and tested', '$149'],
  ['Custom category page layout', 'Intro, filters, FAQ and schema on one template', '$199'],
  ['Custom blog layout', 'Short answer, contents, author and product links', '$199'],
  ['Product page redesign', 'One template with reviews, FAQs and add-ons', '$299'],
  ['WooCommerce speed optimization', 'Caching, images, scripts and database clean-up', '$349'],
  ['Migration to WooCommerce', 'Up to 500 products, with redirects', '$699'],
  ['Monthly care plan', 'Updates, backups, security and up to 5 hours of fixes', '$199 a month'],
  ['Extra developer time', 'For anything outside a package', '$40 an hour'],
];

const runningCosts: [string, string][] = [
  ['WooCommerce and WordPress', 'Free'],
  ['Hosting', '$25 to $350 a month for most stores, by WooCommerce’s own estimate. Small catalogs can run well on less.'],
  ['Domain', 'About $10 to $20 a year'],
  ['Paid extensions', '$29 to $299 a year each, only if you need them'],
  ['Card processing', 'About 2.9% plus 30 cents per sale with WooPayments'],
];

const blogCards: { href: string; title: string; topic: string; img: string; alt: string }[] = [
  {
    href: '/blogs/why-your-woocommerce-store-is-so-slow',
    title: 'Why Your WooCommerce Store is So Slow',
    topic: 'Speed',
    img: cld('v1792549560/vareweb/featured/2026/10/e1738f3c-eee5-4deb-a6cd-1cd2ec6c2634.webp', 1000),
    alt: 'Why a WooCommerce store is slow',
  },
  {
    href: '/blogs/woocommerce-seo-checklist',
    title: 'The Ultimate WooCommerce SEO Checklist',
    topic: 'SEO',
    img: cld('v1792031283/vareweb/featured/2026/10/420d6183-427f-4518-ac3f-a45061f99c6e.webp', 1000),
    alt: 'WooCommerce SEO checklist',
  },
  {
    href: '/blogs/the-best-woocommerce-product-page-layout-for-high-conversions',
    title: 'The Best WooCommerce Product Page Layout for High Conversions',
    topic: 'Product pages',
    img: cld('v1792733575/vareweb/featured/2026/10/0a2e8772-59fc-4718-b0de-34959397d40c.webp', 1000),
    alt: 'WooCommerce product page layout',
  },
];

const moreGuides: [string, string][] = [
  ['/blogs/the-13-best-woocommerce-plugins', 'The best WooCommerce plugins'],
  ['/blogs/woocommerce-security-checklist', 'WooCommerce security checklist'],
  ['/blogs/shopify-vs-woocommerce', 'Shopify vs WooCommerce'],
  ['/blogs/how-to-migrate-your-website-without-losing-seo-rankings', 'Migrating without losing rankings'],
];

const relatedServices: [string, string][] = [
  ['/services/ecommerce-development', 'Ecommerce development'],
  ['/services/shopify-development', 'Shopify development'],
  ['/services/ecommerce-seo', 'Ecommerce SEO'],
  ['/services/search-engine-optimization', 'SEO services'],
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function WooCommerceLayout(_props: { service?: unknown }) {
  return (
    <div className="bg-white text-black dark:bg-[#0a0612] dark:text-white">
      <style dangerouslySetInnerHTML={{ __html: pageCss }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ================= HERO: headline left, speed gauge right ================= */}
      <section className="pt-32 pb-16 sm:pb-20">
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-6 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col justify-center py-4">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-500 dark:text-white/45">
              <Link href="/" className="hover:text-vare-purple">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/services" className="hover:text-vare-purple">Services</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-800 dark:text-white/75">WooCommerce development</span>
            </nav>
            <h1 className="mb-7">
              <span className="mb-5 block text-xl font-extrabold tracking-tight text-vare-purple sm:text-2xl dark:text-vare-purple-light">
                WooCommerce development services
              </span>
              <span className="block text-[clamp(2.8rem,5.6vw,4.6rem)] font-black leading-[0.98] tracking-[-0.04em]">
                Stores that load fast and{' '}
                <span className="whitespace-nowrap bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light bg-clip-text text-transparent">
                  get found.
                </span>
              </span>
            </h1>
            <p className="mb-9 max-w-xl text-xl leading-[1.65] text-gray-700 dark:text-white/65">
              We’re a WooCommerce development agency that builds, fixes and speeds up stores. That means the right
              hosting and caching, a lean plugin list, and category and blog pages rebuilt so Google and AI engines
              can read them.
            </p>
            <div className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-4">
              <PrimaryButton href="/contact">Get a free WooCommerce audit</PrimaryButton>
              <GhostButton href="#cost">See packages</GhostButton>
            </div>
            <dl className="flex flex-wrap gap-x-10 gap-y-5 border-t border-gray-200 pt-8 dark:border-white/15">
              {[
                ['$499', 'store tune-up'],
                ['$999', 'full WooCommerce store'],
                ['15 days', 'for a tune-up'],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd>
                    <span className="block text-2xl font-black tracking-tight">{n}</span>
                    <span className="mt-0.5 block text-sm text-gray-600 dark:text-white/55">{l}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <SpeedPanel />
        </div>
      </section>

      {/* ================= WHAT'S INCLUDED: ruled grid ================= */}
      <section className="border-t border-gray-200 py-20 sm:py-24 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:gap-16">
            <H2 id="what-it-is">What do WooCommerce development services include?</H2>
            <div>
              <p className="mb-4 text-xl leading-[1.65] text-gray-800 dark:text-white/75">
                WooCommerce development services cover building, customizing, speeding up and maintaining an online
                store that runs on WordPress and WooCommerce. As a WooCommerce development agency, we handle all six
                of these in-house.
              </p>
              <p className="text-lg leading-[1.7] text-gray-600 dark:text-white/55">
                It’s one part of our <A href="/services/ecommerce-development">ecommerce development services</A>. If
                you’d rather not manage hosting and updates, look at{' '}
                <A href="/services/shopify-development">Shopify development</A>, or read{' '}
                <A href="/blogs/shopify-vs-woocommerce">Shopify vs WooCommerce</A> to compare the two.
              </p>
            </div>
          </div>
          <ul className="grid overflow-hidden rounded-3xl border border-gray-200 sm:grid-cols-2 lg:grid-cols-3 dark:border-white/10">
            {services.map((s) => (
              <li key={s.title} className="-ml-px -mt-px border-l border-t border-gray-200 p-8 dark:border-white/10">
                <span className="mb-6 block text-vare-purple dark:text-vare-purple-light">{s.icon}</span>
                <h3 className="mb-2 text-xl font-extrabold leading-snug">{s.title}</h3>
                <p className="leading-relaxed text-gray-600 dark:text-white/60">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= SPEED: hosting, caching, images, plugins ================= */}
      <section className="bg-gray-50 py-20 sm:py-24 dark:bg-[#0d1225]/50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:gap-16">
            <H2 id="speed">Why is WooCommerce slow, and how do we fix it?</H2>
            <div>
              <p className="mb-4 text-xl leading-[1.65] text-gray-800 dark:text-white/75">
                WooCommerce itself is rarely the problem. A slow store almost always comes down to four things:
                hosting, caching, images and scripts, and plugins. We fix them in that order, because each one limits
                the next.
              </p>
              <p className="text-lg leading-[1.7] text-gray-600 dark:text-white/55">
                Our guide on <A href="/blogs/why-your-woocommerce-store-is-so-slow">why a WooCommerce store is slow</A>{' '}
                shows how to check each one yourself.
              </p>
            </div>
          </div>

          <ol className="grid gap-px overflow-hidden rounded-3xl bg-gray-200 md:grid-cols-2 xl:grid-cols-4 dark:bg-white/10">
            {speedSteps.map((s, i) => (
              <li key={s.name} className="bg-white p-8 dark:bg-[#0f0a1c]">
                <p className="mb-7 flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-vare-purple/10 text-vare-purple dark:bg-white/10 dark:text-white">
                    {s.icon}
                  </span>
                  <span className="text-sm font-bold text-gray-400 dark:text-white/35">Step {i + 1}</span>
                </p>
                <h3 className="mb-4 text-2xl font-black tracking-tight">{s.name}</h3>
                <p className="mb-5 leading-relaxed text-gray-600 dark:text-white/60">{s.problem}</p>
                <p className="flex gap-3 border-t border-gray-200 pt-5 font-semibold leading-relaxed dark:border-white/10">
                  <Check size={18} strokeWidth={3} aria-hidden className="mt-1 shrink-0 text-vare-pink" />
                  {s.fix}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-10 max-w-3xl text-lg leading-[1.7] text-gray-700 dark:text-white/65">
            Good hosting doesn’t have to be expensive hosting.{' '}
            <A href="/portfolio/woocommerce-honey-lane-farms">Honey Lane Farms</A> passes Core Web Vitals on a shared
            plan, because LiteSpeed Cache is set up properly.
          </p>

          <CtaBar
            title="Is your WooCommerce store slow?"
            note="The audit is free and tells you which of the four is holding it back."
            button="Get a free WooCommerce audit"
          />
        </div>
      </section>

      {/* ================= LAYOUTS: default versus rebuilt ================= */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16 max-w-3xl">
            <H2 id="layouts" className="mb-6">Why default WooCommerce category and blog pages don’t rank</H2>
            <p className="text-xl leading-[1.65] text-gray-800 dark:text-white/75">
              A default WooCommerce category page is a title and a product grid. A default blog post is a wall of
              text. Neither gives Google or an AI engine anything to quote, so we rebuild both templates.
            </p>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="mb-4 text-[1.75rem] font-black leading-tight tracking-tight">Custom WooCommerce category pages</h3>
              <p className="mb-6 text-lg leading-[1.7] text-gray-600 dark:text-white/60">
                Category pages are where most product searches land. Ours carry:
              </p>
              <ul className="mb-7 space-y-3.5 text-lg">
                {categoryPoints.map((c) => (
                  <li key={c} className="flex gap-3.5">
                    <Check size={19} strokeWidth={3} aria-hidden className="mt-1.5 shrink-0 text-vare-pink" />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="leading-[1.7] text-gray-600 dark:text-white/55">
                See it on <A href="/portfolio/woocommerce-its-about-time-boutique">It’s About Time Boutique</A>, or
                read <A href="/blogs/how-to-optimize-ecommerce-category-pages-for-seo-in-2026">how to optimize category pages</A>.
              </p>
            </div>
            <CategoryWireframes />
          </div>

          <div className="mt-20 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="lg:order-2">
              <h3 className="mb-4 text-[1.75rem] font-black leading-tight tracking-tight">A blog layout built for answers</h3>
              <p className="mb-6 text-lg leading-[1.7] text-gray-600 dark:text-white/60">
                WooCommerce’s edge over other platforms is the WordPress blog beside the store. Ours carry:
              </p>
              <ul className="mb-7 space-y-3.5 text-lg">
                {blogPoints.map((c) => (
                  <li key={c} className="flex gap-3.5">
                    <Check size={19} strokeWidth={3} aria-hidden className="mt-1.5 shrink-0 text-vare-pink" />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="leading-[1.7] text-gray-600 dark:text-white/55">
                For the full list, see our <A href="/blogs/woocommerce-seo-checklist">WooCommerce SEO checklist</A> and
                the <A href="/blogs/common-woocommerce-seo-issues-and-how-to-fix-them">SEO issues we fix most often</A>.
                Ongoing work is covered by our <A href="/services/ecommerce-seo">ecommerce SEO services</A>.
              </p>
            </div>
            <BlogWireframes />
          </div>
        </div>
      </section>

      {/* ================= CASE STUDIES: dark bento with bleeding screenshots ================= */}
      <section id="work" className="relative isolate scroll-mt-24 overflow-hidden bg-[#0a0612] py-20 text-white sm:py-24">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-0 -z-10 h-[420px] w-[700px] rounded-full bg-vare-purple opacity-40 blur-[140px]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-[380px] w-[620px] rounded-full bg-vare-pink opacity-20 blur-[140px]" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <H2 className="mb-5 text-white">WooCommerce stores we’ve built</H2>
              <p className="text-xl leading-[1.65] text-white/70">
                Three stores our WooCommerce development agency built from scratch. All three pass Core Web Vitals.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-bold transition-colors hover:bg-white/10"
            >
              View all case studies <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {stores.map((c, i) =>
              i === 0 ? (
                <article
                  key={c.slug}
                  className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br from-vare-purple via-[#4a2168] to-[#1d0f2e] ring-1 ring-white/10 lg:row-span-2"
                >
                  <div className="p-8 sm:p-10">
                    <p className="mb-4 w-fit rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold">WooCommerce · {c.place}</p>
                    <h3 className="mb-4 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-[2.75rem]">
                      <Link href={`/portfolio/${c.slug}`} className="after:absolute after:inset-0">
                        {c.name}
                      </Link>
                    </h3>
                    <p className="mb-8 max-w-md text-lg leading-relaxed text-white/75">{c.line}</p>
                    <dl className="flex flex-wrap gap-x-10 gap-y-4">
                      {c.facts.map(([n, l]) => (
                        <div key={l}>
                          <dt className="sr-only">{l}</dt>
                          <dd>
                            <span className="block text-4xl font-black tracking-tight">{n}</span>
                            <span className="block text-sm text-white/60">{l}</span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="mx-8 mt-auto overflow-hidden rounded-t-2xl border border-b-0 border-white/20 shadow-[0_-20px_60px_rgba(0,0,0,0.45)] transition-transform duration-700 group-hover:-translate-y-3 sm:mx-10">
                    { }
                    <img src={c.img} alt={c.alt} loading="lazy" width={1400} height={875} className="block aspect-[16/10] w-full object-cover object-top" />
                  </div>
                  <span aria-hidden className="absolute right-8 top-8 grid h-12 w-12 place-items-center rounded-full bg-white text-[#0a0612] transition-transform group-hover:rotate-45 sm:right-10 sm:top-10">
                    <ArrowUpRight size={20} />
                  </span>
                </article>
              ) : (
                <article
                  key={c.slug}
                  className="group relative grid overflow-hidden rounded-[2rem] bg-white/[0.06] ring-1 ring-white/10 sm:grid-cols-[1.05fr_0.95fr]"
                >
                  <div className="p-8">
                    <p className="mb-3 text-xs font-bold text-[#ff8fcf]">WooCommerce · {c.place}</p>
                    <h3 className="mb-3 text-[1.75rem] font-black leading-tight tracking-tight text-white">
                      <Link href={`/portfolio/${c.slug}`} className="after:absolute after:inset-0">
                        {c.name}
                      </Link>
                    </h3>
                    <p className="mb-6 leading-relaxed text-white/70">{c.line}</p>
                    <dl className="flex gap-8">
                      {c.facts.map(([n, l]) => (
                        <div key={l}>
                          <dt className="sr-only">{l}</dt>
                          <dd>
                            <span className="block text-2xl font-black tracking-tight">{n}</span>
                            <span className="block text-xs text-white/55">{l}</span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="ml-8 mt-2 overflow-hidden rounded-tl-2xl border-l border-t border-white/20 shadow-[-20px_-10px_50px_rgba(0,0,0,0.4)] transition-transform duration-700 group-hover:-translate-x-2 group-hover:-translate-y-2 sm:ml-0 sm:mt-10">
                    { }
                    <img src={c.img} alt={c.alt} loading="lazy" width={1000} height={644} className="block h-full min-h-[200px] w-full object-cover object-left-top" />
                  </div>
                </article>
              ),
            )}
          </div>

          <p className="mt-10 text-lg text-white/70">
            A bigger build: <A onDark href="/portfolio/woocommerce-jackets-collection">JacketsCollection</A>, 220+
            products across 15+ categories, live in 8 weeks.
          </p>
        </div>
      </section>

      {/* ================= PRICING: aligned columns + two tables ================= */}
      <section className="bg-gray-50 py-20 sm:py-24 dark:bg-[#0d1225]/50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:gap-16">
            <H2 id="cost">How much does WooCommerce development cost?</H2>
            <p className="text-xl leading-[1.65] text-gray-800 dark:text-white/75">
              Our WooCommerce development services have fixed prices: $499 for a tune-up of a live store, $999 for a
              full store with up to 1,000 products, and up to $2,000 for a custom store. Single fixes start at $99.
            </p>
          </div>

          {/* three plans; rows line up across columns on desktop */}
          <div className="grid gap-6 lg:grid-cols-3 lg:gap-0 lg:overflow-hidden lg:rounded-3xl lg:border lg:border-gray-200 lg:bg-white dark:lg:border-white/10 dark:lg:bg-white/[0.03]">
            {plans.map((p, pi) => (
              <article
                key={p.name}
                className={`rounded-3xl border border-gray-200 bg-white lg:row-span-[14] lg:grid lg:grid-rows-subgrid lg:rounded-none lg:border-0 lg:bg-transparent dark:border-white/10 dark:bg-white/[0.03] ${pi > 0 ? 'lg:border-l lg:border-gray-200 dark:lg:border-white/10' : ''} ${p.featured ? 'lg:bg-vare-purple/[0.05] dark:lg:bg-white/[0.05]' : ''}`}
              >
                <div className="px-7 pt-8 sm:px-8">
                  <h3 className="mb-5 flex items-center gap-3 text-xl font-extrabold">
                    {p.name}
                    {p.featured && (
                      <span className="rounded-full bg-vare-purple px-2.5 py-0.5 text-[11px] font-bold text-white">New stores</span>
                    )}
                  </h3>
                  <p className="text-[2.6rem] font-black leading-none tracking-[-0.03em]">{p.price}</p>
                  <p className="mt-2.5 text-gray-600 dark:text-white/55">{p.time}</p>
                </div>
                <div className="px-7 pb-2 pt-7 sm:px-8">
                  <Link
                    href="/contact"
                    className={
                      p.featured
                        ? 'flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-6 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5'
                        : 'flex items-center justify-center gap-2 rounded-full border border-gray-300 px-6 py-3.5 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20 dark:hover:bg-white/10 dark:hover:text-white'
                    }
                  >
                    {p.cta} <ArrowRight size={15} aria-hidden />
                  </Link>
                </div>
                <dl className="contents">
                  {planRows.map((label, ri) => (
                    <div key={label} className={`mx-7 border-t border-gray-200 py-4 sm:mx-8 dark:border-white/10 ${ri === 0 ? 'mt-6' : ''}`}>
                      <dt className="mb-1 text-sm font-semibold text-gray-500 dark:text-white/45">{label}</dt>
                      <dd className={p.cells[ri] === 'Not included' ? 'text-gray-400 dark:text-white/35' : 'font-semibold leading-snug'}>
                        {p.cells[ri]}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="h-4" />
              </article>
            ))}
          </div>
          <p className="mt-6 text-gray-600 dark:text-white/55">
            Bigger than this? Marketplaces, custom plugins and catalogs over 3,000 products are quoted separately.{' '}
            <A href="/contact">Tell us what you need</A>.
          </p>

          {/* single jobs */}
          <div className="mt-20 grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <h3 className="mb-5 text-3xl font-black tracking-tight md:text-[2.1rem]">Only need one thing done?</h3>
              <p className="text-lg leading-[1.7] text-gray-700 dark:text-white/65">
                Single WooCommerce jobs have fixed prices too, and most are finished in 2 to 3 days.
              </p>
            </div>
            <div className="min-w-0 overflow-hidden rounded-3xl border border-gray-200 bg-white dark:border-white/10 dark:bg-white/[0.03]">
              <table className="w-full table-fixed text-left">
                <caption className="sr-only">Fixed prices for single WooCommerce jobs</caption>
                <colgroup>
                  <col />
                  <col className="w-[7.5rem] sm:w-52" />
                </colgroup>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Job</th>
                    <th scope="col" className="w-[7.5rem] sm:w-52">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {singleJobs.map(([job, note, price], i) => (
                    <tr key={job} className={i > 0 ? 'border-t border-gray-200 dark:border-white/10' : ''}>
                      <th scope="row" className="px-5 py-5 font-normal sm:px-7">
                        <span className="block text-lg font-extrabold leading-snug">{job}</span>
                        <span className="block text-gray-600 dark:text-white/55">{note}</span>
                      </th>
                      <td className="w-[7.5rem] px-5 py-5 text-right text-lg font-black leading-tight tracking-tight text-vare-purple sm:w-44 sm:px-7 sm:text-xl dark:text-vare-purple-light">
                        {price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* running costs */}
          <div className="mt-20 grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <h3 className="mb-5 text-3xl font-black tracking-tight md:text-[2.1rem]">What a WooCommerce store costs to run</h3>
              <p className="text-lg leading-[1.7] text-gray-700 dark:text-white/65">
                These go to your host and other providers, not to us. Our prices also leave out product photography
                and writing product descriptions from scratch. You send product details in a spreadsheet and we
                upload them.
              </p>
            </div>
            <div className="min-w-0 overflow-hidden rounded-3xl border border-gray-200 bg-white dark:border-white/10 dark:bg-white/[0.03]">
              <table className="w-full table-fixed text-left">
                <caption className="sr-only">Typical running costs of a WooCommerce store</caption>
                <colgroup>
                  <col className="w-[40%]" />
                  <col />
                </colgroup>
                <thead className="sr-only">
                  <tr>
                    <th scope="col" className="w-[40%]">Item</th>
                    <th scope="col">Typical cost</th>
                  </tr>
                </thead>
                <tbody>
                  {runningCosts.map(([item, cost], i) => (
                    <tr key={item} className={`align-top ${i > 0 ? 'border-t border-gray-200 dark:border-white/10' : ''}`}>
                      <th scope="row" className="w-[40%] px-5 py-5 text-base font-extrabold leading-snug sm:px-7 sm:text-lg">{item}</th>
                      <td className="px-5 py-5 text-base leading-relaxed text-gray-700 sm:px-7 sm:text-lg dark:text-white/65">{cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BLOG ================= */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <H2 id="guides">WooCommerce guides from our team</H2>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20"
            >
              View all articles <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
            {blogCards.map((b) => (
              <article key={b.href} className="group relative w-[84%] shrink-0 snap-center md:w-auto">
                <div className="mb-6 aspect-[1200/630] overflow-hidden rounded-2xl border border-gray-200 bg-[#e9e2f3] dark:border-white/10">
                  { }
                  <img src={b.img} alt={b.alt} loading="lazy" width={1000} height={525} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <p className="mb-2.5 text-sm font-bold text-vare-pink">{b.topic}</p>
                <h3 className="text-[1.35rem] font-extrabold leading-snug tracking-tight transition-colors group-hover:text-vare-purple dark:group-hover:text-vare-purple-light">
                  <Link href={b.href} className="after:absolute after:inset-0">
                    {b.title}
                  </Link>
                </h3>
              </article>
            ))}
          </div>
          <p className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-gray-200 pt-8 dark:border-white/10">
            <span className="font-extrabold">More reading:</span>
            {moreGuides.map(([href, label]) => (
              <A key={href} href={href}>{label}</A>
            ))}
          </p>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="border-t border-gray-200 py-20 sm:py-24 dark:border-white/10">
        <div className="mx-auto max-w-3xl px-6">
          <H2 id="faq" className="mb-10 text-center">WooCommerce development questions</H2>
          <div className="border-t border-gray-200 dark:border-white/10">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-gray-200 py-6 dark:border-white/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-extrabold leading-snug [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gray-300 transition-transform group-open:rotate-45 dark:border-white/20">
                    <Plus size={17} strokeWidth={2.5} />
                  </span>
                </summary>
                <p className="mt-4 text-lg leading-[1.7] text-gray-700 dark:text-white/65">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-4">
            <p className="font-extrabold">Related services</p>
            <ul className="flex flex-wrap justify-center gap-2.5">
              {relatedServices.map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20"
                  >
                    {label} <ArrowUpRight size={14} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= CLOSING CTA ================= */}
      <section className="px-6 pb-20 sm:pb-24">
        <div className="mx-auto grid max-w-6xl gap-10 rounded-3xl bg-[#0a0612] px-8 py-14 text-white sm:px-14 sm:py-16 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
          <div>
            <h2 className="mb-5 text-[clamp(2.1rem,4.4vw,3.4rem)] font-black leading-[1.04] tracking-[-0.03em] text-white">
              Find out what’s slowing your WooCommerce store down.
            </h2>
            <p className="max-w-xl text-xl leading-[1.65] text-white/75">
              The audit is free. Our WooCommerce development agency sends you a short list of fixes in priority
              order, with a fixed price beside each one.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <PrimaryButton href="/contact">Get a free WooCommerce audit</PrimaryButton>
            <a
              href="tel:+14694666031"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-bold transition-colors hover:bg-white/10"
            >
              Call +1 (469) 466-6031
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
