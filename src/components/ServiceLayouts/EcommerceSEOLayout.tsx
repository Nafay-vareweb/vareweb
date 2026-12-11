// EcommerceSEOLayout.tsx
// Full-page layout for /services/ecommerce-seo, rendered by ServiceDetailClient
// inside the site's global header and footer. Title/description come from
// services/[slug]/data.ts; this layout ships its own JSON-LD (ownSchema: true).
//
// Same fonts and brand colours as the rest of vareweb.com. Its own layout, built
// around search itself: a centred hero with a search bar and the three places a
// store can show up, section labels written as search queries, a problems table,
// an annotated real category page, an AI answer traced back to its four sources
// (product data, page copy, backlinks and brand mentions, reviews), a
// month-by-month chart, and case studies.
// It shares no structure with the ecommerce development page or the old
// service-page template.
//
// Server component. No hooks, no client JS. FAQ uses <details>; the only motion
// is one staged hero entrance and a blinking caret, both off under
// prefers-reduced-motion.

import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileSearch,
  Gauge,
  LayoutGrid,
  LineChart,
  Link2,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Tags,
} from 'lucide-react';

const PAGE_URL = 'https://vareweb.com/services/ecommerce-seo';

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
    q: 'How long does ecommerce SEO take to work?',
    a: 'Technical fixes and feed clean-up can show results in 4 to 8 weeks. Gains from category pages and content build over 3 to 6 months, depending on your catalog size and how competitive your products are.',
  },
  {
    q: 'How much do ecommerce SEO services cost?',
    a: 'Monthly ecommerce SEO plans run from $500 for a small store to $3,000 for stores with 1,000+ products and collections, with no long-term lock-in. A one-time basic SEO setup costs $499. Stores that don’t fit a plan get a custom quote.',
  },
  {
    q: 'Do you offer Shopify SEO and WooCommerce SEO services?',
    a: 'Yes. Most of the stores we work on run on Shopify or WooCommerce, and we also work on BigCommerce, Magento, Wix and Squarespace. Each platform has its own SEO quirks, so the plan is written for yours.',
  },
  {
    q: 'Do you handle Google Merchant Center and Shopping feeds?',
    a: 'Yes. We watch the feed for disapprovals, fix missing GTINs and price mismatches, map products to the right Google categories and keep your free product listings running alongside your organic results.',
  },
  {
    q: 'How do I get my store recommended by ChatGPT and other AI engines?',
    a: 'AI engines recommend stores they can read and that other sources vouch for. That takes complete product schema, accurate prices and stock, plain-language category copy, detailed reviews, and mentions of your brand on other sites. This work is called AEO, or answer engine optimization. Nobody can guarantee a citation.',
  },
  {
    q: 'Do you build backlinks for ecommerce stores?',
    a: 'Yes. We earn backlinks and brand mentions from gift guides, niche blogs, suppliers and local press that cover what you sell. We don’t buy links from link farms or private blog networks, because those put a store at risk of a Google penalty.',
  },
  {
    q: 'Do product reviews help ecommerce SEO?',
    a: 'Yes. Reviews add fresh, specific text to product pages, review schema can show star ratings in search results, and AI engines lean on reviews when they compare products. We set up review requests after purchase and mark the reviews up correctly.',
  },
  {
    q: 'What does the free store SEO audit include?',
    a: 'A crawl of your store, a check for category pages that overlap, a review of filter and out-of-stock URLs, a product schema test, a look at your Merchant Center feed, and a check of your backlinks, reviews and whether AI engines mention your store. You get a short list of fixes in priority order, whether or not you hire us.',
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
      name: 'Ecommerce SEO Services and Ecommerce AEO Services',
      isPartOf: { '@id': 'https://vareweb.com/#website' },
      about: { '@id': `${PAGE_URL}#service` },
      dateModified: LAST_REVIEWED,
      mentions: [
        { '@type': 'SoftwareApplication', name: 'Shopify', sameAs: 'https://en.wikipedia.org/wiki/Shopify' },
        { '@type': 'SoftwareApplication', name: 'WooCommerce', sameAs: 'https://en.wikipedia.org/wiki/WooCommerce' },
        { '@type': 'Thing', name: 'Google Merchant Center', sameAs: 'https://en.wikipedia.org/wiki/Google_Shopping' },
      ],
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      name: 'Ecommerce SEO Services',
      serviceType: 'Ecommerce SEO',
      description:
        'SEO for online stores on Shopify, WooCommerce and other platforms: category and collection pages, product pages and schema, technical crawl and indexing fixes, Google Merchant Center feeds, answer engine optimization (AEO) for AI search, backlinks and brand mentions, product reviews, supporting content and monthly reporting.',
      url: PAGE_URL,
      provider: { '@id': 'https://vareweb.com/#organization' },
      areaServed: { '@type': 'Country', name: 'United States' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Ecommerce SEO services',
        itemListElement: [
          { '@type': 'Offer', price: 0, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'Free store SEO audit' } },
          { '@type': 'Offer', price: 499, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'One-time basic SEO setup' } },
          {
            '@type': 'Offer',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              minPrice: 500,
              maxPrice: 3000,
              priceCurrency: 'USD',
              unitText: 'MONTH',
            },
            itemOffered: { '@type': 'Service', name: 'Monthly ecommerce SEO plan' },
          },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Category and collection page SEO' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Product page SEO and product schema' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Technical SEO for ecommerce websites' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Google Merchant Center feed optimization' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AEO for ecommerce (answer engine optimization)' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ecommerce link building and brand mentions' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Product review collection and review schema' } },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://vareweb.com/services' },
        { '@type': 'ListItem', position: 3, name: 'Ecommerce SEO Services', item: PAGE_URL },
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

const pageCss = `
@keyframes vs-rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes vs-blink{0%,49%{opacity:1}50%,100%{opacity:0}}
.vs-rise{opacity:0;animation:vs-rise .7s cubic-bezier(.2,.7,.2,1) forwards}
.vs-caret{animation:vs-blink 1.1s steps(1) infinite}
.vs-dots{background-image:radial-gradient(rgba(124,77,187,.16) 1px,transparent 1px);background-size:22px 22px;mask-image:radial-gradient(ellipse at 50% 20%,#000 20%,transparent 70%);-webkit-mask-image:radial-gradient(ellipse at 50% 20%,#000 20%,transparent 70%)}
@media (prefers-reduced-motion:reduce){.vs-rise{opacity:1;animation:none}.vs-caret{animation:none}}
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

/** Section label written as the search query the section answers. */
function Query({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={
        onDark
          ? 'mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] py-2 pl-3.5 pr-5 text-sm text-white/75'
          : 'mb-6 inline-flex items-center gap-2.5 rounded-full border border-gray-200 bg-white py-2 pl-3.5 pr-5 text-sm text-gray-600 shadow-sm dark:border-white/15 dark:bg-white/[0.07] dark:text-white/75'
      }
    >
      <Search size={15} aria-hidden className="text-vare-pink" />
      {children}
    </p>
  );
}

const H2 = ({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) => (
  <h2 id={id} className={`scroll-mt-32 text-4xl font-black leading-[1.06] tracking-[-0.02em] md:text-5xl ${className}`}>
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

/** Slim call to action placed at the end of a section. */
function InlineCta({ title, note, button }: { title: string; note: string; button: string }) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-3xl border border-vare-purple/20 bg-gradient-to-r from-vare-purple/[0.07] via-vare-pink/[0.05] to-transparent px-6 py-6 sm:px-8 dark:border-white/15">
      <p>
        <span className="block text-xl font-extrabold leading-snug">{title}</span>
        <span className="mt-1 block text-gray-600 dark:text-white/60">{note}</span>
      </p>
      <PrimaryButton href="/contact">{button}</PrimaryButton>
    </div>
  );
}

/** Citation marker inside the AI answer illustration. */
function Cite({ n }: { n: string }) {
  return (
    <sup className="mx-0.5 inline-grid h-4 w-4 place-items-center rounded bg-vare-purple/10 align-super text-[10px] font-black leading-none text-vare-purple">
      {n}
    </sup>
  );
}

function BrowserFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-white shadow-2xl ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-gray-200 bg-gray-100 px-4 py-2.5">
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const included: { icon: ReactNode; title: string; body: string }[] = [
  {
    icon: <LayoutGrid size={20} aria-hidden />,
    title: 'Category and collection pages',
    body: 'One strong page per search, with a short intro Google can read and shoppers can use.',
  },
  {
    icon: <Tags size={20} aria-hidden />,
    title: 'Product pages and schema',
    body: 'Titles, descriptions and Product schema so price, stock and reviews show in results.',
  },
  {
    icon: <Gauge size={20} aria-hidden />,
    title: 'Technical fixes',
    body: 'Crawling, indexing, filter URLs, redirects and Core Web Vitals.',
  },
  {
    icon: <ShoppingBag size={20} aria-hidden />,
    title: 'Shopping feeds',
    body: 'Google Merchant Center kept clean, so products stay in free and paid listings.',
  },
  {
    icon: <Sparkles size={20} aria-hidden />,
    title: 'AEO for AI engines',
    body: 'Pages and product data set up so ChatGPT, Perplexity and Google’s AI answers can cite your store.',
  },
  {
    icon: <Link2 size={20} aria-hidden />,
    title: 'Backlinks and brand mentions',
    body: 'Links and mentions from gift guides, niche blogs and suppliers that write about what you sell.',
  },
  {
    icon: <Star size={20} aria-hidden />,
    title: 'Product reviews',
    body: 'More reviews collected after purchase, marked up so the stars show in results.',
  },
  {
    icon: <LineChart size={20} aria-hidden />,
    title: 'Content and reporting',
    body: 'Buying guides that link to your categories, and a monthly report tied to organic revenue.',
  },
];

const problems: { find: string; cost: string; fix: string }[] = [
  {
    find: 'Category pages competing with each other',
    cost: '“Men’s shoes” and “Men’s footwear” split the ranking that one page should get.',
    fix: 'Merge them into one page per search, and redirect the rest.',
  },
  {
    find: 'Collection pages with only a product grid',
    cost: 'Google has nothing to read, so the page can’t rank on its own.',
    fix: 'Add a short intro that says what the products are and who they’re for.',
  },
  {
    find: 'Filter URLs flooding the index',
    cost: 'Color, size and sort combinations create thousands of near-duplicate pages.',
    fix: 'Point filter URLs back to the main collection and keep the rest out of the index.',
  },
  {
    find: 'Out-of-stock pages deleted',
    cost: 'Rankings built over months disappear the day the product sells out.',
    fix: 'Keep the page live with a back-in-stock notice. Redirect only what’s discontinued.',
  },
  {
    find: 'Merchant Center disapprovals',
    cost: 'Products quietly drop out of Google Shopping, often for weeks.',
    fix: 'Fix GTINs and price mismatches, and make the page schema match the feed.',
  },
  {
    find: 'Nobody else mentions the store',
    cost: 'With few backlinks, brand mentions or reviews, Google and AI engines have no outside proof to go on.',
    fix: 'Earn links and mentions from sites in your niche, and ask every buyer for a review.',
  },
];

// The four kinds of evidence behind an AI product answer. Numbers match the
// citation markers in the illustration.
const signals: { n: string; title: string; body: string; source: string; where: string }[] = [
  {
    n: '1',
    title: 'Product data AI can read',
    body: 'Product schema with price, stock, GTIN and ratings, matched to your Merchant Center feed. We also check that robots.txt isn’t blocking AI crawlers such as OAI-SearchBot and PerplexityBot.',
    source: 'Product page',
    where: 'yourstore.com',
  },
  {
    n: '2',
    title: 'Answers written into your pages',
    body: 'Category intros, product FAQs and buying guides that answer what a shopper would type, in sentences an AI engine can quote.',
    source: 'Category page',
    where: 'yourstore.com',
  },
  {
    n: '3',
    title: 'Backlinks and brand mentions',
    body: 'Outreach to gift guides, niche blogs, suppliers and local press that cover what you sell. A backlink lifts your rankings, and even an unlinked mention tells AI engines your brand belongs in the answer.',
    source: 'Gift guide',
    where: 'Another site',
  },
  {
    n: '4',
    title: 'Reviews, on your store and off it',
    body: 'Review requests after every order, shown with review schema so the stars appear in results. We help you build reviews on Google and third-party sites too, because AI engines read those.',
    source: 'Customer reviews',
    where: 'Store and Google',
  },
];

const anatomy: { pin: string; title: string; body: string }[] = [
  {
    pin: 'A',
    title: 'An intro in plain sentences',
    body: 'Two or three lines saying what the bags are made of and where. Shoppers read it, and Google and AI tools can quote it.',
  },
  {
    pin: 'B',
    title: 'Filters that don’t create duplicates',
    body: 'Shoppers can filter and sort, while Google is pointed at the one main collection URL.',
  },
  {
    pin: 'C',
    title: 'A product grid with real data behind it',
    body: 'Every product carries schema for price, availability and reviews, so those details show in search results.',
  },
];

const months = ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'];

const plan: { label: string; when: string; note: string; span: string; tone: string }[] = [
  {
    label: 'Store audit',
    when: 'Weeks 1 to 2',
    note: 'Crawl, category overlap, schema test, feed check',
    span: 'col-span-6 sm:col-start-1 sm:col-span-1',
    tone: 'bg-[#1a1028] text-white',
  },
  {
    label: 'Technical fixes and schema',
    when: 'Months 1 to 2',
    note: 'First results usually show in weeks 4 to 8',
    span: 'col-span-6 sm:col-start-1 sm:col-span-2',
    tone: 'bg-vare-purple text-white',
  },
  {
    label: 'Category and product pages',
    when: 'Months 2 to 4',
    note: 'Merged categories, new intros, rewritten titles',
    span: 'col-span-6 sm:col-start-2 sm:col-span-3',
    tone: 'bg-gradient-to-r from-vare-purple-light to-vare-pink text-white',
  },
  {
    label: 'Supporting content and feed work',
    when: 'Months 3 to 6',
    note: 'Category gains build through months 3 to 6',
    span: 'col-span-6 sm:col-start-3 sm:col-span-4',
    tone: 'bg-vare-pink text-white',
  },
  {
    label: 'Backlinks, brand mentions and reviews',
    when: 'Months 2 to 6',
    note: 'Outreach and review requests run every month',
    span: 'col-span-6 sm:col-start-2 sm:col-span-5',
    tone: 'bg-vare-purple-light text-white',
  },
  {
    label: 'Reporting',
    when: 'Every month',
    note: 'Rankings, AI citations and organic revenue',
    span: 'col-span-6',
    tone: 'bg-gray-200 text-gray-800 dark:bg-white/15 dark:text-white',
  },
];

const moreStores: { name: string; slug: string; img: string; alt: string; platform: string; line: string }[] = [
  {
    name: 'Meanwhile Back on the Farm',
    slug: 'shopify-meanwhile-back-on-the-farm',
    img: pf('shopify-meanwhile-back-on-the-farm/home-desktop.webp', 900),
    alt: 'Meanwhile Back on the Farm Shopify store home page',
    platform: 'Shopify',
    line: 'Every collection got its own title tag, meta description, H1 and intro. Eight blog posts lead back to the bags.',
  },
  {
    name: 'Honey Bee Soap Co',
    slug: 'woocommerce-honey-bee-soap-co',
    img: pf('woocommerce-honey-bee-soap-co/product-grid.webp', 900),
    alt: 'Honey Bee Soap Co WooCommerce product grid',
    platform: 'WooCommerce',
    line: 'Technical SEO end to end: Rank Math schema, unique meta tags, alt text, WebP images and caching.',
  },
  {
    name: 'It’s About Time Boutique',
    slug: 'woocommerce-its-about-time-boutique',
    img: pf('woocommerce-its-about-time-boutique/luminox-category.webp', 900),
    alt: 'It’s About Time Boutique Luminox category page',
    platform: 'WooCommerce',
    line: 'A category page for every watch brand, plus Google Tag Manager tracking for calls, leads and purchases.',
  },
];

// Confirm every figure and inclusion here before publishing.
const pricing: {
  tag: string;
  name: string;
  price: string;
  unit: string;
  who: string;
  points: string[];
  cta: string;
  look: 'plain' | 'dark' | 'dashed';
}[] = [
  {
    tag: 'One time',
    name: 'Basic SEO setup',
    price: '$499',
    unit: 'one time',
    who: 'For new and small stores that need the foundations in place.',
    points: [
      'Title tags and meta descriptions for your main pages',
      'Product schema set up and tested',
      'Search Console and sitemap connected',
      'A short list of what to fix next',
    ],
    cta: 'Book the setup',
    look: 'plain',
  },
  {
    tag: 'Monthly',
    name: 'Basic plan',
    price: 'From $500',
    unit: 'a month',
    who: 'For small stores, usually under 100 products.',
    points: [
      'Collection page intros',
      'Product titles, descriptions and schema',
      'Technical fixes and feed health',
      'A small blog cluster',
    ],
    cta: 'Start with a free audit',
    look: 'dark',
  },
  {
    tag: 'Monthly',
    name: 'Large catalog plan',
    price: 'Up to $3,000',
    unit: 'a month',
    who: 'For stores with 1,000+ products and collections.',
    points: [
      'Crawl budget and index clean-up',
      'Title and meta templates at scale',
      'Out-of-stock rules and feed automation',
      'Backlinks, brand mentions and AEO tracking',
    ],
    cta: 'Start with a free audit',
    look: 'plain',
  },
  {
    tag: 'Custom',
    name: 'Custom quote',
    price: 'Let’s talk',
    unit: 'priced per project',
    who: 'For multiple stores, migrations, or anything that doesn’t fit a plan.',
    points: [
      'Scope written around your store',
      'SEO and development together if needed',
      'A fixed quote before any work starts',
    ],
    cta: 'Request a quote',
    look: 'dashed',
  },
];

const platforms: { name: string; body: ReactNode }[] = [
  {
    name: 'Shopify SEO',
    body: (
      <>
        Shopify creates duplicate product URLs under collections, and app scripts slow pages down. See our guides to{' '}
        <A href="/blogs/common-shopify-seo-issues-and-how-to-fix-them">common Shopify SEO issues</A> and{' '}
        <A href="/blogs/how-to-get-shopify-to-rank-for-keywords">how to get Shopify to rank</A>.
      </>
    ),
  },
  {
    name: 'WooCommerce SEO',
    body: (
      <>
        WooCommerce gives you full control, which means more to get wrong: hosting speed, plugin weight and duplicate
        archives. Start with our <A href="/blogs/woocommerce-seo-checklist">WooCommerce SEO checklist</A> and the{' '}
        <A href="/blogs/common-woocommerce-seo-issues-and-how-to-fix-them">issues we fix most often</A>.
      </>
    ),
  },
  {
    name: 'Other platforms',
    body: (
      <>
        We also work on BigCommerce, Magento, Wix and Squarespace. If the platform is holding rankings back, our{' '}
        <A href="/services/ecommerce-development">ecommerce development</A> team can move the store, and here’s{' '}
        <A href="/blogs/how-to-migrate-your-website-without-losing-seo-rankings">how to migrate without losing rankings</A>.
      </>
    ),
  },
];

// All three featured images share the same 1.9:1 shape as the card image area.
const blogCards: { href: string; title: string; topic: string; img: string; alt: string }[] = [
  {
    href: '/blogs/how-to-optimize-ecommerce-category-pages-for-seo-in-2026',
    title: 'How to Optimize Ecommerce Category Pages for SEO',
    topic: 'Category pages',
    img: cld('v1785281194/vareweb/legacy-uploads/legacy/2026/06/How-to-Optimize-Ecommerce-Category-Pages-for-SEO-in-2026.webp', 1000),
    alt: 'How to optimize ecommerce category pages for SEO',
  },
  {
    href: '/blogs/common-shopify-seo-issues-and-how-to-fix-them',
    title: 'Common Shopify SEO Issues and How to Fix Them',
    topic: 'Shopify SEO',
    img: cld('v1788274114/vareweb/featured/2026/09/788d9722-aaaf-4c25-a457-22aad4dd9e18.webp', 1000),
    alt: 'Common Shopify SEO issues',
  },
  {
    href: '/blogs/how-to-structure-product-schema-for-ai-overviews-and-chatgpt-citations',
    title: 'How to Structure Product Schema for AI Overviews and ChatGPT Citations',
    topic: 'Product schema',
    img: cld('v1789711791/vareweb/featured/2026/09/89ae6727-633e-4e1a-b075-86c0ed833301.webp', 1000),
    alt: 'Product schema for AI Overviews and ChatGPT citations',
  },
];

const relatedServices: [string, string][] = [
  ['/services/ecommerce-development', 'Ecommerce development'],
  ['/services/shopify-development', 'Shopify development'],
  ['/services/woocommerce-development', 'WooCommerce development'],
  ['/services/search-engine-optimization', 'SEO services'],
  ['/services/local-seo', 'Local SEO'],
];

const auditChecks = [
  'Which category pages overlap or compete',
  'Whether filters and out-of-stock pages are wasting your crawl',
  'What your product schema and Shopping feed are missing',
  'Whether AI engines mention your store today',
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function EcommerceSEOLayout(_props: { service?: unknown }) {
  return (
    <div className="bg-white text-black dark:bg-[#0a0612] dark:text-white">
      <style dangerouslySetInnerHTML={{ __html: pageCss }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ================= HERO: centred, built around a search ================= */}
      <section className="relative isolate overflow-hidden pt-40 pb-14 sm:pb-16">
        <div aria-hidden className="vs-dots pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-r from-vare-purple-light/20 via-vare-pink/15 to-vare-purple/20 blur-[110px]" />

        <div className="mx-auto max-w-5xl px-6 text-center">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500 dark:text-white/45">
            <Link href="/" className="hover:text-vare-purple">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-vare-purple">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800 dark:text-white/75">Ecommerce SEO</span>
          </nav>
          <h1 className="mx-auto mb-7 max-w-4xl text-[clamp(2.5rem,5.4vw,4.4rem)] font-black leading-[1.02] tracking-[-0.03em]">
            Ecommerce SEO services that put your products <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light bg-clip-text text-transparent">
              in front of buyers.
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-[1.7] text-gray-700 dark:text-white/65">
            We do SEO and AEO for online stores on Shopify, WooCommerce and other platforms. That covers the category
            pages, product data, backlinks and reviews that decide whether Google and AI engines show your store or a
            competitor.
          </p>
          <div className="mb-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-4">
            <PrimaryButton href="/contact">Get a free store SEO audit</PrimaryButton>
            <Link
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white/70 px-7 py-4 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20 dark:bg-transparent dark:hover:bg-white/10 dark:hover:text-white"
            >
              See stores we’ve worked on
            </Link>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-gray-600 dark:text-white/60">
            {['Free audit first', 'Plans from $500 a month', 'No long-term lock-in'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check size={16} strokeWidth={3} aria-hidden className="text-vare-pink" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Search bar + the three places a store can show up */}
        <div
          role="img"
          aria-label="Illustration: one product search, and the three places a store can appear for it: an AI answer, an organic result with price and reviews, and a free product listing"
          className="mx-auto mt-12 max-w-6xl px-6"
        >
          <div aria-hidden>
            <div className="vs-rise mx-auto mb-8 flex max-w-2xl items-center gap-4 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light p-[2px] shadow-[0_20px_60px_-15px_rgba(99,53,133,0.45)]">
              <div className="flex w-full items-center gap-4 rounded-full bg-white px-6 py-4 text-left text-black">
                <Search size={20} className="shrink-0 text-vare-purple" />
                <span className="truncate text-base font-medium sm:text-lg">
                  goat milk soap gift set
                  <span className="vs-caret ml-0.5 inline-block h-5 w-[2px] translate-y-1 bg-vare-pink" />
                </span>
              </div>
            </div>

            <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-6 text-left [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
              {/* AI answer */}
              <div className="vs-rise w-[84%] shrink-0 snap-center rounded-3xl border border-gray-200 bg-white p-6 text-black shadow-xl shadow-vare-purple/10 md:w-auto" style={{ animationDelay: '.15s' }}>
                <p className="mb-4 flex items-center gap-2 text-xs font-bold text-vare-purple">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink text-white">
                    <Sparkles size={13} />
                  </span>
                  AI answers
                </p>
                <p className="mb-4 text-[0.95rem] leading-relaxed text-gray-700">
                  For a gift under $40, <strong className="text-black">Your Store</strong> sells goat milk soap sets made
                  in small batches, with free shipping.
                </p>
                <span className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600">
                  <span className="h-2 w-2 rounded-full bg-vare-pink" /> Source: yourstore.com
                </span>
              </div>

              {/* Organic result */}
              <div className="vs-rise w-[84%] shrink-0 snap-center rounded-3xl border border-gray-200 bg-white p-6 text-black shadow-xl shadow-vare-purple/10 md:w-auto" style={{ animationDelay: '.3s' }}>
                <p className="mb-4 flex items-center gap-2 text-xs font-bold text-vare-purple">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink text-white">
                    <Search size={13} />
                  </span>
                  Organic results
                </p>
                <p className="mb-1 truncate text-xs text-gray-500">yourstore.com › collections › gift-sets</p>
                <p className="mb-2 text-lg font-bold leading-snug text-vare-purple">Goat Milk Soap Gift Sets | Your Store</p>
                <p className="mb-3 flex flex-wrap items-center gap-x-2 text-xs font-semibold text-gray-600">
                  <span className="flex text-[#f5a623]">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
                    ))}
                  </span>
                  $28.00
                  <span className="text-[#1a8a3c]">In stock</span>
                </p>
                <span className="mb-1.5 block h-2 w-full rounded-full bg-gray-200" />
                <span className="block h-2 w-3/4 rounded-full bg-gray-200" />
              </div>

              {/* Free listing */}
              <div className="vs-rise w-[84%] shrink-0 snap-center rounded-3xl border border-gray-200 bg-white p-6 text-black shadow-xl shadow-vare-purple/10 md:w-auto" style={{ animationDelay: '.45s' }}>
                <p className="mb-4 flex items-center gap-2 text-xs font-bold text-vare-purple">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink text-white">
                    <ShoppingBag size={13} />
                  </span>
                  Free product listings
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#f1e6fb] to-[#ffe0f1]">
                    <span className="absolute bottom-3 left-3 h-9 w-11 rounded-md bg-gradient-to-b from-vare-purple-light to-vare-purple shadow-md" />
                    <span className="absolute bottom-3 right-3 h-12 w-8 rounded-md bg-gradient-to-b from-vare-pink to-[#a3005f] shadow-md" />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-snug">Goat Milk Soap Gift Set</p>
                    <p className="text-lg font-black">$28.00</p>
                    <p className="text-xs text-gray-500">Your Store · Free delivery</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-1 text-center text-xs text-gray-500 md:mt-5 dark:text-white/40">
              Illustration of the three places one product search can show a store.
            </p>
          </div>
        </div>
      </section>

      {/* ================= DEFINITION + WHAT'S INCLUDED ================= */}
      <section className="border-t border-gray-200 bg-gray-50 py-16 sm:py-20 dark:border-white/10 dark:bg-[#0d1225]/50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Query>what are ecommerce seo services</Query>
            <H2 id="what-it-is" className="mb-6">What are ecommerce SEO services?</H2>
            <p className="mb-5 text-lg leading-[1.75] text-gray-700 dark:text-white/65">
              Ecommerce SEO services are the work of getting an online store’s category and product pages to rank in
              search engines, Shopping results and AI answers. They cover page copy, product data, site structure and
              speed, plus the backlinks, brand mentions and reviews that show the store can be trusted.
            </p>
            <p className="text-lg leading-[1.75] text-gray-700 dark:text-white/65">
              It’s a different job from <A href="/services/search-engine-optimization">general SEO</A>. On a store, the
              money pages are categories and products, and that is where we spend most of the time.
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-6 rounded-3xl border border-gray-200 bg-white p-6 sm:grid-cols-2 sm:p-8 dark:border-white/10 dark:bg-white/[0.04]">
            {included.map((it) => (
              <li key={it.title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-vare-purple/10 text-vare-purple dark:bg-white/10 dark:text-white">
                  {it.icon}
                </span>
                <div>
                  <h3 className="mb-1 font-extrabold leading-snug">{it.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-white/60">{it.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= PROBLEMS TABLE ================= */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-3xl">
            <Query>why is my online store not ranking</Query>
            <H2 id="problems" className="mb-6">Six problems we find on most stores</H2>
            <p className="text-lg leading-[1.75] text-gray-700 dark:text-white/65">
              Most stores that don’t rank have the same handful of problems. None of them are fixed by writing more
              blog posts.
            </p>
          </div>
          <p className="mb-3 text-xs font-semibold text-gray-500 md:hidden dark:text-white/45">Swipe to see the fix</p>
          <div className="overflow-x-auto rounded-3xl border border-gray-200 dark:border-white/10">
            <table className="w-full min-w-[780px] text-left">
              <caption className="sr-only">Common ecommerce SEO problems, what they cost and how we fix them</caption>
              <thead>
                <tr className="bg-[#0a0612] text-sm text-white">
                  <th scope="col" className="w-[28%] px-6 py-4 font-bold">What we find</th>
                  <th scope="col" className="w-[36%] px-6 py-4 font-bold">What it costs you</th>
                  <th scope="col" className="px-6 py-4 font-bold">What we do</th>
                </tr>
              </thead>
              <tbody>
                {problems.map((p) => (
                  <tr key={p.find} className="border-t border-gray-200 align-top dark:border-white/10">
                    <th scope="row" className="px-6 py-5 text-base font-extrabold leading-snug">{p.find}</th>
                    <td className="px-6 py-5 leading-relaxed text-gray-700 dark:text-white/65">{p.cost}</td>
                    <td className="px-6 py-5 leading-relaxed text-gray-700 dark:text-white/65">
                      <span className="flex gap-3">
                        <Check size={18} strokeWidth={3} aria-hidden className="mt-1 shrink-0 text-vare-pink" />
                        {p.fix}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <InlineCta
            title="Seeing some of these on your store?"
            note="The free audit shows which ones are costing you the most."
            button="Get a free store SEO audit"
          />
        </div>
      </section>

      {/* ================= ANATOMY: a real category page ================= */}
      <section className="bg-[#0a0612] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-3xl">
            <Query onDark>how to rank an ecommerce category page</Query>
            <H2 id="category-pages" className="mb-6 text-white">What a category page needs to rank</H2>
            <p className="text-lg leading-[1.75] text-white/70">
              Category pages are where most product searches land. This is the Backpacks collection we wrote for{' '}
              <A onDark href="/portfolio/shopify-meanwhile-back-on-the-farm">Meanwhile Back on the Farm</A>, a Shopify
              store selling hand-sewn bags.
            </p>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div className="relative">
              <BrowserFrame>
                <div className="relative">
                  { }
                  <img
                    src={pf('shopify-meanwhile-back-on-the-farm/collection-page.webp', 1400)}
                    alt="Backpacks collection page on the Meanwhile Back on the Farm Shopify store, with intro copy, filters and product grid"
                    loading="lazy"
                    width={1400}
                    height={1141}
                    className="block w-full"
                  />
                  {[
                    ['A', 'left-[1.5%] top-[24%]'],
                    ['B', 'left-[9%] top-[54.5%]'],
                    ['C', 'left-[49%] top-[61%]'],
                  ].map(([pin, pos]) => (
                    <span
                      key={pin}
                      aria-hidden
                      className={`absolute ${pos} grid h-9 w-9 place-items-center rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink text-sm font-black text-white shadow-[0_0_0_6px_rgba(236,0,140,0.25)]`}
                    >
                      {pin}
                    </span>
                  ))}
                </div>
              </BrowserFrame>
            </div>

            <div>
              {/* What Google reads: the page's real title tag and meta description */}
              <div className="mb-6 rounded-3xl bg-white p-6 text-black">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold text-vare-purple">
                  <FileSearch size={15} aria-hidden /> What Google reads first
                </p>
                <p className="mb-1 text-lg font-bold leading-snug text-vare-purple">Backpacks | American Made Backpacks</p>
                <p className="text-sm leading-relaxed text-gray-600">
                  The title pairs the product type with where it’s made. The description names both materials, leather
                  and waxed canvas, because shoppers search for each.
                </p>
              </div>
              <ol className="space-y-5">
                {anatomy.map((a) => (
                  <li key={a.pin} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink text-sm font-black">
                      {a.pin}
                    </span>
                    <div>
                      <h3 className="mb-1 text-lg font-extrabold text-white">{a.title}</h3>
                      <p className="leading-relaxed text-white/65">{a.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 leading-relaxed text-white/65">
                Want to do this yourself? Read{' '}
                <A onDark href="/blogs/how-to-optimize-ecommerce-category-pages-for-seo-in-2026">
                  how to optimize ecommerce category pages
                </A>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= AEO + AUTHORITY: an AI answer traced to its sources ================= */}
      <section className="relative isolate overflow-hidden border-b border-gray-200 py-16 sm:py-20 dark:border-white/10">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-24 -z-10 h-[420px] w-[640px] rounded-full bg-gradient-to-r from-vare-purple-light/15 to-vare-pink/15 blur-[110px]" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-3xl">
            <Query>how to get my store recommended by chatgpt</Query>
            <H2 id="aeo" className="mb-6">AEO for ecommerce: get your store ranked in AI engines</H2>
            <p className="text-lg leading-[1.75] text-gray-700 dark:text-white/65">
              Shoppers now ask ChatGPT, Perplexity and Google’s AI answers what to buy. AEO, short for answer engine
              optimization, is the work of making your store one of the sources those answers use. An AI engine builds a
              product answer from four kinds of evidence, and we work on all four.
            </p>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div
              role="img"
              aria-label="Illustration: an AI answer recommending a store, with four numbered sources: the store’s product page, its category page, a gift guide on another site and customer reviews"
              className="lg:sticky lg:top-32"
            >
              <div aria-hidden>
                <div className="rounded-[2rem] bg-gradient-to-br from-vare-purple via-vare-pink to-vare-purple-light p-[2px] shadow-[0_30px_70px_-25px_rgba(99,53,133,0.5)]">
                  <div className="rounded-[calc(2rem-2px)] bg-white p-6 text-black sm:p-7">
                    <p className="mb-5 ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-gray-100 px-4 py-2.5 text-sm font-medium">
                      What’s a good goat milk soap gift set under $40?
                    </p>
                    <p className="mb-3 flex items-center gap-2 text-xs font-bold text-vare-purple">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink text-white">
                        <Sparkles size={13} />
                      </span>
                      AI answer
                    </p>
                    <p className="mb-6 text-[1.05rem] leading-[1.7] text-gray-800">
                      <strong className="text-black">Your Store</strong> makes a four-bar goat milk gift set for{' '}
                      <span className="whitespace-nowrap">$28<Cite n="1" />,</span> cold processed in small{' '}
                      <span className="whitespace-nowrap">batches<Cite n="2" />.</span> It’s a regular pick in handmade gift{' '}
                      <span className="whitespace-nowrap">guides<Cite n="3" />,</span> and buyers say it’s gentle on dry{' '}
                      <span className="whitespace-nowrap">skin<Cite n="4" />.</span>
                    </p>
                    <p className="mb-2.5 text-xs font-bold text-gray-500">Sources</p>
                    <ul className="grid grid-cols-2 gap-2">
                      {signals.map((sg) => (
                        <li key={sg.n} className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2.5">
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-vare-purple/10 text-xs font-black text-vare-purple">
                            {sg.n}
                          </span>
                          <span className="min-w-0 text-xs leading-snug">
                            <span className="block font-bold">{sg.source}</span>
                            <span className="hidden truncate text-gray-500 sm:block">{sg.where}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="mt-4 text-center text-xs text-gray-500 dark:text-white/40">
                  Illustration of an AI answer and the four kinds of source behind it.
                </p>
              </div>
            </div>

            <div>
              <ol>
                {signals.map((sg) => (
                  <li key={sg.n} className="flex gap-5 border-t border-gray-200 py-6 first:border-t-0 first:pt-0 dark:border-white/10">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-vare-purple/10 text-base font-black text-vare-purple dark:bg-white/10 dark:text-white">
                      {sg.n}
                    </span>
                    <div>
                      <h3 className="mb-1.5 text-xl font-extrabold leading-snug">{sg.title}</h3>
                      <p className="leading-relaxed text-gray-700 dark:text-white/65">{sg.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-2 rounded-2xl bg-gray-50 px-6 py-5 text-[0.95rem] leading-[1.7] text-gray-700 dark:bg-white/[0.05] dark:text-white/65">
                In Ahrefs’ May 2025 study of 75,000 brands, mentions of a brand across the web had the strongest link
                with showing up in Google’s AI Overviews, well ahead of backlink counts. More on this in{' '}
                <A href="/blogs/how-to-get-your-website-cited-by-ai-search-engines">how to get cited by AI search engines</A>{' '}
                and{' '}
                <A href="/blogs/entity-seo-how-to-get-google-and-ai-models-to-recognize-your-brand">
                  how AI models come to recognize a brand
                </A>
                .
              </p>
            </div>
          </div>
          <InlineCta
            title="Does ChatGPT mention your store today?"
            note="We’ll check the main AI engines for your products and send you what we find."
            button="Check my store"
          />
        </div>
      </section>

      {/* ================= TIMELINE CHART ================= */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
            <div>
              <Query>how long does ecommerce seo take</Query>
              <H2 id="timeline">How long does ecommerce SEO take?</H2>
            </div>
            <p className="text-lg leading-[1.75] text-gray-700 dark:text-white/65">
              Technical fixes and feed clean-up can show results in 4 to 8 weeks. Gains from category pages and content
              build over 3 to 6 months, depending on catalog size and competition.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 p-5 sm:p-8 dark:border-white/10">
            <div aria-hidden className="mb-4 hidden grid-cols-6 gap-2 text-xs font-bold text-gray-500 sm:grid dark:text-white/45">
              {months.map((m) => (
                <span key={m} className="border-l border-gray-200 pl-2 dark:border-white/10">{m}</span>
              ))}
            </div>
            <ol className="space-y-3">
              {plan.map((p) => (
                <li key={p.label} className="grid grid-cols-6 gap-2">
                  <div className={`${p.span} ${p.tone} rounded-2xl px-4 py-3.5`}>
                    <span className="mb-1 block text-[11px] font-bold opacity-70 sm:hidden">{p.when}</span>
                    <span className="block text-base font-extrabold leading-tight">{p.label}</span>
                    <span className="mt-0.5 block text-xs leading-snug opacity-80">{p.note}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ================= CASE STUDIES: one featured, three compact ================= */}
      <section id="work" className="scroll-mt-24 bg-gray-50 py-16 sm:py-20 dark:bg-[#0d1225]/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <Query>ecommerce seo agency case studies</Query>
              <H2>Stores we’ve done this work on</H2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20 dark:bg-transparent"
            >
              View all case studies <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>

          {/* Featured */}
          <article className="group relative mb-5 grid overflow-hidden rounded-[2rem] border border-gray-200 bg-white lg:grid-cols-2 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="bg-[#bfe3e1] px-6 pt-8 sm:px-10 sm:pt-10">
              <BrowserFrame className="rounded-b-none transition-transform duration-500 group-hover:-translate-y-2">
                <div className="aspect-[16/11] overflow-hidden">
                  { }
                  <img
                    src={pf('shopify-soaps-by-a-chemist/gift-sets-collection.webp', 1400)}
                    alt="Gift Sets collection page on the Soaps by a Chemist Shopify store"
                    loading="lazy"
                    width={1400}
                    height={1089}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </BrowserFrame>
            </div>
            <div className="flex flex-col p-7 sm:p-10">
              <div className="mb-4 flex flex-wrap gap-2 text-xs font-bold">
                <span className="rounded-full bg-gradient-to-r from-vare-purple to-vare-pink px-3 py-1 text-white">Shopify</span>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700 dark:bg-white/10 dark:text-white/80">San Diego, CA</span>
              </div>
              <h3 className="mb-4 text-3xl font-black tracking-tight">
                <Link href="/portfolio/shopify-soaps-by-a-chemist" className="after:absolute after:inset-0">
                  Soaps by a Chemist
                </Link>
              </h3>
              <p className="mb-6 leading-[1.7] text-gray-700 dark:text-white/65">
                A chemist making cold process soap on her own needed a store that gets found without her. We wrote a
                plain-language intro for every collection page, then built a blog cluster around gift and scent
                searches.
              </p>
              <dl className="mt-auto grid grid-cols-3 gap-4 rounded-2xl bg-gray-50 p-5 dark:bg-white/[0.05]">
                {[
                  ['150+', 'products with full data'],
                  ['8', 'blog posts published'],
                  ['3/3', 'Core Web Vitals passed'],
                ].map(([n, l]) => (
                  <div key={l}>
                    <dt className="sr-only">{l}</dt>
                    <dd>
                      <span className="block bg-gradient-to-r from-vare-purple to-vare-pink bg-clip-text text-2xl font-black text-transparent sm:text-3xl">{n}</span>
                      <span className="mt-1 block text-xs leading-snug text-gray-600 dark:text-white/55">{l}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-vare-purple dark:text-vare-purple-light">
                Read the case study <ArrowUpRight size={16} aria-hidden />
              </p>
            </div>
          </article>

          {/* Three compact */}
          <div className="grid gap-5 md:grid-cols-3">
            {moreStores.map((c) => (
              <article
                key={c.slug}
                className="group relative flex overflow-hidden rounded-3xl border border-gray-200 bg-white transition-shadow hover:shadow-xl md:flex-col dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="relative w-28 shrink-0 overflow-hidden border-r border-gray-200 bg-gray-100 md:aspect-[16/8] md:w-auto md:border-b md:border-r-0 dark:border-white/10">
                  { }
                  <img
                    src={c.img}
                    alt={c.alt}
                    loading="lazy"
                    width={900}
                    height={563}
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex-1 p-5 md:p-6">
                  <p className="mb-1.5 text-xs font-bold text-vare-pink">{c.platform}</p>
                  <h3 className="mb-2 text-lg font-extrabold leading-snug">
                    <Link href={`/portfolio/${c.slug}`} className="after:absolute after:inset-0">
                      {c.name}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-700 dark:text-white/65">{c.line}</p>
                </div>
              </article>
            ))}
          </div>
          <InlineCta
            title="Want this work done on your store?"
            note="Tell us what you sell and where you’re stuck, and we’ll start with the free audit."
            button="Talk to our SEO team"
          />
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
            <div>
              <Query>ecommerce seo services cost</Query>
              <H2 id="cost">How much do ecommerce SEO services cost?</H2>
            </div>
            <p className="text-lg leading-[1.75] text-gray-700 dark:text-white/65">
              Our monthly ecommerce SEO plans run from $500 for a small store to $3,000 for stores with 1,000+ products
              and collections. A one-time basic SEO setup is $499. There’s no long-term lock-in on any plan.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {pricing.map((p) => {
              const dark = p.look === 'dark';
              return (
                <article
                  key={p.name}
                  className={
                    dark
                      ? 'flex flex-col rounded-[2rem] bg-[#0a0612] p-7 text-white shadow-[0_30px_60px_-30px_rgba(99,53,133,0.7)]'
                      : p.look === 'dashed'
                        ? 'flex flex-col rounded-[2rem] border-2 border-dashed border-gray-300 p-7 dark:border-white/20'
                        : 'flex flex-col rounded-[2rem] border border-gray-200 bg-white p-7 dark:border-white/10 dark:bg-white/[0.04]'
                  }
                >
                  <p
                    className={
                      dark
                        ? 'mb-5 w-fit rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink px-3 py-1 text-xs font-bold text-white'
                        : 'mb-5 w-fit rounded-full bg-vare-purple/10 px-3 py-1 text-xs font-bold text-vare-purple dark:bg-white/10 dark:text-white'
                    }
                  >
                    {p.tag}
                  </p>
                  <h3 className={dark ? 'mb-3 text-lg font-extrabold text-white' : 'mb-3 text-lg font-extrabold'}>{p.name}</h3>
                  <p className="mb-4">
                    <span className="block text-[2rem] font-black leading-none tracking-tight">{p.price}</span>
                    <span className={dark ? 'mt-1.5 block text-sm text-white/60' : 'mt-1.5 block text-sm text-gray-500 dark:text-white/50'}>{p.unit}</span>
                  </p>
                  <p className={dark ? 'mb-5 text-sm leading-relaxed text-white/70' : 'mb-5 text-sm leading-relaxed text-gray-600 dark:text-white/60'}>
                    {p.who}
                  </p>
                  <ul className={dark ? 'mb-7 space-y-2.5 border-t border-white/10 pt-5 text-sm font-medium' : 'mb-7 space-y-2.5 border-t border-gray-200 pt-5 text-sm font-medium dark:border-white/10'}>
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5">
                        <Check size={16} strokeWidth={3} aria-hidden className="mt-0.5 shrink-0 text-vare-pink" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={
                      dark
                        ? 'mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-6 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5'
                        : 'mt-auto inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 px-6 py-3.5 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20 dark:hover:bg-white/10 dark:hover:text-white'
                    }
                  >
                    {p.cta} <ArrowRight size={15} aria-hidden />
                  </Link>
                </article>
              );
            })}
          </div>

          <p className="mt-8 max-w-4xl leading-[1.75] text-gray-600 dark:text-white/55">
            Stores between 100 and 1,000 products are priced between the two monthly plans, by catalog size, after the
            free audit. For context: in Goodfirms’ April to May 2026 survey of more than 300 SEO agencies, 48% charged
            between $1,500 and $5,000 a month. Our guide to{' '}
            <A href="/blogs/how-much-does-ecommerce-seo-cost-and-what-to-expect">what ecommerce SEO costs</A> breaks that
            down.
          </p>
        </div>
      </section>

      {/* ================= PLATFORMS ================= */}
      <section className="border-y border-gray-200 bg-gray-50 py-14 dark:border-white/10 dark:bg-[#0d1225]/50">
        <div className="mx-auto max-w-7xl px-6">
          <h2 id="platforms" className="mb-8 scroll-mt-32 text-3xl font-black tracking-tight md:text-4xl">
            SEO for the platform your store runs on
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {platforms.map((p) => (
              <div key={p.name} className="border-t-4 border-vare-purple pt-5 dark:border-vare-purple-light">
                <h3 className="mb-3 text-xl font-extrabold">{p.name}</h3>
                <p className="leading-[1.75] text-gray-700 dark:text-white/65">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BLOG ================= */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <H2 id="guides">Ecommerce SEO guides from our team</H2>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20"
            >
              View all articles <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {blogCards.map((b) => (
              <article
                key={b.href}
                className="group relative flex w-[84%] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white transition-shadow hover:shadow-xl md:w-auto dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="aspect-[1200/630] overflow-hidden bg-[#e9e2f3]">
                  { }
                  <img src={b.img} alt={b.alt} loading="lazy" width={1000} height={525} className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="mb-3 text-xs font-bold text-vare-pink">{b.topic}</p>
                  <h3 className="mb-5 text-xl font-extrabold leading-snug">
                    <Link href={b.href} className="after:absolute after:inset-0">
                      {b.title}
                    </Link>
                  </h3>
                  <p className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-vare-purple dark:text-vare-purple-light">
                    Read article <ArrowUpRight size={16} aria-hidden />
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-gray-50 py-16 sm:py-20 dark:bg-[#0d1225]/50">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-8 text-center">
            <H2 id="faq">Ecommerce SEO questions, answered</H2>
          </div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-3xl border border-gray-200 bg-white px-7 py-4 open:shadow-lg dark:border-white/10 dark:bg-white/[0.04]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <span
                    aria-hidden
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-vare-purple/10 text-vare-purple transition-transform group-open:rotate-45 dark:bg-white/10 dark:text-white"
                  >
                    <Plus size={18} strokeWidth={2.5} />
                  </span>
                </summary>
                <p className="mt-4 leading-[1.75] text-gray-700 dark:text-white/65">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <p className="font-extrabold">Related services</p>
            <ul className="flex flex-wrap justify-center gap-3">
              {relatedServices.map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20 dark:bg-transparent"
                  >
                    {label} <ArrowUpRight size={14} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= CLOSING CTA: the audit ================= */}
      <section className="px-6 py-16 sm:py-20">
        <div className="relative isolate mx-auto grid max-w-7xl gap-10 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-vare-purple via-[#8a2a8e] to-vare-pink px-8 py-12 text-white sm:px-14 sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <h2 className="mb-6 text-[clamp(2.1rem,4.6vw,3.6rem)] font-black leading-[1.04] tracking-[-0.03em] text-white">
              Find out what’s keeping your store off page one.
            </h2>
            <p className="mb-9 max-w-xl text-lg leading-[1.7] text-white/85">
              The audit is free. You get a short list of fixes in priority order, whether or not you hire us.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-vare-purple transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
            >
              Get a free store SEO audit <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="rounded-3xl bg-white/10 p-7 backdrop-blur">
            <p className="mb-5 text-sm font-bold text-white/80">The audit tells you</p>
            <ul className="space-y-4">
              {auditChecks.map((t) => (
                <li key={t} className="flex gap-3 text-lg font-semibold leading-snug">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-vare-purple">
                    <Check size={14} strokeWidth={3.5} aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
