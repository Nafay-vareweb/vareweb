export interface PortfolioItem {
  slug: string;
  title: string;
  categories: string[];
  featured?: boolean;
  description: string;
  gradient: string;
  pattern: string;
  coverImage?: string;
  challenge: string;
  solution: string;
  results: string[];
  client: string;
  techStack: string[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
  gallery: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  /** Optional per-case-study SEO overrides; when absent the defaults in [slug]/layout.tsx apply. */
  seo?: {
    title?: string;
    description?: string;
    ogImage?: { url: string; width: number; height: number; alt: string };
    publishedTime?: string;
  };
}

/** Category filters shared by the portfolio page and the homepage projects section. */
export const PORTFOLIO_FILTERS: string[] = ['All', 'Web Design', 'SEO', 'eCommerce', 'Mobile Apps', 'GHL Automation'];

export const portfolioItems: PortfolioItem[] = [
  {
    slug: 'ghl-automation-yola-fawaz-chiropractic',
    title: 'GHL Automation - Dr. Yola Fawaz Chiropractic',
    categories: ['GHL Automation'],
    featured: true,
    description: 'From voicemail and no-shows to a chiropractic practice running on autopilot.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1788457475/vareweb/portfolio/ghl-automation-yola-fawaz-chiropractic/hero-adjustment.jpg',
    challenge: 'Dr. Yola Fawaz was losing new patients to voicemail, spending Friday afternoons chasing appointment confirmations, and watching a database of former patients collect dust with no re-engagement plan.',
    solution: 'We built a GoHighLevel automation system that responds to every patient inquiry in 90 seconds, cut no-shows from 22% to 6%, and generated 76 new Google reviews in six months without anyone having to ask.',
    results: ['77% more booked new patient appointments in 90 days', '90-second average patient inquiry response time', '$172K revenue tracked through GHL pipelines', '76 new Google reviews in six months'],
    client: 'Dr. Yola Fawaz, DC',
    techStack: ['GoHighLevel', 'CRM Automation', 'SMS/Email Sequences', 'Patient Reactivation', 'Reputation Management', 'Twilio'],
    process: [
      { step: '01', title: 'Sub-Account Setup, Phone Auth & HIPAA Configuration', description: 'GHL sub-account provisioned with clinic branding, phone number verified through Twilio, and HIPAA-conscious messaging guidelines established.' },
      { step: '02', title: 'CRM Pipeline + Patient Segmentation Built', description: 'Five-stage patient pipeline built with all existing patient records imported and tagged by status.' },
      { step: '03', title: 'Missed Call Text-Back + Booking Calendar + Reminder Sequence', description: 'Missed Call Text-Back workflow and three-touch appointment reminder sequence built and tested.' },
      { step: '04', title: 'Reactivation Campaign + Review Request Automation Live', description: 'Patient reactivation sequences and post-visit review request automation built, tested, and launched.' },
      { step: '05', title: 'Full QA, Go-Live & Team Training', description: 'End-to-end quality assurance across all workflows, front desk and owner training, and 7-day active monitoring at go-live.' },
    ],
    gallery: [],
    testimonial: {
      quote: 'Before Vareweb built our GHL system, we were losing new patients to voicemail without knowing it, and my front desk was spending Friday afternoons calling patients to confirm Monday appointments by hand. Now the system handles all of that automatically.',
      author: 'Dr. Yola Fawaz, DC',
      role: 'Owner, Fawaz Chiropractic & Wellness, Plano, TX'
    }
  },

  {
    slug: 'woocommerce-jackets-collection',
    title: 'JacketsCollection - WooCommerce Build',
    categories: ['eCommerce'],
    featured: true,
    description: 'From zero platform to a 220-product WooCommerce store, live in 8 weeks.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1788457478/vareweb/portfolio/jackets-collection/hero-black-leather.png',
    challenge: 'JacketsCollection had the inventory, the brand, and the demand for a specialty pop-culture jacket catalog spanning superhero, gaming, movie, and cosplay lines - but no platform built to hold it. WooCommerce\'s default taxonomy could not express both the conventional apparel structure and the character/franchise structure cleanly, and the mobile-first, sub-3-second performance target had to be designed in from the architecture level.',
    solution: 'We designed and built a complete WordPress + WooCommerce storefront from scratch: a custom product taxonomy for character and franchise attributes, a thumbnail mega-menu spanning 15+ categories, a mobile-first UX with swipe galleries and sticky add-to-cart, a performance architecture built around WebP, Cloudflare CDN and fragment caching, and full WooCommerce SEO with product and breadcrumb schema.',
    results: ['220+ products live across 15+ categories at launch', '2.3s average page load vs. 4-8s WordPress default', '2.6% site-wide conversion rate', '62% of orders now placed on mobile'],
    client: 'JacketsCollection',
    techStack: ['WordPress', 'WooCommerce', 'Elementor Pro', 'Slider Revolution', 'Cloudflare CDN', 'Yoast SEO'],
    process: [
      { step: '01', title: 'Catalog Mapping & Architecture Planning', description: 'Full inventory of every category, product type, and variant structure, with custom taxonomy designed before a single theme file was opened.' },
      { step: '02', title: 'Mobile-First Wireframes & Visual Direction', description: 'Every page type wireframed at 390px first, then extended to desktop, with a design system documented for the full build.' },
      { step: '03', title: 'WooCommerce Build & Full Integration', description: 'Fresh WordPress + WooCommerce install with custom taxonomy, 14 integrated plugins, and Slider Revolution campaigns - all tested in staging before the 220-product catalog upload.' },
      { step: '04', title: 'SEO Setup, QA & Go-Live', description: 'Structured data validated, all 40+ megamenu links tested manually, Core Web Vitals confirmed green, and launched within a 4-hour maintenance window.' },
    ],
    gallery: [],
    testimonial: {
      quote: 'Vareweb built everything from the ground up and the platform handled it without breaking a sweat. The navigation actually makes sense for a catalog like ours, where half the products are organized around characters and franchises rather than just jacket types. Customers can find what they came for, the site loads fast, and we have full control over campaigns and pricing without needing a developer every time we want to change something. That was the brief. That is what we got.',
      author: 'JacketsCollection Team',
      role: 'Owner, JacketsCollection · jacketscollection.com'
    }
  },

  {
    slug: 'shopify-viking-coffee-co',
    title: 'Viking Coffee Co - Shopify Build',
    categories: ['eCommerce'],
    featured: true,
    description: 'A roast-to-order coffee brand, built on Shopify in 6 weeks.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1788457509/vareweb/portfolio/viking-coffee/hero-flag.webp',
    challenge: 'Viking Coffee Co was not a simple product upload project. The store needed to support coffee bags, bundles, subscriptions, wholesale inquiries, merch, brand content, reviews, limited-release messaging, and a free-shipping threshold - all as one confident Shopify experience instead of separate pages stitched together.',
    solution: 'We built the Shopify storefront around the commercial structure of the business: a navigation built for shopper intent, a coffee product page system with structured education, subscription and reorder UX, coffee-specific collection discovery, a structured wholesale lead funnel, and trust signals placed close to every purchase decision.',
    results: ['$75+ free-shipping threshold built into the cart', '10 core coffee products configured at launch', '3 roast discovery paths built into the store', '2 founder-led brand story sections integrated into UX'],
    client: 'Viking Coffee Co',
    techStack: ['Shopify', 'Shopify Checkout', 'Liquid', 'Shop Pay', 'Subscription UX', 'GA4'],
    process: [
      { step: '01', title: 'Brand, Catalog & Store Architecture', description: 'Mapped the product catalog, roast categories, subscription model, wholesale requirements, merch, brand content, and guarantee language before development began.' },
      { step: '02', title: 'Mobile-First Shopify UX Design', description: 'Designed around how customers shop coffee: roast level, flavor preference, brewing method, subscription intent, or wholesale requirement.' },
      { step: '03', title: 'Shopify Development & Theme Build', description: 'Built the approved storefront using a lean theme layer, custom Liquid where needed, and minimal third-party scripts so the store stayed fast and easy to update.' },
      { step: '04', title: 'QA, Tracking & Go-Live', description: 'Tested the store like a customer: mobile checkout, product variants, subscription paths, cart incentives, form submissions, analytics, and SEO basics.' },
    ],
    gallery: [],
    testimonial: {
      quote: 'This was the kind of Shopify build where the goal was not to make the brand look generic. The photography, tone, and mission already had character. Our job was to make that character easier to buy from: better roast discovery, cleaner product pages, stronger subscriptions, and a wholesale path that captures serious local business leads.',
      author: 'Vareweb Project Note',
      role: 'Shopify development case study'
    }
  },

  {
    slug: 'viara-journeys-wordpress-web-design',
    title: 'Viara Journeys - WordPress Travel Website',
    categories: ['Web Design'],
    featured: true,
    description: 'A brochure-style travel site rebuilt into a lead-ready WordPress experience.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1788457508/vareweb/portfolio/viara-journeys/desktop-capture.jpg',
    challenge: 'Viara Journeys needed more than a pretty travel website. The site had to turn destination inspiration into real enquiries, explain interline and cruise travel clearly, surface founder credibility, and make the "request a quote" journey obvious on desktop and mobile.',
    solution: 'We rebuilt the WordPress site around request-a-quote behavior: a lead-focused UX with CTAs placed across the header, hero, destinations, and service pages, a manageable WordPress CMS structure, a mobile-first layout, an SEO-ready destination architecture, a trust layer surfacing reviews and founder credibility, and a lean performance setup.',
    results: ['2.8s performance budget for the homepage build', '6 lead paths built across the site', '80+ destinations positioned in the site architecture', '4.9 review rating and 21 reviews brought into the enquiry journey'],
    client: 'Viara Journeys',
    techStack: ['WordPress', 'Elementor', 'Lead-focused UX', 'Mobile-first Layout', 'SEO Structure', 'Performance Optimization'],
    process: [
      { step: '01', title: 'Discovery & Journey Mapping', description: 'Mapped the visitor journey from destination interest to quote request, including audience review and CTA placement planning.' },
      { step: '02', title: 'Visual System', description: 'Created a warm, premium travel aesthetic with a travel-inspired color palette and premium image-led layout.' },
      { step: '03', title: 'Development', description: 'Built the site on WordPress with reusable content blocks, quote/contact sections, and mobile-first templates.' },
      { step: '04', title: 'QA & Optimization', description: 'Checked page speed, mobile layouts, enquiry links, contact actions, SEO basics, and live publishing before launch.' },
    ],
    gallery: [],
    testimonial: {
      quote: 'A travel website should not just show beautiful places. It should make the visitor feel that the person behind the journey is experienced, reachable, and capable of handling every detail.',
      author: 'Vareweb Project Note',
      role: 'WordPress web design case study'
    }
  },

  {
    slug: 'sehat-door-seo',
    title: 'Sehat Door - Local Healthcare SEO',
    categories: ['SEO'],
    featured: true,
    description: 'From low local visibility to a local healthcare acquisition channel.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1788457507/vareweb/portfolio/sehat-door-seo/hero-doctor-home-visit.jpg',
    challenge: 'Sehat Door was positioned for a high-intent market - doctor at home, female doctor home visits, physiotherapy at home, elderly care, and online consultation - but the SEO structure needed sharper intent mapping. Key services were not fully separated into high-value landing pages, trust signals were not consistently connected to local search intent, and YMYL articles needed a stronger medical review framework to compete responsibly.',
    solution: 'We treated Sehat Door as a YMYL brand first and a local lead-generation campaign second: a technical SEO cleanup, a local search system built around Google Business Profile, a YMYL blog calendar with doctor and physiotherapist author attribution, and off-page authority built carefully through healthcare directories and local citations.',
    results: ['268% organic click growth over 6 months', '31 page-one keyword rankings', '174% appointment enquiry lift', '48 referring domains acquired'],
    client: 'Sehat Door',
    techStack: ['Technical SEO', 'Google Business Profile', 'YMYL Content Strategy', 'Local Citations', 'Backlink Outreach', 'Schema Markup'],
    process: [
      { step: '01', title: 'Technical SEO & Local Competitor Audit', description: 'Full crawl, indexation review, title and heading audit, page duplication review, schema gap check, and competitor mapping.' },
      { step: '02', title: 'Service Page Restructure', description: 'Rebuilt the SEO logic around general physician visits, female doctor at home, physiotherapy at home, elderly care, and online consultations.' },
      { step: '03', title: 'YMYL Blog Calendar & Internal Linking', description: 'Published medically safer education content with author attribution, disclaimers, and links back to service pages.' },
      { step: '04', title: 'GBP, Citations & Backlinks', description: 'Optimized GBP service data, added weekly local posts, corrected NAP consistency, and earned healthcare/local backlinks.' },
    ],
    gallery: [],
    testimonial: {
      quote: 'Vareweb helped us understand that healthcare SEO is not about publishing more pages. It is about building trust at every search touchpoint: service pages, doctor profiles, blogs, Google Business Profile, reviews, and local authority.',
      author: 'Sehat Door Team',
      role: 'Home Healthcare Brand'
    }
  },

  {
    slug: 'josie-owusu-realty-seo',
    title: 'Josie Owusu Realty - Real Estate SEO',
    categories: ['SEO'],
    featured: true,
    description: 'From a thin brochure site to a 250-page real estate search roadmap.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1788457506/vareweb/portfolio/josie-owusu-realty-seo/hero-home-exterior.jpg',
    challenge: 'Josie Owusu Realty had the right local focus but not enough search surface area - most high-intent real estate searches are not homepage searches, and the old site structure left too much weight on a few broad pages. That made it harder to rank for city, property-type, and buyer-education searches across Gwinnett County.',
    solution: 'We built a full organic real estate SEO system: meta tag and search-intent cleanup, buyer-focused blog publishing around real questions, backlinks built without risky shortcuts, and a 250-page listing expansion roadmap spanning city, community, property-type, and buyer/seller pages.',
    results: ['42 tracked keyword gains across buyer and local intent terms', '58 authority links built from real estate and local citation sources', '250-page listing expansion roadmap mapped', '2.4s homepage performance target met'],
    client: 'Josie Owusu Realty',
    techStack: ['On-Page SEO', 'Meta Tag Optimization', 'Content Strategy', 'Backlink Outreach', 'E-E-A-T Content', 'Site Architecture'],
    process: [
      { step: '01', title: 'SEO Audit & Keyword Map', description: 'Reviewed the existing site, crawl structure, metadata, and Gwinnett County competitor SERPs, then built the first keyword map.' },
      { step: '02', title: 'On-Page Optimization', description: 'Updated meta tags, headings, homepage copy, service sections, and internal linking to make every page more specific and crawlable.' },
      { step: '03', title: 'Blog Publishing & Topic Clusters', description: 'Published real estate guides around first-time buyer intent, property taxes, down payments, new construction, and city comparisons.' },
      { step: '04', title: 'Backlinks & Authority Building', description: 'Built a backlink campaign across real estate, local business, homeowner, and community sources with natural anchor distribution.' },
    ],
    gallery: [],
    testimonial: {
      quote: 'The real estate market was there. Buyers were already searching. Our job was to make sure Josie Owusu Realty had enough useful pages, enough search clarity, and enough authority for Google to understand where the brand should show up.',
      author: 'Vareweb SEO Team',
      role: 'Real Estate SEO Campaign Note'
    }
  },

  {
    slug: 'agency-iowa-real-estate-seo',
    title: 'Agency Iowa - Real Estate SEO',
    categories: ['SEO'],
    featured: true,
    description: 'A year of real estate SEO for an Ankeny brokerage: city pages, 96 blog posts, 400 backlinks and 200 keyword gains.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1796303061/vareweb/portfolio/agency-iowa-real-estate-seo/cover-office-exterior.jpg',
    challenge: 'Agency Iowa, a locally owned brokerage in Ankeny, had strong agents and reviews but weak search visibility. Its name overlapped with insurance and government agencies, and its Lead City IDX site generated thousands of thin pages showing the same MLS listings as every competitor.',
    solution: 'Over 2025 we rewrote the city and community pages, published eight blog posts a month tied to those pages, built 400 local and real estate backlinks, set indexing rules for the IDX platform, cleaned up sitemaps and structured data, and cut page weight on photo-heavy listing pages.',
    results: ['200 keywords gained by December 2025', '96 blog posts published, each supporting a city or community page', '400 backlinks from local and real estate sources', 'Indexing rules keeping thin IDX pages and expired listings out of Google'],
    client: 'Agency Iowa',
    techStack: ['Local SEO', 'IDX SEO', 'Content Strategy', 'Link Building', 'Technical SEO', 'Page Speed'],
    process: [
      { step: '01', title: 'City & Community Pages', description: 'Turned bare IDX listing grids for Ankeny, Waukee, West Des Moines and the Des Moines areas into pages that could rank.' },
      { step: '02', title: 'Monthly Blog Publishing', description: 'Eight posts a month for twelve months, each linking back to the city or community page it supports.' },
      { step: '03', title: 'Local Link Building', description: 'Built 400 backlinks from Iowa directories, community and local news sites, home-service businesses and real estate publications.' },
      { step: '04', title: 'Technical SEO & Speed', description: 'Indexing rules for thin and expired IDX pages, sitemap cleanup, structured data, image compression and deferred third-party scripts.' },
    ],
    gallery: [],
    seo: {
      title: 'Agency Iowa Real Estate SEO Case Study | Vareweb',
      description: 'How Vareweb ran SEO for Agency Iowa, an Ankeny brokerage: city and community pages, 96 blog posts, 400 backlinks, technical fixes and 200 keyword gains in a year.',
      ogImage: {
        url: 'https://res.cloudinary.com/np6wf7ks/image/upload/c_fill,w_1200,h_630,g_auto,f_jpg,q_auto/vareweb/portfolio/agency-iowa-real-estate-seo/cover-office-exterior.jpg',
        width: 1200,
        height: 630,
        alt: 'Agency Iowa’s brokerage office in Ankeny, Iowa',
      },
      publishedTime: '2026-12-03',
    },
  },

  {
    slug: 'wapsie-realty-real-estate-seo',
    title: 'Wapsie Realty - Real Estate SEO',
    categories: ['SEO'],
    featured: true,
    description: 'Small-town real estate SEO for a broker-owned office in Independence, Iowa: on-page rewrites, 8 posts a month and 500 backlinks.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 50% 80%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1796305580/vareweb/portfolio/wapsie-realty-real-estate-seo/cover-independence-aerial.jpg',
    challenge: 'Wapsie Realty is a small broker-owned office in Independence, Iowa that serves buyers and sellers across seven counties. In search it was competing with national listing portals and larger offices in Waterloo and Cedar Rapids, and its Luxury Presence site needed titles, copy and county pages that answered local searches.',
    solution: 'We mapped every page to the searches it should win, rewrote on-page content, titles and meta descriptions, added local writing to the seven county guides, fixed crawl, indexing and duplicate-title issues, published eight posts a month under the broker’s byline and built 500 backlinks from press releases, guest posts and local directories.',
    results: ['Titles and descriptions rewritten for every core page', 'Seven county guides with original local writing', '8 blog posts a month under a licensed broker’s byline', '500 backlinks from PR, guest posts and local sources'],
    client: 'Wapsie Realty',
    techStack: ['On-Page SEO', 'Meta Tag Optimization', 'Technical SEO', 'Content Strategy', 'Digital PR', 'Link Building'],
    process: [
      { step: '01', title: 'Audit & Keyword Map', description: 'Matched every page to the searches it should answer and split or merged pages competing for the same search.' },
      { step: '02', title: 'On-Page & Metadata', description: 'Rewrote titles, meta descriptions and page copy, and added local writing to the seven county guides.' },
      { step: '03', title: 'Technical Fixes & Content', description: 'Fixed crawl and indexing issues, duplicate titles and heavy images, and published eight local posts a month.' },
      { step: '04', title: '500 Backlinks', description: 'Earned links through press releases, guest posts and consistent local directory listings.' },
    ],
    gallery: [],
    seo: {
      title: 'Wapsie Realty Real Estate SEO Case Study | Vareweb',
      description: 'How Vareweb ran SEO for Wapsie Realty in Independence, Iowa: on-page and metadata rewrites, technical fixes, eight blog posts a month and 500 backlinks.',
      ogImage: {
        url: 'https://res.cloudinary.com/np6wf7ks/image/upload/c_fill,w_1200,h_630,g_auto,f_jpg,q_auto/vareweb/portfolio/wapsie-realty-real-estate-seo/cover-independence-aerial.jpg',
        width: 1200,
        height: 630,
        alt: 'Aerial view of downtown Independence, Iowa, home of Wapsie Realty',
      },
      publishedTime: '2026-12-03',
    },
  },

  {
    slug: 'wix-ghl-spoken-med-spa',
    title: 'Spoken Med Spa - Wix Website + GoHighLevel Automation',
    categories: ['Web Design', 'GHL Automation'],
    featured: true,
    description: 'A full Wix rebuild paired with GoHighLevel workflows behind every booking.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1788457522/vareweb/portfolio/wix-ghl-spoken-med-spa/hero-treatment-room.jpg',
    challenge: 'Spoken Med Spa needed a Wix website that could carry its full menu of injectables, body contouring, and wellness services under one clear brand, but the site alone was not the whole problem: patient intake, appointment reminders, and follow-up were still running on manual effort with no CRM behind the booking flow.',
    solution: 'We built and launched a Wix website matching Spoken Med Spa\'s teal "Revitalized. Authentic. More You." brand identity across every service line - Face, Body, Wellness, and the STAAMPS training academy - then connected it to GoHighLevel and built the CRM workflows behind it, so every new inquiry, booking, and reminder runs on automation instead of manual follow-up.',
    results: [
      'Full Wix website rebuild covering Face, Body, Wellness, and STAAMPS training service lines',
      'GoHighLevel CRM connected directly to the website for lead capture',
      'Custom intake and appointment reminder workflows built and automated',
      'One system now runs both the storefront and the follow-up, replacing manual tracking',
    ],
    client: 'Spoken Med Spa',
    techStack: ['Wix', 'GoHighLevel', 'CRM Automation', 'Appointment Reminders', 'Lead Capture Workflows'],
    process: [
      { step: '01', title: 'Discovery & Brand Mapping', description: 'Audited the existing teal brand identity and mapped every service line - Face, Body, Wellness, and STAAMPS - into a full sitemap.' },
      { step: '02', title: 'Wix Website Design & Build', description: 'Designed and built a responsive Wix site matching the "Revitalized. Authentic. More You." positioning across every service page.' },
      { step: '03', title: 'GoHighLevel Setup & Workflow Build', description: 'Connected the site to GoHighLevel and built the intake, reminder, and follow-up automations behind every booking.' },
      { step: '04', title: 'QA & Go-Live', description: 'Tested every service page and the full booking-to-reminder automation chain before launch.' },
    ],
    gallery: ['https://res.cloudinary.com/np6wf7ks/image/upload/v1788457521/vareweb/portfolio/wix-ghl-spoken-med-spa/brand-logo.jpg'],
  },

  {
    slug: 'ghl-heard-recovery-nonprofit',
    title: 'HEARD / Still Standing RCO - GoHighLevel Nonprofit Website',
    categories: ['GHL Automation'],
    featured: true,
    description: 'A donation-first GoHighLevel site for a Southwest Arkansas recovery nonprofit.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1788457477/vareweb/portfolio/ghl-heard-recovery-nonprofit/hero-community-support.jpg',
    challenge: 'HEARD (Helping Everyone Achieve Recovery) needed a website that could hold two things a typical nonprofit template struggles with at once: explain five distinct recovery, housing, and reentry support programs clearly enough for someone in crisis to find help fast, and drive donations for Still Standing RCO, its Recovery Community Organization serving Southwest Arkansas.',
    solution: 'We built the site on GoHighLevel end to end for owner Shae: a clear structure across peer recovery coaching, housing assistance, employment readiness, ID/insurance/vital records help, and family reunification, paired with a donation-first layout that keeps the mission - serving people rebuilding from substance use, mental health challenges, and homelessness - visible on every page.',
    results: [
      'Full GoHighLevel website built and launched for HEARD / Still Standing RCO',
      'Five program areas - recovery coaching, housing, employment, documentation help, family reunification - each given a clear, dedicated section',
      'Donation-first page structure built around the "300+ Lives Touched, 40+ Families Reunited" mission stats',
      'One GoHighLevel platform now runs the site, contact intake, and outreach together',
    ],
    client: 'HEARD Inc. (Still Standing RCO)',
    techStack: ['GoHighLevel', 'CRM', 'Donation Funnel', 'Nonprofit Web Design'],
    process: [
      { step: '01', title: 'Mission & Program Discovery', description: 'Mapped all five Still Standing program areas and the organization\'s Southwest Arkansas service area before any design work began.' },
      { step: '02', title: 'GHL Site Architecture', description: 'Structured the site to balance "get help" and "give help" paths, so both a visitor in crisis and a donor land on the right page.' },
      { step: '03', title: 'GoHighLevel Build & Donation Integration', description: 'Built the site natively in GoHighLevel with a dedicated donation flow alongside every program page.' },
      { step: '04', title: 'QA & Launch', description: 'Tested every program page, donation path, and contact flow before handing the live site to Shae and the HEARD team.' },
    ],
    gallery: ['https://res.cloudinary.com/np6wf7ks/image/upload/v1788457477/vareweb/portfolio/ghl-heard-recovery-nonprofit/gallery-donation-drive.jpg', 'https://res.cloudinary.com/np6wf7ks/image/upload/v1788457476/vareweb/portfolio/ghl-heard-recovery-nonprofit/brand-logo.png'],
  },

  {
    slug: 'web-design-agl-drone-imagery',
    title: 'AGL Drone Imagery - Website Design',
    categories: ['Web Design'],
    featured: true,
    description: 'A credibility-first website for a veteran-owned, FAA-certified drone imagery company.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1788457519/vareweb/portfolio/web-design-agl-drone-imagery/hero-drone-operator.jpg',
    challenge: 'AGL Drone Imagery is run by Dominick Schilleci, a retired U.S. Coast Guard Senior Chief and former FAA Aviation Safety Inspector, offering thermal imaging, aerial photography, 3D site modeling, and inspection services across real estate, construction, insurance, and public safety. That kind of technical, safety-critical work needed a website that put his FAA Part 107, A&P, and thermography certifications front and center instead of burying them, while still making the full range of services easy to scan.',
    solution: 'We designed and built a website structured around AGL\'s actual service categories - aerial photo/video, thermal imaging, 2D/3D mapping, inspections, and public safety support - with Dominick\'s safety-first credentials and veteran-owned status placed as trust signals rather than an afterthought, giving property, construction, and insurance clients a clear path from service to contact.',
    results: [
      'Full website design and build covering 10+ distinct aerial service lines',
      'FAA Part 107, A&P license, and UAS thermography certifications surfaced as primary trust signals',
      'Service pages organized by industry: real estate, construction, insurance, public safety, agriculture',
      'Veteran-owned, safety-first positioning built into the site\'s core messaging',
    ],
    client: 'AGL Drone Imagery LLC',
    techStack: ['Web Design', 'GoHighLevel', 'Service-Area Site Structure'],
    process: [
      { step: '01', title: 'Credentials & Service Audit', description: 'Catalogued every certification - FAA Part 107, A&P, FCC, UAS Thermography - and every service line before structuring the site.' },
      { step: '02', title: 'Trust-First Layout Design', description: 'Designed a homepage and service structure that leads with Dominick\'s aviation safety background instead of generic drone marketing.' },
      { step: '03', title: 'Build & Service Page Development', description: 'Built dedicated sections for real estate, construction, insurance, and public safety use cases.' },
      { step: '04', title: 'QA & Launch', description: 'Tested every service section and contact path before taking the site live.' },
    ],
    gallery: ['https://res.cloudinary.com/np6wf7ks/image/upload/v1788457520/vareweb/portfolio/web-design-agl-drone-imagery/owner-portrait.webp', 'https://res.cloudinary.com/np6wf7ks/image/upload/v1788457516/vareweb/portfolio/web-design-agl-drone-imagery/faa-certification.webp', 'https://res.cloudinary.com/np6wf7ks/image/upload/v1788457515/vareweb/portfolio/web-design-agl-drone-imagery/brand-logo.png'],
  },

  {
    slug: 'shopify-frost-buttercream',
    title: 'Frost Buttercream - Shopify Build',
    categories: ['eCommerce'],
    featured: true,
    description: 'A gourmet frosting brand\'s Shopify store built around product education, trust, and checkout.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/frost-buttercream/hero-product.png',
    challenge: 'Frost Buttercream sits in an unusual space. It is not a standard grocery-store frosting, and it is not a full bakery service either. It is a gourmet shortcut for home bakers who want bakery-quality frosting without starting from scratch. The Shopify store had to explain that difference immediately while still feeling light, polished, and fun.',
    solution: 'Vareweb structured the Shopify experience around a simple conversion logic: introduce the frosting, explain why it is different, show exactly how to use it, build confidence with ingredients and reviews, then make buying or finding it locally easy.',
    results: [
      '3 commerce products organized into a focused launch catalog',
      '5.0/5 product review rating surfaced on the main frosting PDP',
      '10 customer reviews displayed on the product page',
      '100% recommendation score shown on product reviews',
    ],
    client: 'Frost Buttercream',
    techStack: ['Shopify', 'Shopify Online Store', 'Shopify Checkout', 'Product Collections', 'Okendo Reviews', 'Recipe Blog'],
    process: [
      { step: '01', title: 'Product & Buyer Mapping', description: 'Defined the shopper questions that had to be answered before conversion: taste, ingredients, storage, usage, preparation, shipping, and local availability.' },
      { step: '02', title: 'Soft, Premium Visual Direction', description: 'The design approach used the brand\'s blue, pink, cream, and celebration cues while keeping the layout clean enough for fast product understanding.' },
      { step: '03', title: 'Shopify Theme Build', description: 'Built the key Shopify templates for homepage, product page, collection page, content pages, contact, recipe blog, FAQ, and retail locator.' },
      { step: '04', title: 'QA, Content & Trust Checks', description: 'Final QA focused on product images, mobile layout, review display, price visibility, footer policies, forms, recipe links, and locator access.' },
    ],
    gallery: [
      'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/frost-buttercream/tub-angle-1.png',
      'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/frost-buttercream/apron.jpg',
      'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/frost-buttercream/spatula.png',
    ],
    testimonial: {
      quote: 'A food product like Frost does not just need a product page. It needs a story, a proof layer, preparation clarity, and enough delight to make the shopper feel like the celebration has already started.',
      author: 'Vareweb Shopify Team',
      role: 'Shopify Development & eCommerce UX',
    },
  },

  {
    slug: 'shopify-arz-decor',
    title: 'ARZ Decor - Shopify Build',
    categories: ['eCommerce'],
    featured: true,
    description: 'A premium home decor brand\'s Shopify store built around product discovery, trust, and everyday buying behavior.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/arz-decor/hero-banner.webp',
    challenge: 'ARZ Decor needed more than a product gallery. The brand required a clean commerce system for tabletop accents, wall decor, planters, lamps, frames, and gifting-style products - built with clear product discovery, mobile shopping, secure checkout, trust messaging, and a structure the team could manage without developer dependency.',
    solution: 'Vareweb approached the project as a complete Shopify commerce build: visual merchandising first, product structure second, conversion details third. The result is a store that gives ARZ Decor the flexibility to launch new products, run sale campaigns, collect subscribers, and guide shoppers from first impression to checkout.',
    results: [
      '42 products organized into a searchable Shopify catalog',
      '7 new-arrival products separated into a dedicated collection',
      'Rs0-5k price-filter range configured across the catalog',
      '5 core commerce paths: home, products, arrivals, sale, contact',
    ],
    client: 'ARZ Decor',
    techStack: ['Shopify', 'Online Store 2.0', 'Shopify Checkout', 'Shopify Product Admin', 'Liquid Templates', 'Collection Filters'],
    process: [
      { step: '01', title: 'Catalog Mapping', description: 'Grouped products by buying behavior instead of only by product type, so customers could browse by newness, sale status, price, and visual interest.' },
      { step: '02', title: 'Premium Storefront Direction', description: 'Built the visual direction around warm interiors, gold accents, product clarity, and a simple shopping structure that does not overwhelm the catalog.' },
      { step: '03', title: 'Shopify Configuration', description: 'Configured Shopify collections, product templates, variants, cart behavior, product sorting, policy pages, contact form, and newsletter capture.' },
      { step: '04', title: 'QA & Handover', description: 'Reviewed mobile browsing, cart flow, product detail consistency, footer policies, contact path, and basic store management workflows before handover.' },
    ],
    gallery: [
      'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/arz-decor/product-dice-plant.png',
      'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/arz-decor/product-led-lamp.webp',
      'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/arz-decor/product-wire-planter.jpg',
    ],
    testimonial: {
      quote: 'A home decor store has to feel curated, but it also has to work like retail. We built ARZ Decor\'s Shopify experience around that balance: polished visuals, simple navigation, clear product details, and enough trust signals to make the buying decision easier.',
      author: 'Vareweb Shopify Team',
      role: 'Development, UX & eCommerce Strategy',
    },
  },

  {
    slug: 'shopify-red-falcon-ranch',
    title: 'Red Falcon Ranch - Shopify Build',
    categories: ['eCommerce'],
    featured: true,
    description: 'An Idaho family ranch\'s Shopify store: ranch-made storefront design, a 369-variant catalog and Core Web Vitals passed.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1796307315/vareweb/portfolio/shopify-red-falcon-ranch/home-desktop.webp',
    challenge: 'Red Falcon Ranch is a family ranch in the mountains of Idaho that raises angora goats and sells $34 socks, $60 hoodies, coffee and mugs, and a $625 mohair throw. The store had to look and read like the ranch while staying fast and easy to shop on a phone, with a catalog where every size and color is easy to find.',
    solution: 'We built the Shopify store around ranch photography, rust and cream colors and scalloped section edges, designed a product page that sells a premium blanket with photos, reviews and key points before the add-to-cart button, loaded a 369-variant catalog with consistent option names and color-matched photos, and tuned images, the video hero and app scripts until the store passed Core Web Vitals.',
    results: ['30 products and 369 variants set up with consistent options', '268 product photos matched to their colors', '12 collections organized around how shoppers browse', 'All three Core Web Vitals passed: LCP, INP and CLS'],
    client: 'Red Falcon Ranch',
    techStack: ['Shopify', 'Liquid', 'Shopify Checkout', 'Product Variants', 'Collection Filters', 'Core Web Vitals'],
    process: [
      { step: '01', title: 'Brand & Store Direction', description: 'Turned the ranch’s photography, earthy colors and hand-made feel into a storefront look carried through every page.' },
      { step: '02', title: 'Product & Collection Pages', description: 'Built a photo-led product page with reviews, key points, swatch buttons and detail tabs, and collection pages with filter and sort.' },
      { step: '03', title: 'Catalog Setup', description: 'Loaded 30 products and 369 variants with consistent option names, color-matched photos and 12 collections.' },
      { step: '04', title: 'Core Web Vitals', description: 'Handled the video hero’s first frame, image sizes and app scripts until LCP, INP and CLS all passed.' },
    ],
    gallery: [],
    seo: {
      title: 'Red Falcon Ranch Shopify Store Case Study | Vareweb',
      description: 'How Vareweb built the Shopify store for Red Falcon Ranch, an Idaho family ranch: storefront design, catalog setup with 369 variants, and Core Web Vitals passed.',
      ogImage: {
        url: 'https://res.cloudinary.com/np6wf7ks/image/upload/c_fill,w_1200,h_630,g_auto,q_auto/vareweb/portfolio/shopify-red-falcon-ranch/home-desktop.jpg',
        width: 1200,
        height: 630,
        alt: 'Red Falcon Ranch Shopify homepage with the Welcome Home hero of the ranch’s goats and guardian dogs',
      },
      publishedTime: '2026-12-03',
    },
  },

  {
    slug: 'woocommerce-honey-lane-farms',
    title: 'Honey Lane Farms - WooCommerce Build',
    categories: ['eCommerce'],
    featured: true,
    description: 'A Kentucky goat milk soap farm\'s WooCommerce store: 41 products in 14 categories and Core Web Vitals passed on shared hosting.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1796308294/vareweb/portfolio/woocommerce-honey-lane-farms/home-desktop.webp',
    challenge: 'Honey Lane Farms is a family farm in Louisville, Kentucky that makes goat milk soap, body butter, lotion and honey. It needed a store that felt handmade, made 41 products easy to browse, and loaded fast on an affordable shared hosting plan instead of an expensive server.',
    solution: 'We built the WordPress and WooCommerce store with warm farm colors and cream product cards, added Apple Pay and Google Pay to the product page, organized the catalog into five main categories with subcategories, configured Yoast SEO, and tuned LiteSpeed Cache, images, scripts and Cloudflare until the site passed Core Web Vitals on shared hosting.',
    results: ['41 products set up in 14 categories', '84 product photos optimized and sized per screen', 'Apple Pay and Google Pay on product pages', 'All three Core Web Vitals passed on shared hosting'],
    client: 'Honey Lane Farms',
    techStack: ['WordPress', 'WooCommerce', 'LiteSpeed Cache', 'Cloudflare', 'Yoast SEO', 'Core Web Vitals'],
    process: [
      { step: '01', title: 'Store Design', description: 'Carried the farm’s colors, goat logo and cream product cards from the homepage through every category and product page.' },
      { step: '02', title: 'Catalog Setup', description: 'Loaded 41 products into five main categories with subcategories, matching the menu, breadcrumbs and category pages.' },
      { step: '03', title: 'SEO & Checkout', description: 'Configured Yoast SEO titles, breadcrumbs, sitemaps and structured data, and added Apple Pay and Google Pay.' },
      { step: '04', title: 'Core Web Vitals', description: 'Tuned LiteSpeed Cache, images, deferred scripts and Cloudflare until LCP, INP and CLS all passed on shared hosting.' },
    ],
    gallery: [],
    seo: {
      title: 'Honey Lane Farms WooCommerce Store Case Study | Vareweb',
      description: 'How Vareweb built the WooCommerce store for Honey Lane Farms, a Kentucky goat milk soap maker, and passed Core Web Vitals on shared hosting with LiteSpeed Cache.',
      ogImage: {
        url: 'https://res.cloudinary.com/np6wf7ks/image/upload/c_fill,w_1200,h_630,g_auto,q_auto/vareweb/portfolio/woocommerce-honey-lane-farms/home-desktop.jpg',
        width: 1200,
        height: 630,
        alt: 'Honey Lane Farms WooCommerce homepage with the Farm-Fresh Skincare hero and goat milk soap banner',
      },
      publishedTime: '2026-12-03',
    },
  },

  {
    slug: 'gohighlevel-erics-pressure-washing',
    title: 'Eric’s Pressure Washing - GoHighLevel Automation',
    categories: ['GHL Automation'],
    featured: true,
    description: 'Missed-call text-back and automated review requests in GoHighLevel for a one-owner pressure washing and lawn care business in Zephyrhills, FL.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/v1796308849/vareweb/portfolio/gohighlevel-erics-pressure-washing/home-desktop.webp',
    challenge: 'Eric’s Pressure Washing and Lawn Care serves Zephyrhills, Wesley Chapel and Dade City, Florida, and Eric runs it himself. Every call to action on the website leads to the phone, but while he was out on jobs more than 100 calls went unanswered, with no record of who had called and no consistent way to ask for reviews.',
    solution: 'We set up GoHighLevel with a missed-call text-back workflow that replies from the business number, saves the caller as a contact, adds them to the pipeline and alerts Eric, plus a review workflow that texts every completed job a Google review link and follows up by email.',
    results: ['100+ missed calls now answered with an instant text', 'Every caller saved as a contact with full conversation history', 'Review requests sent by SMS with an email reminder', 'One pipeline from new lead to completed job'],
    client: 'Eric’s Pressure Washing and Lawn Care',
    techStack: ['GoHighLevel CRM', 'Missed-Call Text Back', 'SMS Automation', 'Email Automation', 'Review Requests', 'Pipelines'],
    process: [
      { step: '01', title: 'Lead Path Review', description: 'Confirmed that every call to action on the site leads to the phone, making missed calls the one gap to close.' },
      { step: '02', title: 'Missed-Call Text-Back', description: 'Built the workflow that texts back, creates the contact, opens a New Lead opportunity and notifies Eric.' },
      { step: '03', title: 'Review Requests', description: 'Built the completed-job workflow: an SMS with a Google review link, a wait, and an email reminder if no review is left.' },
      { step: '04', title: 'Pipeline & Inbox', description: 'Set up a simple pipeline and the shared inbox so Eric can run follow-up from the mobile app between jobs.' },
    ],
    gallery: [],
    seo: {
      title: 'GoHighLevel Missed-Call Automation Case Study | Vareweb',
      description: 'How Vareweb set up GoHighLevel for Eric’s Pressure Washing in Zephyrhills, FL: missed-call text-back, review requests by SMS and email, and one place to track every lead.',
      ogImage: {
        url: 'https://res.cloudinary.com/np6wf7ks/image/upload/c_fill,w_1200,h_630,g_auto,q_auto/vareweb/portfolio/gohighlevel-erics-pressure-washing/home-desktop.jpg',
        width: 1200,
        height: 630,
        alt: 'Eric’s Pressure Washing and Lawn Care homepage with Call Us Now and Schedule Appointment buttons',
      },
      publishedTime: '2026-12-03',
    },
  },

  {
    slug: 'dental-seo-little-river-family-dental',
    title: 'Little River Family Dental - Healthcare SEO',
    categories: ['SEO'],
    featured: true,
    description: 'Ten months of dental SEO for a Woodstock, GA family practice: 42 technical fixes, 18 service pages, 8 patient articles and 126 backlinks.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/f_auto,q_auto,c_limit,w_1600/v1796824802/vareweb/portfolio/dental-seo-little-river-family-dental/cover-dentist-patient.jpg',
    challenge: 'Little River Family Dental is a family practice in Woodstock, Georgia. Its site worked for patients but was hard for search engines to read and trust: 23 broken internal links, 18 duplicate titles and descriptions, 47 images without alt text, and 18 directory listings with the wrong name, address or phone.',
    solution: 'From August 2025 to May 2026 we resolved 42 technical issues, added Dentist and supporting structured data, optimized 18 service pages and rewrote 32 meta titles and descriptions, published 8 patient-focused articles, built 126 backlinks from 48 domains, and cleaned up local citations and the Google Business Profile across five nearby cities.',
    results: ['42 technical SEO issues resolved', '18 service pages and 32 meta titles and descriptions optimized', '8 patient-focused articles published', '126 backlinks from 48 domains', '35 new local citations and 18 corrected'],
    client: 'Little River Family Dental',
    techStack: ['Technical SEO', 'Local SEO', 'Google Business Profile', 'Schema Markup', 'Content Marketing', 'Link Building'],
    process: [
      { step: '01', title: 'Audit & Research', description: 'A full site audit, 250+ keywords researched, 45 primary keywords chosen and five competing practices analyzed.' },
      { step: '02', title: 'Technical Fixes', description: 'Resolved 42 technical issues, fixed broken links, compressed and described 65 images and added structured data.' },
      { step: '03', title: 'On-page & Content', description: 'Optimized 18 service pages, rewrote 32 titles and descriptions, and published 8 articles answering patient questions.' },
      { step: '04', title: 'Local & Links', description: 'Built 35 citations, corrected 18, posted 30 GBP updates and earned 126 backlinks from 48 domains.' },
    ],
    gallery: [],
    seo: {
      title: 'Little River Family Dental SEO Case Study | Vareweb',
      description: 'The dental SEO work Vareweb did for Little River Family Dental in Woodstock, GA: 42 technical fixes, 18 service pages, 8 patient articles and 126 backlinks over 10 months.',
      ogImage: {
        url: 'https://res.cloudinary.com/np6wf7ks/image/upload/c_fill,w_1200,h_630,g_auto,q_auto/vareweb/portfolio/dental-seo-little-river-family-dental/cover-dentist-patient.jpg',
        width: 1200,
        height: 630,
        alt: 'A dentist talking with a smiling patient in a bright, modern dental treatment room',
      },
      publishedTime: '2026-12-03',
    },
  },

  {
    slug: 'hvac-seo-lb-heating-and-cooling',
    title: 'LB Heating and Cooling - Home Services SEO',
    categories: ['SEO'],
    featured: true,
    description: 'Nineteen months of HVAC SEO for a family-owned Indianapolis heating and cooling company: 46 technical fixes, 16 service pages, 8 articles and 164 backlinks.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/f_auto,q_auto,c_limit,w_1600/v1796824803/vareweb/portfolio/hvac-seo-lb-heating-and-cooling/cover-ac-service.jpg',
    challenge: 'LB Heating and Cooling serves homes and light commercial buildings in Indianapolis, where HVAC demand follows the weather: furnace searches climb in late fall and AC searches in the first hot weeks. The site had 19 broken internal links, 16 duplicate titles and descriptions and 36 images without alt text, and its pages, listings and Google Business Profile weren’t working together ahead of each season.',
    solution: 'From August 2024 to February 2026 we ran two full audits, resolved 46 technical issues, optimized 16 service and location pages, rewrote 28 titles and descriptions, added 114 internal links, published 8 articles, built 164 backlinks from 65 domains, added 42 local citations, corrected 21 more and posted 48 Google Business Profile updates.',
    results: ['46 technical SEO issues resolved', '16 service and location pages optimized', '8 articles published and 114 internal links added', '164 backlinks from 65 domains', '42 new local citations, 21 corrected and 48 GBP posts'],
    client: 'LB Heating and Cooling',
    techStack: ['Technical SEO', 'Local SEO', 'Google Business Profile', 'Schema Markup', 'Content Marketing', 'Link Building'],
    process: [
      { step: '01', title: 'Audit & Research', description: 'Two full audits, 320+ keywords researched, 52 primary keywords chosen and five competing HVAC companies analyzed.' },
      { step: '02', title: 'Technical Fixes', description: 'Resolved 46 technical issues, fixed broken links, compressed and described 58 images and added structured data.' },
      { step: '03', title: 'On-page & Content', description: 'Optimized 16 service and location pages, rewrote 28 titles and descriptions and published 8 articles.' },
      { step: '04', title: 'Local & Links', description: 'Built 42 citations, corrected 21, posted 48 GBP updates and earned 164 backlinks from 65 domains.' },
    ],
    gallery: [],
    seo: {
      title: 'LB Heating and Cooling HVAC SEO Case Study | Vareweb',
      description: 'The HVAC SEO work Vareweb did for LB Heating and Cooling in Indianapolis over 19 months: 46 technical fixes, 16 service pages, 8 articles and 164 backlinks.',
      ogImage: {
        url: 'https://res.cloudinary.com/np6wf7ks/image/upload/c_fill,w_1200,h_630,g_auto,q_auto/vareweb/portfolio/hvac-seo-lb-heating-and-cooling/cover-ac-service.jpg',
        width: 1200,
        height: 630,
        alt: 'An HVAC technician connecting a service hose to an outdoor air conditioning unit',
      },
      publishedTime: '2026-12-03',
    },
  },

  {
    slug: 'shopify-meanwhile-back-on-the-farm',
    title: 'Meanwhile Back on the Farm - Shopify Build',
    categories: ['eCommerce'],
    featured: true,
    description: 'A Shopify store for a Lynchburg, Virginia maker of waxed canvas and leather bags: 50+ products, collection pages built for SEO and AEO, and Core Web Vitals passed.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/f_auto,q_auto,c_limit,w_1600/v1796827394/vareweb/portfolio/shopify-meanwhile-back-on-the-farm/home-desktop.webp',
    challenge: 'Meanwhile Back on the Farm hand sews waxed canvas and leather bags in Lynchburg, Virginia. It needed a Shopify store that let its lifestyle photography lead, a full catalog on launch, collection pages that search engines and AI answer engines could read and quote, and fast load times despite large photos and several apps.',
    solution: 'We built the store from scratch on an Online Store 2.0 theme shaped around the brand, uploaded 50+ products with descriptions, carry options, galleries and add-on items, wrote titles, meta descriptions and intros for each collection, tuned images, loading order and app scripts until the store passed Core Web Vitals, and wrote 8 posts for the brand’s blog.',
    results: ['Shopify store built from scratch', '50+ products uploaded with full listings', 'Collection pages optimized for SEO and AEO', 'All three Core Web Vitals passed: LCP, INP and CLS', '8 blog posts written and published'],
    client: 'Meanwhile Back on the Farm',
    techStack: ['Shopify', 'Online Store 2.0', 'Liquid', 'Shopify Checkout', 'Collection SEO', 'Core Web Vitals'],
    process: [
      { step: '01', title: 'Store Build', description: 'Built the storefront on an Online Store 2.0 theme around the rooster logo, a split menu and photography-led sections.' },
      { step: '02', title: 'Catalog Upload', description: 'Uploaded 50+ products with descriptions, carry options, photo galleries, pricing and one-click add-on items.' },
      { step: '03', title: 'Collection SEO & AEO', description: 'Wrote a title tag, meta description, H1 and short quotable intro for each collection page.' },
      { step: '04', title: 'Speed & Content', description: 'Tuned images, loading order and app scripts to pass Core Web Vitals, and published 8 blog posts.' },
    ],
    gallery: [],
    seo: {
      title: 'Meanwhile Back on the Farm Shopify Store Case Study | Vareweb',
      description: 'How Vareweb built the Shopify store for Meanwhile Back on the Farm, a Virginia bag maker: store build, 50+ products uploaded, collection pages optimized for SEO and AEO, Core Web Vitals passed and 8 blog posts.',
      ogImage: {
        url: 'https://res.cloudinary.com/np6wf7ks/image/upload/c_fill,w_1200,h_630,g_auto,q_auto/vareweb/portfolio/shopify-meanwhile-back-on-the-farm/home-desktop.jpg',
        width: 1200,
        height: 630,
        alt: 'Meanwhile Back on the Farm Shopify homepage with the Holiday Shop and gift collections',
      },
      publishedTime: '2026-12-03',
    },
  },

  {
    slug: 'shopify-soaps-by-a-chemist',
    title: 'Soaps by a Chemist - Shopify Build',
    categories: ['eCommerce'],
    featured: true,
    description: 'A Shopify store for a San Diego maker of small-batch handmade soap: 150+ products, collection pages and meta tags built for SEO and AEO, an 8-post blog topic cluster and Core Web Vitals passed.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/f_auto,q_auto,c_limit,w_1600/v1796837759/vareweb/portfolio/shopify-soaps-by-a-chemist/home-desktop.webp',
    challenge: 'Soaps by a Chemist is run by one San Diego chemist who makes small-batch, cold process soap that cures for four to six weeks. She needed a store that sells, explains and gets found without her: a full catalog online, collection pages that rank for gift and scent searches, and content that shows a chemist’s expertise.',
    solution: 'We built the Shopify store from scratch in the brand’s teal and serif type, uploaded 150+ products with photos, scents, full ingredients and prices, wrote plain-language intros for every collection, rewrote meta titles and descriptions across collections and key pages, published an 8-post blog topic cluster linked to the collections, and tuned images, load order and app scripts until the store passed Core Web Vitals.',
    results: ['Shopify store built from scratch', '150+ products uploaded with full listings', 'Collection pages and meta tags optimized for SEO and AEO', '8-post blog topic cluster published', 'All three Core Web Vitals passed: LCP, INP and CLS'],
    client: 'Soaps by a Chemist',
    techStack: ['Shopify', 'Liquid', 'Shopify Checkout', 'Collection SEO', 'AEO', 'Core Web Vitals'],
    process: [
      { step: '01', title: 'Store Build', description: 'Built the storefront in the brand’s teal and serif type, with menus grouped the way people shop for soap.' },
      { step: '02', title: 'Catalog Upload', description: 'Uploaded 150+ bars, gift sets, lip balms, clay masks and soap dishes with photos, scent, ingredients and price.' },
      { step: '03', title: 'Collection SEO & AEO', description: 'Wrote a quotable intro for every collection and unique meta titles and descriptions across key pages.' },
      { step: '04', title: 'Content & Speed', description: 'Published an 8-post topic cluster linked to the collections and tuned the store to pass Core Web Vitals.' },
    ],
    gallery: [],
    seo: {
      title: 'Soaps by a Chemist Shopify Store Case Study | Vareweb',
      description: 'How Vareweb built the Shopify store for Soaps by a Chemist, a San Diego handmade soap maker: 150+ products uploaded, collection pages and meta tags optimized for SEO and AEO, an 8-post blog topic cluster and Core Web Vitals passed.',
      ogImage: {
        url: 'https://res.cloudinary.com/np6wf7ks/image/upload/c_fill,w_1200,h_630,g_auto,q_auto/vareweb/portfolio/shopify-soaps-by-a-chemist/home-desktop.jpg',
        width: 1200,
        height: 630,
        alt: 'Soaps by a Chemist Shopify homepage',
      },
      publishedTime: '2026-12-03',
    },
  },

  {
    slug: 'woocommerce-honey-bee-soap-co',
    title: 'Honey Bee Soap Co - WooCommerce Build',
    categories: ['eCommerce'],
    featured: true,
    description: 'A WooCommerce store for a handmade soap and candle brand: 40+ products, technical SEO with Rank Math, WebP images, caching, an 8-post blog topic cluster and Core Web Vitals passed.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/f_auto,q_auto,c_limit,w_1600/v1796838290/vareweb/portfolio/woocommerce-honey-bee-soap-co/home-desktop.webp',
    challenge: 'Honey Bee Soap Co sells handmade soap and soy candles. They needed a store built from scratch, a full catalog online, and the SEO groundwork WordPress leaves to you: meta tags, schema, alt text, image weight and caching, plus content that brings in shoppers before they are ready to buy.',
    solution: 'We built the WooCommerce store from scratch, uploaded 40+ products with copy, prices and photos, configured Rank Math for sitemaps, schema, breadcrumbs and redirects, wrote unique meta titles and descriptions, optimized the soap and candle category pages, added descriptive alt text, converted heavy JPG and PNG images to WebP, set up page and browser caching, and published an 8-post blog topic cluster linked to the categories and products.',
    results: ['WooCommerce store built from scratch', '40+ products uploaded with full listings', 'Category pages and meta tags optimized with Rank Math', 'Images converted to WebP with descriptive alt text', '8-post blog topic cluster published', 'All three Core Web Vitals passed'],
    client: 'Honey Bee Soap Co',
    techStack: ['WordPress', 'WooCommerce', 'Rank Math', 'WebP', 'Caching', 'Core Web Vitals'],
    process: [
      { step: '01', title: 'Store Build', description: 'Designed and built the WooCommerce store from scratch for soap and candle shoppers.' },
      { step: '02', title: 'Catalog Upload', description: 'Uploaded 40+ products with copy, prices and photos, organized into soap and candle categories.' },
      { step: '03', title: 'Technical SEO', description: 'Configured Rank Math, wrote unique meta tags, optimized category pages and added descriptive alt text.' },
      { step: '04', title: 'Speed & Content', description: 'Converted images to WebP, set up caching and published an 8-post topic cluster linked to the shop.' },
    ],
    gallery: [],
    seo: {
      title: 'Honey Bee Soap Co WooCommerce Store Case Study | Vareweb',
      description: 'How Vareweb built the WooCommerce store for Honey Bee Soap Co: 40+ products uploaded, category pages and meta tags optimized, Rank Math, alt text, WebP images, caching, an 8-post topic cluster and Core Web Vitals passed.',
      ogImage: {
        url: 'https://res.cloudinary.com/np6wf7ks/image/upload/c_fill,w_1200,h_630,g_auto,q_auto/vareweb/portfolio/woocommerce-honey-bee-soap-co/home-desktop.jpg',
        width: 1200,
        height: 630,
        alt: 'Honey Bee Soap Co WooCommerce homepage',
      },
      publishedTime: '2026-12-03',
    },
  },
  {
    slug: 'woocommerce-its-about-time-boutique',
    title: 'It’s About Time Boutique - WooCommerce Build',
    categories: ['eCommerce'],
    featured: true,
    description: 'A WooCommerce store for a Cartersville, GA watch and jewelry boutique: 40+ products, brand category SEO with Yoast, WebP images, caching, Google Tag Manager lead tracking, 8 blog posts and Core Web Vitals passed.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/f_auto,q_auto,c_limit,w_1600/v1796838749/vareweb/portfolio/woocommerce-its-about-time-boutique/home-desktop.webp',
    challenge: 'It’s About Time Boutique is a watch, jewelry, clock and gift shop in Historic Downtown Cartersville, Georgia. They needed a store built from scratch, their catalog online, category pages that rank for the brands shoppers search by name, and a way to see which sales the website was creating, including the calls and visits that never show up as online orders.',
    solution: 'We built the WooCommerce store from scratch, uploaded 40+ products, gave every brand and product type its own optimized category page with intro copy, configured Yoast SEO, wrote unique meta titles and descriptions, updated alt text, converted product photos to WebP, set up caching, published an 8-post blog topic cluster, and set up Google Tag Manager with GA4 events for phone clicks, form leads and the full purchase funnel.',
    results: ['WooCommerce store built from scratch', '40+ products uploaded with full listings', 'Brand and category pages optimized with Yoast SEO', 'Google Tag Manager and GA4 lead and conversion tracking', '8-post blog topic cluster published', 'All three Core Web Vitals passed'],
    client: 'It’s About Time Boutique',
    techStack: ['WordPress', 'WooCommerce', 'Yoast SEO', 'Google Tag Manager', 'GA4', 'WebP', 'Caching'],
    process: [
      { step: '01', title: 'Store Build', description: 'Designed and built the WooCommerce store from scratch around the boutique’s look.' },
      { step: '02', title: 'Catalog & Categories', description: 'Uploaded 40+ watches, jewelry and gifts and built optimized brand and product-type category pages.' },
      { step: '03', title: 'Technical SEO & Speed', description: 'Configured Yoast, wrote meta tags and alt text, converted images to WebP and set up caching.' },
      { step: '04', title: 'Tracking & Content', description: 'Set up GTM and GA4 events for calls, leads and purchases, and published an 8-post topic cluster.' },
    ],
    gallery: [],
    seo: {
      title: 'It’s About Time Boutique WooCommerce Case Study | Vareweb',
      description: 'How Vareweb built the WooCommerce store for It’s About Time Boutique in Cartersville, GA: 40+ products, category SEO, Yoast, meta tags, alt text, WebP, caching, GTM and lead tracking, 8 blog posts and Core Web Vitals passed.',
      ogImage: {
        url: 'https://res.cloudinary.com/np6wf7ks/image/upload/c_fill,w_1200,h_630,g_auto,q_auto/vareweb/portfolio/woocommerce-its-about-time-boutique/home-desktop.jpg',
        width: 1200,
        height: 630,
        alt: 'It’s About Time Boutique WooCommerce homepage',
      },
      publishedTime: '2026-12-03',
    },
  },
  {
    slug: 'ghl-automation-drain-mechanics',
    title: 'Drain Mechanics - GoHighLevel Automation',
    categories: ['GHL Automation'],
    featured: true,
    description: 'Turning missed calls into booked plumbing jobs with a 21-day GoHighLevel automation build.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/drain-mechanics/hero-truck-signage.jpg',
    challenge: 'Drain Mechanics needed more than a contact form and a phone number. As a plumbing, septic, backflow, and emergency-service contractor, the business receives high-intent enquiries from homeowners, builders, and commercial customers who often need help now - not after the office catches up. Vareweb mapped that demand into a GoHighLevel automation system built around speed-to-lead, job-type routing, quote follow-up, service reminders, and review generation.',
    solution: 'The system was designed around how a field-service team actually works. Leads come in while technicians are driving, on jobs, or after hours. Every automation had to protect response time while keeping office staff in control.',
    results: [
      '24/7 missed-call and emergency enquiry response coverage',
      '6 core workflows built for lead capture, booking, reminders, and reviews',
      '3 dedicated pipelines for service calls, septic, and builder bids',
      '90s target acknowledgement window for new urgent enquiries',
    ],
    client: 'Drain Mechanics',
    techStack: ['GoHighLevel CRM', 'Opportunities', 'Conversations', 'SMS Automation', 'Missed-Call Text Back', 'Pipeline Reporting'],
    process: [
      { step: '01', title: 'Lead Path Mapping', description: 'Mapped how enquiries come in and how each should move through the business.' },
      { step: '02', title: 'CRM & Pipeline Setup', description: 'Structured the GHL account so the team could see lead stage, job type, source, urgency, and owner at a glance.' },
      { step: '03', title: 'Workflow Deployment', description: 'Built the workflows that handle the repetitive parts of the customer journey without removing staff control.' },
      { step: '04', title: 'Testing & Handoff', description: 'Tested every trigger, message, branch, and pipeline movement before handing the system to the team.' },
    ],
    gallery: [
      'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/drain-mechanics/hero-truck-signage.jpg',
      'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/drain-mechanics/fleet-trucks.jpg',
    ],
    testimonial: {
      quote: 'The goal was simple: when a homeowner has a leak, a clog, or a septic problem, the system should respond before that customer feels ignored. Good automation does not sound like automation. It sounds like a business that is paying attention.',
      author: 'Vareweb Automation Team',
      role: 'GoHighLevel CRM & Workflow Build',
    },
  },

];
