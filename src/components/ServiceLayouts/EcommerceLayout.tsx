// EcommerceLayout.tsx: full-page layout for /services/ecommerce-development
// (layoutVariant 'ecommerce'). Rendered by ServiceDetailClient between the global
// Navigation and the global footer. Title/description live in services data.ts;
// this layout ships its own JSON-LD, so page.tsx skips its generic schema here
// (ownSchema: true in data.ts).
//
// Same fonts and brand colours as the rest of vareweb.com, but its own layout:
// hero with a CSS-drawn buying path → moving ticker → bento grid → fit check →
// case study cards → platform picker → detailed pricing → timeline → migration
// → blog cards → related services → FAQ → CTA.
//
// Scope: all ecommerce work on any major platform, from $1,000 small projects
// to full store builds. Not positioned as enterprise or custom-only. None of it follows the shared service-page skeleton.
//
// Server component. No hooks and no client JS: the platform picker is CSS-only
// (radio inputs + :has), the FAQ uses <details>, and the only motion is CSS
// keyframes that switch off under prefers-reduced-motion. Every word is in the
// HTML for crawlers and AI answer engines.

import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FolderTree,
  LayoutTemplate,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Timer,
  Truck,
  Wrench,
  Zap,
} from 'lucide-react';

const PAGE_URL = 'https://vareweb.com/services/ecommerce-development';

// Update whenever prices, timelines or case studies on this page change.
// Only used in the schema, so nothing on the page shows a year.
const LAST_REVIEWED = '2026-12-09';

/* Cloudinary helper: auto format/quality, never upscaled past the original. */
const cld = (path: string, w: number) =>
  `https://res.cloudinary.com/np6wf7ks/image/upload/f_auto,q_auto,c_limit,w_${w}/${path}`;

/* ------------------------------------------------------------------ */
/* FAQ (used by the page and by the JSON-LD)                           */
/* ------------------------------------------------------------------ */

const faqs: { q: string; a: string }[] = [
  {
    q: 'How much does it cost to build an ecommerce website?',
    a: 'With Vareweb, small projects on an existing store start at $1,000, and a full custom store build starts at $5,000. The final price depends on the platform, catalog size, custom features and whether you’re moving from another platform. You get an itemized quote before any work starts.',
  },
  {
    q: 'Which ecommerce platforms do you work with?',
    a: 'Shopify and WooCommerce are the two we build on most. We also work on stores running on Wix, Squarespace, BigCommerce and Magento, whether that means a fix, a redesign, new features or a move to a different platform.',
  },
  {
    q: 'Do you take on small jobs, or only full store builds?',
    a: 'Both. Small projects start at $1,000 and cover things like theme setup, product uploads, speed fixes, new page sections and app or plugin setup. You don’t need to rebuild your store to work with us.',
  },
  {
    q: 'Are there monthly costs after the store is built?',
    a: 'Yes, but they go to the platform, not to us. On Shopify you pay a monthly plan (Basic is $29 a month billed yearly), card processing on each sale and any paid apps. On WooCommerce the plugin is free, and you pay for hosting and any premium extensions. A care plan with us after launch is optional.',
  },
  {
    q: 'How long does ecommerce website development take?',
    a: 'A full store build takes 6 to 10 weeks from kickoff to launch. Viking Coffee Co launched in 6 weeks and JacketsCollection in 8. Small projects on an existing store are usually finished in 1 to 2 weeks.',
  },
  {
    q: 'Is Shopify or WooCommerce better for a small business?',
    a: 'Shopify suits most small product brands because hosting, security and updates are handled for you. WooCommerce makes more sense when content and SEO drive your sales, or when you need store logic Shopify can only do with a stack of paid apps. We build on both and recommend one after seeing your catalog.',
  },
  {
    q: 'Can you build a B2B or wholesale store?',
    a: 'Yes. We build wholesale inquiry flows, account-based pricing and bulk ordering on both Shopify and WooCommerce. The right approach depends on your platform plan and how your pricing works, so we scope it on the first call.',
  },
  {
    q: 'Will I lose my Google rankings if I switch platforms?',
    a: 'Not if the migration is done properly. We map every old URL to its new one with 301 redirects, keep your product and category content, and check indexing after launch. Rankings can move around for a few weeks after any migration, which is normal.',
  },
  {
    q: 'What do you need from me to start?',
    a: 'Access to your store if you have one, your product data, your brand assets and a list of what you want done. On a full build it also helps to have one person on your side who signs off on designs, because that keeps the project inside the 6 to 10 week window.',
  },
  {
    q: 'What happens after the store launches?',
    a: 'Every full build includes 30 days of support for bug fixes, speed monitoring and anything that comes up once real orders start. After that, your team can run the store on its own or keep us on a monthly care plan.',
  },
  {
    q: 'Do you work with ecommerce businesses anywhere in the US?',
    a: 'Yes. Our office is in Dallas, Texas, and we work with brands in any state. Recent store clients are in Idaho, California, Virginia, Kentucky and Georgia. Projects run remotely with weekly check-ins and a shared project board, so your location doesn’t change the process.',
  },
];

/* ------------------------------------------------------------------ */
/* JSON-LD. No aggregateRating on purpose.                             */
/* ------------------------------------------------------------------ */

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Ecommerce Website Development Services',
      isPartOf: { '@id': 'https://vareweb.com/#website' },
      about: { '@id': `${PAGE_URL}#service` },
      dateModified: LAST_REVIEWED,
      mentions: [
        { '@type': 'SoftwareApplication', name: 'Shopify', sameAs: 'https://en.wikipedia.org/wiki/Shopify' },
        { '@type': 'SoftwareApplication', name: 'WooCommerce', sameAs: 'https://en.wikipedia.org/wiki/WooCommerce' },
      ],
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      name: 'Ecommerce Website Development',
      serviceType: 'Ecommerce website development',
      description:
        'Ecommerce website development on Shopify, WooCommerce, Wix, Squarespace, BigCommerce and Magento: small projects and fixes, full store builds, product pages, checkout, payments, shipping, product schema and platform migration.',
      url: PAGE_URL,
      provider: { '@id': 'https://vareweb.com/#organization' },
      // National page. City and state pages carry their own areaServed.
      areaServed: { '@type': 'Country', name: 'United States' },
      offers: {
        '@type': 'Offer',
        url: PAGE_URL,
        priceSpecification: { '@type': 'PriceSpecification', minPrice: 1000, priceCurrency: 'USD' },
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Ecommerce development services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Shopify development', url: 'https://vareweb.com/services/shopify-development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'WooCommerce development', url: 'https://vareweb.com/services/woocommerce-development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ecommerce store fixes and small projects' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ecommerce platform migration' } },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://vareweb.com/services' },
        { '@type': 'ListItem', position: 3, name: 'Ecommerce Website Development', item: PAGE_URL },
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
/* Page-scoped CSS: two animations, the receipt edge, reduced motion    */
/* ------------------------------------------------------------------ */

const pageCss = `
@keyframes vw-float{0%,100%{transform:translateY(0) rotate(var(--r,0deg))}50%{transform:translateY(-12px) rotate(var(--r,0deg))}}
@keyframes vw-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.vw-float{transform:rotate(var(--r,0deg));animation:vw-float 7s ease-in-out infinite}
.vw-marquee{animation:vw-marquee 32s linear infinite}
.vw-marquee:hover{animation-play-state:paused}
.vw-receipt{position:relative;filter:drop-shadow(0 24px 40px rgba(31,10,69,.18))}
.vw-receipt::after{content:"";position:absolute;left:0;right:0;top:100%;height:12px;background:linear-gradient(-135deg,#fff 6px,transparent 0) 0 0,linear-gradient(135deg,#fff 6px,transparent 0) 0 0;background-size:12px 12px;background-repeat:repeat-x}
.vw-grid{background-image:linear-gradient(rgba(124,77,187,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(124,77,187,.09) 1px,transparent 1px);background-size:56px 56px;mask-image:radial-gradient(ellipse at 50% 0%,#000 30%,transparent 75%);-webkit-mask-image:radial-gradient(ellipse at 50% 0%,#000 30%,transparent 75%)}
@media (prefers-reduced-motion:reduce){.vw-float,.vw-marquee{animation:none}}
`;

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="font-semibold text-vare-purple dark:text-vare-purple-light underline decoration-vare-purple/30 underline-offset-4 hover:decoration-vare-purple transition-colors"
    >
      {children}
    </Link>
  );
}

function Gradient({ children }: { children: ReactNode }) {
  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">
      {children}
    </span>
  );
}

function Tag({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={
        onDark
          ? 'inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold tracking-wide text-white/80 mb-6'
          : 'inline-flex items-center gap-2 rounded-full border border-vare-purple/20 bg-vare-purple/[0.06] px-4 py-1.5 text-xs font-semibold tracking-wide text-vare-purple dark:text-vare-purple-light dark:border-white/15 dark:bg-white/[0.06] mb-6'
      }
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-vare-pink" />
      {children}
    </p>
  );
}

const H2 = ({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) => (
  <h2
    id={id}
    className={`scroll-mt-32 text-4xl md:text-5xl font-black leading-[1.06] tracking-[-0.02em] ${className}`}
  >
    {children}
  </h2>
);

function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(236,0,140,0.35)] transition-all hover:-translate-y-0.5"
    >
      {children}
      <ArrowRight size={16} aria-hidden />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const heroFacts: [string, string][] = [
  ['From $1,000', 'small projects and fixes'],
  ['6 to 10 weeks', 'for a full store build'],
  ['Any platform', 'Shopify, WooCommerce, more'],
];

const tickerItems = [
  'Shopify stores',
  'WooCommerce stores',
  'Product pages',
  'Checkout setup',
  'Wix and Squarespace stores',
  'BigCommerce and Magento',
  'Store fixes',
  'Theme setup',
  'Subscriptions',
  'Platform migrations',
];

const platforms: {
  id: string;
  name: string;
  tagline: string;
  show: string; // full literal class so Tailwind picks it up
  fit: string;
  costs: string;
  upkeep: string;
  watch: string;
  proof: string;
  href: string;
  cta: string;
}[] = [
  {
    id: 'plat-shopify',
    name: 'Shopify',
    tagline: 'Sell fast, low upkeep',
    show: 'group-has-[#plat-shopify:checked]/plat:grid',
    fit: 'Product-first brands that want to sell quickly and keep maintenance low.',
    costs: 'A monthly plan plus paid apps. Extra transaction fees apply unless you use Shopify Payments.',
    upkeep: 'Shopify runs hosting, security and platform updates for you.',
    watch: 'App costs creeping up over time. Deeper checkout changes need Shopify Plus.',
    proof: 'Red Falcon Ranch, Soaps by a Chemist and Meanwhile Back on the Farm all run on Shopify builds of ours.',
    href: '/services/shopify-development',
    cta: 'Shopify development',
  },
  {
    id: 'plat-woo',
    name: 'WooCommerce',
    tagline: 'Content, SEO, custom logic',
    show: 'group-has-[#plat-woo:checked]/plat:grid',
    fit: 'Brands where content and SEO drive sales, or stores that need unusual logic.',
    costs: 'The plugin is free. You pay for hosting, premium extensions and upkeep.',
    upkeep: 'You or your developer handle updates, backups and security.',
    watch: 'Plugin bloat dragging down speed. Hosting quality matters more than most people expect.',
    proof: 'Honey Lane Farms, Honey Bee Soap Co and JacketsCollection all run on WooCommerce builds of ours.',
    href: '/services/woocommerce-development',
    cta: 'WooCommerce development',
  },
  {
    id: 'plat-other',
    name: 'Other platforms',
    tagline: 'Wix, Squarespace, BigCommerce, Magento',
    show: 'group-has-[#plat-other:checked]/plat:grid',
    fit: 'Stores already running on Wix, Squarespace, BigCommerce or Magento that need design work, fixes or new features without switching.',
    costs: 'Each has its own monthly plan or hosting bill, paid to the platform.',
    upkeep: 'Wix, Squarespace and BigCommerce host and update the store for you. Magento needs a developer.',
    watch: 'Outgrowing the built-in features. If that happens, we can move you to Shopify or WooCommerce.',
    proof: 'We work on these as well. Our Wix projects include the Spoken Med Spa site.',
    href: '/contact',
    cta: 'Ask about your platform',
  },
];

const pf = (path: string, w: number) => cld(`vareweb/portfolio/${path}`, w);

// The six most recent ecommerce case studies on vareweb.com/portfolio.
// Screenshots are the real home pages (2160px desktop, 780px mobile originals).
const caseStudies: {
  name: string;
  slug: string;
  platform: string;
  place?: string;
  panel: string; // backdrop tint taken from each store's own palette
  summary: string;
  facts: [string, string][];
}[] = [
  {
    name: 'Red Falcon Ranch',
    slug: 'shopify-red-falcon-ranch',
    platform: 'Shopify',
    place: 'Idaho',
    panel: 'bg-[#d9c7ab]',
    summary:
      'A family ranch selling mohair goods, apparel and coffee. The product page is built to sell a $625 throw as comfortably as a $34 pair of socks.',
    facts: [
      ['30', 'products set up'],
      ['369', 'variants'],
      ['Passed', 'Core Web Vitals'],
    ],
  },
  {
    name: 'Soaps by a Chemist',
    slug: 'shopify-soaps-by-a-chemist',
    platform: 'Shopify',
    place: 'San Diego, CA',
    panel: 'bg-[#bfe3e1]',
    summary:
      'A one-person soap business that needed the store to sell, explain and get found on its own. Every collection page got a plain-language intro written for search and AI answers.',
    facts: [
      ['150+', 'products uploaded'],
      ['8', 'blog posts published'],
      ['3/3', 'Core Web Vitals'],
    ],
  },
  {
    name: 'Meanwhile Back on the Farm',
    slug: 'shopify-meanwhile-back-on-the-farm',
    platform: 'Shopify',
    place: 'Lynchburg, VA',
    panel: 'bg-[#f1d9d6]',
    summary:
      'Hand-sewn waxed canvas and leather bags. We built the store, loaded the catalog, wrote the collection pages and tuned a photo-heavy theme until it passed on speed.',
    facts: [
      ['50+', 'products uploaded'],
      ['8', 'blog posts published'],
      ['3/3', 'Core Web Vitals'],
    ],
  },
  {
    name: 'Honey Lane Farms',
    slug: 'woocommerce-honey-lane-farms',
    platform: 'WooCommerce',
    place: 'Louisville, KY',
    panel: 'bg-[#e6cdb3]',
    summary:
      'Goat milk soap, lotion and honey from a family farm. The store passes Core Web Vitals on ordinary shared hosting, with Apple Pay and Google Pay on every product page.',
    facts: [
      ['41', 'products'],
      ['14', 'categories'],
      ['Passed', 'Core Web Vitals'],
    ],
  },
  {
    name: 'Honey Bee Soap Co',
    slug: 'woocommerce-honey-bee-soap-co',
    platform: 'WooCommerce',
    panel: 'bg-[#f2e3bd]',
    summary:
      'Handmade soap and soy candles. We built the store from scratch and did the technical SEO end to end: schema, meta tags, alt text, WebP images and caching.',
    facts: [
      ['40+', 'products uploaded'],
      ['8', 'blog posts published'],
      ['3/3', 'Core Web Vitals'],
    ],
  },
  {
    name: 'It’s About Time Boutique',
    slug: 'woocommerce-its-about-time-boutique',
    platform: 'WooCommerce',
    place: 'Cartersville, GA',
    panel: 'bg-[#ecd3d3]',
    summary:
      'A downtown watch, jewelry and gift boutique. Alongside the store and its SEO, we set up Google Tag Manager so every call, lead and purchase is tracked.',
    facts: [
      ['40+', 'products uploaded'],
      ['8', 'blog posts published'],
      ['3/3', 'Core Web Vitals'],
    ],
  },
];

const earlierStores: [string, string][] = [
  ['/portfolio/woocommerce-jackets-collection', 'JacketsCollection'],
  ['/portfolio/shopify-viking-coffee-co', 'Viking Coffee Co'],
  ['/portfolio/shopify-frost-buttercream', 'Frost Buttercream'],
  ['/portfolio/shopify-arz-decor', 'ARZ Decor'],
];

const fitYes = [
  'You want a new online store, or work done on the one you already have',
  'You sell on Shopify, WooCommerce, Wix, Squarespace, BigCommerce or Magento',
  'You need a defined job done well: a theme set up, a slow store fixed, a product page rebuilt',
  'You’re moving off Etsy or Amazon, or switching from one platform to another',
];

const fitNo = [
  'You’re an enterprise retailer needing a headless or multi-store setup. We focus on small and mid-sized stores',
  'You need a full store live next week. Full builds take 6 to 10 weeks',
  'Your whole budget is under $1,000',
];

const scopes: { name: string; price: string; priceNote: string; who: string; time: string; items: string[]; featured?: boolean }[] = [
  {
    name: 'Small projects and fixes',
    price: 'From $1,000',
    priceNote: 'on a new or existing store',
    who: 'You have a store, or a theme picked out, and need a defined piece of work done properly.',
    time: '1 to 2 weeks',
    items: ['Theme setup and product uploads', 'New sections, pages and templates', 'Speed and bug fixes', 'App, plugin and payment setup'],
    featured: true,
  },
  {
    name: 'Full store build',
    price: 'From $5,000',
    priceNote: 'itemized quote first',
    who: 'A new store, or a rebuild, designed around your products and how your customers buy.',
    time: '6 to 10 weeks',
    items: ['Custom design on every key template', 'Catalog, filters and product pages', 'Payments, shipping and tax', 'Product schema, speed work and 30 days of support'],
  },
  {
    name: 'Bigger catalogs and migrations',
    price: 'Custom quote',
    priceNote: 'after a scoping call',
    who: 'Hundreds of products, a move between platforms, subscriptions, or wholesale pricing and accounts.',
    time: 'scoped per project',
    items: ['Migration with redirects', 'Subscriptions and bundles', 'Wholesale accounts and price tiers', 'Inventory or fulfillment connections'],
  },
];

const receiptLines = [
  'Store design, desktop and mobile',
  'Shopify or WooCommerce build',
  'Payments, shipping and tax setup',
  'Product schema and speed work',
  'Team walkthrough of the admin',
  '30 days of launch support',
];

const quotedSeparately: [string, string][] = [
  ['Platform migration', 'Products, customers, orders and redirects from your old store.'],
  ['Custom features and integrations', 'Inventory, ERP, fulfillment or anything the platform can’t do alone.'],
  ['Wholesale setup', 'Customer accounts, price tiers and bulk ordering.'],
  ['Ongoing SEO', 'Category and product rankings after launch.'],
  ['Monthly care plan', 'Updates, monitoring and changes after the 30 days.'],
];

const paidToOthers: [string, string][] = [
  ['Shopify plan', 'Basic is $29 a month billed yearly, or $39 month to month.'],
  ['Card processing', 'From 2.9% + 30¢ per online sale with Shopify Payments on Basic.'],
  ['Apps or plugins', 'Varies by store. We keep the list short on purpose.'],
  ['WooCommerce hosting', 'The plugin is free. Hosting and premium extensions are not.'],
  ['Other platforms', 'Wix, Squarespace and BigCommerce each charge their own monthly plan.'],
  ['Domain name', 'Renewed yearly with your registrar.'],
];

const priceUp = [
  'A large catalog, or many variants and bundles',
  'Features the platform doesn’t do out of the box',
  'Inventory, ERP or fulfillment integrations',
  'Wholesale pricing and customer accounts',
  'Migrating products, customers and orders',
];

const priceDown = [
  'Photos and copy ready before design starts',
  'Built-in platform features that cover your needs',
  'A clear first launch, extras in phase two',
  'One person on your side signing off',
];

const quoteSteps: [string, string][] = [
  ['Free scoping call', 'We look at your catalog, current site and must-haves.'],
  ['Itemized quote in writing', 'Every line is priced, so you can cut or add scope.'],
  ['Price holds', 'It only changes if you change the scope.'],
];

const relatedServices: [string, string][] = [
  ['/services/shopify-development', 'Shopify development'],
  ['/services/woocommerce-development', 'WooCommerce development'],
  ['/services/ecommerce-seo', 'Ecommerce SEO'],
  ['/services/ui-ux-design', 'UI/UX design'],
  ['/services/website-redesign', 'Website redesign'],
  ['/services/custom-web-design', 'Custom web design'],
  ['/services/gohighlevel-automation', 'GoHighLevel automation'],
];

const phases: { name: string; we: string; you: string }[] = [
  {
    name: 'Scoping and plan',
    we: 'Review your catalog, current site and sales channels, recommend a platform and send an itemized quote.',
    you: 'Share product data, access to any existing store and your must-haves.',
  },
  {
    name: 'Design',
    we: 'Wireframes, then full designs for the homepage, collection, product, cart and checkout templates.',
    you: 'One round of feedback per template, one person signing off.',
  },
  {
    name: 'Build',
    we: 'Develop the store, set up payments, shipping and tax, add schema, load or migrate products and map redirects.',
    you: 'Final product copy and photos, and test orders on staging.',
  },
  {
    name: 'Launch + 30 days',
    we: 'Go live, watch speed, errors and orders, and fix whatever comes up.',
    you: 'Tell us what customers say, and decide on ongoing support.',
  },
];

// All three featured images are 1200x630 or the same 1.9:1 shape, and the card
// image area uses that exact ratio, so nothing is cropped.
const blogCards: { href: string; title: string; topic: string; img: string; alt: string }[] = [
  {
    href: '/blogs/shopify-vs-woocommerce',
    title: 'Shopify vs WooCommerce: A Practical Decision Framework',
    topic: 'Choosing a platform',
    img: cld('v1788067600/vareweb/featured/2026/08/a8914f8e-67c7-4dce-941f-04c905f458d5.webp', 1000),
    alt: 'Shopify vs WooCommerce comparison',
  },
  {
    href: '/blogs/ecommerce-web-design-best-practices',
    title: '18 eCommerce Web Design Best Practices That Actually Increase Sales',
    topic: 'Store design',
    img: cld('v1789629632/vareweb/featured/2026/09/4d9d1318-66d7-47a4-9d7d-a9747ecf78f6.webp', 1000),
    alt: 'Ecommerce web design best practices',
  },
  {
    href: '/blogs/how-to-reduce-cart-abandonment-in-2026',
    title: 'How to Reduce Cart Abandonment',
    topic: 'Checkout',
    img: cld('v1788859126/vareweb/featured/2026/09/c8af04b9-fb96-4d17-b637-330e73c34344.webp', 1000),
    alt: 'How to reduce cart abandonment',
  },
];

const moreReading: [string, string][] = [
  ['/blogs/how-to-choose-the-right-ecommerce-platform-for-your-business', 'How to choose an ecommerce platform'],
  ['/blogs/how-to-structure-product-schema-for-ai-overviews-and-chatgpt-citations', 'Product schema for AI answers'],
  ['/blogs/why-your-woocommerce-store-is-so-slow', 'Why WooCommerce stores slow down'],
  ['/blogs/headless-shopify-what-it-is-how-it-works-and-do-you-really-need-it', 'Do you need headless Shopify?'],
];

/* ------------------------------------------------------------------ */
/* Hero visual: the buying path, drawn in CSS. No photos to maintain.  */
/* ------------------------------------------------------------------ */

function StepChip({ n, children, className }: { n: number; children: ReactNode; className: string }) {
  return (
    <span
      className={`absolute z-20 hidden items-center gap-2 rounded-full bg-[#1a1028] py-1.5 pl-1.5 pr-4 text-xs font-bold text-white shadow-xl lg:inline-flex ${className}`}
    >
      <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink">
        {n}
      </span>
      {children}
    </span>
  );
}

function BuyingPath() {
  return (
    <div
      role="img"
      aria-label="Illustration of a shopper’s path: a product page, a cart with free shipping unlocked, and an order confirmation"
      className="relative mx-auto w-full max-w-[560px] lg:max-w-none"
    >
      <div
        aria-hidden
        className="absolute inset-x-4 inset-y-8 -z-10 rounded-[3rem] bg-gradient-to-br from-vare-purple-light/30 via-vare-pink/20 to-vare-purple/25 blur-3xl"
      />
      <div aria-hidden className="grid gap-5 sm:grid-cols-[1.15fr_0.85fr] sm:items-center">
        {/* 1. Product page */}
        <div
          className="vw-float relative rounded-[1.75rem] border border-black/5 bg-white p-4 text-black shadow-2xl shadow-vare-purple/25"
          style={{ '--r': '-2deg' } as CSSProperties}
        >
          <StepChip n={1} className="-left-5 -top-4">Finds the product</StepChip>
          <div className="mb-3 flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 flex-1 truncate rounded-md bg-gray-100 px-3 py-1 text-[11px] font-medium text-gray-500">
              yourstore.com
            </span>
          </div>
          <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-[#f1e6fb] via-[#fbe9f5] to-[#ffe0f1]">
            <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-vare-purple shadow-sm">
              In stock
            </span>
            {/* abstract product: a pouch with a label */}
            <span className="absolute left-1/2 top-[18%] h-[10%] w-[22%] -translate-x-1/2 rounded-t-lg bg-[#3b1c58]" />
            <span className="absolute left-1/2 top-[26%] h-[62%] w-[38%] -translate-x-1/2 rounded-[1.1rem] bg-gradient-to-b from-vare-purple to-[#3b1c58] shadow-[0_20px_40px_rgba(59,28,88,0.45)]">
              <span className="absolute inset-x-[14%] top-[30%] space-y-1.5 rounded-lg bg-white/95 p-2.5">
                <span className="block h-1.5 w-3/4 rounded-full bg-vare-purple" />
                <span className="block h-1.5 w-1/2 rounded-full bg-vare-pink" />
              </span>
            </span>
            <span className="absolute bottom-[8%] left-1/2 h-2 w-[46%] -translate-x-1/2 rounded-full bg-[#3b1c58]/20 blur-sm" />
          </div>
          <div className="mb-3 flex items-start justify-between gap-4 px-1">
            <span>
              <span className="block text-base font-black leading-tight">Your best seller</span>
              <span className="mt-1 flex items-center gap-0.5 text-vare-pink">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
            </span>
            <span className="text-lg font-black">$48</span>
          </div>
          <div className="mb-4 flex gap-2 px-1 text-xs font-bold">
            <span className="rounded-full border border-gray-200 px-3 py-1.5 text-gray-500">Small</span>
            <span className="rounded-full bg-[#1a1028] px-3 py-1.5 text-white">Medium</span>
            <span className="rounded-full border border-gray-200 px-3 py-1.5 text-gray-500">Large</span>
          </div>
          <span className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light py-3.5 text-sm font-bold text-white">
            <ShoppingBag size={16} /> Add to cart
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:block sm:space-y-6">
          {/* 2. Cart */}
          <div
            className="vw-float relative rounded-3xl border border-black/5 bg-white p-5 text-black shadow-2xl shadow-vare-purple/20"
            style={{ '--r': '2.5deg', animationDelay: '-2.5s' } as CSSProperties}
          >
            <StepChip n={2} className="-right-4 -top-4">Adds to cart</StepChip>
            <span className="mb-4 flex items-center justify-between text-sm font-black">
              Cart
              <span className="grid h-6 w-6 place-items-center rounded-full bg-vare-pink text-xs text-white">1</span>
            </span>
            <span className="mb-4 flex items-center gap-3">
              <span className="h-11 w-11 shrink-0 rounded-xl bg-gradient-to-b from-vare-purple to-[#3b1c58]" />
              <span className="flex-1 space-y-1.5">
                <span className="block h-2 w-4/5 rounded-full bg-gray-200" />
                <span className="block h-2 w-2/5 rounded-full bg-gray-200" />
              </span>
            </span>
            <span className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-vare-purple">
              <Truck size={13} /> Free shipping unlocked
            </span>
            <span className="mb-4 block h-2 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink" />
            <span className="block rounded-full border border-[#1a1028] py-2.5 text-center text-xs font-bold">
              Checkout
            </span>
          </div>

          {/* 3. Confirmation */}
          <div
            className="vw-float relative rounded-3xl bg-gradient-to-br from-vare-purple via-[#8a2a8e] to-vare-pink p-5 text-white shadow-2xl shadow-vare-pink/30"
            style={{ '--r': '-2.5deg', animationDelay: '-5s' } as CSSProperties}
          >
            <StepChip n={3} className="-bottom-4 -left-4">Pays in one go</StepChip>
            <span className="mb-3 grid h-11 w-11 place-items-center rounded-full bg-white text-vare-purple">
              <Check size={22} strokeWidth={3.5} />
            </span>
            <span className="block text-lg font-black leading-tight">Order confirmed</span>
            <span className="mt-1 block text-xs text-white/80">Paid. Receipt on its way.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function EcommerceLayout(_props: { service?: unknown }) {
  return (
    <div className="bg-white dark:bg-[#0a0612] text-black dark:text-white">
      <style dangerouslySetInnerHTML={{ __html: pageCss }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ================= HERO ================= */}
      {/* Light in light theme, dark in dark theme: the site nav is transparent with theme-coloured links. */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f4ecfb] via-white to-white pt-40 pb-20 text-black lg:pb-28 dark:from-[#0a0612] dark:via-[#0a0612] dark:to-[#0a0612] dark:text-white">
        <div aria-hidden className="vw-grid pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden className="pointer-events-none absolute -left-40 top-10 -z-10 h-[520px] w-[520px] rounded-full bg-vare-purple-light/20 blur-[120px] dark:bg-vare-purple/40" />
        <div aria-hidden className="pointer-events-none absolute right-[-160px] top-[-120px] -z-10 h-[560px] w-[560px] rounded-full bg-vare-pink/15 blur-[140px] dark:bg-vare-pink/25" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500 dark:text-white/45">
              <Link href="/" className="hover:text-vare-purple">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/services" className="hover:text-vare-purple">Services</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-800 dark:text-white/75">Ecommerce development</span>
            </nav>
            <Tag>Shopify, WooCommerce and every major platform</Tag>
            <h1 className="mb-7 text-[clamp(2.5rem,4.9vw,3.9rem)] font-black leading-[1.03] tracking-[-0.03em]">
              Ecommerce website development that <Gradient>makes buying easy.</Gradient>
            </h1>
            <p className="mb-9 max-w-[560px] text-lg leading-[1.7] text-gray-700 dark:text-white/65">
              We build new online stores and fix the ones already running, on Shopify, WooCommerce and the other major
              platforms. Big job or small, we start from the questions your shoppers ask before they pay.
            </p>
            <div className="mb-12 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PrimaryButton href="/contact">Book a store consultation</PrimaryButton>
              <Link
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white/60 px-7 py-4 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20 dark:bg-transparent dark:hover:bg-white/10 dark:hover:text-white"
              >
                See stores we’ve built
              </Link>
            </div>
            <dl className="grid max-w-[560px] grid-cols-3 divide-x divide-gray-200 border-y border-gray-200 dark:divide-white/10 dark:border-white/10">
              {heroFacts.map(([n, l]) => (
                <div key={n} className="px-4 py-5 first:pl-0">
                  <dt className="sr-only">{l}</dt>
                  <dd>
                    <span className="block text-lg font-black sm:text-2xl">{n}</span>
                    <span className="block text-xs text-gray-500 sm:text-sm dark:text-white/50">{l}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <BuyingPath />
        </div>
      </section>

      {/* ================= TICKER ================= */}
      <div className="overflow-hidden bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light py-5 text-white">
        <div className="vw-marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {tickerItems.map((t) => (
                <li key={t} className="flex items-center gap-8 pr-8 text-xl font-black tracking-tight sm:text-2xl">
                  {t}
                  <Sparkles size={18} aria-hidden className="opacity-70" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* ================= WHAT'S INCLUDED (bento) ================= */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 grid items-end gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <Tag>Inside every build</Tag>
              <H2 id="what-it-includes">What does ecommerce website development include?</H2>
            </div>
            <p className="text-lg leading-[1.75] text-gray-700 dark:text-white/60">
              Ecommerce website development is the work of planning, designing and building an online store: the
              product catalog, product pages, cart, checkout, payments, shipping and tax rules, and the admin your team
              uses every day. It also covers smaller jobs on a store you already run, like a new product template or a
              speed fix. Here’s where our time goes on a full build.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-6">
            {/* Catalog */}
            <article className="rounded-3xl border border-gray-200 bg-gray-50 p-8 md:col-span-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center">
                <div>
                  <FolderTree aria-hidden className="mb-5 text-vare-purple dark:text-vare-purple-light" size={28} />
                  <h3 className="mb-3 text-2xl font-black">Catalog structure</h3>
                  <p className="leading-[1.7] text-gray-700 dark:text-white/60">
                    Someone hunting for a Star-Lord jacket isn’t browsing “men’s outerwear.” JacketsCollection got two
                    category systems side by side, one by garment and one by character. We map your catalog before
                    design starts, because changing it later means changing URLs.
                  </p>
                </div>
                <div aria-hidden className="space-y-3 rounded-2xl bg-white p-5 text-sm font-semibold shadow-sm dark:bg-[#12081f]">
                  <p className="text-xs font-bold text-gray-400">By garment</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-gray-100 px-3 py-1.5 dark:bg-white/10">Jackets</span>
                    <span className="text-gray-300">/</span>
                    <span className="rounded-full bg-gray-100 px-3 py-1.5 dark:bg-white/10">Leather</span>
                    <span className="text-gray-300">/</span>
                    <span className="rounded-full bg-gray-100 px-3 py-1.5 dark:bg-white/10">Biker</span>
                  </div>
                  <p className="pt-2 text-xs font-bold text-gray-400">By character</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-vare-purple/10 px-3 py-1.5 text-vare-purple dark:bg-vare-purple-light/20 dark:text-white">Movies</span>
                    <span className="text-gray-300">/</span>
                    <span className="rounded-full bg-vare-purple/10 px-3 py-1.5 text-vare-purple dark:bg-vare-purple-light/20 dark:text-white">Superhero</span>
                    <span className="text-gray-300">/</span>
                    <span className="rounded-full bg-gradient-to-r from-vare-purple to-vare-pink px-3 py-1.5 text-white">Star-Lord</span>
                  </div>
                </div>
              </div>
            </article>

            {/* Speed */}
            <article className="flex flex-col rounded-3xl bg-[#0a0612] p-8 text-white md:col-span-2">
              <Timer aria-hidden className="mb-5 text-vare-pink" size={28} />
              <h3 className="mb-2 text-2xl font-black text-white">Speed</h3>
              <p className="mb-6 leading-[1.7] text-white/60">
                Images sized on upload, lazy loading, and a short list of apps or plugins.
              </p>
              <div className="mt-auto space-y-3 text-sm">
                <div>
                  <div className="mb-1.5 flex justify-between font-semibold">
                    <span>JacketsCollection</span>
                    <span>2.3s</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/10">
                    <div className="h-full w-[29%] rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink" />
                  </div>
                </div>
                <div>
                  <div className="mb-1.5 flex justify-between text-white/50">
                    <span>Typical untuned WooCommerce</span>
                    <span>4 to 8s</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/10">
                    <div className="h-full w-[78%] rounded-full bg-white/25" />
                  </div>
                </div>
              </div>
            </article>

            {/* Product pages */}
            <article className="rounded-3xl border border-gray-200 bg-white p-8 md:col-span-2 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <LayoutTemplate aria-hidden className="mb-5 text-vare-purple dark:text-vare-purple-light" size={28} />
              <h3 className="mb-3 text-2xl font-black">Product pages</h3>
              <p className="mb-5 leading-[1.7] text-gray-700 dark:text-white/60">
                Built around what your product needs explained. Frost Buttercream got a three-step guide and reviews by
                the buy button. See our{' '}
                <A href="/blogs/ecommerce-web-design-best-practices">store design best practices</A>.
              </p>
              <ul aria-hidden className="space-y-2 text-sm font-semibold">
                {['How to use it', 'Sizes and materials', 'Reviews by the button'].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-vare-purple/10 text-vare-purple dark:bg-white/10 dark:text-white">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </article>

            {/* Checkout */}
            <article className="rounded-3xl border border-gray-200 bg-white p-8 md:col-span-2 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <ShoppingCart aria-hidden className="mb-5 text-vare-purple dark:text-vare-purple-light" size={28} />
              <h3 className="mb-3 text-2xl font-black">Cart and checkout</h3>
              <p className="mb-5 leading-[1.7] text-gray-700 dark:text-white/60">
                We keep the platform’s own checkout, because it’s tested at a scale no custom build matches. Our work
                is around it: shipping, tax, payments, discounts and subscriptions.
              </p>
              <div aria-hidden className="rounded-2xl bg-gray-50 p-4 dark:bg-[#12081f]">
                <p className="mb-2 text-xs font-bold">$12 away from free shipping</p>
                <div className="h-2.5 rounded-full bg-gray-200 dark:bg-white/10">
                  <div className="h-full w-[84%] rounded-full bg-gradient-to-r from-vare-purple to-vare-pink" />
                </div>
              </div>
            </article>

            {/* Schema */}
            <article className="rounded-3xl bg-gradient-to-br from-vare-purple to-[#3b1c58] p-8 text-white md:col-span-2">
              <Search aria-hidden className="mb-5 text-white" size={28} />
              <h3 className="mb-3 text-2xl font-black text-white">Readable by Google and AI</h3>
              <p className="mb-5 leading-[1.7] text-white/75">
                Product and Offer schema on every product, so price, stock and reviews can show in search and AI
                answers.
              </p>
              <pre aria-hidden className="overflow-hidden rounded-2xl bg-black/30 p-4 font-mono text-xs leading-relaxed text-white/85">
{`"@type": "Product",
"offers": { "price": "…",
  "availability": "InStock" }`}
              </pre>
            </article>

            {/* Admin */}
            <article className="rounded-3xl border border-gray-200 bg-gray-50 p-8 md:col-span-6 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
                <div>
                  <Wrench aria-hidden className="mb-5 text-vare-purple dark:text-vare-purple-light" size={28} />
                  <h3 className="mb-3 text-2xl font-black">An admin your team can run alone</h3>
                  <p className="leading-[1.7] text-gray-700 dark:text-white/60">
                    Adding a product should mean filling in a form, not opening a support ticket. We set up
                    collections, filters and product fields, then walk your team through them before launch. ARZ
                    Decor’s team runs its 42-product catalog without calling a developer.
                  </p>
                </div>
                <div aria-hidden className="grid gap-3 rounded-2xl bg-white p-5 text-sm shadow-sm sm:grid-cols-2 dark:bg-[#12081f]">
                  {[
                    ['Product name', 'Brass LED table lamp'],
                    ['Collection', 'New arrivals'],
                    ['Material', 'Brushed brass'],
                    ['Size', 'Height and base width'],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <p className="mb-1 text-xs font-bold text-gray-400">{k}</p>
                      <p className="rounded-lg border border-gray-200 px-3 py-2 font-semibold dark:border-white/10">{v}</p>
                    </div>
                  ))}
                  <p className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink px-4 py-2 text-xs font-bold text-white sm:col-span-2">
                    <Plus size={14} strokeWidth={3} /> Save product
                  </p>
                </div>
              </div>
            </article>
          </div>

        </div>
      </section>

      {/* ================= WHO IT'S FOR ================= */}
      <section className="bg-[#0a0612] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 id="who-its-for" className="mb-12 max-w-3xl scroll-mt-32 text-white text-4xl font-black leading-[1.06] tracking-[-0.02em] md:text-5xl">
            Is this the right service for you?
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 sm:p-10">
              <h3 className="mb-6 flex items-center gap-3 text-xl font-extrabold text-white">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink">
                  <Check size={18} strokeWidth={3} aria-hidden />
                </span>
                A good fit if
              </h3>
              <ul className="space-y-4 text-lg leading-snug text-white/80">
                {fitYes.map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check size={18} strokeWidth={3} aria-hidden className="mt-1 shrink-0 text-vare-pink" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-dashed border-white/20 p-8 sm:p-10">
              <h3 className="mb-6 flex items-center gap-3 text-xl font-extrabold text-white">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                  <Minus size={18} strokeWidth={3} aria-hidden />
                </span>
                Probably not if
              </h3>
              <ul className="space-y-4 text-lg leading-snug text-white/65">
                {fitNo.map((t) => (
                  <li key={t} className="flex gap-3">
                    <Minus size={18} strokeWidth={3} aria-hidden className="mt-1 shrink-0 text-white/40" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CASE STUDIES ================= */}
      <section id="work" className="scroll-mt-24 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-3xl">
              <Tag>Ecommerce case studies</Tag>
              <H2>Recent stores we’ve built</H2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20"
            >
              View all case studies <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {caseStudies.map((c) => (
              <article
                key={c.slug}
                className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-[0_30px_70px_-20px_rgba(99,53,133,0.35)] dark:border-white/10 dark:bg-white/[0.04]"
              >
                {/* Real screenshots of the live store: desktop in a browser frame, mobile in a phone frame */}
                <div className={`${c.panel} relative overflow-hidden px-6 pt-7`}>
                  <div className="overflow-hidden rounded-t-xl bg-white shadow-[0_-8px_40px_rgba(0,0,0,0.18)] transition-transform duration-500 group-hover:-translate-y-1.5">
                    <div className="flex items-center gap-1.5 border-b border-gray-200 bg-gray-100 px-3 py-2">
                      <span aria-hidden className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                      <span aria-hidden className="h-2 w-2 rounded-full bg-[#febc2e]" />
                      <span aria-hidden className="h-2 w-2 rounded-full bg-[#28c840]" />
                    </div>
                    <div className="aspect-[16/11] overflow-hidden bg-gray-100">
                      { }
                      <img
                        src={pf(`${c.slug}/home-desktop.webp`, 1200)}
                        alt={`${c.name} ${c.platform} store home page on desktop`}
                        loading="lazy"
                        width={1200}
                        height={825}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className="absolute -bottom-6 right-5 w-[24%] overflow-hidden rounded-[1.1rem] border-[5px] border-[#1a1028] bg-[#1a1028] shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
                    <div className="aspect-[9/17] overflow-hidden rounded-[0.7rem] bg-gray-100">
                      { }
                      <img
                        src={pf(`${c.slug}/home-mobile.webp`, 400)}
                        alt={`${c.name} store home page on mobile`}
                        loading="lazy"
                        width={400}
                        height={756}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="rounded-full bg-gradient-to-r from-vare-purple to-vare-pink px-3 py-1 text-white">
                      {c.platform}
                    </span>
                    {c.place ? (
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700 dark:bg-white/10 dark:text-white/80">
                        {c.place}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mb-3 text-2xl font-black tracking-tight">
                    <Link href={`/portfolio/${c.slug}`} className="after:absolute after:inset-0">
                      {c.name}
                    </Link>
                  </h3>
                  <p className="mb-7 text-[0.95rem] leading-[1.7] text-gray-700 dark:text-white/65">{c.summary}</p>
                  <dl className="mt-auto grid grid-cols-3 gap-3 rounded-2xl bg-gray-50 p-4 dark:bg-white/[0.05]">
                    {c.facts.map(([n, l]) => (
                      <div key={l}>
                        <dt className="sr-only">{l}</dt>
                        <dd>
                          <span className="block bg-gradient-to-r from-vare-purple to-vare-pink bg-clip-text text-2xl font-black text-transparent">
                            {n}
                          </span>
                          <span className="mt-1 block text-xs leading-snug text-gray-600 dark:text-white/55">{l}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-vare-purple dark:text-vare-purple-light">
                    Read the case study
                    <ArrowUpRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="font-extrabold">Earlier store builds</p>
            <ul className="flex flex-wrap gap-3">
              {earlierStores.map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:text-vare-purple dark:bg-white/[0.06] dark:text-white/75"
                  >
                    {label} <ArrowUpRight size={14} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= PLATFORM PICKER (CSS-only tabs) ================= */}
      <section className="bg-gray-50 py-24 sm:py-28 dark:bg-[#0d1225]/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 max-w-3xl">
            <Tag>Choosing a platform</Tag>
            <H2 id="platforms" className="mb-6">Shopify, WooCommerce or another platform? Pick one to compare.</H2>
            <p className="text-lg leading-[1.75] text-gray-700 dark:text-white/60">
              We work on all the main ecommerce platforms, so we have no reason to push one. For a new store it usually
              comes down to how much content you publish, how unusual your store logic is, and who looks after the site
              once it’s live.
            </p>
          </div>

          <div className="group/plat">
            <div role="radiogroup" aria-label="Platform" className="mb-5 grid gap-3 sm:grid-cols-3">
              {platforms.map((p, i) => (
                <label
                  key={p.id}
                  className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white px-6 py-5 transition-colors hover:border-vare-purple/50 has-[:checked]:border-transparent has-[:checked]:bg-gradient-to-r has-[:checked]:from-vare-purple has-[:checked]:via-vare-pink has-[:checked]:to-vare-purple-light has-[:checked]:text-white has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-vare-purple/30 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <input type="radio" name="vw-platform" id={p.id} defaultChecked={i === 0} className="sr-only" />
                  <span>
                    <span className="block text-xl font-black">{p.name}</span>
                    <span className="block text-sm opacity-70">{p.tagline}</span>
                  </span>
                  <ArrowUpRight aria-hidden size={20} className="shrink-0 opacity-60" />
                </label>
              ))}
            </div>

            {platforms.map((p) => (
              <div
                key={p.id}
                className={`hidden ${p.show} gap-10 rounded-3xl bg-[#0a0612] p-8 text-white sm:p-12 lg:grid-cols-[1fr_1.15fr]`}
              >
                <div>
                  <h3 className="mb-4 text-3xl font-black text-white sm:text-4xl">{p.name}</h3>
                  <p className="mb-8 text-lg leading-[1.7] text-white/70">
                    <strong className="text-white">Usually right for: </strong>
                    {p.fit}
                  </p>
                  <p className="mb-8 rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 text-sm leading-relaxed text-white/75">
                    {p.proof}
                  </p>
                  <Link
                    href={p.href}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-vare-purple transition-transform hover:-translate-y-0.5"
                  >
                    {p.cta} <ArrowRight size={16} aria-hidden />
                  </Link>
                </div>
                <dl className="divide-y divide-white/10 border-y border-white/10">
                  {[
                    ['Running costs', p.costs],
                    ['Who handles upkeep', p.upkeep],
                    ['What to watch', p.watch],
                  ].map(([k, v]) => (
                    <div key={k} className="grid gap-2 py-6 sm:grid-cols-[170px_1fr] sm:gap-6">
                      <dt className="text-sm font-bold text-vare-pink">{k}</dt>
                      <dd className="leading-[1.7] text-white/75">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-lg leading-[1.75] text-gray-700 dark:text-white/60">
            Still torn? Our <A href="/blogs/shopify-vs-woocommerce">Shopify vs WooCommerce decision framework</A> goes
            deeper.
          </p>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section className="bg-[#f6f0fc] py-24 sm:py-28 dark:bg-[#0d1225]/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 grid items-end gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <Tag>Pricing</Tag>
              <H2 id="cost">How much does ecommerce website development cost?</H2>
            </div>
            <p className="text-lg leading-[1.75] text-gray-700 dark:text-white/60">
              With Vareweb, ecommerce work starts at $1,000 for small projects such as theme setup, fixes or new page
              sections. A full custom store build starts at $5,000. Bigger catalogs and migrations are quoted after a
              scoping call. Every quote is itemized, and it only changes if the scope does.
            </p>
          </div>

          {/* Three scopes */}
          <div className="mb-8 grid gap-6 lg:grid-cols-3">
            {scopes.map((sc) => (
              <article
                key={sc.name}
                className={
                  sc.featured
                    ? 'relative flex flex-col rounded-[2rem] bg-[#0a0612] p-8 text-white shadow-[0_30px_70px_-20px_rgba(99,53,133,0.55)] sm:p-10'
                    : 'relative flex flex-col rounded-[2rem] border border-vare-purple/15 bg-white p-8 sm:p-10 dark:border-white/10 dark:bg-white/[0.04]'
                }
              >
                {sc.featured ? (
                  <span className="mb-4 w-fit rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink px-3 py-1 text-xs font-bold text-white">
                    Starting point
                  </span>
                ) : null}
                <h3 className={sc.featured ? 'mb-5 text-xl font-extrabold text-white' : 'mb-5 text-xl font-extrabold'}>{sc.name}</h3>
                <p className="mb-1 text-4xl font-black tracking-tight">{sc.price}</p>
                <p className={sc.featured ? 'mb-6 text-sm text-white/55' : 'mb-6 text-sm text-gray-500 dark:text-white/50'}>
                  {sc.priceNote}
                </p>
                <p className={sc.featured ? 'mb-6 leading-[1.65] text-white/75' : 'mb-6 leading-[1.65] text-gray-700 dark:text-white/65'}>
                  {sc.who}
                </p>
                <ul className="mb-8 space-y-3 text-[0.95rem] font-medium">
                  {sc.items.map((t) => (
                    <li key={t} className="flex gap-3">
                      <Check size={17} strokeWidth={3} aria-hidden className="mt-0.5 shrink-0 text-vare-pink" />
                      {t}
                    </li>
                  ))}
                </ul>
                <p
                  className={
                    sc.featured
                      ? 'mt-auto flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-bold'
                      : 'mt-auto flex items-center gap-2 border-t border-gray-200 pt-5 text-sm font-bold dark:border-white/10'
                  }
                >
                  <Timer size={16} aria-hidden className="text-vare-pink" />
                  Typical timeline: {sc.time}
                </p>
              </article>
            ))}
          </div>

          {/* Included / separate / paid to others */}
          <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1fr_1fr]">
            <div className="vw-receipt mx-auto w-full max-w-[400px] rounded-t-2xl bg-white px-8 pb-8 pt-9 font-mono text-sm text-black lg:-rotate-1">
              <p className="text-center text-xs font-semibold tracking-[0.2em] text-gray-500">VAREWEB</p>
              <p className="mb-6 mt-1 text-center text-xs text-gray-400">In a full store build</p>
              <ul className="space-y-3 border-y border-dashed border-gray-300 py-5">
                {receiptLines.map((l) => (
                  <li key={l} className="flex items-start justify-between gap-4">
                    <span>{l}</span>
                    <Check size={16} strokeWidth={3} aria-label="included" className="mt-0.5 shrink-0 text-vare-purple" />
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between pt-5">
                <span className="text-xs text-gray-500">Quote</span>
                <span className="bg-gradient-to-r from-vare-purple to-vare-pink bg-clip-text font-sans text-xl font-black tracking-tight text-transparent">
                  Itemized, in writing
                </span>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 dark:bg-white/[0.04]">
              <h3 className="mb-1 text-xl font-extrabold">Quoted separately</h3>
              <p className="mb-6 text-sm text-gray-500 dark:text-white/50">Only if you need it</p>
              <dl className="space-y-5">
                {quotedSeparately.map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-bold">{k}</dt>
                    <dd className="text-[0.95rem] leading-snug text-gray-600 dark:text-white/60">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-3xl bg-white p-8 dark:bg-white/[0.04]">
              <h3 className="mb-1 text-xl font-extrabold">Running costs you pay others</h3>
              <p className="mb-6 text-sm text-gray-500 dark:text-white/50">Not part of our quote</p>
              <dl className="space-y-5">
                {paidToOthers.map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-bold">{k}</dt>
                    <dd className="text-[0.95rem] leading-snug text-gray-600 dark:text-white/60">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm leading-relaxed text-gray-500 dark:text-white/50">
                Shopify sets these prices and changes them from time to time, so check Shopify’s own pricing page for today’s rates.
              </p>
            </div>
          </div>

          {/* What moves the price */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 dark:bg-white/[0.04]">
              <h3 className="mb-5 flex items-center gap-2.5 text-lg font-extrabold">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-vare-pink text-white">
                  <Plus size={16} strokeWidth={3} aria-hidden />
                </span>
                What raises the price
              </h3>
              <ul className="grid gap-x-8 gap-y-2.5 text-gray-700 sm:grid-cols-2 dark:text-white/65">
                {priceUp.map((t) => (
                  <li key={t} className="leading-snug">{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-white p-8 dark:bg-white/[0.04]">
              <h3 className="mb-5 flex items-center gap-2.5 text-lg font-extrabold">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-vare-purple text-white">
                  <Minus size={16} strokeWidth={3} aria-hidden />
                </span>
                What keeps it down
              </h3>
              <ul className="grid gap-x-8 gap-y-2.5 text-gray-700 sm:grid-cols-2 dark:text-white/65">
                {priceDown.map((t) => (
                  <li key={t} className="leading-snug">{t}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* How the quote works */}
          <div className="mt-8 rounded-3xl bg-[#0a0612] p-8 text-white sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.7fr_2fr_auto] lg:items-center">
              <h3 className="text-2xl font-black text-white">How the quote works</h3>
              <ol className="grid gap-6 sm:grid-cols-3">
                {quoteSteps.map(([k, v], i) => (
                  <li key={k} className="flex gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink text-sm font-black">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-bold">{k}</span>
                      <span className="block text-sm leading-snug text-white/60">{v}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <PrimaryButton href="/contact">Get a quote</PrimaryButton>
            </div>
          </div>

          <p className="mt-8 leading-[1.75] text-gray-700 dark:text-white/60">
            For market-wide numbers, including what freelancers and larger agencies charge, read{' '}
            <A href="/blogs/how-much-does-an-ecommerce-website-cost">how much an ecommerce website costs</A>.
          </p>
        </div>
      </section>

      {/* ================= TIMELINE ================= */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 grid items-end gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <Tag>Timeline</Tag>
              <H2 id="timeline">How long does it take to build an ecommerce website?</H2>
            </div>
            <p className="text-lg leading-[1.75] text-gray-700 dark:text-white/60">
              A full store build takes 6 to 10 weeks from kickoff to launch. Smaller stores land near six, and bigger
              catalogs or migrations push toward ten. Small projects on an existing store are usually finished in 1 to
              2 weeks. These are the stages of a full build, with our part and yours.
            </p>
          </div>
          <ol className="grid gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
            {phases.map((p, i) => (
              <li key={p.name}>
                <div className="mb-6 flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-r from-vare-purple to-vare-pink text-lg font-black text-white">
                    {i + 1}
                  </span>
                  <span aria-hidden className="h-1 flex-1 rounded-full bg-gradient-to-r from-vare-pink/60 to-vare-purple-light/10" />
                </div>
                <h3 className="mb-4 text-xl font-black">{p.name}</h3>
                <p className="mb-4 rounded-2xl bg-gray-50 p-5 text-sm leading-relaxed text-gray-700 dark:bg-white/[0.05] dark:text-white/70">
                  <strong className="mb-1 block text-vare-purple dark:text-vare-purple-light">We</strong>
                  {p.we}
                </p>
                <p className="rounded-2xl border border-dashed border-gray-300 p-5 text-sm leading-relaxed text-gray-700 dark:border-white/15 dark:text-white/70">
                  <strong className="mb-1 block text-black dark:text-white">You</strong>
                  {p.you}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= MIGRATION + AFTER LAUNCH ================= */}
      <section className="bg-gray-50 py-24 sm:py-28 dark:bg-[#0d1225]/50">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Tag>Existing stores</Tag>
            <H2 id="migration" className="mb-6">Already selling online? Keep your store, or move it.</H2>
            <div aria-hidden className="mb-8 flex flex-wrap items-center gap-2.5 text-sm font-bold">
              {['Magento', 'BigCommerce', 'Wix', 'Squarespace', 'Etsy', 'Amazon'].map((t) => (
                <span key={t} className="rounded-full border border-gray-300 px-4 py-2 text-gray-600 dark:border-white/15 dark:text-white/60">
                  {t}
                </span>
              ))}
              <ArrowRight size={22} className="mx-1 text-vare-pink" />
              {['Shopify', 'WooCommerce'].map((t) => (
                <span key={t} className="rounded-full bg-gradient-to-r from-vare-purple to-vare-pink px-4 py-2 text-white">
                  {t}
                </span>
              ))}
            </div>
            <p className="mb-5 text-lg leading-[1.75] text-gray-700 dark:text-white/60">
              Happy with your platform? We’ll work on the store where it is. Outgrown it? We move stores from Magento,
              BigCommerce, Wix and Squarespace to Shopify or WooCommerce. Products, customers and content come across,
              and old URLs are redirected so your search rankings carry over.
            </p>
            <p className="text-lg leading-[1.75] text-gray-700 dark:text-white/60">
              If your platform is fine and the store just underperforms, a{' '}
              <A href="/services/website-redesign">store redesign</A> usually costs less than a rebuild. Selling on a
              marketplace? Read our guide to{' '}
              <A href="/blogs/moving-from-etsy-or-amazon-to-shopify">moving from Etsy or Amazon to Shopify</A>.
            </p>
          </div>

          <div className="space-y-5">
            <h2 className="text-2xl font-black">After launch, two things matter</h2>
            <Link
              href="/services/ecommerce-seo"
              className="group flex items-start gap-5 rounded-3xl border border-gray-200 bg-white p-7 transition-colors hover:border-vare-purple dark:border-white/10 dark:bg-transparent"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-vare-purple/10 text-vare-purple dark:bg-white/10 dark:text-white">
                <Search size={22} aria-hidden />
              </span>
              <span>
                <span className="mb-1 flex items-center gap-2 text-lg font-extrabold">
                  Getting found: ecommerce SEO
                  <ArrowUpRight size={18} aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="block leading-relaxed text-gray-700 dark:text-white/60">
                  Category and product rankings, handled by our SEO team once the store is live.
                </span>
              </span>
            </Link>
            <Link
              href="/services/gohighlevel-automation"
              className="group flex items-start gap-5 rounded-3xl border border-gray-200 bg-white p-7 transition-colors hover:border-vare-purple dark:border-white/10 dark:bg-transparent"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-vare-pink/10 text-vare-pink">
                <ShoppingCart size={22} aria-hidden />
              </span>
              <span>
                <span className="mb-1 flex items-center gap-2 text-lg font-extrabold">
                  Winning back carts: abandoned-cart follow-up
                  <ArrowUpRight size={18} aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="block leading-relaxed text-gray-700 dark:text-white/60">
                  Email and SMS reminders for shoppers who left before paying.
                </span>
              </span>
            </Link>
            <p className="leading-[1.75] text-gray-700 dark:text-white/60">
              We work with brands anywhere in the US, remotely, with weekly check-ins. Our office is in Dallas, Texas.
            </p>
          </div>
        </div>
      </section>

      {/* ================= BLOG ================= */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <Tag>From the blog</Tag>
              <H2 id="guides">Planning a store? Read these first.</H2>
            </div>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20"
            >
              View all articles <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {blogCards.map((b) => (
              <article
                key={b.href}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="aspect-[1200/630] overflow-hidden bg-[#e9e2f3]">
                  { }
                  <img
                    src={b.img}
                    alt={b.alt}
                    loading="lazy"
                    width={1000}
                    height={525}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="mb-3 text-xs font-bold text-vare-pink">{b.topic}</p>
                  <h3 className="mb-6 text-xl font-extrabold leading-snug">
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

          <ul className="mt-8 flex flex-wrap gap-3">
            {moreReading.map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:text-vare-purple dark:bg-white/[0.06] dark:text-white/75"
                >
                  {label} <ArrowUpRight size={14} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= RELATED SERVICES ================= */}
      <section aria-labelledby="related" className="border-t border-gray-200 py-14 dark:border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-5 px-6">
          <h2 id="related" className="text-xl font-black">Related services</h2>
          <ul className="flex flex-wrap gap-3">
            {relatedServices.map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-5 py-2.5 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20"
                >
                  {label} <ArrowUpRight size={14} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-gray-50 py-24 sm:py-28 dark:bg-[#0d1225]/50">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-32">
            <Tag>Questions</Tag>
            <H2 id="faq" className="mb-8">Ecommerce development questions we get asked most</H2>
            <a
              href="tel:+14694666031"
              className="inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-4 font-bold shadow-sm transition-shadow hover:shadow-md dark:bg-white/[0.05]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-r from-vare-purple to-vare-pink text-white">
                <Phone size={18} aria-hidden />
              </span>
              <span>
                <span className="block text-xs font-semibold text-gray-500 dark:text-white/50">Rather talk it through?</span>
                +1 (469) 466-6031
              </span>
            </a>
          </div>
          <div className="divide-y divide-gray-200 border-y border-gray-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
            {faqs.map((f, i) => (
              <details key={f.q} className="group py-6" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-extrabold sm:text-xl [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <span
                    aria-hidden
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-vare-purple/10 text-vare-purple transition-transform group-open:rotate-45 dark:bg-white/10 dark:text-white"
                  >
                    <Plus size={18} strokeWidth={2.5} />
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl leading-[1.75] text-gray-700 dark:text-white/65">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CLOSING CTA ================= */}
      <section className="bg-gray-50 px-6 pb-24 sm:pb-28 dark:bg-[#0d1225]/50">
        <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#0a0612] px-8 py-16 text-white sm:px-16 sm:py-24">
          <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-20 -z-10 h-[420px] w-[420px] rounded-full bg-vare-purple/60 blur-[110px]" />
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[460px] w-[460px] rounded-full bg-vare-pink/40 blur-[120px]" />
          <h2 className="mb-6 max-w-4xl text-white text-[clamp(2.2rem,5vw,4rem)] font-black leading-[1.03] tracking-[-0.03em]">
            Tell us what you sell.{' '}
            <span className="bg-gradient-to-r from-[#c9a3ff] via-[#ff5cb8] to-[#c9a3ff] bg-clip-text text-transparent">
              We’ll tell you how we’d build it.
            </span>
          </h2>
          <p className="mb-10 max-w-2xl text-lg leading-[1.7] text-white/70">
            One call is usually enough to recommend a platform, flag anything unusual about your catalog and agree on
            what the quote should cover.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <PrimaryButton href="/contact">Book a store consultation</PrimaryButton>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-bold transition-colors hover:bg-white/10"
            >
              See our ecommerce work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
