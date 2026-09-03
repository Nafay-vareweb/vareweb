'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink, Check, Star, Menu, ShoppingBag } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const IMG = 'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/arz-decor';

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
          <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">{url}</span>
        </div>
      </div>
      {children}
      <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
        <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">{label}</p>
        <p className="text-black dark:text-white text-[12px] leading-[1.6]">{caption}</p>
      </div>
    </div>
  );
}

const challengeCards = [
  {
    label: 'CHALLENGE 01',
    title: 'A Broad Product Mix Needed Clear Retail Architecture',
    desc: 'The store includes tabletop decor, lamps, planters, frames, clocks, trays, key organizers, and wall-focused products. A flat product grid would make the catalog feel scattered, so the build needed structured collections, useful sorting, sale visibility, and price/availability filters that customers could understand quickly.',
    stats: [
      { v: '42', l: 'Catalog items' },
      { v: '2', l: 'Core filters' },
      { v: 'Sale', l: 'Campaign layer' },
    ],
    full: false,
  },
  {
    label: 'CHALLENGE 02',
    title: 'Decor Products Needed Better Product Education',
    desc: 'A customer buying a planter or lamp needs more than a name and price. Each page needed space for materials, measurements, style direction, usage context, and product function. The product page system was planned to make those details consistent without making the backend difficult for the store team to manage.',
    stats: [
      { v: 'Size', l: 'Guidance required' },
      { v: 'Material', l: 'Detail fields' },
      { v: 'Style', l: 'Buying context' },
    ],
    full: false,
  },
  {
    label: 'CHALLENGE 03',
    title: 'The Brand Needed Trust Signals Close to the Buying Journey',
    desc: 'For a relatively new home decor brand, trust is part of conversion. The build needed to show free nationwide delivery, premium quality, trusted support, secure online shopping, customer satisfaction messaging, Shopify checkout, policy links, contact form, newsletter capture, and social channels without making the interface feel crowded. The challenge was placing trust where it helped the buying decision, not burying it only in the footer.',
    stats: [
      { v: 'Free', l: 'Nationwide delivery message' },
      { v: 'Secure', l: 'Checkout path' },
      { v: 'Email', l: 'Retention capture' },
      { v: 'Social', l: 'Facebook + Instagram links' },
    ],
    full: true,
  },
];

const solutionCards = [
  {
    tag: 'CAT',
    title: 'Catalog Architecture',
    desc: 'Built the store around a lean collection structure that keeps browsing simple while still supporting product expansion.',
    bullets: [
      'All Products collection with 42 catalog items',
      'Dedicated New Arrivals collection for fresh drops',
      'Sale collection for campaign-led shopping',
      'Product grid built for quick visual comparison',
    ],
  },
  {
    tag: 'UX',
    title: 'Mobile-First Storefront UX',
    desc: 'Designed the navigation and product browsing flow to work cleanly on mobile, where decor shoppers compare quickly and scroll visually.',
    bullets: [
      'Simple top-level menu structure',
      'Prominent cart and account access',
      'Tap-friendly product cards',
      'Clear empty-cart recovery path',
    ],
  },
  {
    tag: 'PDP',
    title: 'Product Detail System',
    desc: 'Created product pages with consistent education blocks so every item can communicate value, use case, size, material, and style.',
    bullets: [
      'Description section for buyer context',
      'Details section for specs and materials',
      'Variant options for size and color where needed',
      'Related-product area for continued browsing',
    ],
  },
  {
    tag: 'TRS',
    title: 'Trust & Policy Layer',
    desc: 'Added trust language throughout the journey so customers understand delivery, support, policies, and store credibility.',
    bullets: [
      'Free Delivery Nationwide announcement',
      'Premium Quality and Trusted Support cards',
      'Privacy, refund, shipping, and terms links',
      'Contact form for direct customer queries',
    ],
  },
  {
    tag: 'MER',
    title: 'Visual Merchandising',
    desc: 'Used campaign banners, bestseller highlights, product photography, and collection sections to make the store feel more curated.',
    bullets: [
      'Homepage hero for seasonal arrivals',
      'Featured product sections',
      'Bestseller feature block',
      'Sale labels and crossed pricing where relevant',
    ],
  },
  {
    tag: 'CRM',
    title: 'Email Capture & Retention',
    desc: 'Included a newsletter capture layer so ARZ Decor can promote offers, early access, new products, and restocks.',
    bullets: [
      'Email list form in footer',
      'Offer and early-access messaging',
      'Foundation for product launch campaigns',
      'Easy path to future automation setup',
    ],
  },
];

const techStack = [
  { cat: 'Core Platform', chips: [{ t: 'Shopify', hi: true }, { t: 'Online Store 2.0', hi: true }, { t: 'Shopify Checkout', hi: false }, { t: 'Shopify Product Admin', hi: false }] },
  { cat: 'Theme & Frontend', chips: [{ t: 'Liquid Templates', hi: true }, { t: 'HTML', hi: false }, { t: 'CSS', hi: false }, { t: 'JavaScript', hi: false }, { t: 'Responsive Sections', hi: false }] },
  { cat: 'Commerce Features', chips: [{ t: 'Collection Filters', hi: false }, { t: 'Product Variants', hi: false }, { t: 'Sale Pricing', hi: false }, { t: 'Cart Drawer', hi: false }, { t: 'Customer Accounts', hi: false }] },
  { cat: 'Conversion Layer', chips: [{ t: 'Trust Cards', hi: false }, { t: 'Newsletter Capture', hi: false }, { t: 'Contact Form', hi: false }, { t: 'Policy Pages', hi: false }, { t: 'Social Links', hi: false }] },
];

const outcomeRows = [
  { area: 'Catalog structure', before: 'Products shown without clear buying hierarchy.', after: '42 products organized with collection, availability, price, and sort logic.' },
  { area: 'Launch merchandising', before: 'New products mixed into one generic catalog.', after: 'Dedicated New Arrivals collection with 7 products and campaign-ready placement.' },
  { area: 'Sale visibility', before: 'Discounts hidden or inconsistent across products.', after: 'Sale collection, sale badges, and crossed-price display where applicable.' },
  { area: 'Product content', before: 'Only name, price, and image.', after: 'Description and detail sections covering size, style, material, function, and use case.' },
  { area: 'Trust layer', before: 'Policies and support unclear.', after: 'Free delivery, premium quality, trusted support, policies, contact form, and social links.' },
  { area: 'Retention', before: 'One-time product browsing only.', after: 'Newsletter foundation for new drops, deals, restocks, and product launches.' },
];

const processSteps = [
  {
    n: '01 / DISCOVERY',
    title: 'Catalog Mapping',
    desc: 'Grouped products by buying behavior instead of only by product type, so customers could browse by newness, sale status, price, and visual interest.',
    bullets: [
      'Product range reviewed',
      'Collection structure planned',
      'Price and availability filters mapped',
      'Trust messages identified',
    ],
  },
  {
    n: '02 / DESIGN',
    title: 'Premium Storefront Direction',
    desc: 'Built the visual direction around warm interiors, gold accents, product clarity, and a simple shopping structure that does not overwhelm the catalog.',
    bullets: [
      'Homepage hierarchy',
      'Collection card design',
      'Product media presentation',
      'Mobile layout planning',
    ],
  },
  {
    n: '03 / DEVELOPMENT',
    title: 'Shopify Configuration',
    desc: 'Configured Shopify collections, product templates, variants, cart behavior, product sorting, policy pages, contact form, and newsletter capture.',
    bullets: [
      'Theme customization',
      'Product data setup',
      'Sale and new-arrival logic',
      'Checkout-ready store structure',
    ],
  },
  {
    n: '04 / LAUNCH',
    title: 'QA & Handover',
    desc: 'Reviewed mobile browsing, cart flow, product detail consistency, footer policies, contact path, and basic store management workflows before handover.',
    bullets: [
      'Mobile QA',
      'Product page review',
      'Cart and checkout check',
      'Admin handover notes',
    ],
  },
];

export default function ArzDecorCaseStudy() {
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
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="hero-anim flex items-center gap-2 text-[12px] text-black dark:text-white mb-4 opacity-0 flex-wrap">
            <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
            <span>eCommerce</span><span>/</span>
            <span className="text-black dark:text-white">ARZ Decor</span>
          </nav>
          <div className="hero-anim mb-8 opacity-0 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Case Study</span>
            </span>
            {['Shopify', 'Home Decor', 'eCommerce Development', 'CRO'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 text-black dark:text-white text-[11px] font-bold">{t}</span>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-14 items-start">
            <div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0">
                We Built ARZ Decor&apos;s Shopify Store for{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Premium Home Decor</span>
              </h1>
              <p className="hero-anim text-black dark:text-white text-[16px] leading-[1.75] mb-8 opacity-0">
                ARZ Decor needed more than a product gallery. The brand required a clean commerce system for tabletop accents, wall decor, planters, lamps, frames, and gifting-style products - built with clear product discovery, mobile shopping, secure checkout, trust messaging, and a structure the team could manage without developer dependency.
              </p>
              <div className="hero-anim opacity-0 flex flex-wrap items-center gap-4 mb-10">
                <a
                  href="https://arzdecor.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white text-[13px] font-bold hover:border-vare-purple hover:text-vare-purple transition-colors"
                >
                  View Live Store <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink text-white text-[13px] font-bold hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all"
                >
                  Shopify Development
                </Link>
              </div>

              <div className="hero-anim opacity-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
                {[
                  { l: 'Client', v: 'ARZ Decor' },
                  { l: 'Industry', v: 'Home Decor & Lifestyle Retail' },
                  { l: 'Platform', v: 'Shopify' },
                  { l: 'Services', v: 'Store Design, Shopify Dev, Product Setup, CRO' },
                  { l: 'Market', v: 'Pakistan Nationwide Delivery' },
                ].map((f, i) => (
                  <div key={i} className="p-4 lg:border-r border-gray-200 dark:border-white/10 last:border-r-0 border-t lg:border-t-0 first:border-t-0">
                    <p className="text-[9px] font-bold text-black dark:text-white uppercase tracking-widest mb-1.5">{f.l}</p>
                    <p className="text-black dark:text-white text-[13px] font-bold leading-snug">{f.v}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-anim opacity-0">
              <div className="relative rounded-3xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                <img src={`${IMG}/hero-banner.webp`} alt="ARZ Decor new arrivals homepage banner" loading="eager" className="w-full h-auto object-cover" />
                <div className="p-4">
                  <div className="w-full rounded-xl bg-white dark:bg-black/30 border border-gray-200 dark:border-white/[0.08] p-4">
                    <p className="text-[9px] font-bold text-vare-purple uppercase tracking-widest mb-1">Store Type</p>
                    <p className="text-black dark:text-white text-[13px] font-bold">Premium Home Decor Commerce</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-anim opacity-0 mt-8 grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
            {[
              { v: '42', d: 'Products organized into a searchable Shopify catalog', sub: 'With availability and price filtering' },
              { v: '7', d: 'New-arrival products separated into a dedicated collection', sub: 'Built for fresh drops and campaign merchandising' },
              { v: 'Rs0–5k', d: 'Price-filter range configured across the catalog', sub: 'Useful for budget-led decor shopping' },
              { v: '5', d: 'Core commerce paths: home, products, arrivals, sale, contact', sub: 'Simple navigation for fast mobile decisions' },
            ].map((m, i) => (
              <div key={i} className="p-5 sm:p-6 lg:border-r border-gray-200 dark:border-white/10 last:border-r-0">
                <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-2">{m.v}</div>
                <p className="text-black dark:text-white text-[12px] font-semibold leading-snug mb-1">{m.d}</p>
                <p className="text-black dark:text-white text-[10px]">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Challenge</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            Turning a Growing Decor Catalog Into a Store That Felt Premium, Simple, and Easy to Buy From
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-12">
            Home decor shopping is visual, but the buying decision is practical. Customers want to see the product clearly, understand the size, know whether it suits their space, compare prices, trust the seller, and check out without friction. ARZ Decor&apos;s Shopify build had to balance a premium visual look with a straightforward purchase path.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {challengeCards.map((card, i) => (
              <div key={i} className={`rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col ${card.full ? 'lg:col-span-2' : ''}`}>
                <div className="h-[3px] w-full bg-gradient-to-r from-vare-purple to-vare-pink flex-shrink-0" />
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-vare-purple mb-4">{card.label}</p>
                  <h3 className="text-black dark:text-white font-bold text-[16px] leading-[1.45] mb-4">{card.title}</h3>
                  <p className="text-black dark:text-white text-[13px] leading-[1.72] mb-5 flex-1">{card.desc}</p>
                  <div className="flex flex-wrap gap-6 sm:gap-8 pt-4 border-t border-gray-200 dark:border-white/[0.06]">
                    {card.stats.map((s, j) => (
                      <div key={j}>
                        <div className="text-black dark:text-white text-lg font-black">{s.v}</div>
                        <div className="text-black dark:text-white text-[10px] mt-0.5">{s.l}</div>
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
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Solution</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            A Clean Shopify Store Built Around Product Discovery, Trust, and Everyday Buying Behavior
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-12">
            Vareweb approached the project as a complete Shopify commerce build: visual merchandising first, product structure second, conversion details third. The result is a store that gives ARZ Decor the flexibility to launch new products, run sale campaigns, collect subscribers, and guide shoppers from first impression to checkout.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {solutionCards.map((card, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 flex flex-col">
                <div className="w-9 h-9 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center font-mono text-[10px] font-black text-vare-purple mb-5">{card.tag}</div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">{card.title}</h3>
                <p className="text-black dark:text-white text-[13px] leading-[1.7] mb-5">{card.desc}</p>
                <div className="space-y-2 flex-1">
                  {card.bullets.map((b, j) => (
                    <div key={j} className="flex gap-2 items-start">
                      <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                      <span className="text-black dark:text-white text-[12px] leading-[1.5]">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Tech Stack</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            Shopify First. Lightweight, Manageable, and Ready to Scale.
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-xl mb-12">
            The goal was not to overload the store with unnecessary apps. The build focused on Shopify&apos;s native strengths: secure checkout, product management, collection sorting, storefront filters, product media, contact forms, policy pages, and a backend that the business can update as the catalog grows.
          </p>

          <div className="space-y-6">
            {techStack.map((row, i) => (
              <div key={i}>
                <p className="font-mono text-[11px] text-black dark:text-white uppercase tracking-[0.12em] mb-2.5">{row.cat}</p>
                <div className="flex flex-wrap gap-2">
                  {row.chips.map((chip, j) => (
                    <span
                      key={j}
                      className={`px-3 py-1.5 rounded-lg border text-[12px] font-semibold ${
                        chip.hi
                          ? 'border-vare-purple/25 dark:border-vare-purple/35 text-vare-purple bg-vare-purple/8 dark:bg-vare-purple/12'
                          : 'border-gray-200 dark:border-white/10 text-black dark:text-white bg-gray-50 dark:bg-white/[0.03]'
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
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Build Outcomes</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            What Changed After the Shopify Build
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-10">
            The strongest improvements were structural: ARZ Decor moved from brand/product presentation into an actual eCommerce system with categorized products, filters, cart behavior, contact capture, trust messaging, and content blocks that support product launches.
          </p>

          <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
            <div className="hidden lg:grid grid-cols-[1fr_1.6fr_1.6fr] bg-gray-100 dark:bg-white/[0.04]">
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black dark:text-white">Area</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black dark:text-white border-l border-gray-200 dark:border-white/[0.06]">Typical Small Decor Store Problem</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10 border-l border-gray-200 dark:border-white/[0.06]">Vareweb Shopify Build</div>
            </div>
            {outcomeRows.map((row, i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr_1.6fr] border-t border-gray-200 dark:border-white/[0.06] bg-white dark:bg-transparent">
                <div className="px-5 py-4 lg:py-3.5 flex items-center">
                  <span className="text-vare-purple font-bold text-[13px]">{row.area}</span>
                </div>
                <div className="px-5 py-3 lg:py-3.5 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/[0.04]">
                  <p className="text-[11px] font-bold text-black dark:text-white mb-1 lg:hidden">Typical Small Decor Store Problem</p>
                  <p className="text-[12.5px] text-black dark:text-white leading-[1.6]">{row.before}</p>
                </div>
                <div className="px-5 py-3 lg:py-3.5 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/[0.04] bg-vare-purple/[0.03] dark:bg-vare-purple/[0.06]">
                  <p className="text-[11px] font-bold text-vare-purple mb-1 lg:hidden">Vareweb Shopify Build</p>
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
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Project Showcase</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">The Store Experience</h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-12">
            The presentation below focuses on the live shopping experience: premium campaign visuals, structured product discovery, clear product education, and mobile-first browsing for decor customers.
          </p>

          <div className="flex flex-col gap-5">
            {/* Row 1: Full-width homepage campaign */}
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
              <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                  <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">arzdecor.com — Homepage Campaign</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 p-6 sm:p-10">
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-vare-purple/10 dark:bg-vare-purple/15 border border-vare-purple/20 text-vare-purple text-[10px] font-bold uppercase tracking-widest mb-4">Premium Home Decor</span>
                  <h3 className="text-black dark:text-white text-2xl sm:text-3xl font-black leading-tight mb-3">New arrivals with a refined catalog path.</h3>
                  <p className="text-black dark:text-white text-[13px] leading-[1.7] mb-5">
                    The homepage frames the store around curated decor, free nationwide delivery, product discovery, and quick access to active collections.
                  </p>
                  <span className="inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink text-white text-[12px] font-bold">Shop the Collection</span>
                </div>
                <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-white/[0.08]">
                  <img src={`${IMG}/hero-banner.webp`} alt="ARZ Decor new arrivals campaign banner" loading="lazy" className="w-full h-auto object-cover" />
                </div>
              </div>
              <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Homepage · Visual Merchandising</p>
                <p className="text-black dark:text-white text-[12px] leading-[1.6]">Built around a premium decor feel, collection-led shopping, free delivery messaging, and a simpler path into products, new arrivals, sale items, and contact.</p>
              </div>
            </div>

            {/* Row 2: Collection + PDP */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                    <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">arzdecor.com/collections/all</span>
                  </div>
                </div>
                <div className="px-4 py-3 bg-gray-100/70 dark:bg-white/[0.03] border-b border-gray-200 dark:border-white/[0.06] flex items-center justify-between">
                  <span className="text-black dark:text-white font-bold text-[13px]">Products · 42 Items</span>
                  <div className="flex gap-1.5">
                    {['In stock', 'Sale', 'Price'].map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded-md border border-gray-200 dark:border-white/10 text-black dark:text-white text-[8px] font-semibold">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 p-3">
                  {[
                    { img: 'product-dice-plant.png', name: 'Black Dice Plant', price: 'Rs.750.00' },
                    { img: 'product-led-lamp.webp', name: 'Cordless LED Table Lamp', price: 'Rs.2,750.00' },
                    { img: 'product-wire-planter.jpg', name: 'Gold Wire Sphere Planters', price: 'Rs.2,450.00' },
                  ].map((p, i) => (
                    <div key={i} className="rounded-lg border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-black/20 overflow-hidden">
                      <img src={`${IMG}/${p.img}`} alt={p.name} loading="lazy" className="w-full aspect-square object-contain p-1.5 block" />
                      <div className="p-2">
                        <p className="text-[9px] font-semibold text-black dark:text-white leading-tight mb-1 line-clamp-2">{p.name}</p>
                        <p className="text-[10px] font-black text-vare-purple mb-1.5">{p.price}</p>
                        <div className="flex gap-1">
                          {['View', 'Cart'].map((a) => (
                            <span key={a} className="flex-1 text-center py-0.5 rounded text-[7.5px] font-bold bg-vare-purple/8 dark:bg-vare-purple/15 text-vare-purple border border-vare-purple/15">{a}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Collection UX · Browse + Filter</p>
                  <p className="text-black dark:text-white text-[12px] leading-[1.6]">The all-products collection uses availability filtering, price filtering, sorting, and a clean product grid so shoppers can compare visually without opening every product page.</p>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                    <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">Product Detail — Cordless LED Lamp</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 p-4">
                  <div className="rounded-xl bg-white dark:bg-black/20 border border-gray-200 dark:border-white/[0.06] flex items-center justify-center p-3">
                    <img src={`${IMG}/product-led-lamp.webp`} alt="Cordless LED Table Lamp product photo" loading="lazy" className="w-full h-auto object-contain" />
                  </div>
                  <div>
                    <div className="flex gap-0.5 mb-1.5 text-vare-pink">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                    <h4 className="text-black dark:text-white font-bold text-[13px] leading-snug mb-1.5">Cordless LED Table Lamp</h4>
                    <p className="text-vare-purple font-black text-[15px] mb-2">Rs.2,750.00</p>
                    <p className="text-black dark:text-white text-[10.5px] leading-[1.6] mb-3">Minimalist rechargeable lighting with color temperature options, built to support a higher-trust buying decision through material, feature, and size details.</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {['Rechargeable', '3 Light Modes', 'Modern Style', 'Variant Ready'].map((b) => (
                        <span key={b} className="px-2 py-0.5 rounded-full border border-gray-200 dark:border-white/10 text-black dark:text-white text-[8.5px] font-bold">{b}</span>
                      ))}
                    </div>
                    <span className="inline-block w-full text-center py-2 rounded-lg bg-gradient-to-r from-vare-purple to-vare-pink text-white text-[10px] font-bold">Add to Cart</span>
                  </div>
                </div>
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Product Page · Detail System</p>
                  <p className="text-black dark:text-white text-[12px] leading-[1.6]">Product pages are structured to answer practical buying questions: size, material, feature set, style fit, usage context, and available variants.</p>
                </div>
              </div>
            </div>

            {/* Row 3: Category storytelling + Mobile + Trust */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                    <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">arzdecor.com/collections/3d-hex-tiles</span>
                  </div>
                </div>
                <img src={`${IMG}/category-hex-tiles.png`} alt="3D hex wall tiles styled in a living room" loading="lazy" className="w-full aspect-square object-cover block" />
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Category Storytelling</p>
                  <p className="text-black dark:text-white text-[12px] leading-[1.6]">Visual-first category imagery helps shoppers understand how decor products look in real spaces, which is essential for wall and accent decor.</p>
                </div>
              </div>

              {/* Mobile mockup */}
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                    <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">Mobile · 390px · ARZ Decor</span>
                  </div>
                </div>
                <div className="flex justify-center py-5 bg-gray-100 dark:bg-black/20">
                  <div className="w-[168px] rounded-[20px] border-[3px] border-gray-300 dark:border-white/15 bg-white dark:bg-[#0d1225] overflow-hidden shadow-lg">
                    <div className="h-3.5 flex items-center justify-center bg-gray-100 dark:bg-white/[0.04]">
                      <div className="w-9 h-1 rounded-full bg-gray-300 dark:bg-white/15" />
                    </div>
                    <div className="p-1.5">
                      <div className="flex items-center justify-between px-0.5 py-1 mb-1">
                        <span className="text-[10px] font-black text-black dark:text-white">ARZ</span>
                        <div className="flex gap-1.5 text-black dark:text-white">
                          <Menu className="w-2.5 h-2.5" />
                          <ShoppingBag className="w-2.5 h-2.5" />
                        </div>
                      </div>
                      <div className="bg-gray-100 dark:bg-white/[0.06] rounded aspect-[16/9] mb-1 overflow-hidden">
                        <img src={`${IMG}/hero-banner.webp`} alt="ARZ Decor mobile arrivals banner" loading="lazy" className="w-full h-full object-cover" />
                      </div>
                      <div className="grid grid-cols-3 gap-1 mb-1">
                        {['Products', 'Arrivals', 'Sale'].map((c) => (
                          <div key={c} className="bg-gray-100 dark:bg-white/[0.06] rounded px-0.5 py-1 text-center text-[6px] text-black dark:text-white leading-tight">{c}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {[
                          { img: 'product-led-lamp.webp', name: 'LED Lamp', price: 'Rs.2,750' },
                          { img: 'product-dice-plant.png', name: 'Dice Plant', price: 'Rs.750' },
                        ].map((p, i) => (
                          <div key={i} className="bg-gray-100 dark:bg-white/[0.06] rounded overflow-hidden">
                            <img src={`${IMG}/${p.img}`} alt={p.name} loading="lazy" className="w-full aspect-square object-contain p-1 block" />
                            <div className="p-1">
                              <p className="text-[6px] text-black dark:text-white leading-tight">{p.name}</p>
                              <p className="text-[7px] font-bold text-vare-purple">{p.price}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-1 py-1.5 rounded text-center text-[8px] font-black text-white bg-gradient-to-r from-vare-purple to-vare-pink">SHOP NOW →</div>
                    </div>
                  </div>
                </div>
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Mobile Commerce</p>
                  <p className="text-black dark:text-white text-[12px] leading-[1.6]">Compact navigation, visual product cards, and quick shopping paths keep the experience practical on smaller screens.</p>
                </div>
              </div>

              {/* Trust layer */}
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                    <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">Trust Layer — Footer + Policies</span>
                  </div>
                </div>
                <div className="p-4 space-y-3 flex-1">
                  {[
                    { t: 'Premium Quality', d: 'Product confidence before checkout.' },
                    { t: 'Trusted Support', d: 'Clear contact route for customer queries.' },
                    { t: 'Nationwide Delivery', d: 'Delivery message shown across the journey.' },
                  ].map((c) => (
                    <div key={c.t} className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-black/20 p-3">
                      <p className="text-black dark:text-white font-bold text-[12px] mb-1">{c.t}</p>
                      <p className="text-black dark:text-white text-[10.5px] leading-[1.5]">{c.d}</p>
                    </div>
                  ))}
                </div>
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Trust · Support · Retention</p>
                  <p className="text-black dark:text-white text-[12px] leading-[1.6]">Policy pages, customer contact, social links, newsletter capture, and delivery messaging were used to make the store feel credible and easier to buy from.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Process</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            From Product Architecture to Live Shopify Store
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-12">
            The build was handled in four practical phases: understanding the product mix, designing the visual shopping path, configuring Shopify commerce, and launching with the core trust and retention systems in place.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6">
                <p className="font-mono text-[10px] font-bold text-vare-purple tracking-[0.1em] mb-4">{step.n}</p>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3 leading-snug">{step.title}</h3>
                <p className="text-black dark:text-white text-[12.5px] leading-[1.65] mb-4">{step.desc}</p>
                <div className="space-y-1.5">
                  {step.bullets.map((b, j) => (
                    <div key={j} className="flex gap-1.5 items-start">
                      <span className="text-vare-purple text-[10px] mt-1 flex-shrink-0">·</span>
                      <span className="text-black dark:text-white text-[11.5px] leading-[1.5]">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Big Stat + Testimonial */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-vare-purple via-purple-700 to-vare-pink relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 50%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-7xl sm:text-8xl md:text-9xl font-black text-white leading-none mb-6">42<span className="text-white/70">+</span></div>
          <h2 className="text-xl sm:text-2xl font-black text-white mb-4">Products moved into a cleaner Shopify commerce structure.</h2>
          <p className="text-white/65 text-[15px] leading-[1.75] max-w-xl mx-auto mb-12">
            For ARZ Decor, the win was not adding more pages for the sake of it. It was turning a growing product range into a store where customers could browse, compare, trust, and buy with less friction.
          </p>

          <div className="rounded-3xl bg-white/10 backdrop-blur-sm border border-white/15 p-8 sm:p-10 text-left max-w-2xl mx-auto">
            <span className="text-white/40 text-4xl font-serif leading-none">&ldquo;</span>
            <p className="text-white text-[15px] sm:text-base leading-[1.8] mb-6 -mt-2">
              A home decor store has to feel curated, but it also has to work like retail. We built ARZ Decor&apos;s Shopify experience around that balance: polished visuals, simple navigation, clear product details, and enough trust signals to make the buying decision easier.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white text-sm font-bold">VW</div>
              <div>
                <p className="text-white font-bold text-sm">Vareweb Shopify Team</p>
                <p className="text-white/60 text-xs">Development, UX & eCommerce Strategy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Case Studies */}
      <section className="py-20 bg-white dark:bg-[#0a0e1a] border-t border-gray-200 dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
            <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.25em]">More eCommerce Work</span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-black dark:text-white text-center mb-10">More Shopify and eCommerce Case Studies</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link href="/portfolio/shopify-frost-buttercream" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">Shopify Development</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Frost Buttercream</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">An elegant Shopify build for a gourmet frosting brand, focused on product storytelling, recipe content, reviews, and retail trust.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/portfolio/woocommerce-jackets-collection" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">WooCommerce Development</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">JacketsCollection</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">A custom WooCommerce build for a specialty fashion catalog with advanced category structure, product pages, and performance planning.</p>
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
                Need a Shopify Store That{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Looks Premium and Sells Clearly?</span>
              </h2>
              <p className="text-black dark:text-white max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Vareweb builds Shopify stores around real buying behavior: product discovery, mobile UX, product content, trust, checkout, retention, and long-term catalog growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Start Your Shopify Project
                </Link>
                <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                  View Portfolio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
