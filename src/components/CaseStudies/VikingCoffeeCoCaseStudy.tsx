'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink, Check, Menu, Heart, ShoppingBag } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const IMG = '/portfolio/viking-coffee';

function BrowserFrame({
  url,
  label,
  caption,
  children,
}: {
  url: string;
  label: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
      <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
          <span className="font-mono text-[9px] sm:text-[10px] text-black/35 dark:text-white/30 truncate block">{url}</span>
        </div>
      </div>
      {children}
      <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
        <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">{label}</p>
        <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{caption}</p>
      </div>
    </div>
  );
}

const challengeCards = [
  {
    label: 'CHALLENGE 01',
    title: 'Multiple Commercial Paths Needed One Clear Shopify Architecture',
    desc: 'The brand needed more than a basic Shop page. Coffee, subscriptions, bundles, wholesale, merch, core values, blog content, and reviews all needed a place in the store. We structured the navigation so coffee discovery stayed primary, while subscriptions, bundles, wholesale, and brand content supported the buying journey instead of competing with it.',
    stats: [
      { v: '8+', l: 'Primary buyer paths mapped' },
      { v: '4', l: 'Commercial paths: coffee, subscription, bundles, wholesale' },
      { v: '1', l: 'Shopify storefront connecting them' },
    ],
    full: false,
  },
  {
    label: 'CHALLENGE 02',
    title: 'Coffee Products Needed Structured Education, Not Just Product Copy',
    desc: 'Coffee buyers do not always know which roast to choose. A product like Send It Blend needs to communicate roast type, origin blend, tasting notes, bean or ground options, size options, brew-method recommendations, and freshness without overwhelming the page. We turned that information into scannable product modules so shoppers could understand the coffee faster and add the right variant to cart with less friction.',
    stats: [
      { v: '3', l: 'Size options on key coffee products' },
      { v: '2', l: 'Bean type options: whole bean / ground' },
      { v: '3', l: 'Brew methods explained on product pages' },
    ],
    full: false,
  },
  {
    label: 'CHALLENGE 03',
    title: 'Trust, Guarantee, and Founder Story Had to Support the Checkout Journey',
    desc: 'For a smaller DTC coffee brand, trust has to be visible before checkout. We built the storefront around the brand\'s real proof points: Traverse City presence, Shopify checkout, payment options, a 110% Guarantee, roast-to-order positioning, reviews, blog content, and founder-led story. Those signals were placed closer to the homepage, product pages, cart, and wholesale inquiry flow so they could support real buying decisions.',
    stats: [
      { v: 'MI', l: 'Physical business location represented' },
      { v: '110%', l: 'Guarantee built into trust layer' },
      { v: 'Shopify', l: 'Storefront and checkout platform' },
      { v: 'Blog', l: 'Content supporting brand depth' },
    ],
    full: true,
  },
];

const solutionCards = [
  {
    tag: 'NAV',
    title: 'Custom Shopify Navigation',
    desc: 'Built the main navigation around shopper intent: Shop Coffee, Find Your Roast, Subscribe & Save, Bundles, Wholesale, and Merch. Brand content remained available, but the commercial path stayed clean and easy to follow.',
    bullets: [
      'Primary navigation mapped to buying intent',
      'Roast discovery separated from generic coffee catalog',
      'Subscription and bundle paths treated as conversion paths',
      'Blog and mission content moved into supporting navigation',
    ],
  },
  {
    tag: 'PDP',
    title: 'Coffee Product Page System',
    desc: 'Built product pages with structured purchase blocks: roast level, tasting notes, origin/blend, recommended brew methods, size comparison, whole bean vs ground, subscription option, freshness promise, and guarantee placement.',
    bullets: [
      'Tasting-note badges above the fold',
      'Roast-level and brew-method cards',
      'Size and grind guide placed near selectors',
      'Sticky add-to-cart on mobile product pages',
    ],
  },
  {
    tag: 'SUB',
    title: 'Subscription & Reorder UX',
    desc: 'Coffee has a natural repeat-purchase cycle, so the Shopify experience needed to make subscriptions feel easier than remembering to reorder. We added subscription messaging, frequency guidance, reorder prompts, and bundle-to-subscription upsell points.',
    bullets: [
      'Subscription comparison: one-time vs recurring',
      'Frequency guidance based on household usage',
      'Reorder CTA for returning customers',
      'Bundle-to-subscription cross-sell logic',
    ],
  },
  {
    tag: 'COL',
    title: 'Collection Page Product Discovery',
    desc: 'Built collection browsing with coffee-specific product cards that tell shoppers more before they click. Roast, flavor notes, brew method, availability, and sale status were treated as selling information, not buried details.',
    bullets: [
      'Filter by roast level, price, availability, and brew fit',
      'Product card tasting notes and roast badges',
      'Sale and limited-release labels cleaned up',
      'Better hierarchy between coffee and gift card items',
    ],
  },
  {
    tag: 'B2B',
    title: 'Wholesale Lead Funnel',
    desc: 'Built the wholesale page as a structured B2B funnel with business type, estimated monthly usage, location, preferred roast range, and a cleaner inquiry path for cafes, offices, retailers, and local partners.',
    bullets: [
      'Wholesale inquiry form with qualification fields',
      'Business-type segmentation: cafe, office, retail, hospitality',
      'Automated email follow-up after inquiry',
      'Trust blocks for local roast-to-order supply',
    ],
  },
  {
    tag: 'TRU',
    title: 'Trust, Guarantee & Review Placement',
    desc: 'Placed trust closer to purchase decisions. The 110% Guarantee, roast-to-order freshness, payment methods, reviews, and founder-led story were built into product pages, cart confidence, and brand education sections.',
    bullets: [
      'Guarantee badge in product purchase box',
      'Review snippets on homepage and product pages',
      'Founder story block near brand education section',
      'Payment and shipping reassurance in cart drawer',
    ],
  },
];

const techStack = [
  { cat: 'Core Platform', chips: [{ t: 'Shopify', hi: true }, { t: 'Shopify Checkout', hi: true }, { t: 'Shop Pay', hi: false }, { t: 'Product Variants', hi: false }] },
  { cat: 'Theme & Frontend', chips: [{ t: 'Shopify Development & Theme Build', hi: true }, { t: 'Liquid', hi: false }, { t: 'HTML', hi: false }, { t: 'CSS', hi: false }, { t: 'JavaScript', hi: false }] },
  { cat: 'Commerce Experience', chips: [{ t: 'Collection Filters', hi: false }, { t: 'Product Badges', hi: false }, { t: 'Sticky Add-to-Cart', hi: false }, { t: 'Cart Drawer UX', hi: false }, { t: 'Free Shipping Progress Bar', hi: false }] },
  { cat: 'Retention & B2B', chips: [{ t: 'Subscription UX', hi: false }, { t: 'Email Capture', hi: false }, { t: 'Wholesale Form', hi: false }, { t: 'Review Requests', hi: false }, { t: 'Reorder Prompts', hi: false }] },
  { cat: 'SEO & Measurement', chips: [{ t: 'Product Schema', hi: false }, { t: 'Collection SEO', hi: false }, { t: 'GA4 Events', hi: false }, { t: 'Search Console', hi: false }, { t: 'Conversion Tracking QA', hi: false }] },
];

const outcomeRows = [
  { area: 'Navigation', before: 'Coffee, subscriptions, bundles, wholesale, merch, blog, mission, and reviews needed one clear store structure.', after: 'Built hierarchy around shopper intent: Choose Coffee, Subscribe, Bundle, Wholesale, and Learn.' },
  { area: 'Collection UX', before: 'Coffee products needed to be easier to compare before the customer reached a product page.', after: 'Added coffee-specific discovery cues: roast level, tasting notes, brew method, sale status, size, and subscription eligibility.' },
  { area: 'Product Page', before: 'Coffee product pages needed to sell flavor, roast, brew fit, size, freshness, and trust clearly.', after: 'Turned product education into scannable conversion modules beside the purchase box and below the gallery.' },
  { area: 'Free Shipping', before: 'The store needed a visible cart incentive that encouraged larger coffee orders.', after: 'Built free-shipping messaging and cart logic around the $75+ order threshold.' },
  { area: 'Wholesale', before: 'Wholesale needed a stronger path for cafes, retailers, and local partners.', after: 'Built a qualified wholesale inquiry flow with business type, volume, location, and follow-up-ready fields.' },
  { area: 'Trust', before: 'The brand needed trust cues close to product and cart decisions.', after: 'Placed trust signals into product pages, collection banners, cart drawer, and checkout-prep sections.' },
  { area: 'Retention', before: 'Repeat orders and subscriptions needed to feel natural, not hidden.', after: 'Created a guided subscription path and reorder prompts for returning customers.' },
  { area: 'Content', before: 'Brand content needed to support shopping, not sit apart from the product journey.', after: 'Connected content to products with internal product modules, roast education, and collection links.' },
];

const processSteps = [
  {
    n: '01 / DISCOVERY',
    title: 'Brand, Catalog & Store Architecture',
    desc: 'Mapped the product catalog, roast categories, subscription model, wholesale requirements, merch, brand content, guarantee language, and customer buying paths before development began.',
    bullets: [
      'Map all buyer paths before homepage design',
      'Define coffee collection structure and product-card data',
      'Plan product-page content depth and conversion layout',
      'Document subscription, bundle, wholesale, and repeat-order requirements',
    ],
  },
  {
    n: '02 / DESIGN',
    title: 'Mobile-First Shopify UX Design',
    desc: 'Designed around how customers shop coffee: roast level, flavor preference, brewing method, subscription intent, or wholesale requirement.',
    bullets: [
      'Navigation and collection hierarchy designed',
      'Product-card information model for coffee browsing',
      'Subscription path and recurring-order messaging',
      'Wholesale lead form structure and follow-up logic',
    ],
  },
  {
    n: '03 / BUILD',
    title: 'Shopify Development & Theme Build',
    desc: 'Built the approved storefront in Shopify using a lean theme layer, custom Liquid where needed, and minimal third-party scripts so the store stayed fast, manageable, and easy for the brand to update.',
    bullets: [
      'Homepage hero, roast discovery, best seller, and subscription sections built',
      'Collection product cards with coffee-specific badges built',
      'Product-page modules for tasting notes, brewing, size and grind guide built',
      'Mobile sticky purchase actions and cart progress UI built',
    ],
  },
  {
    n: '04 / QA & LAUNCH',
    title: 'QA, Tracking & Go-Live',
    desc: 'Before launch, we tested the store like a customer, not just like a developer. QA covered mobile checkout, product variants, subscription paths, cart incentives, form submissions, analytics, and SEO basics.',
    bullets: [
      'Mobile journey testing across homepage, collection, PDP, and cart',
      'Variant testing for size and bean type selectors',
      'Subscription and one-time purchase flow checks',
      'GA4 and Search Console checks after launch',
    ],
  },
];

export default function VikingCoffeeCoCaseStudy() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.querySelectorAll('.hero-anim'),
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative pt-36 pb-16 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]">
        <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-vare-purple/[0.05] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="hero-anim flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4 opacity-0 flex-wrap">
            <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
            <span>eCommerce</span><span>/</span>
            <span className="text-black dark:text-white">Viking Coffee Co</span>
          </nav>
          <div className="hero-anim mb-8 opacity-0 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Case Study</span>
            </span>
            {['Shopify', 'Coffee eCommerce', 'Shopify Development', 'UX Design'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 text-black/45 dark:text-white/45 text-[11px] font-bold">{t}</span>
            ))}
          </div>
          <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0 max-w-3xl">
            We Built Viking Coffee Co&apos;s{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Shopify Store From Scratch</span>
          </h1>
          <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-8 opacity-0 max-w-2xl">
            Viking Coffee Co came with a clear product direction: roast-to-order coffee, a rugged brand voice, subscription potential, bundles, wholesale demand, merch, and a founder-led story. Vareweb built the Shopify storefront from the ground up around that reality - a store that feels bold and personal, but still gives shoppers a simple path from first visit to checkout.
          </p>
          <a
            href="https://vikingcoffeeco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-anim opacity-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white text-[13px] font-bold hover:border-vare-purple hover:text-vare-purple transition-colors mb-10"
          >
            View Live Site <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <div className="hero-anim opacity-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden mb-8">
            {[
              { l: 'Client', v: 'Viking Coffee Co' },
              { l: 'Industry', v: 'Coffee / eCommerce / Wholesale' },
              { l: 'Platform', v: 'Shopify' },
              { l: 'Services', v: 'Shopify Design, Development, CRO, Product Setup' },
              { l: 'Timeline', v: '6 Weeks to Launch' },
            ].map((f, i) => (
              <div key={i} className="p-4 lg:border-r border-gray-200 dark:border-white/10 last:border-r-0">
                <p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1.5">{f.l}</p>
                <p className="text-black dark:text-white text-[13px] font-bold leading-snug">{f.v}</p>
              </div>
            ))}
          </div>

          <div className="hero-anim opacity-0 grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
            {[
              { v: '$75+', d: 'Free shipping threshold shown across the storefront', sub: 'High-value cart incentive already present' },
              { v: '10', d: 'Core coffee products configured at launch', sub: 'Coffee, gift card, and roast-based catalog' },
              { v: '3', d: 'Roast discovery paths built into the store', sub: 'Light, medium, and dark roast categories' },
              { v: '2', d: 'Founder-led brand story integrated into UX', sub: 'Brand trust, wholesale, content, and email capture' },
            ].map((m, i) => (
              <div key={i} className="p-5 sm:p-6 lg:border-r border-gray-200 dark:border-white/10 last:border-r-0">
                <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-2">{m.v}</div>
                <p className="text-black dark:text-white text-[12px] font-semibold leading-snug mb-1">{m.d}</p>
                <p className="text-black/35 dark:text-white/30 text-[10px]">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Challenge</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            Building a Coffee Store That Could Sell Products, Subscriptions, Wholesale, and Brand Story Together
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            Viking Coffee Co was not a simple product upload project. The store needed to support coffee bags, bundles, subscriptions, wholesale inquiries, merch, brand content, reviews, limited-release messaging, and a free-shipping threshold. The build had to make all of that feel like one confident Shopify experience instead of separate pages stitched together.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {challengeCards.map((card, i) => (
              <div key={i} className={`rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col ${card.full ? 'lg:col-span-2' : ''}`}>
                <div className="h-[3px] w-full bg-gradient-to-r from-vare-purple to-vare-pink flex-shrink-0" />
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-vare-purple mb-4">{card.label}</p>
                  <h3 className="text-black dark:text-white font-bold text-[16px] leading-[1.45] mb-4">{card.title}</h3>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.72] mb-5 flex-1">{card.desc}</p>
                  <div className="flex flex-wrap gap-6 sm:gap-8 pt-4 border-t border-gray-200 dark:border-white/[0.06]">
                    {card.stats.map((s, j) => (
                      <div key={j}>
                        <div className="text-black dark:text-white text-lg font-black">{s.v}</div>
                        <div className="text-black/35 dark:text-white/30 text-[10px] mt-0.5">{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Solution</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            A Custom Shopify Build Around Coffee Discovery, Repeat Orders, and Wholesale Leads
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            This was not a generic theme setup. We built the Shopify storefront around the commercial structure of the business: helping first-time buyers choose a coffee, helping returning buyers reorder faster, making subscriptions feel natural, and turning wholesale interest into a clearer lead-generation path.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {solutionCards.map((card, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 flex flex-col">
                <div className="w-9 h-9 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center font-mono text-[10px] font-black text-vare-purple mb-5">{card.tag}</div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">{card.title}</h3>
                <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-5">{card.desc}</p>
                <div className="space-y-2 flex-1">
                  {card.bullets.map((b, j) => (
                    <div key={j} className="flex gap-2 items-start">
                      <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                      <span className="text-black/45 dark:text-white/40 text-[12px] leading-[1.5]">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Tech Stack</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            A Lean Shopify Stack Built for Speed, Merchandising, and Repeat Purchase
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-xl mb-12">
            Shopify handled the commerce foundation, but the storefront layer was built deliberately around the customer journey. We kept the stack lean: Shopify theme customization, structured content, lightweight scripts, and only the conversion tools needed to support coffee discovery, subscriptions, wholesale, and repeat purchase.
          </p>

          <div className="space-y-6">
            {techStack.map((row, i) => (
              <div key={i}>
                <p className="font-mono text-[11px] text-black/35 dark:text-white/30 uppercase tracking-[0.12em] mb-2.5">{row.cat}</p>
                <div className="flex flex-wrap gap-2">
                  {row.chips.map((chip, j) => (
                    <span
                      key={j}
                      className={`px-3 py-1.5 rounded-lg border text-[12px] font-semibold ${
                        chip.hi
                          ? 'border-vare-purple/25 dark:border-vare-purple/35 text-vare-purple bg-vare-purple/8 dark:bg-vare-purple/12'
                          : 'border-gray-200 dark:border-white/10 text-black/55 dark:text-white/50 bg-gray-50 dark:bg-white/[0.03]'
                      }`}
                    >
                      {chip.t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Build Outcomes */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Build Outcomes</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            What Vareweb Built Into the Shopify Storefront
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-10">
            The store was built from scratch with practical eCommerce priorities: clear navigation, coffee-specific product discovery, subscription readiness, wholesale lead capture, cart incentives, trust placement, and a content structure the brand can continue updating without developer help.
          </p>

          <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
            <div className="hidden lg:grid grid-cols-[1fr_1.6fr_1.6fr] bg-gray-100 dark:bg-white/[0.04]">
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black/40 dark:text-white/35">Area</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black/40 dark:text-white/35 border-l border-gray-200 dark:border-white/[0.06]">Before the Build</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10 border-l border-gray-200 dark:border-white/[0.06]">Built in Shopify</div>
            </div>
            {outcomeRows.map((row, i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr_1.6fr] border-t border-gray-200 dark:border-white/[0.06] bg-white dark:bg-transparent">
                <div className="px-5 py-4 lg:py-3.5 flex items-center">
                  <span className="text-vare-purple font-bold text-[13px]">{row.area}</span>
                </div>
                <div className="px-5 py-3 lg:py-3.5 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/[0.04]">
                  <p className="text-[11px] font-bold text-black/35 dark:text-white/30 mb-1 lg:hidden">Before the Build</p>
                  <p className="text-[12.5px] text-black/50 dark:text-white/40 leading-[1.6]">{row.before}</p>
                </div>
                <div className="px-5 py-3 lg:py-3.5 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/[0.04] bg-vare-purple/[0.03] dark:bg-vare-purple/[0.06]">
                  <p className="text-[11px] font-bold text-vare-purple mb-1 lg:hidden">Built in Shopify</p>
                  <p className="text-[12.5px] text-black dark:text-white leading-[1.6] flex items-start gap-1.5">
                    <span>{row.after}</span>
                    <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Project Showcase</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">The Live Shopify Storefront</h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            Images below are Viking Coffee Co&apos;s live Shopify CDN assets and real product photography. The showcase keeps the same Vareweb browser-frame layout while presenting the storefront as a completed Shopify build.
          </p>

          <div className="flex flex-col gap-5">
            {/* Row 1: Full-width homepage hero */}
            <BrowserFrame
              url="vikingcoffeeco.com — Homepage"
              label="Homepage · Featured Drop"
              caption="Viking Shopify photography and product-led storytelling anchor the homepage. The hero connects to shown actions: shop the featured drop, browse roast profiles, start a subscription, or build a bundle."
            >
              <img src={`${IMG}/hero-flag.webp`} alt="Viking Coffee Co homepage hero" loading="lazy" className="w-full h-auto object-cover block" />
            </BrowserFrame>

            {/* Row 2: Collection + Wholesale */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <BrowserFrame
                url="vikingcoffeeco.com/collections/coffee"
                label="Coffee Collection · Roast Discovery"
                caption="The collection has a real product range with sale items, standard coffees, and gift cards, plus sorting and filtering. The page was structured to surface card-level information: roast level, tasting notes, brew method, size options, and subscription availability before the shopper opens a product."
              >
                <img src={`${IMG}/collection-decaf.webp`} alt="Viking Coffee Co collection page" loading="lazy" className="w-full h-auto object-cover block" />
              </BrowserFrame>
              <BrowserFrame
                url="vikingcoffeeco.com/pages/wholesale"
                label="Wholesale · B2B Lead Kits"
                caption="The wholesale story is clear: local, roast-to-order, no order minimums, fresh supply, and meaningful relationships. The missing layer was a structured Shopify B2B lead capture flow with qualification fields and automated follow-up."
              >
                <img src={`${IMG}/wholesale-log.webp`} alt="Viking Coffee Co wholesale page" loading="lazy" className="w-full h-auto object-cover block" />
              </BrowserFrame>
            </div>

            {/* Row 3: Product grid + Product page */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                    <span className="font-mono text-[9px] sm:text-[10px] text-black/35 dark:text-white/30 truncate block">vikingcoffeeco.com/collections/coffee — Shop Coffee</span>
                  </div>
                </div>
                <div className="px-4 py-3 bg-gray-100/70 dark:bg-white/[0.03] border-b border-gray-200 dark:border-white/[0.06]">
                  <span className="text-black dark:text-white font-bold text-[13px]">Shop Coffee</span>
                </div>
                <div className="grid grid-cols-3 gap-2 p-3">
                  {[
                    { img: 'product-skal.webp', name: 'Skål Barrel-aged', price: '$22.00' },
                    { img: 'product-old-man-strength.webp', name: 'Old Man Strength', price: '$18.00' },
                    { img: 'product-costa-rican.webp', name: 'Costa Rican', price: 'From $27.00' },
                  ].map((p, i) => (
                    <div key={i} className="rounded-lg border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-black/20 overflow-hidden">
                      <img src={`${IMG}/${p.img}`} alt={p.name} loading="lazy" className="w-full aspect-square object-cover block" />
                      <div className="p-2">
                        <p className="text-[10px] font-semibold text-black/70 dark:text-white/60 leading-tight mb-1 line-clamp-2">{p.name}</p>
                        <p className="text-[11px] font-black text-vare-purple mb-1.5">{p.price}</p>
                        <div className="flex gap-1">
                          <span className="flex-1 text-center py-0.5 rounded text-[8px] font-bold bg-vare-purple/8 dark:bg-vare-purple/15 text-vare-purple border border-vare-purple/15">Medium</span>
                          <span className="flex-1 text-center py-0.5 rounded text-[8px] font-bold bg-vare-purple/8 dark:bg-vare-purple/15 text-vare-purple border border-vare-purple/15">Subs</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Product Grid · Coffee-Specific Cards</p>
                  <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">Built inside the same product-grid pattern. Product cards show coffee-specific purchase cues, not only title and price. Roast badges, tasting notes, grind/whole bean availability, and subscription readiness help reduce product-page hopping.</p>
                </div>
              </div>

              <BrowserFrame
                url="vikingcoffeeco.com/products/send-it-blend"
                label="Product Page · Send It Blend"
                caption="Send It Blend already includes strong product detail: dark roast, Kenyan and Colombian blend, chocolate/cocoa/blackberry tasting notes, size options, whole bean/ground options, and brew-method guidance. The Shopify product page build turned that into scannable PDP modules."
              >
                <img src={`${IMG}/product-page-blanket.webp`} alt="Viking Coffee Co Send It Blend product page" loading="lazy" className="w-full h-auto object-cover block" />
              </BrowserFrame>
            </div>

            {/* Row 4: Roast categories + Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <BrowserFrame
                url="vikingcoffeeco.com/collections/medium-roast"
                label="Roast Category · Medium"
                caption="Roast categories were built into the homepage as guided landing paths with flavor expectations, brew recommendations, and best-fit products."
              >
                <img src={`${IMG}/roast-medium-ethiopian.webp`} alt="Viking Coffee Co medium roast category" loading="lazy" className="w-full h-auto object-cover block" />
              </BrowserFrame>

              <BrowserFrame
                url="vikingcoffeeco.com/collections/light-roast"
                label="Roast Category · Light"
                caption="A lighter roast section can be expanded into a guided discovery route for shoppers who care about brightness, origin character, and pour-over style brewing."
              >
                <img src={`${IMG}/roast-light-thaimahoo.webp`} alt="Viking Coffee Co light roast category" loading="lazy" className="w-full h-auto object-cover block" />
              </BrowserFrame>

              {/* Mobile mockup */}
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                    <span className="font-mono text-[9px] sm:text-[10px] text-black/35 dark:text-white/30 truncate block">Mobile · 390px</span>
                  </div>
                </div>
                <div className="flex justify-center py-5 bg-gray-100 dark:bg-black/20">
                  <div className="w-[168px] rounded-[20px] border-[3px] border-gray-300 dark:border-white/15 bg-white dark:bg-[#0d1225] overflow-hidden shadow-lg">
                    <div className="h-3.5 flex items-center justify-center bg-gray-100 dark:bg-white/[0.04]">
                      <div className="w-9 h-1 rounded-full bg-gray-300 dark:bg-white/15" />
                    </div>
                    <div className="p-1.5">
                      <div className="flex items-center justify-between px-0.5 py-1 mb-1">
                        <span className="text-[10px] font-black text-black dark:text-white">VC</span>
                        <div className="flex gap-1.5 text-black/40 dark:text-white/40">
                          <Menu className="w-2.5 h-2.5" />
                          <Heart className="w-2.5 h-2.5" />
                          <ShoppingBag className="w-2.5 h-2.5" />
                        </div>
                      </div>
                      <img src={`${IMG}/mobile-roasting.webp`} alt="Viking Coffee Co mobile banner" loading="lazy" className="w-full aspect-[16/7] object-cover rounded block mb-1" />
                      <div className="grid grid-cols-3 gap-1 mb-1">
                        {['Light', 'Medium', 'Dark'].map((c) => (
                          <div key={c} className="bg-gray-100 dark:bg-white/[0.06] rounded px-0.5 py-1 text-center text-[6px] text-black/45 dark:text-white/40 leading-tight">{c}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {[
                          { img: 'collection-decaf.webp', name: 'Decaf Colombia', price: '$21.00' },
                          { img: 'product-old-man-strength.webp', name: 'Old Man Strength', price: '$18.00' },
                        ].map((p, i) => (
                          <div key={i} className="bg-gray-100 dark:bg-white/[0.06] rounded overflow-hidden">
                            <img src={`${IMG}/${p.img}`} alt={p.name} loading="lazy" className="w-full aspect-square object-cover block" />
                            <div className="p-1">
                              <p className="text-[6px] text-black/45 dark:text-white/40 leading-tight">{p.name}</p>
                              <p className="text-[7px] font-bold text-vare-purple">{p.price}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-1 py-1.5 rounded text-center text-[8px] font-black text-white bg-gradient-to-r from-vare-purple to-vare-pink">START WITH A GRIND →</div>
                    </div>
                  </div>
                </div>
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Mobile View · 390px</p>
                  <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">For a repeat-purchase product like coffee, the mobile experience was built around fast roast discovery, sticky purchase actions, cart threshold progress, and a clear subscription path without making the user hunt through the menu.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Process</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            From Brand Brief to Live Shopify Store in 6 Weeks
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            The build started with the brand&apos;s real strengths - product photography, rugged voice, roast-to-order positioning, subscription potential, wholesale opportunity, and founder story - then translated them into a Shopify storefront that could sell clearly on desktop and mobile.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6">
                <p className="font-mono text-[10px] font-bold text-vare-purple tracking-[0.1em] mb-4">{step.n}</p>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3 leading-snug">{step.title}</h3>
                <p className="text-black/50 dark:text-white/45 text-[12.5px] leading-[1.65] mb-4">{step.desc}</p>
                <div className="space-y-1.5">
                  {step.bullets.map((b, j) => (
                    <div key={j} className="flex gap-1.5 items-start">
                      <span className="text-vare-purple text-[10px] mt-1 flex-shrink-0">·</span>
                      <span className="text-black/45 dark:text-white/40 text-[11.5px] leading-[1.5]">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Big Stat */}
      <section className="py-24 sm:py-28 bg-gradient-to-br from-vare-purple via-purple-700 to-vare-pink relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 50%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white/60 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The threshold that shapes every cart</p>
          <div className="text-7xl sm:text-8xl md:text-9xl font-black text-white leading-none mb-6">$75<span className="text-white/70">+</span></div>
          <h2 className="text-xl sm:text-2xl font-black text-white mb-4">We Built the Cart Around the $75+ Free-Shipping Threshold</h2>
          <p className="text-white/65 text-[15px] leading-[1.75] max-w-xl mx-auto">
            Coffee shoppers can reach the $75+ threshold through bundles, subscriptions, merch add-ons, or extra bags. We treated that message as a real conversion lever and built the cart experience around smarter recommendations, threshold awareness, and natural bundle prompts.
          </p>
        </div>
      </section>

      {/* Project Note */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-vare-purple text-4xl mb-8">&ldquo;&rdquo;</div>
          <p className="text-black/80 dark:text-white/80 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium mb-10">
            This was the kind of Shopify build where the goal was not to make the brand look generic. The photography, tone, and mission already had character. Our job was to make that character easier to buy from: better roast discovery, cleaner product pages, stronger subscriptions, and a wholesale path that captures serious local business leads.
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink flex items-center justify-center text-white text-sm font-bold">VR</div>
            <div className="text-left">
              <p className="text-black dark:text-white font-bold text-sm">Vareweb Project Note</p>
              <p className="text-black/40 dark:text-white/40 text-xs">Shopify development case study</p>
            </div>
          </div>
        </div>
      </section>

      {/* More Case Studies */}
      <section className="py-20 bg-white dark:bg-[#0a0e1a] border-t border-gray-200 dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
            <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.25em]">More Case Studies</span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link href="/portfolio/woocommerce-jackets-collection" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">eCommerce</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">JacketsCollection</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">220+ products across 15+ specialty categories, live on WooCommerce in 8 weeks with a 2.3s load time.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/portfolio/ghl-automation-meridian-roofing" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">GHL Automation</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Meridian Roofing</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">From missed calls to a fully automated lead machine with a 47-second average response time.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-pink to-vare-purple-light text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-pink/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Ready to Build?</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Your Shopify Store Should Look Good,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Load Fast, and Sell Clearly</span>
              </h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Vareweb helps eCommerce brands improve product discovery, mobile shopping, product pages, subscriptions, cart UX, and conversion tracking without making the store feel generic.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Start a Shopify Project
                </Link>
                <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                  View More Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
