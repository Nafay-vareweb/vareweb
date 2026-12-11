// ShopifyLayout.tsx (from ShopifyDevelopmentLayout.tsx)
// Full-page layout for /services/shopify-development, rendered by ServiceDetailClient
// inside the site's global header and footer. Title/description come from
// services/[slug]/data.ts; this layout ships its own JSON-LD (ownSchema: true).
//
// Same fonts and brand colours as the rest of vareweb.com. Its own layout: a
// dark hero stage with a store drawn as stacked sections, services as a large
// type list, four problem-and-fix cards, a migration panel, a three-step
// timeline, case studies as full-bleed cover cards, three pricing cards and a
// gradient SEO panel. Few elements per section and
// generous spacing. It shares no structure with the ecommerce development page,
// the ecommerce SEO page or the old template.
//
// Server component. No hooks, no client JS. FAQ uses <details>. The only motion
// is the hero sections dropping into place once, off under prefers-reduced-motion.

import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  CodeXml,
  FileText,
  Gauge,
  Layers,
  Link2,
  Package,
  Paintbrush,
  Plus,
  Puzzle,
  Search,
  ShoppingBag,
  Star,
  Store,
  Users,
  Zap,
} from 'lucide-react';

const PAGE_URL = 'https://vareweb.com/services/shopify-development';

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
    q: 'How much does it cost to hire a Shopify developer?',
    a: 'Our Shopify packages have fixed prices. A Store Tune-Up for a live store is $499, a Full Store with up to 1,000 products and 100 collection pages is $999, and a Growth Store with up to 3,000 products and a migration is $1,999. Single fixes start at $99. Custom themes and Shopify Plus work are quoted.',
  },
  {
    q: 'What is included in the $999 Shopify store package?',
    a: 'The Full Store package covers theme setup and design in your branding, up to 1,000 products uploaded, up to 100 SEO-optimized collection pages, a home page and five content pages, payments, shipping and taxes, up to five apps, two rounds of revisions and 30 days of support after launch.',
  },
  {
    q: 'What is not included in the package prices?',
    a: 'Your Shopify plan, paid apps, a paid theme licence, product photography and writing product descriptions from scratch are not included. You send product details in a spreadsheet and we upload them.',
  },
  {
    q: 'How long does it take to build a Shopify store?',
    a: 'A Full Store takes 6 to 8 weeks from kickoff to launch and a Growth Store takes 8 to 12 weeks. A Store Tune-Up takes 15 days and most single fixes take 2 to 3 days. The biggest factor is how quickly product details and photos are ready.',
  },
  {
    q: 'How much does Shopify itself cost each month?',
    a: 'Shopify’s plan fee is separate from development and is paid to Shopify. Basic is $29 a month billed yearly or $39 billed monthly, Grow is $79 or $105, and Advanced is $299 or $399. Online card rates start at 2.9% plus 30 cents on Basic. Most new stores start on Basic.',
  },
  {
    q: 'Will I be able to update the store myself?',
    a: 'Yes. We build with Shopify sections and blocks, so you can change text, images, banners and product layouts in the theme editor without a developer. Every project ends with a walkthrough of your own store.',
  },
  {
    q: 'Do I need a custom Shopify theme or headless Shopify?',
    a: 'Usually not. Most stores do best on a free or paid Shopify theme customized to the brand. A custom theme is worth it when the design or product page is costing you sales. Headless Shopify suits a small number of large stores with their own developers.',
  },
  {
    q: 'Can you move my store to Shopify from WooCommerce, Etsy or Squarespace?',
    a: 'Yes. We move products, customers and content, then map every old URL to its new one with redirects so your search rankings carry over. Orders keep coming in on the old store until the new one is tested.',
  },
  {
    q: 'Do I need Shopify Plus?',
    a: 'Most single-brand stores don’t. Standard Shopify plans cover the catalog, checkout and apps a small or mid-size store needs. Plus, which starts at $2,300 a month, is worth it when you need custom logic inside checkout, several storefronts or higher API limits.',
  },
  {
    q: 'Can you customize the Shopify checkout?',
    a: 'On standard plans you can change checkout branding and add to the thank-you and order status pages. Custom fields, upsells and logic inside the checkout steps need Shopify Plus. We tell you up front which side of that line your idea falls on.',
  },
  {
    q: 'Why is my Shopify store slow?',
    a: 'It is usually too many apps, each loading its own scripts, on top of a theme that has been patched many times. We audit the theme and the app list, remove what isn’t earning its place and replace heavy apps with light code.',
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
      name: 'Shopify Development Services',
      isPartOf: { '@id': 'https://vareweb.com/#website' },
      about: { '@id': `${PAGE_URL}#service` },
      dateModified: LAST_REVIEWED,
      mentions: [{ '@type': 'SoftwareApplication', name: 'Shopify', sameAs: 'https://en.wikipedia.org/wiki/Shopify' }],
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      name: 'Shopify Development Services',
      serviceType: 'Shopify development',
      description:
        'Shopify store setup and builds, theme customization, custom Shopify theme development, migrations to Shopify, app integration and custom features, speed fixes and ongoing support.',
      url: PAGE_URL,
      provider: { '@id': 'https://vareweb.com/#organization' },
      areaServed: { '@type': 'Country', name: 'United States' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Shopify development services',
        itemListElement: [
          { '@type': 'Offer', price: 499, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'Shopify Store Tune-Up: speed, theme fixes and SEO for up to 50 collection pages and 500 products' } },
          { '@type': 'Offer', price: 999, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'Full Shopify Store: up to 1,000 products and 100 SEO-optimized collection pages' } },
          { '@type': 'Offer', price: 1999, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'Shopify Growth Store: up to 3,000 products, 250 collection pages and migration' } },
          {
            '@type': 'Offer',
            priceSpecification: { '@type': 'PriceSpecification', minPrice: 99, priceCurrency: 'USD' },
            itemOffered: { '@type': 'Service', name: 'Single Shopify fixes and small jobs' },
          },
          { '@type': 'Offer', price: 699, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'Shopify migration services, up to 500 products' } },
          { '@type': 'Offer', price: 199, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'Shopify monthly care plan' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Shopify theme development and Shopify Plus work' } },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://vareweb.com/services' },
        { '@type': 'ListItem', position: 3, name: 'Shopify Development Services', item: PAGE_URL },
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
@keyframes sd-drop{from{opacity:0;transform:translateY(-54px)}to{opacity:1;transform:none}}
.sd-drop{opacity:0;animation:sd-drop .9s cubic-bezier(.2,.8,.2,1) forwards}
.sd-iso{transform:rotateX(58deg) rotateZ(-42deg)}
.sd-lines{background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:56px 56px;mask-image:radial-gradient(ellipse at 70% 40%,#000 10%,transparent 70%);-webkit-mask-image:radial-gradient(ellipse at 70% 40%,#000 10%,transparent 70%)}
@media (prefers-reduced-motion:reduce){.sd-drop{opacity:1;animation:none}}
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
  <h2 id={id} className={`scroll-mt-32 text-[2.4rem] font-black leading-[1.04] tracking-[-0.03em] md:text-[3.4rem] ${className}`}>
    {children}
  </h2>
);

function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-8 py-4 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(236,0,140,0.45)]"
    >
      {children}
      <ArrowRight size={16} aria-hidden />
    </Link>
  );
}

/** Call to action bar placed at the end of a section. */
function CtaBar({ title, note, button }: { title: string; note: string; button: string }) {
  return (
    <div className="relative isolate mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 overflow-hidden rounded-[2rem] bg-[#0a0612] px-8 py-8 text-white sm:px-12 sm:py-10">
      <div aria-hidden className="pointer-events-none absolute -right-20 top-1/2 -z-10 h-64 w-96 -translate-y-1/2 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink opacity-50 blur-[90px]" />
      <p>
        <span className="block text-2xl font-black leading-tight tracking-tight sm:text-[1.75rem]">{title}</span>
        <span className="mt-2 block text-white/65">{note}</span>
      </p>
      <PrimaryButton href="/contact">{button}</PrimaryButton>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero illustration: a store drawn as four stacked sections           */
/* ------------------------------------------------------------------ */

const layers: { key: string; label: string; top: number; z: string; side: 'left' | 'right'; delay: string }[] = [
  { key: 'header', label: 'Header', top: 0, z: 'z-40', side: 'right', delay: '.75s' },
  { key: 'banner', label: 'Banner', top: 76, z: 'z-30', side: 'left', delay: '.5s' },
  { key: 'products', label: 'Products', top: 152, z: 'z-20', side: 'right', delay: '.25s' },
  { key: 'reviews', label: 'Reviews', top: 228, z: 'z-10', side: 'left', delay: '0s' },
];

function LayerFace({ kind }: { kind: string }) {
  if (kind === 'header') {
    return (
      <div className="h-full rounded-[1.3rem] bg-white p-5">
        <div className="mb-5 flex items-center justify-between">
          <span className="h-8 w-8 rounded-full bg-gradient-to-br from-vare-purple-light to-vare-pink" />
          <span className="flex gap-2.5">
            <span className="h-2 w-9 rounded-full bg-gray-300" />
            <span className="h-2 w-9 rounded-full bg-gray-300" />
            <span className="h-2 w-9 rounded-full bg-gray-300" />
          </span>
          <span className="h-8 w-8 rounded-full bg-[#1a1028]" />
        </div>
        <span className="mb-2.5 block h-2.5 w-full rounded-full bg-gray-100" />
        <span className="block h-2.5 w-2/3 rounded-full bg-gray-100" />
      </div>
    );
  }
  if (kind === 'banner') {
    return (
      <div className="flex h-full flex-col justify-center rounded-[1.3rem] bg-gradient-to-br from-vare-purple-light via-vare-pink to-[#ff7ac3] p-6">
        <span className="mb-3 block h-4 w-40 rounded-full bg-white" />
        <span className="mb-5 block h-3 w-28 rounded-full bg-white/70" />
        <span className="block h-8 w-24 rounded-full bg-[#1a1028]" />
      </div>
    );
  }
  if (kind === 'products') {
    return (
      <div className="grid h-full grid-cols-3 gap-3 rounded-[1.3rem] bg-white p-4">
        {['from-[#e9dcfb] to-[#cdb5f2]', 'from-[#ffd9ec] to-[#ffb3d6]', 'from-[#f4ead9] to-[#e6d2ae]'].map((t) => (
          <span key={t} className="flex flex-col">
            <span className={`mb-2.5 block flex-1 rounded-xl bg-gradient-to-br ${t}`} />
            <span className="mb-1.5 block h-2 w-full rounded-full bg-gray-300" />
            <span className="block h-2 w-1/2 rounded-full bg-gray-200" />
          </span>
        ))}
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col justify-center rounded-[1.3rem] border border-white/15 bg-[#22163a] p-6">
      <span className="mb-4 flex gap-1.5 text-[#ffc44d]">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} size={22} fill="currentColor" strokeWidth={0} />
        ))}
      </span>
      <span className="mb-2.5 block h-2.5 w-full rounded-full bg-white/25" />
      <span className="block h-2.5 w-3/5 rounded-full bg-white/25" />
    </div>
  );
}

function SectionStack() {
  return (
    <div
      role="img"
      aria-label="Illustration: a Shopify store page drawn as four stacked sections, a header, a banner, a product grid and customer reviews, with room to add more"
      className="relative mx-auto h-[360px] w-full max-w-[560px] sm:h-[440px] lg:h-[500px]"
    >
      <div aria-hidden className="absolute inset-0 origin-top scale-[0.8] sm:scale-100 lg:scale-[1.15]">
        <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-r from-vare-purple-light to-vare-pink opacity-40 blur-[90px]" />
        {layers.map((l) => (
          <div key={l.key} className={`sd-drop absolute inset-x-0 ${l.z}`} style={{ top: l.top, animationDelay: l.delay }}>
            <div className="sd-iso mx-auto h-[170px] w-[260px] rounded-[1.3rem] shadow-[-34px_34px_50px_rgba(0,0,0,0.55)]">
              <LayerFace kind={l.key} />
            </div>
            <span
              className={
                l.side === 'right'
                  ? 'absolute left-[calc(50%+160px)] top-[56px] hidden items-center gap-2 sm:flex'
                  : 'absolute right-[calc(50%+160px)] top-[84px] hidden flex-row-reverse items-center gap-2 sm:flex'
              }
            >
              <span className="h-px w-6 bg-white/40" />
              <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur">
                {l.label}
              </span>
            </span>
          </div>
        ))}
        <span className="absolute left-1/2 top-[392px] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-dashed border-white/35 px-4 py-2 text-xs font-bold text-white/80">
          <Plus size={14} /> Add a section, no developer needed
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const services: { icon: ReactNode; title: string; body: string }[] = [
  {
    icon: <Store size={24} aria-hidden />,
    title: 'Shopify store setup and build',
    body: 'A new store from theme to launch: design, products, payments, shipping and taxes.',
  },
  {
    icon: <Paintbrush size={24} aria-hidden />,
    title: 'Shopify theme customization',
    body: 'Changes to the theme you already have, such as new sections, a better product page or a cart drawer.',
  },
  {
    icon: <CodeXml size={24} aria-hidden />,
    title: 'Custom Shopify theme development',
    body: 'A theme designed and coded for your brand, when a ready-made one can’t do the job.',
  },
  {
    icon: <ArrowLeftRight size={24} aria-hidden />,
    title: 'Shopify migration services',
    body: 'A move from WooCommerce, Etsy, Squarespace or Wix with products, customers and redirects intact.',
  },
  {
    icon: <Puzzle size={24} aria-hidden />,
    title: 'App integration and custom features',
    body: 'Subscriptions, bundles, reviews and wholesale set up properly, with light code in place of heavy apps.',
  },
  {
    icon: <Gauge size={24} aria-hidden />,
    title: 'Speed, fixes and support',
    body: 'Core Web Vitals work, bug fixes and monthly care for a store that is already live.',
  },
];

const fixes: { icon: ReactNode; problem: string; why: string; fix: string }[] = [
  {
    icon: <Zap size={26} aria-hidden />,
    problem: 'The store is slow',
    why: 'Too many apps, each loading its own scripts on every page.',
    fix: 'We audit the app list, remove what isn’t used and replace heavy apps with light code.',
  },
  {
    icon: <Layers size={26} aria-hidden />,
    problem: 'Every theme edit breaks something',
    why: 'Years of quick patches have left the theme fragile.',
    fix: 'We clean it up, or move your design onto a current theme with editable sections.',
  },
  {
    icon: <ShoppingBag size={26} aria-hidden />,
    problem: 'Product pages don’t sell',
    why: 'Every product uses the same thin layout, whatever it costs.',
    fix: 'We add what each product needs: size guides, reviews, FAQs and add-on items.',
  },
  {
    icon: <Search size={26} aria-hidden />,
    problem: 'Collections don’t rank',
    why: 'A collection page with only a product grid gives Google nothing to read.',
    fix: 'We write an intro, a title and a meta description for every collection.',
  },
];

const moved: { icon: ReactNode; what: string; detail: string; status: string }[] = [
  { icon: <Package size={22} aria-hidden />, what: 'Products and variants', detail: 'Titles, photos, prices and stock', status: 'Moved' },
  { icon: <Users size={22} aria-hidden />, what: 'Customers', detail: 'Accounts and contact details', status: 'Moved' },
  { icon: <FileText size={22} aria-hidden />, what: 'Pages and blog posts', detail: 'Copy and images', status: 'Moved' },
  { icon: <Link2 size={22} aria-hidden />, what: 'Old URLs', detail: 'Each one pointed to its new page', status: 'Redirected' },
];

const phases: { name: string; body: string }[] = [
  { name: 'Plan', body: 'We agree the pages, the theme and the apps, and you get a fixed quote.' },
  { name: 'Build', body: 'We build the theme and load products, payments, shipping and taxes.' },
  { name: 'Launch', body: 'We test everything, go live and walk you through your store.' },
];

const launchChecks = [
  'Test orders on every payment method',
  'Shipping rates and taxes for each zone',
  'Old URLs redirected',
  'Product schema and meta tags',
  'Core Web Vitals passed on mobile',
  'Unused apps removed',
  'Purchase tracking firing',
];

const stores: { name: string; slug: string; place: string; img: string; alt: string; line: string; facts: [string, string][] }[] = [
  {
    name: 'Red Falcon Ranch',
    slug: 'shopify-red-falcon-ranch',
    place: 'Idaho',
    img: pf('shopify-red-falcon-ranch/home-mobile.webp', 780),
    alt: 'Red Falcon Ranch Shopify store home page',
    line: 'A family ranch selling mohair goods, apparel and coffee from one store.',
    facts: [
      ['369', 'variants set up'],
      ['3/3', 'Core Web Vitals'],
    ],
  },
  {
    name: 'Soaps by a Chemist',
    slug: 'shopify-soaps-by-a-chemist',
    place: 'San Diego, CA',
    img: pf('shopify-soaps-by-a-chemist/home-mobile.webp', 780),
    alt: 'Soaps by a Chemist Shopify store home page',
    line: 'A one-person soap maker with a full catalog and collection pages that rank.',
    facts: [
      ['150+', 'products uploaded'],
      ['3/3', 'Core Web Vitals'],
    ],
  },
  {
    name: 'Meanwhile Back on the Farm',
    slug: 'shopify-meanwhile-back-on-the-farm',
    place: 'Lynchburg, VA',
    img: pf('shopify-meanwhile-back-on-the-farm/home-mobile.webp', 780),
    alt: 'Meanwhile Back on the Farm Shopify store home page',
    line: 'Hand-sewn bags, with add-on items on the product page and a blog that feeds it.',
    facts: [
      ['50+', 'products uploaded'],
      ['3/3', 'Core Web Vitals'],
    ],
  },
];

const moreBuilds: [string, string][] = [
  ['/portfolio/shopify-viking-coffee-co', 'Viking Coffee Co'],
  ['/portfolio/shopify-frost-buttercream', 'Frost Buttercream'],
  ['/portfolio/shopify-arz-decor', 'ARZ Decor'],
];

// Confirm every figure, limit and inclusion here before publishing.
const plans: { name: string; who: string; price: string; time: string; includes: string[]; cta: string; featured?: boolean }[] = [
  {
    name: 'Store Tune-Up',
    who: 'For a store that is already live.',
    price: '$499',
    time: 'Done in 15 days',
    includes: [
      'Speed fix for Core Web Vitals',
      'Up to 5 theme fixes or new sections',
      'One product page template improved',
      'SEO for up to 50 collection pages',
      'Titles, meta and schema for up to 500 products',
    ],
    cta: 'Book a tune-up',
  },
  {
    name: 'Full Store',
    who: 'For a new store, or a rebuild of an old one.',
    price: '$999',
    time: 'Live in 6 to 8 weeks',
    includes: [
      'Theme setup and design in your branding',
      'Up to 1,000 products uploaded',
      'Up to 100 SEO-optimized collection pages',
      'Home page plus 5 content pages',
      'Payments, shipping and taxes',
      'Up to 5 apps set up',
    ],
    cta: 'Start my store',
    featured: true,
  },
  {
    name: 'Growth Store',
    who: 'For bigger catalogs and stores moving platform.',
    price: '$1,999',
    time: 'Live in 8 to 12 weeks',
    includes: [
      'Everything in Full Store',
      'Up to 3,000 products uploaded',
      'Up to 250 SEO-optimized collection pages',
      'Migration with redirects',
      'Up to 5 custom-coded sections',
      'Subscriptions, bundles or wholesale',
    ],
    cta: 'Start my store',
  },
];

const compareCols = ['Store Tune-Up', 'Full Store', 'Growth Store'];

const compareRows: { label: string; cells: [string, string, string] }[] = [
  { label: 'Price', cells: ['$499', '$999', '$1,999'] },
  { label: 'Best for', cells: ['A live store that needs fixing', 'A new store or a rebuild', 'A bigger catalog or a platform move'] },
  { label: 'Delivery', cells: ['15 days', '6 to 8 weeks', '8 to 12 weeks'] },
  { label: 'Products', cells: ['Up to 500 optimized', 'Up to 1,000 uploaded', 'Up to 3,000 uploaded'] },
  { label: 'SEO-optimized collection pages', cells: ['Up to 50', 'Up to 100', 'Up to 250'] },
  { label: 'Apps set up', cells: ['App clean-up', 'Up to 5', 'Up to 10'] },
  { label: 'Migration with redirects', cells: ['Not included', 'Add for $699', 'Included'] },
  { label: 'Custom-coded sections', cells: ['Not included', 'Add for $149 each', 'Up to 5'] },
  { label: 'Rounds of revisions', cells: ['1', '2', '3'] },
  { label: 'Support after launch', cells: ['14 days', '30 days', '60 days'] },
];

const singleJobs: [string, string, string][] = [
  ['Theme fix or small change', 'A bug, a layout tweak or a content update', '$99'],
  ['App setup', 'One app installed, configured and tested', '$99'],
  ['New custom section', 'A section built for your theme, editable by you', '$149'],
  ['Product page redesign', 'One template with reviews, FAQs and add-ons', '$299'],
  ['Speed optimization', 'App and theme clean-up for Core Web Vitals', '$349'],
  ['Migration to Shopify', 'Up to 500 products, with redirects', '$699'],
  ['Monthly care plan', 'Up to 5 hours of updates and fixes a month', '$199 a month'],
  ['Extra developer time', 'For anything outside a package', '$40 an hour'],
];

const seoLinks: [string, string, string][] = [
  ['/blogs/how-to-structure-product-schema-for-ai-overviews-and-chatgpt-citations', 'Product schema on every product', 'So price, stock and reviews can show in results and AI answers'],
  ['/blogs/how-to-get-shopify-to-rank-for-keywords', 'Collection pages with real copy', 'So each collection can rank for what it sells'],
  ['/blogs/common-shopify-seo-issues-and-how-to-fix-them', 'A fast theme with few apps', 'So the usual Shopify SEO traps never get built in'],
];

const blogCards: { href: string; title: string; topic: string; img: string; alt: string }[] = [
  {
    href: '/blogs/free-shopify-themes-vs-premium-vs-custom',
    title: 'Free Shopify Themes vs. Premium vs. Custom: Which Is Right for You?',
    topic: 'Themes',
    img: cld('v1791516665/vareweb/featured/2026/10/3fec76d9-23fc-4efa-9c53-41b62ef4c2ec.webp', 1000),
    alt: 'Free, premium and custom Shopify themes compared',
  },
  {
    href: '/blogs/how-to-customize-the-shopify-checkout-page',
    title: 'How to Customize the Shopify Checkout Page',
    topic: 'Checkout',
    img: cld('v1791784393/vareweb/featured/2026/10/d2b0d408-a773-4463-af02-a02e54404bf1.webp', 1000),
    alt: 'Customizing the Shopify checkout page',
  },
  {
    href: '/blogs/moving-from-etsy-or-amazon-to-shopify',
    title: 'Moving from Etsy or Amazon to Shopify: The Ultimate Transition Guide',
    topic: 'Migration',
    img: cld('v1791772418/vareweb/featured/2026/10/e818e5f1-b496-4d9f-a40c-d6b6d32452de.webp', 1000),
    alt: 'Moving a shop from Etsy or Amazon to Shopify',
  },
];

const moreGuides: [string, string][] = [
  ['/blogs/shopify-vs-woocommerce', 'Shopify vs WooCommerce'],
  ['/blogs/headless-shopify-what-it-is-how-it-works-and-do-you-really-need-it', 'Do you need headless Shopify?'],
  ['/blogs/how-to-migrate-your-website-without-losing-seo-rankings', 'Migrating without losing rankings'],
  ['/blogs/squarespace-vs-shopify', 'Squarespace vs Shopify'],
];

const relatedServices: [string, string][] = [
  ['/services/ecommerce-development', 'Ecommerce development'],
  ['/services/woocommerce-development', 'WooCommerce development'],
  ['/services/ecommerce-seo', 'Ecommerce SEO'],
  ['/services/ui-ux-design', 'UI/UX design'],
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function ShopifyLayout(_props: { service?: unknown }) {
  return (
    <div className="bg-white text-black dark:bg-[#0a0612] dark:text-white">
      <style dangerouslySetInnerHTML={{ __html: pageCss }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ================= HERO: a dark stage set below the site nav ================= */}
      <section className="px-3 pt-28 sm:px-5">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-[#0a0612] text-white ring-1 ring-white/10">
          <div aria-hidden className="sd-lines pointer-events-none absolute inset-0 -z-10" />
          <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[460px] w-[620px] rounded-full bg-vare-purple opacity-50 blur-[130px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-52 right-0 -z-10 h-[420px] w-[620px] rounded-full bg-vare-pink opacity-25 blur-[140px]" />

          <div className="mx-auto max-w-7xl px-6 pb-12 pt-12 sm:px-10 lg:pb-16 lg:pt-20">
            <nav aria-label="Breadcrumb" className="mb-7 text-sm text-white/45">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/services" className="hover:text-white">Services</Link>
              <span className="mx-2">/</span>
              <span className="text-white/80">Shopify development</span>
            </nav>
            <h1 className="text-[clamp(2.6rem,5.6vw,4.3rem)] font-black leading-[1.02] tracking-[-0.035em] text-white">
              Shopify development services <br className="hidden xl:block" />
              <span className="bg-gradient-to-r from-[#c9a6ff] via-[#ff5fb8] to-[#ffa3d8] bg-clip-text text-transparent">
                for stores you run yourself.
              </span>
            </h1>

            <div className="mt-10 grid items-center gap-12 lg:mt-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
              <div>
                <p className="mb-9 max-w-xl text-xl leading-[1.65] text-white/70">
                  We’re Shopify developers who set up, customize and fix stores for small and growing brands. Every
                  page is built from sections you can edit yourself.
                </p>
                <div className="mb-12 flex flex-wrap items-center gap-x-5 gap-y-4">
                  <PrimaryButton href="/contact">Get a free quote</PrimaryButton>
                  <Link
                    href="#work"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-bold transition-colors hover:bg-white/10"
                  >
                    See stores we’ve built
                  </Link>
                </div>
                <dl className="flex flex-wrap gap-x-10 gap-y-5 border-t border-white/15 pt-8">
                  {[
                    ['$499', 'store tune-up'],
                    ['$999', 'full Shopify store'],
                    ['6 to 8 weeks', 'to launch a new store'],
                  ].map(([n, l]) => (
                    <div key={l}>
                      <dt className="sr-only">{l}</dt>
                      <dd>
                        <span className="block text-2xl font-black tracking-tight">{n}</span>
                        <span className="mt-0.5 block text-sm text-white/55">{l}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <SectionStack />
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT'S INCLUDED: large type list ================= */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:gap-20">
            <H2 id="what-it-is">What do Shopify development services include?</H2>
            <div>
              <p className="mb-4 text-xl leading-[1.65] text-gray-800 dark:text-white/75">
                Shopify development services cover building, customizing and maintaining a store on Shopify, from the
                first setup to fixes years later.
              </p>
              <p className="text-lg leading-[1.7] text-gray-600 dark:text-white/55">
                You’ll also see it called Shopify store development or Shopify website development. Still choosing a
                platform? Read <A href="/blogs/shopify-vs-woocommerce">Shopify vs WooCommerce</A>.
              </p>
            </div>
          </div>

          <ul className="border-t border-gray-200 dark:border-white/10">
            {services.map((s) => (
              <li
                key={s.title}
                className="group grid gap-x-10 gap-y-3 border-b border-gray-200 py-8 md:grid-cols-[auto_1fr_1fr] md:items-center dark:border-white/10"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-vare-purple/10 text-vare-purple transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-vare-purple group-hover:to-vare-pink group-hover:text-white dark:bg-white/10 dark:text-white">
                  {s.icon}
                </span>
                <h3 className="text-2xl font-black leading-tight tracking-tight md:text-[1.75rem]">{s.title}</h3>
                <p className="text-lg leading-relaxed text-gray-600 dark:text-white/60">{s.body}</p>
              </li>
            ))}
          </ul>

        </div>
      </section>

      {/* ================= FIXES: problem and fix cards ================= */}
      <section className="bg-gray-50 py-20 sm:py-28 dark:bg-[#0d1225]/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:gap-20">
            <H2 id="fixes">What can a Shopify developer fix on a live store?</H2>
            <p className="text-xl leading-[1.65] text-gray-800 dark:text-white/75">
              A Shopify developer can fix slow pages, a theme that breaks when you edit it, product pages that don’t
              convert and collections that don’t rank. These are the four we’re asked about most, and most are small
              jobs.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {fixes.map((f) => (
              <article key={f.problem} className="rounded-[2rem] bg-white p-8 sm:p-10 dark:bg-white/[0.05]">
                <span className="mb-7 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-vare-purple to-vare-pink text-white">
                  {f.icon}
                </span>
                <h3 className="mb-3 text-[1.75rem] font-black leading-tight tracking-tight">{f.problem}</h3>
                <p className="mb-7 text-lg leading-relaxed text-gray-600 dark:text-white/60">{f.why}</p>
                <p className="flex gap-3.5 border-t border-gray-200 pt-7 text-lg font-semibold leading-relaxed dark:border-white/10">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-vare-pink text-white">
                    <Check size={14} strokeWidth={3.5} aria-hidden />
                  </span>
                  {f.fix}
                </p>
              </article>
            ))}
          </div>

          <CtaBar
            title="Seeing one of these on your store?"
            note="The $499 Store Tune-Up covers all four. Single fixes start at $99."
            button="Talk to a Shopify developer"
          />
        </div>
      </section>

      {/* ================= MIGRATION: what moves ================= */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <H2 id="migration" className="mb-7">Shopify migration services, without losing sales or rankings</H2>
            <p className="mb-5 text-xl leading-[1.65] text-gray-800 dark:text-white/75">
              We move stores to Shopify from WooCommerce, Etsy, Squarespace and Wix. Your old store keeps taking
              orders until the new one is tested, and every old URL is redirected so your rankings carry over.
              Migration is part of the $1,999 Growth Store, or $699 on its own for up to 500 products.
            </p>
            <p className="mb-9 text-lg leading-[1.7] text-gray-600 dark:text-white/55">
              Planning a move? Read our guides on{' '}
              <A href="/blogs/moving-from-etsy-or-amazon-to-shopify">moving from Etsy or Amazon to Shopify</A> and{' '}
              <A href="/blogs/how-to-migrate-your-website-without-losing-seo-rankings">migrating without losing rankings</A>.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-7 py-4 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20 dark:hover:bg-white/10 dark:hover:text-white"
            >
              Plan my move to Shopify <ArrowRight size={16} aria-hidden />
            </Link>
          </div>

          <div className="rounded-[2.5rem] bg-gradient-to-br from-[#efe4fc] via-[#f9e3f2] to-[#ffeaf5] p-5 sm:p-8 dark:from-vare-purple/40 dark:via-[#2a1238] dark:to-vare-pink/25">
            <p className="mb-5 flex flex-wrap items-center gap-3 px-2 text-sm font-bold text-[#1a1028] dark:text-white">
              <span className="rounded-full bg-white/70 px-4 py-2 dark:bg-white/10">Your current store</span>
              <ArrowRight size={18} aria-hidden className="text-vare-pink" />
              <span className="rounded-full bg-[#1a1028] px-4 py-2 text-white">Shopify</span>
            </p>
            <ul className="space-y-3">
              {moved.map((m) => (
                <li key={m.what} className="flex items-center gap-4 rounded-3xl bg-white px-5 py-5 text-black shadow-sm sm:px-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-vare-purple/10 text-vare-purple">{m.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-extrabold leading-snug">{m.what}</span>
                    <span className="block text-gray-600">{m.detail}</span>
                  </span>
                  <span className="hidden items-center gap-1.5 rounded-full bg-vare-purple/10 px-3.5 py-1.5 text-xs font-bold text-vare-purple sm:flex">
                    <Check size={13} strokeWidth={3.5} aria-hidden /> {m.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= TIMELINE: three steps + launch checks ================= */}
      <section className="relative isolate overflow-hidden bg-[#0a0612] py-20 text-white sm:py-28">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[380px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink opacity-35 blur-[130px]" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <H2 id="timeline" className="mb-6 text-white">How long does it take to build a Shopify store?</H2>
            <p className="text-xl leading-[1.65] text-white/70">
              A Full Store takes 6 to 8 weeks from kickoff to launch, and a Growth Store takes 8 to 12. A Store
              Tune-Up is done in 15 days. <A onDark href="/portfolio/shopify-viking-coffee-co">Viking Coffee Co</A>{' '}
              went live in 6 weeks.
            </p>
          </div>

          <ol className="grid gap-12 md:grid-cols-3 md:gap-10">
            {phases.map((p, i) => (
              <li key={p.name} className="relative md:pr-6">
                <span aria-hidden className="mb-5 block bg-gradient-to-r from-[#c9a6ff] to-[#ff5fb8] bg-clip-text text-7xl font-black leading-none tracking-tighter text-transparent">
                  0{i + 1}
                </span>
                <span aria-hidden className="mb-6 block h-px w-full bg-gradient-to-r from-white/40 to-transparent" />
                <h3 className="mb-2 text-2xl font-black tracking-tight text-white">{p.name}</h3>
                <p className="text-lg leading-relaxed text-white/65">{p.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 border-t border-white/10 pt-10">
            <h3 className="mb-6 text-xl font-extrabold text-white">Before any Shopify store goes live, we check:</h3>
            <ul className="flex flex-wrap gap-3">
              {launchChecks.map((c) => (
                <li key={c} className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-[0.95rem] font-semibold">
                  <Check size={16} strokeWidth={3.5} aria-hidden className="shrink-0 text-vare-pink" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= CASE STUDIES: cover cards ================= */}
      <section id="work" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-3xl">
              <H2 className="mb-5">Shopify stores we’ve built</H2>
              <p className="text-xl leading-[1.65] text-gray-700 dark:text-white/65">
                Shopify store development for small brands across the US, designed for the phone first.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20"
            >
              View all case studies <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>

          <div className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:px-0 md:pb-0">
            {stores.map((c, i) => (
              <article
                key={c.slug}
                className={`group relative aspect-[3/4] w-[82%] shrink-0 snap-center overflow-hidden rounded-[2rem] bg-[#1a1028] text-white shadow-xl md:w-auto ${i === 1 ? 'md:translate-y-10' : ''}`}
              >
                { }
                <img
                  src={c.img}
                  alt={c.alt}
                  loading="lazy"
                  width={780}
                  height={1688}
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a0612] via-[#0a0612]/95 via-55% to-transparent px-7 pb-7 pt-36">
                  <p className="mb-2 text-xs font-bold text-[#ff8fcf]">Shopify · {c.place}</p>
                  <h3 className="mb-2 text-2xl font-black leading-tight tracking-tight text-white">
                    <Link href={`/portfolio/${c.slug}`} className="after:absolute after:inset-0">
                      {c.name}
                    </Link>
                  </h3>
                  <p className="mb-5 text-[0.95rem] leading-relaxed text-white/70">{c.line}</p>
                  <dl className="flex items-end justify-between gap-6">
                    <div className="flex gap-7">
                      {c.facts.map(([n, l]) => (
                        <div key={l}>
                          <dt className="sr-only">{l}</dt>
                          <dd>
                            <span className="block text-2xl font-black tracking-tight">{n}</span>
                            <span className="block text-xs text-white/55">{l}</span>
                          </dd>
                        </div>
                      ))}
                    </div>
                    <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-[#0a0612] transition-transform group-hover:rotate-45">
                      <ArrowUpRight size={18} />
                    </span>
                  </dl>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 md:mt-20">
            <span className="font-extrabold">More Shopify builds:</span>
            {moreBuilds.map(([href, label]) => (
              <A key={href} href={href}>{label}</A>
            ))}
          </p>

          <CtaBar
            title="Want a store like these?"
            note="Tell us what you sell and when you want to launch."
            button="Start your Shopify store"
          />
        </div>
      </section>

      {/* ================= PRICING: packages, comparison table, single jobs ================= */}
      <section className="bg-gray-50 py-20 sm:py-28 dark:bg-[#0d1225]/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <H2 id="cost" className="mb-6">How much does Shopify development cost?</H2>
            <p className="text-xl leading-[1.65] text-gray-700 dark:text-white/65">
              Our Shopify development services have fixed prices: $499 for a tune-up of a live store, $999 for a full
              store with up to 1,000 products, and $1,999 for a larger store with a migration. Single fixes start at
              $99.
            </p>
          </div>

          <div className="grid gap-7 lg:grid-cols-3 lg:items-center">
            {plans.map((p) => (
              <article
                key={p.name}
                className={
                  p.featured
                    ? 'relative rounded-[2.2rem] bg-gradient-to-br from-vare-purple via-vare-pink to-vare-purple-light p-[2px] shadow-[0_40px_80px_-30px_rgba(236,0,140,0.5)]'
                    : 'rounded-[2.2rem] border border-gray-200 bg-white dark:border-white/10 dark:bg-white/[0.04]'
                }
              >
                <div className={p.featured ? 'rounded-[calc(2.2rem-2px)] bg-[#0a0612] p-9 text-white sm:p-10 lg:py-14' : 'p-9 sm:p-10'}>
                  <h3 className={p.featured ? 'mb-2 text-xl font-extrabold text-white' : 'mb-2 text-xl font-extrabold'}>{p.name}</h3>
                  <p className={p.featured ? 'mb-8 text-white/65' : 'mb-8 text-gray-600 dark:text-white/60'}>{p.who}</p>
                  <p className="mb-8">
                    <span className="block text-[3.25rem] font-black leading-none tracking-[-0.03em]">{p.price}</span>
                    <span className={p.featured ? 'mt-3 block text-white/60' : 'mt-3 block text-gray-500 dark:text-white/50'}>{p.time}</span>
                  </p>
                  <ul className={p.featured ? 'mb-9 space-y-3.5 border-t border-white/15 pt-8 font-medium' : 'mb-9 space-y-3.5 border-t border-gray-200 pt-8 font-medium dark:border-white/10'}>
                    {p.includes.map((x) => (
                      <li key={x} className="flex gap-3">
                        <Check size={18} strokeWidth={3} aria-hidden className="mt-0.5 shrink-0 text-vare-pink" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={
                      p.featured
                        ? 'flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-6 py-4 text-sm font-bold text-white transition-transform hover:-translate-y-0.5'
                        : 'flex items-center justify-center gap-2 rounded-full border border-gray-300 px-6 py-4 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20 dark:hover:bg-white/10 dark:hover:text-white'
                    }
                  >
                    {p.cta} <ArrowRight size={15} aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* custom quote */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-[2rem] border-2 border-dashed border-gray-300 px-8 py-7 sm:px-10 dark:border-white/20">
            <p>
              <span className="block text-2xl font-black tracking-tight">Custom quote</span>
              <span className="mt-1 block text-lg text-gray-600 dark:text-white/60">
                A custom Shopify theme, Shopify Plus, headless or a catalog over 3,000 products.
              </span>
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-7 py-4 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20 dark:bg-transparent dark:hover:bg-white/10 dark:hover:text-white"
            >
              Request a quote <ArrowRight size={15} aria-hidden />
            </Link>
          </div>

          {/* comparison table */}
          <h3 className="mb-8 mt-20 text-center text-3xl font-black tracking-tight md:text-4xl">
            What’s included in each Shopify package
          </h3>
          <p className="mb-3 text-xs font-semibold text-gray-500 md:hidden dark:text-white/45">Swipe to compare</p>
          <div className="overflow-x-auto rounded-[2rem] border border-gray-200 bg-white dark:border-white/10 dark:bg-white/[0.04]">
            <table className="w-full min-w-[640px] table-fixed text-left text-base md:text-lg">
              <caption className="sr-only">Vareweb Shopify packages compared: Store Tune-Up, Full Store and Growth Store</caption>
              <thead>
                <tr>
                  <td className="w-[26%] px-5 py-6 md:px-8" />
                  {compareCols.map((c, i) => (
                    <th key={c} scope="col" className={i === 1 ? 'bg-vare-purple/[0.07] px-6 py-6 text-xl font-black dark:bg-white/[0.06]' : 'px-6 py-6 text-xl font-black'}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r, ri) => (
                  <tr key={r.label} className="border-t border-gray-200 dark:border-white/10">
                    <th scope="row" className="px-5 py-5 text-sm font-bold text-gray-600 md:px-8 md:text-base dark:text-white/55">{r.label}</th>
                    {r.cells.map((c, i) => (
                      <td
                        key={`${r.label}-${i}`}
                        className={`px-6 py-5 ${i === 1 ? 'bg-vare-purple/[0.07] dark:bg-white/[0.06]' : ''} ${ri === 0 ? 'text-2xl font-black' : c === 'Not included' ? 'text-gray-400 dark:text-white/35' : 'font-semibold'}`}
                      >
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* single jobs */}
          <div className="mt-20 grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <h3 className="mb-5 text-3xl font-black tracking-tight md:text-4xl">Only need one thing done?</h3>
              <p className="mb-5 text-lg leading-[1.7] text-gray-700 dark:text-white/65">
                Single Shopify jobs have fixed prices too, and most are finished in 2 to 3 days.
              </p>
              <p className="leading-[1.75] text-gray-600 dark:text-white/55">
                Not included in any price: your Shopify plan (from $29 a month on Basic, billed yearly), paid apps, a
                paid theme licence, product photography and writing product descriptions from scratch. You send product
                details in a spreadsheet and we upload them.
              </p>
            </div>
            <ul className="divide-y divide-gray-200 rounded-[2rem] bg-white px-7 py-3 sm:px-9 dark:divide-white/10 dark:bg-white/[0.05]">
              {singleJobs.map(([job, note, price]) => (
                <li key={job} className="flex items-center justify-between gap-6 py-5">
                  <span>
                    <span className="block text-lg font-extrabold leading-snug">{job}</span>
                    <span className="block text-gray-600 dark:text-white/55">{note}</span>
                  </span>
                  <span className="shrink-0 text-right text-xl font-black tracking-tight text-vare-purple dark:text-vare-purple-light">{price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= SEO + AI SEARCH: gradient panel ================= */}
      <section className="px-3 py-20 sm:px-5 sm:py-28">
        <div className="relative isolate mx-auto grid max-w-[84rem] gap-12 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-vare-purple via-[#8a2a8e] to-vare-pink px-7 py-14 text-white sm:px-14 sm:py-20 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-white/20 blur-[90px]" />
          <div>
            <H2 id="seo" className="mb-6 text-white">Shopify stores built for SEO and AI search</H2>
            <p className="mb-9 max-w-lg text-xl leading-[1.65] text-white/85">
              A store nobody finds doesn’t sell. Every build ships with what Google and AI engines like ChatGPT need to
              read it.
            </p>
            <Link
              href="/services/ecommerce-seo"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-vare-purple transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
            >
              See our ecommerce SEO services <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <ul className="space-y-4">
            {seoLinks.map(([href, title, note]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-center justify-between gap-6 rounded-3xl bg-white/[0.12] px-7 py-6 backdrop-blur transition-colors hover:bg-white/20"
                >
                  <span>
                    <span className="block text-xl font-extrabold leading-snug">{title}</span>
                    <span className="mt-1 block text-white/75">{note}</span>
                  </span>
                  <ArrowUpRight size={22} aria-hidden className="shrink-0 transition-transform group-hover:rotate-45" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= BLOG ================= */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <H2 id="guides">Shopify guides from our team</H2>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20"
            >
              View all articles <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:px-0 md:pb-0">
            {blogCards.map((b) => (
              <article key={b.href} className="group relative w-[84%] shrink-0 snap-center md:w-auto">
                <div className="mb-6 aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-[#e9e2f3]">
                  { }
                  <img src={b.img} alt={b.alt} loading="lazy" width={736} height={413} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <p className="mb-2.5 text-sm font-bold text-vare-pink">{b.topic}</p>
                <h3 className="text-[1.4rem] font-extrabold leading-snug tracking-tight transition-colors group-hover:text-vare-purple dark:group-hover:text-vare-purple-light">
                  <Link href={b.href} className="after:absolute after:inset-0">
                    {b.title}
                  </Link>
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-gray-50 py-20 sm:py-28 dark:bg-[#0d1225]/50">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-32">
            <H2 id="faq" className="mb-8">Shopify development questions</H2>
            <p className="mb-4 font-extrabold">Guides for the next question</p>
            <ul className="mb-10 space-y-3 text-lg">
              {moreGuides.map(([href, label]) => (
                <li key={href}>
                  <A href={href}>{label}</A>
                </li>
              ))}
            </ul>
            <p className="mb-4 font-extrabold">Related services</p>
            <ul className="flex flex-wrap gap-2.5">
              {relatedServices.map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-bold transition-colors hover:border-vare-purple hover:text-vare-purple dark:border-white/20 dark:bg-transparent"
                  >
                    {label} <ArrowUpRight size={14} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-3xl bg-white px-7 py-6 open:shadow-lg dark:bg-white/[0.05]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-extrabold leading-snug [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <span
                    aria-hidden
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-vare-purple/10 text-vare-purple transition-transform group-open:rotate-45 dark:bg-white/10 dark:text-white"
                  >
                    <Plus size={18} strokeWidth={2.5} />
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl text-lg leading-[1.7] text-gray-700 dark:text-white/65">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CLOSING CTA ================= */}
      <section className="px-3 py-20 sm:px-5 sm:py-28">
        <div className="relative isolate mx-auto max-w-[84rem] overflow-hidden rounded-[2.5rem] bg-[#0a0612] px-7 py-16 text-center text-white sm:px-14 sm:py-24">
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[380px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light opacity-70 blur-[110px]" />
          <h2 className="mx-auto mb-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.4rem)] font-black leading-[1.02] tracking-[-0.035em] text-white">
            Tell us what your Shopify store needs.
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-xl leading-[1.65] text-white/75">
            A new store, a fix or a move from another platform. You get a fixed quote and a timeline before any work
            starts.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href="/contact">Get a free quote</PrimaryButton>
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
