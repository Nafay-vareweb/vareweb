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
}

export const portfolioItems: PortfolioItem[] = [
  {
    slug: 'ghl-automation-yola-fawaz-chiropractic',
    title: 'GHL Automation - Dr. Yola Fawaz Chiropractic',
    categories: ['GHL Automation'],
    featured: true,
    description: 'From voicemail and no-shows to a chiropractic practice running on autopilot.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: '/portfolio/ghl-automation-yola-fawaz-chiropractic/hero-adjustment.jpg',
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
    coverImage: '/portfolio/jackets-collection/hero-black-leather.png',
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
    coverImage: '/portfolio/viking-coffee/hero-flag.webp',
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
    coverImage: '/portfolio/viara-journeys/desktop-capture.jpg',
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
    coverImage: '/portfolio/sehat-door-seo/hero-doctor-home-visit.jpg',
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
    coverImage: '/portfolio/josie-owusu-realty-seo/hero-home-exterior.jpg',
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
    slug: 'wix-ghl-spoken-med-spa',
    title: 'Spoken Med Spa - Wix Website + GoHighLevel Automation',
    categories: ['Web Design', 'GHL Automation'],
    featured: true,
    description: 'A full Wix rebuild paired with GoHighLevel workflows behind every booking.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: '/portfolio/wix-ghl-spoken-med-spa/hero-treatment-room.jpg',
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
    gallery: ['/portfolio/wix-ghl-spoken-med-spa/brand-logo.jpg'],
  },

  {
    slug: 'ghl-heard-recovery-nonprofit',
    title: 'HEARD / Still Standing RCO - GoHighLevel Nonprofit Website',
    categories: ['GHL Automation'],
    featured: true,
    description: 'A donation-first GoHighLevel site for a Southwest Arkansas recovery nonprofit.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: '/portfolio/ghl-heard-recovery-nonprofit/hero-community-support.jpg',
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
    gallery: ['/portfolio/ghl-heard-recovery-nonprofit/gallery-donation-drive.jpg', '/portfolio/ghl-heard-recovery-nonprofit/brand-logo.png'],
  },

  {
    slug: 'web-design-agl-drone-imagery',
    title: 'AGL Drone Imagery - Website Design',
    categories: ['Web Design'],
    featured: true,
    description: 'A credibility-first website for a veteran-owned, FAA-certified drone imagery company.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: '/portfolio/web-design-agl-drone-imagery/hero-drone-operator.jpg',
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
    gallery: ['/portfolio/web-design-agl-drone-imagery/owner-portrait.webp', '/portfolio/web-design-agl-drone-imagery/faa-certification.webp', '/portfolio/web-design-agl-drone-imagery/brand-logo.png'],
  },

];
