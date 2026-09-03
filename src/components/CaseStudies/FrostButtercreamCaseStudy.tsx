'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink, Check, Star, Menu, Heart, ShoppingBag } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const IMG = 'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/frost-buttercream';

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
    title: 'A Product That Needed Education Before Conversion',
    desc: 'Most shoppers understand cake, cookies, and frosting. Fewer immediately understand why a premium Italian meringue buttercream container belongs in their freezer, how to prepare it, or why it tastes different from shelf-stable grocery frosting. The store needed a buying path that explained the product in plain language before asking for the add-to-cart action.',
    stats: [
      { v: '3', l: 'Steps to teach: defrost, whip, frost' },
      { v: '9', l: 'Simple ingredient story' },
    ],
    full: false,
  },
  {
    label: 'CHALLENGE 02',
    title: 'Trust Had to Do Heavy Lifting on the Product Page',
    desc: 'Food eCommerce needs proof. Shoppers want to know what it tastes like, how it ships, what ingredients are inside, how to store it, and whether other customers actually liked it. The product detail page had to combine product photography, ingredient clarity, usage guidance, reviews, and reassurance in one clean conversion flow.',
    stats: [
      { v: '5.0', l: 'Visible review rating' },
      { v: '10', l: 'Reviews supporting PDP trust' },
      { v: '100%', l: 'Would recommend' },
    ],
    full: false,
  },
  {
    label: 'CHALLENGE 03',
    title: 'The Brand Needed to Work Across DTC, Recipes, Local Stores, and Merch',
    desc: 'The storefront could not behave like a single-product landing page only. Frost Buttercream needed a Shopify structure that could sell the hero product, support a small merch catalog, publish recipe ideas, collect email subscribers, answer preparation questions, and help customers find local stockists. The work was to turn those pieces into one coherent eCommerce system instead of isolated pages.',
    stats: [
      { v: 'DTC', l: 'Direct purchase path' },
      { v: 'FAQ', l: 'Storage and whipping guidance' },
      { v: 'Recipes', l: 'Content-led product usage' },
      { v: 'Locator', l: 'Retail discovery support' },
    ],
    full: true,
  },
];

const solutionCards = [
  {
    tag: 'PDP',
    title: 'Conversion-Focused Product Page',
    desc: 'Built the hero product page around product photography, clean ingredient messaging, preparation guidance, rating proof, reviews, and a direct buying experience.',
    bullets: [
      'Five-image gallery for product confidence',
      'Review rating and recommendation score visible',
      'Ingredient and allergen detail kept close to intent',
      'Usage content connected to the product story',
    ],
  },
  {
    tag: 'SEO',
    title: 'Education-First Homepage Flow',
    desc: 'Homepage sections were organized to explain the product fast: what it is, what makes it clean, how it works, and why it is easier than traditional frosting prep.',
    bullets: [
      'Clear "gourmet frosting shortcut" positioning',
      'Three-step preparation journey',
      'Ingredient badges and proof blocks',
      'Product CTA placed after education',
    ],
  },
  {
    tag: 'REV',
    title: 'Review & Trust Layer',
    desc: 'Integrated product proof directly into the buying path so a shopper does not have to leave the page to understand taste, ease of use, and customer response.',
    bullets: [
      '5.0 rating displayed on PDP',
      'Review summary with recommendation score',
      'Customer language supports product clarity',
      'Proof placed near product detail and CTA zones',
    ],
  },
  {
    tag: 'REC',
    title: 'Recipe Content Engine',
    desc: 'Recipes were set up as a content layer that shows real use cases and turns "what can I do with this?" into practical inspiration for cakes, cookies, cereal treats, and seasonal desserts.',
    bullets: [
      'Recipe blog structure inside Shopify',
      'Product usage ideas beyond cake frosting',
      'Internal paths back to the product',
      'Content foundation for SEO and email campaigns',
    ],
  },
  {
    tag: 'LOC',
    title: 'Store Locator Integration',
    desc: 'Added a retail discovery path through a stockist locator so shoppers who prefer local buying can still move forward instead of leaving the brand experience.',
    bullets: [
      'Dedicated locations page',
      'Stockist-powered locator embed',
      'Retail path separated from DTC checkout',
      'Better support for wholesale/store expansion',
    ],
  },
  {
    tag: 'CPM',
    title: 'Email Capture & Retention Setup',
    desc: 'Placed newsletter capture around the brand\'s "sweet to meet you" tone, giving Frost a retention channel for launches, recipes, events, and store updates.',
    bullets: [
      'Email signup block in key templates',
      'Friendly copy aligned with brand voice',
      'Useful for recipes and early access',
      'Supports repeat purchase communication',
    ],
  },
];

const techStack = [
  { cat: 'Core Platform', chips: [{ t: 'Shopify', hi: true }, { t: 'Shopify Online Store', hi: true }, { t: 'Shopify Checkout', hi: false }, { t: 'Product Collections', hi: false }] },
  { cat: 'Theme & Frontend', chips: [{ t: 'Custom Theme Styling', hi: true }, { t: 'Liquid Sections', hi: false }, { t: 'Responsive CSS', hi: false }, { t: 'Mobile Navigation', hi: false }, { t: 'Product Gallery Layout', hi: false }] },
  { cat: 'Commerce Features', chips: [{ t: 'Product Detail Page', hi: false }, { t: 'Cart Drawer', hi: false }, { t: 'Customer Login', hi: false }, { t: 'Shipping Messaging', hi: false }, { t: 'Merch Collection', hi: false }] },
  { cat: 'Trust & Content', chips: [{ t: 'Okendo Reviews', hi: false }, { t: 'FAQ Page', hi: false }, { t: 'Recipe Blog', hi: false }, { t: 'Stockist Store Locator', hi: false }, { t: 'Newsletter Capture', hi: false }] },
];

const outcomeRows = [
  { area: 'Homepage Positioning', before: 'Product is introduced visually, but not explained clearly.', after: 'Clear "gourmet frosting shortcut" message with real-butter and egg-white proof.' },
  { area: 'Product Education', before: 'Food products often rely on packaging alone.', after: 'Three-step usage flow: soften, whip, frost.' },
  { area: 'Product Trust', before: 'Reviews appear too late or not at all.', after: '5.0 rating, 10 reviews, and 100% recommendation score shown on PDP.' },
  { area: 'Content Commerce', before: 'Blog content is disconnected from product sales.', after: 'Recipe hub built to show use cases and support repeat product discovery.' },
  { area: 'Retail Discovery', before: 'Online shoppers cannot find nearby stockists.', after: 'Locations page uses a stockist store locator path.' },
  { area: 'Retention', before: 'Visitors leave after browsing once.', after: 'Newsletter capture supports early access, recipes, stories, and events.' },
];

const processSteps = [
  {
    n: '01 / DISCOVERY',
    title: 'Product & Buyer Mapping',
    desc: 'Defined the shopper questions that had to be answered before conversion: taste, ingredients, storage, usage, preparation, shipping, and local availability.',
    bullets: [
      'Hero product positioning reviewed',
      'Food trust questions mapped',
      'Recipe and FAQ content grouped',
      'Retail locator path identified',
    ],
  },
  {
    n: '02 / DESIGN',
    title: 'Soft, Premium Visual Direction',
    desc: 'The design approach used the brand\'s blue, pink, cream, and celebration cues while keeping the layout clean enough for fast product understanding.',
    bullets: [
      'Elegant DTC food layout',
      'Product-first hero blocks',
      'Ingredient and benefit modules',
      'Mobile-first spacing and CTA logic',
    ],
  },
  {
    n: '03 / DEVELOPMENT',
    title: 'Shopify Theme Build',
    desc: 'Built the key Shopify templates for homepage, product page, collection page, content pages, contact, recipe blog, FAQ, and retail locator.',
    bullets: [
      'Liquid section setup',
      'Product page content blocks',
      'Cart and checkout path support',
      'Newsletter and contact flows',
    ],
  },
  {
    n: '04 / LAUNCH',
    title: 'QA, Content & Trust Checks',
    desc: 'Final QA focused on product images, mobile layout, review display, price visibility, footer policies, forms, recipe links, and locator access.',
    bullets: [
      'Mobile and desktop checks',
      'Product and collection QA',
      'Review widget display verified',
      'Content navigation tested',
    ],
  },
];

export default function FrostButtercreamCaseStudy() {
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
            <span className="text-black dark:text-white">Frost Buttercream</span>
          </nav>
          <div className="hero-anim mb-8 opacity-0 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Case Study</span>
            </span>
            {['Shopify', 'eCommerce Development', 'Food Brand', 'CRO'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 text-black dark:text-white text-[11px] font-bold">{t}</span>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-14 items-start">
            <div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0">
                We Built a{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Sweeter Shopify Store</span>
                {' '}for Frost Buttercream
              </h1>
              <p className="hero-anim text-black dark:text-white text-[16px] leading-[1.75] mb-8 opacity-0">
                Frost Buttercream needed more than a pretty storefront. The brand sells a premium, education-heavy food product: all-natural Italian meringue bakery buttercream made with real butter and egg whites. Vareweb shaped the Shopify experience around one clear job - help shoppers understand the product fast, trust it quickly, and move from curiosity to cart without friction.
              </p>
              <div className="hero-anim opacity-0 flex flex-wrap items-center gap-4 mb-10">
                <a
                  href="https://frostbuttercream.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white text-[13px] font-bold hover:border-vare-purple hover:text-vare-purple transition-colors"
                >
                  View Live Site <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink text-white text-[13px] font-bold hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all"
                >
                  Build a Shopify Store
                </Link>
              </div>

              <div className="hero-anim opacity-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
                {[
                  { l: 'Client', v: 'Frost Buttercream' },
                  { l: 'Industry', v: 'Food, Baking & DTC eCommerce' },
                  { l: 'Platform', v: 'Shopify' },
                  { l: 'Services', v: 'Shopify Dev, UX, PDP, Content Structure' },
                  { l: 'Focus', v: 'Mobile Shopping & Product Trust' },
                ].map((f, i) => (
                  <div key={i} className="p-4 lg:border-r border-gray-200 dark:border-white/10 last:border-r-0 border-t lg:border-t-0 first:border-t-0">
                    <p className="text-[9px] font-bold text-black dark:text-white uppercase tracking-widest mb-1.5">{f.l}</p>
                    <p className="text-black dark:text-white text-[13px] font-bold leading-snug">{f.v}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-anim opacity-0">
              <div className="relative rounded-3xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] p-6 sm:p-8 flex flex-col items-center">
                <img src={`${IMG}/hero-product.png`} alt="Frost Buttercream vanilla bakery frosting tub" loading="eager" className="w-full max-w-[280px] h-auto object-contain drop-shadow-xl" />
                <div className="mt-6 w-full rounded-xl bg-white dark:bg-black/30 border border-gray-200 dark:border-white/[0.08] p-4">
                  <p className="text-[9px] font-bold text-vare-purple uppercase tracking-widest mb-1">Primary Build Goal</p>
                  <p className="text-black dark:text-white text-[13px] font-bold">Product education → trust → checkout</p>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-anim opacity-0 mt-8 grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
            {[
              { v: '3', d: 'Commerce products organized into a focused launch catalog', sub: 'Frosting, spatula, branded apron' },
              { v: '5.0/5', d: 'Product review rating surfaced on the main frosting PDP', sub: 'Built into the trust layer' },
              { v: '10', d: 'Customer reviews displayed on the product page', sub: 'Review proof near purchase intent' },
              { v: '100%', d: 'Recommendation score shown on product reviews', sub: 'Strong purchase confidence signal' },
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
            Selling a New Food Product Online Means Explaining the Product Before Asking for the Sale
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-12">
            Frost Buttercream sits in an unusual space. It is not a standard grocery-store frosting, and it is not a full bakery service either. It is a gourmet shortcut for home bakers who want bakery-quality frosting without starting from scratch. The Shopify store had to explain that difference immediately while still feeling light, polished, and fun.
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
            A Shopify Build That Feels Like a Brand Experience, Not Just a Product Page
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-12">
            Vareweb structured the Shopify experience around a simple conversion logic: introduce the frosting, explain why it is different, show exactly how to use it, build confidence with ingredients and reviews, then make buying or finding it locally easy.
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
            A Lean Shopify Setup for a Focused Food Brand
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-xl mb-12">
            The build was kept intentionally lean. For a small DTC food brand, the site needed to be easy to manage, visually polished, mobile-friendly, and flexible enough to support product sales, recipes, stockists, reviews, and basic retention without unnecessary development overhead.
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
            The impact of this project sits in the structure of the store: a clearer product explanation, stronger product-page confidence, useful content paths, and a cleaner route from discovery to purchase. These are live-store signals visible in the current Shopify experience.
          </p>

          <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
            <div className="hidden lg:grid grid-cols-[1fr_1.6fr_1.6fr] bg-gray-100 dark:bg-white/[0.04]">
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black dark:text-white">Area</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black dark:text-white border-l border-gray-200 dark:border-white/[0.06]">Common Small-Brand Problem</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10 border-l border-gray-200 dark:border-white/[0.06]">Frost Buttercream Build</div>
            </div>
            {outcomeRows.map((row, i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr_1.6fr] border-t border-gray-200 dark:border-white/[0.06] bg-white dark:bg-transparent">
                <div className="px-5 py-4 lg:py-3.5 flex items-center">
                  <span className="text-vare-purple font-bold text-[13px]">{row.area}</span>
                </div>
                <div className="px-5 py-3 lg:py-3.5 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/[0.04]">
                  <p className="text-[11px] font-bold text-black dark:text-white mb-1 lg:hidden">Common Small-Brand Problem</p>
                  <p className="text-[12.5px] text-black dark:text-white leading-[1.6]">{row.before}</p>
                </div>
                <div className="px-5 py-3 lg:py-3.5 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/[0.04] bg-vare-purple/[0.03] dark:bg-vare-purple/[0.06]">
                  <p className="text-[11px] font-bold text-vare-purple mb-1 lg:hidden">Frost Buttercream Build</p>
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
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">The Live Shopify Experience</h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-12">
            The showcase below uses live product and brand assets from the Frost Buttercream storefront. The design direction is soft, food-friendly, clean, and intentionally focused on product clarity.
          </p>

          <div className="flex flex-col gap-5">
            {/* Row 1: Full-width homepage hero */}
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
              <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                  <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">frostbuttercream.com — Homepage</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 p-6 sm:p-10">
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-vare-purple/10 dark:bg-vare-purple/15 border border-vare-purple/20 text-vare-purple text-[10px] font-bold uppercase tracking-widest mb-4">Award Winning Frosting</span>
                  <h3 className="text-black dark:text-white text-2xl sm:text-3xl font-black leading-tight mb-3">The gourmet frosting shortcut.</h3>
                  <p className="text-black dark:text-white text-[13px] leading-[1.7] mb-5">
                    Made with real butter, not too sweet, and positioned as a bakery-quality Italian meringue buttercream for home bakers who want a better shortcut.
                  </p>
                  <span className="inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink text-white text-[12px] font-bold">Let&apos;s Get Frost&apos;n</span>
                </div>
                <div className="flex justify-center">
                  <img src={`${IMG}/hero-product.png`} alt="Frost Buttercream homepage hero product" loading="lazy" className="w-full max-w-[220px] h-auto object-contain" />
                </div>
              </div>
              <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Homepage · Product Story First</p>
                <p className="text-black dark:text-white text-[12px] leading-[1.6]">The homepage leads with a simple product promise, then supports it with ingredient proof, preparation steps, the hero product, comparison content, recipe inspiration, and newsletter capture.</p>
              </div>
            </div>

            {/* Row 2: PDP + Collection */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                    <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">frostbuttercream.com/products/vanilla-buttercream-frosting</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 p-4">
                  <div className="rounded-xl bg-white dark:bg-black/20 border border-gray-200 dark:border-white/[0.06] flex items-center justify-center p-3">
                    <img src={`${IMG}/hero-product.png`} alt="Vanilla Bakery Buttercream Frosting product photo" loading="lazy" className="w-full h-auto object-contain" />
                  </div>
                  <div>
                    <div className="flex gap-0.5 mb-1.5 text-vare-pink">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                    <h4 className="text-black dark:text-white font-bold text-[13px] leading-snug mb-1.5">Vanilla Bakery Buttercream Frosting</h4>
                    <p className="text-vare-purple font-black text-[15px] mb-2">$15.00</p>
                    <p className="text-black dark:text-white text-[10.5px] leading-[1.6] mb-1.5">All natural, bakery quality, gourmet buttercream frosting at home, made with real butter, egg whites, and less sugar.</p>
                    <p className="text-black dark:text-white text-[10.5px] leading-[1.6] mb-3">Naturally gluten-free and free from artificial dyes and preservatives.</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {['5.0 Rating', '10 Reviews', 'Real Butter', 'Egg Whites'].map((b) => (
                        <span key={b} className="px-2 py-0.5 rounded-full border border-gray-200 dark:border-white/10 text-black dark:text-white text-[8.5px] font-bold">{b}</span>
                      ))}
                    </div>
                    <span className="inline-block w-full text-center py-2 rounded-lg bg-gradient-to-r from-vare-purple to-vare-pink text-white text-[10px] font-bold">View Product</span>
                  </div>
                </div>
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Product Detail Page · Trust + Education</p>
                  <p className="text-black dark:text-white text-[12px] leading-[1.6]">The PDP combines product visuals, price, ingredients, allergen clarity, review proof, preparation guidance, and flavor-use ideas so the shopper understands what they are buying before checkout.</p>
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
                    <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">frostbuttercream.com/collections/all</span>
                  </div>
                </div>
                <div className="px-4 py-3 bg-gray-100/70 dark:bg-white/[0.03] border-b border-gray-200 dark:border-white/[0.06] flex items-center justify-between">
                  <span className="text-black dark:text-white font-bold text-[13px]">Products</span>
                  <div className="flex gap-1.5">
                    {['Availability', 'Price', 'Sort'].map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded-md border border-gray-200 dark:border-white/10 text-black dark:text-white text-[8px] font-semibold">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 p-3">
                  {[
                    { img: 'apron.jpg', name: 'FROST Buttercream Apron', price: '$35.00', actions: ['View', 'Cart'] },
                    { img: 'spatula.png', name: 'Mini Frosting Spatula', price: '$4.99', actions: ['View', 'Cart'] },
                    { img: 'hero-product.png', name: 'Vanilla Bakery Buttercream Frosting', price: '$15.00', actions: ['View', 'Notify'] },
                  ].map((p, i) => (
                    <div key={i} className="rounded-lg border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-black/20 overflow-hidden">
                      <img src={`${IMG}/${p.img}`} alt={p.name} loading="lazy" className="w-full aspect-square object-contain p-1.5 block" />
                      <div className="p-2">
                        <p className="text-[9px] font-semibold text-black dark:text-white leading-tight mb-1 line-clamp-2">{p.name}</p>
                        <p className="text-[10px] font-black text-vare-purple mb-1.5">{p.price}</p>
                        <div className="flex gap-1">
                          {p.actions.map((a) => (
                            <span key={a} className="flex-1 text-center py-0.5 rounded text-[7.5px] font-bold bg-vare-purple/8 dark:bg-vare-purple/15 text-vare-purple border border-vare-purple/15">{a}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Collection Page · Focused Catalog</p>
                  <p className="text-black dark:text-white text-[12px] leading-[1.6]">A small, focused product catalog was structured with filters, sorting, clear pricing, product imagery, and a simple path from discovery to product detail.</p>
                </div>
              </div>
            </div>

            {/* Row 3: Recipes + Texture + Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                    <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">Recipe Content</span>
                  </div>
                </div>
                <img src={`${IMG}/cake-icing.jpg`} alt="Buttercream-frosted cake detail from Frost recipe content" loading="lazy" className="w-full aspect-square object-cover block" />
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Recipes · Product Usage</p>
                  <p className="text-black dark:text-white text-[12px] leading-[1.6]">Food content turns the product into a habit. Recipes and usage ideas help shoppers imagine occasions, not just containers.</p>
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
                    <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">Texture Detail</span>
                  </div>
                </div>
                <img src={`${IMG}/texture-swirls.jpg`} alt="Close-up of frosted buttercream swirl texture" loading="lazy" className="w-full aspect-square object-cover block" />
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Visual Merchandising · Texture</p>
                  <p className="text-black dark:text-white text-[12px] leading-[1.6]">Close-up food visuals support the taste promise. Texture images make the product feel creamy, premium, and real before a shopper reads the details.</p>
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
                    <span className="font-mono text-[9px] sm:text-[10px] text-black dark:text-white truncate block">Mobile · 390px</span>
                  </div>
                </div>
                <div className="flex justify-center py-5 bg-gray-100 dark:bg-black/20">
                  <div className="w-[168px] rounded-[20px] border-[3px] border-gray-300 dark:border-white/15 bg-white dark:bg-[#0d1225] overflow-hidden shadow-lg">
                    <div className="h-3.5 flex items-center justify-center bg-gray-100 dark:bg-white/[0.04]">
                      <div className="w-9 h-1 rounded-full bg-gray-300 dark:bg-white/15" />
                    </div>
                    <div className="p-1.5">
                      <div className="flex items-center justify-between px-0.5 py-1 mb-1">
                        <span className="text-[10px] font-black text-black dark:text-white">FROST</span>
                        <div className="flex gap-1.5 text-black dark:text-white">
                          <Menu className="w-2.5 h-2.5" />
                          <Heart className="w-2.5 h-2.5" />
                          <ShoppingBag className="w-2.5 h-2.5" />
                        </div>
                      </div>
                      <div className="bg-gray-100 dark:bg-white/[0.06] rounded aspect-[16/9] mb-1 flex items-center justify-center p-2">
                        <img src={`${IMG}/hero-product.png`} alt="Frost Buttercream mobile hero product" loading="lazy" className="h-full w-auto object-contain" />
                      </div>
                      <div className="grid grid-cols-3 gap-1 mb-1">
                        {['Shop', 'Tips', 'FAQ'].map((c) => (
                          <div key={c} className="bg-gray-100 dark:bg-white/[0.06] rounded px-0.5 py-1 text-center text-[6px] text-black dark:text-white leading-tight">{c}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {[
                          { img: 'spatula.png', name: 'Frost Like a Pro', price: 'Tips' },
                          { img: 'hero-product.png', name: 'Vanilla Frosting', price: '$15' },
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
                      <div className="mt-1 py-1.5 rounded text-center text-[8px] font-black text-white bg-gradient-to-r from-vare-purple to-vare-pink">SHOP FROST →</div>
                    </div>
                  </div>
                </div>
                <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Mobile Experience · Simple Path</p>
                  <p className="text-black dark:text-white text-[12px] leading-[1.6]">The mobile flow keeps search, cart, education, product, and CTA access close together for first-time food buyers browsing from social or recipe content.</p>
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
            From Product Story to Shopify Experience
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-12">
            The build followed a focused Shopify process: understand the product, structure the buyer journey, build the storefront around trust, then connect content and retail discovery around the main product experience.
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
          <div className="text-7xl sm:text-8xl md:text-9xl font-black text-white leading-none mb-6">3<span className="text-white/70">X</span></div>
          <h2 className="text-xl sm:text-2xl font-black text-white mb-4">Three Buyer Paths Connected in One Shopify Store</h2>
          <p className="text-white/65 text-[15px] leading-[1.75] max-w-xl mx-auto mb-12">
            Frost Buttercream now supports direct checkout, recipe-led product education, and local retail discovery inside one cohesive Shopify experience.
          </p>

          <div className="rounded-3xl bg-white/10 backdrop-blur-sm border border-white/15 p-8 sm:p-10 text-left max-w-2xl mx-auto">
            <span className="text-white/40 text-4xl font-serif leading-none">&ldquo;</span>
            <p className="text-white text-[15px] sm:text-base leading-[1.8] mb-6 -mt-2">
              A food product like Frost does not just need a product page. It needs a story, a proof layer, preparation clarity, and enough delight to make the shopper feel like the celebration has already started.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white text-sm font-bold">VW</div>
              <div>
                <p className="text-white font-bold text-sm">Vareweb Shopify Team</p>
                <p className="text-white/60 text-xs">Shopify Development & eCommerce UX</p>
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
            <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.25em]">More Case Studies</span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-black dark:text-white text-center mb-10">More eCommerce Work From Vareweb</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link href="/portfolio/shopify-viking-coffee-co" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">Shopify Development</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Viking Coffee Co</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">A Shopify storefront built around roast-to-order coffee, bundles, subscriptions, wholesale, merch, and repeat purchase UX.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/portfolio/woocommerce-jackets-collection" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">WooCommerce Development</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">JacketsCollection</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">A full WordPress + WooCommerce build for a specialty fashion catalog with custom taxonomy, mobile-first UX, and performance architecture.</p>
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
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Makes the Product Easier to Buy?</span>
              </h2>
              <p className="text-black dark:text-white max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Vareweb builds Shopify experiences for product brands that need more than a theme install: better product pages, stronger trust signals, cleaner mobile UX, content-led discovery, and a checkout path that supports real buying behavior.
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
