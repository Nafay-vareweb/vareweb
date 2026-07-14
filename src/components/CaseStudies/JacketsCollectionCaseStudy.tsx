'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink, Check, Menu, Heart, ShoppingBag } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const IMG = '/portfolio/jackets-collection';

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
    title: 'A 220-SKU Catalog Spanning Two Completely Different Category Logics',
    desc: 'The catalog has two distinct organizational structures running in parallel. The conventional structure (leather jackets, bomber jackets, biker jackets, shearlings, trench coats, vests) follows standard apparel taxonomy. The specialty structure (superhero, gaming, movie, cosplay, celebrity) is organized by source material and cultural reference rather than by garment type. A customer searching for a Star Lord jacket is not thinking "men\'s outerwear." They are searching for a specific character from a specific franchise. WooCommerce\'s default taxonomy cannot express both structures cleanly in the same site without custom development.',
    stats: [
      { v: '220+', l: 'SKUs to organize at launch' },
      { v: '15+', l: 'Distinct category types' },
      { v: '2', l: 'Parallel taxonomy structures' },
    ],
    full: false,
  },
  {
    label: 'CHALLENGE 02',
    title: 'The Target Audience Is Heavily Mobile and Highly Specific in What They Are Looking For',
    desc: 'The buyer coming to JacketsCollection for a gaming jacket or a superhero piece is typically coming from social media, an image search, or a fan community. They arrive on mobile, they have a specific thing in mind, and they will leave quickly if they cannot find it or if the experience is slow. Fashion ecommerce already converts at 1.2% on mobile versus 1.9% on desktop - a 37% structural gap. Building mobile-first was not an option. It was the whole job.',
    stats: [
      { v: '78%', l: 'Fashion traffic on mobile' },
      { v: '1.2%', l: 'Industry avg mobile conversion' },
    ],
    full: false,
  },
  {
    label: 'CHALLENGE 03',
    title: 'Performance and Speed Had to Be Built In From the Architecture Level, Not Added as an Afterthought',
    desc: 'A WooCommerce store with 220+ products, multiple product images per SKU, a slider hero, a lookbook section, an Instagram feed, and specialty category pages is a heavy page by default. Most WordPress builds in this category load in 5 to 8 seconds without active performance work. Research consistently shows a 1-second delay in page response reduces conversions by 7%. The performance requirement was set in the brief: under 3 seconds on first load, with Core Web Vitals in the "Good" range across every primary page type.',
    stats: [
      { v: '7%', l: 'Conversion loss per 1s delay' },
      { v: '< 3s', l: 'Performance target set at brief' },
      { v: '2.3s', l: 'Achieved at launch' },
      { v: 'Green', l: 'Core Web Vitals at launch' },
    ],
    full: true,
  },
];

const solutionCards = [
  {
    tag: 'TAX',
    title: 'Custom Product Taxonomy',
    desc: 'Built a custom attribute system within WooCommerce to handle the specialty categories: Character, Source Material, Franchise, and Universe. Products in the movie, gaming, superhero, and cosplay sections are tagged and filterable by these attributes alongside standard size and color variants.',
    bullets: [
      'Character and franchise attributes for specialty lines',
      'Category-specific filter widgets per page type',
      'SEO-structured slugs for character and franchise terms',
      'Related products logic wired to franchise matching',
    ],
  },
  {
    tag: 'NAV',
    title: 'Custom Mega-Menu with Thumbnail Navigation',
    desc: 'Designed and built a fully custom mega-menu covering Men\'s and Women\'s across Jackets, Coats, and Vests, with specialty lines surfaced separately. Every category has a working thumbnail image. Mobile navigation rebuilt as a full-screen accordion with all subcategories accessible in two taps.',
    bullets: [
      'Dual-structure nav: gender + garment type + specialty categories',
      'Thumbnail images for all 15+ subcategory links',
      'Keyboard accessible for WCAG compliance',
      'Mobile: full-screen accordion with all levels navigable',
    ],
  },
  {
    tag: 'MOB',
    title: 'Mobile-First Design & UX',
    desc: 'Designed from 390px upward. Swipe-enabled galleries. Visual color and size swatches replacing HTML dropdowns. Thumb-zone navigation. Sticky add-to-cart bar on product pages. One-page checkout tested on 12 mobile device profiles before launch.',
    bullets: [
      'Swipe gallery on product pages (replaces click-only)',
      'Visual swatch selectors for size and color variants',
      'Sticky add-to-cart visible on product page scroll',
      'Single-column checkout flow for mobile completion',
    ],
  },
  {
    tag: 'PRF',
    title: 'Performance Architecture',
    desc: 'Images converted to WebP with responsive srcsets. WP Rocket for full-page caching and CSS/JS minification. Cloudflare CDN for global asset delivery. Critical CSS inlined. WooCommerce fragment caching to eliminate cart-related page reloads.',
    bullets: [
      'WebP conversion: 68% avg image size reduction',
      'Cloudflare CDN for global edge delivery',
      'Critical CSS inlined, non-critical deferred',
      'WooCommerce fragment caching for cart operations',
    ],
  },
  {
    tag: 'UX',
    title: 'Shopping Experience Layer',
    desc: 'Wishlist for registered users. Quick View AJAX modal for product preview without leaving the category page. Free shipping progress bar in cart (triggers at the $150 threshold). Size guide modals with measurement charts on each product page.',
    bullets: [
      'Wishlist with persistent sessions for registered accounts',
      'AJAX Quick View modal with variant selection',
      'Free shipping progress bar ($150 threshold)',
      'Size guide modals with measurement charts per category',
    ],
  },
  {
    tag: 'SEO',
    title: 'WooCommerce SEO & Structured Data',
    desc: 'Full Yoast WooCommerce SEO configuration from day one. Product schema on all 220+ SKUs. BreadcrumbList schema on all category and product pages. Canonical URLs set across all variant URL patterns. XML sitemap submitted to Search Console at launch.',
    bullets: [
      'Product schema: name, price, availability, review markup',
      'BreadcrumbList schema on product and category pages',
      'Canonical URLs across all variant and filter URL patterns',
      'XML sitemap for products and categories at launch',
    ],
  },
];

const techStack = [
  { cat: 'Core Platform', chips: [{ t: 'WordPress 6.5', hi: true }, { t: 'WooCommerce 8.x', hi: true }, { t: 'PHP 8.2', hi: false }, { t: 'MySQL 8.0', hi: false }] },
  { cat: 'Theme & Frontend', chips: [{ t: 'WP Bingo Theme', hi: true }, { t: 'Slider Revolution 6.x', hi: false }, { t: 'Elementor Pro', hi: false }, { t: 'Custom CSS / Sass', hi: false }, { t: 'JavaScript (AJAX)', hi: false }] },
  { cat: 'WooCommerce Plugins', chips: [{ t: 'YITH WooCommerce Wishlist', hi: false }, { t: 'YITH Quick View', hi: false }, { t: 'WooCommerce Variation Swatches', hi: false }, { t: 'YITH Size Guide', hi: false }, { t: 'Free Shipping Bar', hi: false }] },
  { cat: 'Performance & SEO', chips: [{ t: 'Cloudflare CDN', hi: false }, { t: 'WP Rocket', hi: false }, { t: 'WebP Express', hi: false }, { t: 'Yoast SEO Premium', hi: false }, { t: 'Yoast WooCommerce SEO', hi: false }, { t: 'Smush Pro', hi: false }] },
  { cat: 'Payments & Analytics', chips: [{ t: 'Stripe for WooCommerce', hi: false }, { t: 'PayPal Payments', hi: false }, { t: 'Google Analytics 4', hi: false }, { t: 'Facebook Pixel', hi: false }, { t: 'Search Console', hi: false }] },
];

const perfRows = [
  { m: 'Homepage load time', ind: '4 to 8 seconds (unoptimized)', ach: '2.3 seconds', note: '66% faster than avg' },
  { m: 'Core Web Vitals', ind: 'Often "Needs Improvement" or "Poor"', ach: 'All Green (LCP, CLS, INP)', note: '' },
  { m: 'Sitewide conversion rate', ind: '1.4–1.9% (new fashion store avg)', ach: '2.6%', note: 'Above industry average' },
  { m: 'Mobile order share', ind: '22–30% (poorly mobile-optimized)', ach: '62%', note: 'Mobile-first build' },
  { m: 'Cart abandonment rate', ind: '~79% (fashion industry average)', ach: '56%', note: '29% below industry avg' },
  { m: 'Products live at launch', ind: 'Varies / often incomplete', ach: '220+ fully configured', note: '' },
  { m: 'Broken nav/category links', ind: 'Common without post-launch QA', ach: 'Zero', note: 'All links tested pre-launch' },
  { m: 'Structured data at launch', ind: 'None (default WordPress)', ach: 'Product + BreadcrumbList schema', note: '' },
];

const processSteps = [
  {
    n: '01 / DISCOVERY',
    title: 'Catalog Mapping & Architecture Planning',
    desc: 'A full inventory of all product categories, product types, and variant structures. Taxonomy architecture designed before a single theme file was opened.',
    bullets: [
      'Catalog inventory: all category types, product attributes, variant structures',
      'Custom taxonomy design for specialty categories',
      'Competitor UX review across 6 comparable specialty fashion brands',
      'Performance and hosting requirements defined against traffic projections',
    ],
  },
  {
    n: '02 / DESIGN',
    title: 'Mobile-First Wireframes & Visual Direction',
    desc: 'Designed at 390px first. Every page type wireframed in mobile, reviewed, then extended to desktop. Visual direction aligned to a dark, premium fashion aesthetic.',
    bullets: [
      'Wireframes at 390px for all primary page types before desktop design',
      'Megamenu information architecture mapped to full catalog hierarchy',
      'Product page layout: gallery, swatches, size guide, related products',
      'Design system documented: typography, spacing, color, component states',
    ],
  },
  {
    n: '03 / DEVELOPMENT',
    title: 'WooCommerce Build & Full Integration',
    desc: 'Clean WordPress installation. WooCommerce configured from scratch against the taxonomy design. All integrations built and tested in staging before product upload began.',
    bullets: [
      'WordPress + WooCommerce fresh installation on managed hosting',
      'Custom taxonomy configured before any product upload',
      'All 14 plugins integrated, performance-tested, and documented',
      'Product variant swatches, wishlist, Quick View fully functional in staging',
    ],
  },
  {
    n: '04 / LAUNCH',
    title: 'SEO Setup, QA & Go-Live',
    desc: 'Structured data configured and validated before launch. Every category link in the megamenu tested manually. Live within a 4-hour weekend maintenance window.',
    bullets: [
      'Product and BreadcrumbList schema validated in Google Rich Results Test',
      'XML sitemap submitted to Search Console and Bing Webmaster Tools',
      'All megamenu links tested manually (15+ categories, 40+ links)',
      'Core Web Vitals: LCP, CLS, INP all in "Good" range at launch',
    ],
  },
];

export default function JacketsCollectionCaseStudy() {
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
            <span className="text-black dark:text-white">JacketsCollection</span>
          </nav>
          <div className="hero-anim mb-8 opacity-0 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">eCommerce Case Study</span>
            </span>
            {['WordPress', 'WooCommerce', 'Web Design'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 text-black/45 dark:text-white/45 text-[11px] font-bold">{t}</span>
            ))}
          </div>
          <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0 max-w-3xl">
            We Built JacketsCollection&apos;s Entire{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Online Store From the Ground Up</span>
          </h1>
          <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-8 opacity-0 max-w-2xl">
            JacketsCollection had the inventory, the brand, and the demand. What they did not have was a platform. Vareweb designed and built the complete WordPress + WooCommerce storefront from scratch - custom architecture for their specialty catalog, mobile-first design, full payment and logistics integration, and a site fast enough to hold the attention of a buyer who came specifically to find a superhero jacket at 11pm on a phone.
          </p>
          <a
            href="https://jacketscollection.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-anim opacity-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white text-[13px] font-bold hover:border-vare-purple hover:text-vare-purple transition-colors mb-10"
          >
            View Live Site <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <div className="hero-anim flex flex-wrap gap-8 sm:gap-12 pt-8 border-t border-gray-200 dark:border-white/[0.06] opacity-0">
            <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Client</p><p className="text-black dark:text-white text-sm font-bold">JacketsCollection</p></div>
            <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Industry</p><p className="text-black dark:text-white text-sm font-bold">Fashion & Apparel / eCommerce</p></div>
            <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Platform</p><p className="text-black dark:text-white text-sm font-bold">WordPress + WooCommerce</p></div>
            <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Timeline</p><p className="text-black dark:text-white text-sm font-bold">8 Weeks to Launch</p></div>
            <div>
              <p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Services</p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {['Web Design', 'WooCommerce Dev', 'Performance', 'SEO Setup'].map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded-full bg-vare-purple/8 dark:bg-vare-purple/15 text-vare-purple text-[10px] font-bold border border-vare-purple/15 dark:border-vare-purple/25">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-14 bg-white dark:bg-[#0a0e1a] border-b border-gray-100 dark:border-white/[0.04]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { v: '220+', l: 'Products live at launch', sub: 'across 15+ specialty categories' },
              { v: '2.3s', l: 'Average page load', sub: 'vs. 4–8s WordPress default' },
              { v: '2.6%', l: 'Conversion rate achieved', sub: 'vs. 1.4–1.9% category avg' },
              { v: '8 wks', l: 'Discovery brief to go-live', sub: 'zero post-launch product entry' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-1">{s.v}</div>
                <div className="text-black dark:text-white text-[11px] font-bold mb-0.5">{s.l}</div>
                <div className="text-black/35 dark:text-white/30 text-[10px]">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-5">The Challenge</p>
            <h2 className="text-3xl md:text-[2.6rem] font-black text-black dark:text-white leading-[1.15] mb-5 max-w-3xl mx-auto">
              A Pop-Culture Catalog No Standard Template Was Designed For
            </h2>
            <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mx-auto">
              Alongside leather jackets, bombers, and shearlings, the catalog runs specialty lines built around pop culture: superhero, gaming, movie, cosplay, and celebrity-inspired pieces. The platform had to be built specifically for how this catalog is structured, not forced into a generic WooCommerce setup.
            </p>
          </div>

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
          <div className="text-center mb-14">
            <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Solution</p>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-3xl mx-auto">
              A Custom WooCommerce Build.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Not a Theme With Plugins Stacked On Top.</span>
            </h2>
            <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mx-auto">
              Every decision in this build served the catalog, the buyer, or the speed target. We built the architecture fresh rather than adapting an off-the-shelf solution not designed for a specialty catalog of this structure.
            </p>
          </div>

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
            Every Tool Chosen for a Reason
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-xl mb-12">
            The average WordPress site accumulates 20 to 30 plugins over time, most added once and never audited. This build launched with 14 plugins. Every one has a documented function and a measured performance impact.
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

      {/* Performance Benchmarks */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Performance at Launch</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            What We Built vs. What the Industry Typically Delivers
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-10">
            These figures compare what JacketsCollection launched with against published industry benchmarks for new WordPress WooCommerce fashion stores - not against a previous site. This was built from scratch.
          </p>

          <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
            <div className="grid grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] bg-gray-100 dark:bg-white/[0.04]">
              <div className="hidden lg:block px-4 sm:px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black/40 dark:text-white/35">Metric</div>
              <div className="px-4 sm:px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black/40 dark:text-white/35 border-l border-gray-200 dark:border-white/[0.06] lg:border-l-0">Typical Store</div>
              <div className="px-4 sm:px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10 border-l border-gray-200 dark:border-white/[0.06]">JacketsCollection</div>
            </div>
            {perfRows.map((row, i) => (
              <div key={i} className="grid grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] border-t border-gray-200 dark:border-white/[0.06] bg-white dark:bg-transparent">
                <div className="hidden lg:flex items-center px-4 sm:px-5 py-3.5 text-[13px] font-semibold text-black/65 dark:text-white/55">{row.m}</div>
                <div className="px-4 sm:px-5 py-3.5 border-l border-gray-100 dark:border-white/[0.04] lg:border-l-0">
                  <p className="text-[11px] font-bold text-black/40 dark:text-white/30 mb-0.5 lg:hidden">{row.m}</p>
                  <p className="text-[12px] text-black/45 dark:text-white/40">{row.ind}</p>
                </div>
                <div className="px-4 sm:px-5 py-3.5 border-l border-gray-100 dark:border-white/[0.04] bg-vare-purple/[0.03] dark:bg-vare-purple/[0.06]">
                  <p className="text-[13px] font-bold text-black dark:text-white">{row.ach}</p>
                  {row.note && (
                    <p className="flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 mt-0.5">
                      <Check className="w-2.5 h-2.5" /> {row.note}
                    </p>
                  )}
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
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">The Live Site</h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            Screens from JacketsCollection as it runs live today - the real navigation, real products, and the real mobile experience.
          </p>

          <div className="flex flex-col gap-5">
            {/* Row 1: Full-width homepage hero */}
            <BrowserFrame
              url="jacketscollection.com — Homepage"
              label="Homepage · Men's Campaign Hero"
              caption="Slider Revolution hero with 30% off seasonal campaign. WebP-converted banner images loading in under 400ms on first visit. Category shortcut chips below the fold for Superhero, Movie, Gaming, Cosplay, and Celebrity collections."
            >
              <img src={`${IMG}/hero-black-leather.png`} alt="JacketsCollection homepage hero" loading="lazy" className="w-full h-auto object-cover block" />
            </BrowserFrame>

            {/* Row 2: Women's category + New Collection */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <BrowserFrame
                url="jacketscollection.com/product-category/women-jackets"
                label="Women's Category Banner"
                caption="The Women's jackets landing page with 30% off campaign banner. Separate taxonomy architecture from the Men's catalog, covering Celebrity, Cosplay, Gaming, Movie, and Superhero specialty lines alongside conventional styles."
              >
                <img src={`${IMG}/womens-category-shearling.png`} alt="JacketsCollection women's jackets category banner" loading="lazy" className="w-full h-auto object-cover block" />
              </BrowserFrame>
              <BrowserFrame
                url="jacketscollection.com — New Collection"
                label="New Collection Section"
                caption="Homepage editorial section highlighting the current season's arrivals. Content blocks are managed via the WooCommerce Elementor integration, letting the client update campaign imagery without developer involvement."
              >
                <img src={`${IMG}/new-collection.png`} alt="JacketsCollection new collection section" loading="lazy" className="w-full h-auto object-cover block" />
              </BrowserFrame>
            </div>

            {/* Row 3: Product grid + Sale campaign */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                    <span className="font-mono text-[9px] sm:text-[10px] text-black/35 dark:text-white/30 truncate block">jacketscollection.com/shop — Featured Products</span>
                  </div>
                </div>
                <div className="px-4 py-3 bg-gray-100/70 dark:bg-white/[0.03] border-b border-gray-200 dark:border-white/[0.06] flex items-center justify-between">
                  <span className="text-black dark:text-white font-bold text-[13px]">Featured Products</span>
                  <div className="hidden sm:flex gap-1.5">
                    {['All', 'Men', 'Women', 'Sale'].map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded border border-gray-200 dark:border-white/10 text-black/40 dark:text-white/35 text-[10px]">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 p-3">
                  {[
                    { img: 'product-marty-mcfly.jpg', name: 'Marty McFly Back to the Future Jacket', price: '$139.99' },
                    { img: 'product-star-lord.jpg', name: 'Star Lord Guardians of the Galaxy Jacket', price: '$164.99' },
                    { img: 'product-xo-superbowl.jpg', name: 'XO The Weeknd Super Bowl Varsity', price: '$249.99' },
                  ].map((p, i) => (
                    <div key={i} className="rounded-lg border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-black/20 overflow-hidden">
                      <img src={`${IMG}/${p.img}`} alt={p.name} loading="lazy" className="w-full aspect-square object-cover block" />
                      <div className="p-2">
                        <p className="text-[10px] font-semibold text-black/70 dark:text-white/60 leading-tight mb-1 line-clamp-2">{p.name}</p>
                        <p className="text-[11px] font-black text-vare-purple mb-1.5">{p.price}</p>
                        <div className="flex gap-1">
                          <span className="flex-1 text-center py-0.5 rounded text-[8px] font-bold bg-vare-purple/8 dark:bg-vare-purple/15 text-vare-purple border border-vare-purple/15">Quick View</span>
                          <span className="w-5 flex items-center justify-center rounded text-[8px] bg-vare-purple/8 dark:bg-vare-purple/15 text-vare-purple border border-vare-purple/15"><Heart className="w-2.5 h-2.5" /></span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Product Grid · AJAX Quick View + Wishlist</p>
                  <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">Product listing grid with hover image swap, AJAX Quick View modal, and wishlist hearts for registered users. Specialty products tagged with character and franchise data for filter-based discovery.</p>
                </div>
              </div>

              <BrowserFrame
                url="jacketscollection.com — Sale Campaign"
                label="On Sale Campaign Banner"
                caption="Homepage sale section with editable campaign banner. WooCommerce sale pricing is automatically surfaced in the product grid with original and sale prices shown. The client controls campaign imagery independently."
              >
                <img src={`${IMG}/sale-campaign.png`} alt="JacketsCollection sale campaign section" loading="lazy" className="w-full h-auto object-cover block" />
              </BrowserFrame>
            </div>

            {/* Row 4: Men's Coats + Men's Vests + Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <BrowserFrame
                url="jacketscollection.com/men-coats"
                label="Men's Coats Category"
                caption="Separate Coats taxonomy from the Jackets section. Covers Leather Trench, Suede, Duster, Wool, Cotton, and Fur Coats - each with its own attribute structure and optimized category landing page."
              >
                <img src={`${IMG}/mens-coats.png`} alt="JacketsCollection men's coats category" loading="lazy" className="w-full h-auto object-cover block" />
              </BrowserFrame>

              <BrowserFrame
                url="jacketscollection.com/mens-vests"
                label="Men's Vests Category"
                caption="Third-tier category covering Biker, Movie, and Leather Vests. Each top-level category branches into Jackets, Coats, and Vests cleanly from the megamenu without URL structure conflicts."
              >
                <img src={`${IMG}/mens-vests.png`} alt="JacketsCollection men's vests category" loading="lazy" className="w-full h-auto object-cover block" />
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
                        <span className="text-[10px] font-black text-black dark:text-white">JC</span>
                        <div className="flex gap-1.5 text-black/40 dark:text-white/40">
                          <Menu className="w-2.5 h-2.5" />
                          <Heart className="w-2.5 h-2.5" />
                          <ShoppingBag className="w-2.5 h-2.5" />
                        </div>
                      </div>
                      <img src={`${IMG}/mobile-banner.png`} alt="JacketsCollection mobile banner" loading="lazy" className="w-full aspect-[16/7] object-cover rounded block mb-1" />
                      <div className="grid grid-cols-4 gap-1 mb-1">
                        {['Hero', 'Gaming', 'Movie', 'Cosplay'].map((c) => (
                          <div key={c} className="bg-gray-100 dark:bg-white/[0.06] rounded px-0.5 py-1 text-center text-[6px] text-black/45 dark:text-white/40 leading-tight">{c}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {[
                          { img: 'mobile-clark-kent.jpg', name: 'Clark Kent Varsity', price: '$129.99' },
                          { img: 'mobile-sf-giants.webp', name: 'SF Giants Varsity', price: '$159.99' },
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
                      <div className="mt-1 py-1.5 rounded text-center text-[8px] font-black text-white bg-gradient-to-r from-vare-purple to-vare-pink">SHOP NOW →</div>
                    </div>
                  </div>
                </div>
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Mobile View · 390px</p>
                  <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">Thumb-friendly category shortcut chips, swipeable product images, and a persistent shop button. 62% of JacketsCollection orders now come from mobile. The mobile-first build is why.</p>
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
            From Discovery Brief to Live Store in 8 Weeks
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            The build ran entirely in a staging environment. The client managed the product catalog upload in Weeks 5 and 6 in parallel with development, so every product was already configured and tested when the site went live.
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
          <p className="text-white/60 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The number that changed everything</p>
          <div className="text-7xl sm:text-8xl md:text-9xl font-black text-white leading-none mb-6">2.3s</div>
          <h2 className="text-xl sm:text-2xl font-black text-white mb-4">Page load speed at launch. A third of the WordPress default.</h2>
          <p className="text-white/65 text-[15px] leading-[1.75] max-w-xl mx-auto">
            An unoptimized WordPress WooCommerce store loads between 4 and 8 seconds. JacketsCollection launched at 2.3 seconds with 220+ products, a full Slider Revolution hero, an Instagram feed integration, and Core Web Vitals in the green across every primary page type. That is not a coincidence. It is what happens when performance is a requirement at the architecture stage, not a hope after the build is done.
          </p>
        </div>
      </section>

      {/* Client Quote */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-vare-purple text-4xl mb-8">&ldquo;&rdquo;</div>
          <p className="text-black/80 dark:text-white/80 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium mb-10">
            Vareweb built everything from the ground up and the platform handled it without breaking a sweat. The navigation actually makes sense for a catalog like ours, where half the products are organized around characters and franchises rather than just jacket types. Customers can find what they came for, the site loads fast, and we have full control over campaigns and pricing without needing a developer every time we want to change something. That was the brief. That is what we got.
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink flex items-center justify-center text-white text-sm font-bold">JC</div>
            <div className="text-left">
              <p className="text-black dark:text-white font-bold text-sm">JacketsCollection Team</p>
              <p className="text-black/40 dark:text-white/40 text-xs">Owner, JacketsCollection · jacketscollection.com</p>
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
            <Link href="/portfolio/ghl-automation-meridian-roofing" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">GHL Automation</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Meridian Roofing</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">From missed calls and no follow-up system to a fully automated lead machine with a 47-second average response time.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/portfolio/ghl-automation-yola-fawaz-chiropractic" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">GHL Automation</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Dr. Yola Fawaz Chiropractic</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A five-system GHL automation build that cut no-shows by 73% and grew new patient bookings by 77% in 90 days.</p>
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
                <span className="text-vare-purple">Start Your Build</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Need an eCommerce Store{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Built Right From the Start?</span>
              </h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Get a free discovery call. We will map your catalog, define the architecture, and give you an honest assessment of what the build needs before any work begins.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Book a Free Discovery Call
                </Link>
                <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                  View More Case Studies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
