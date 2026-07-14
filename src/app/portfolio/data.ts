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
    slug: 'solstice-dental',
    title: 'Solstice Dental',
    categories: ['SEO'],
    featured: true,
    description: 'From page 3 to #1, in eight months.',
    gradient: 'from-cyan-600 via-teal-600 to-emerald-600',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    challenge: 'Solstice Dental had a strong practice and an invisible website. Here\'s the technical audit, content strategy, and link program that took their highest-value keywords from page three to the top of page one - and what it did to new patient bookings.',
    solution: 'We built a topical authority map across every service Solstice offers, fixed the technical issues actively suppressing their existing pages, and ran a disciplined link-building program targeting genuine dental and local authority sites.',
    results: ['312% organic traffic growth', '47 page-1 keyword rankings', '+185% new patient inquiries', '89 referring domains earned'],
    client: 'Solstice Dental',
    techStack: ['Technical SEO', 'Content Strategy', 'Link Building', 'Schema Markup', 'Google Search Console', 'Ahrefs'],
    process: [
      { step: '01', title: 'Technical & Competitive Audit', description: 'Full-site crawl, keyword cannibalization mapping, and a competitor gap analysis.' },
      { step: '02', title: 'Technical Fixes & Site Restructure', description: '301 redirect mapping to resolve cannibalization, schema implementation, and a full site architecture rebuild.' },
      { step: '03', title: 'Content Production & Internal Linking', description: 'Service and location pages rewritten around real search intent.' },
      { step: '04', title: 'Link Building & Authority Growth', description: 'Ongoing outreach campaign building 89 referring domains from genuinely relevant dental, healthcare, and local Dallas sources.' },
    ],
    gallery: [],
    testimonial: {
      quote: 'We\'d spent years assuming patients just weren\'t searching for dentists in our area. The truth was they were searching constantly - they just couldn\'t find us. Vareweb didn\'t just fix our rankings, they fixed a blind spot in how we understood our own business.',
      author: 'Dr. Priya Nair',
      role: 'Owner, Solstice Dental'
    }
  },
  {
    slug: 'pulse-fit',
    title: 'Pulse Fit',
    categories: ['Mobile Apps'],
    featured: true,
    description: 'From a sketch on a napkin to 120,000 downloads.',
    gradient: 'from-blue-600 via-cyan-600 to-teal-600',
    pattern: 'radial-gradient(circle at 40% 60%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200',
    challenge: 'Pulse Fit came to us with a business plan and a vision for a smarter way to track strength training - but no app, no backend, and no existing user base. Here\'s how we built it from a blank screen to a top-rated fitness app.',
    solution: 'We started with clickable prototypes, not code - testing the core logging flow with real lifters before committing to a single screen of production work. We built Pulse Fit in React Native, sharing one codebase across iOS and Android while still hitting native performance on the screens that mattered most.',
    results: ['120K+ downloads in 6 months', '4.8★ App Store rating', '41% Day-30 user retention', '99.8% crash-free sessions'],
    client: 'Pulse Fit',
    techStack: ['React Native', 'Firebase', 'TypeScript', 'Figma', 'TestFlight', 'Play Console'],
    process: [
      { step: '01', title: 'Discovery & Product Strategy', description: 'Founder workshops, competitor teardown, and technical feasibility scoping.' },
      { step: '02', title: 'Prototyping & User Testing', description: 'Clickable prototypes tested with real gym-goers, refining the core logging flow three times.' },
      { step: '03', title: 'UI Design & Design System', description: 'A full design system built for both platforms, with the live workout logger getting disproportionate design attention.' },
      { step: '04', title: 'Development & Backend Build', description: 'React Native build alongside a Firebase backend, with weekly TestFlight and Play Console beta builds.' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=1200',
    ],
    testimonial: {
      quote: 'We came to Vareweb with a notebook full of ideas and no app at all. Six months later we had something that felt genuinely better than the apps we used to recommend to our own clients.',
      author: 'Marcus Webb',
      role: 'Co-Founder, Pulse Fit'
    }
  },
  {
    slug: 'aurelio-home',
    title: 'Aurelio Home',
    categories: ['Web Design'],
    featured: true,
    description: 'A dated storefront became Aurelio\'s best salesperson.',
    gradient: 'from-amber-600 via-orange-700 to-rose-800',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    coverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200',
    challenge: 'Aurelio Home, a Dallas-based furniture and interior design brand, came to us with a five-year-old WordPress site that no longer matched the quality of their showroom - or their prices. Here\'s how we rebuilt it from the ground up.',
    solution: 'We rebuilt the site from the ground up on Webflow with a custom CMS, focusing on visual storytelling, product photography integration, and a seamless quote-request flow.',
    results: ['+210% organic traffic within 90 days', '+65% quote requests from the website', 'Page load time dropped from 8s to 1.4s', 'Bounce rate reduced by 48%'],
    client: 'Aurelio Home',
    techStack: ['Webflow', 'Custom CMS', 'GSAP', 'Figma', 'Google Analytics 4', 'Cloudflare'],
    process: [
      { step: '01', title: 'Discovery', description: 'Showroom visit, competitor audit, and customer journey mapping.' },
      { step: '02', title: 'Design', description: 'High-fidelity Figma mockups with editorial-style layouts.' },
      { step: '03', title: 'Development', description: 'Webflow build with custom CMS collections.' },
      { step: '04', title: 'Launch', description: 'SEO migration, 301 redirects, and performance monitoring.' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1200',
    ],
    testimonial: {
      quote: 'The new site finally feels like walking into our showroom. Customers tell us they already know what they want before they visit.',
      author: 'Marco Aurelio',
      role: 'Founder, Aurelio Home'
    }
  },

  {
    slug: 'ghl-automation-meridian-roofing',
    title: 'GHL Automation - Meridian Roofing',
    categories: ['GHL Automation'],
    featured: true,
    description: 'From missed calls to a fully automated lead machine.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
    challenge: 'Meridian Roofing was losing leads they never knew they had. Storm-season ad campaigns were driving inquiries, but with a 4–6 hour average response time and no CRM pipeline, competitors were closing jobs Meridian had already paid to generate.',
    solution: 'We built a complete GHL automation system covering instant lead response, a 7-stage CRM pipeline, appointment booking sequences, a digital proposal flow, and an automated reputation engine - all going live in 6 weeks.',
    results: ['312% more booked appointments in 90 days', '47s average lead response time', '$284K revenue tracked through GHL pipelines', '89 new Google reviews in 6 months'],
    client: 'Meridian Roofing',
    techStack: ['GoHighLevel', 'CRM Automation', 'SMS/Email Sequences', 'Funnel Builder', 'Reputation Management', 'Webhook Integrations'],
    process: [
      { step: '01', title: 'Account Setup & Audit', description: 'GHL account configuration, existing tool audit, and system architecture planning.' },
      { step: '02', title: 'CRM Pipeline & Stage Logic', description: 'Built a 7-stage pipeline from New Lead to Job Complete with ownership and notification rules.' },
      { step: '03', title: 'Automation Sequences', description: 'Lead response, follow-up, appointment reminder, and review request sequences built and tested.' },
      { step: '04', title: 'Funnel & Proposal Flow', description: 'Custom landing pages and digital proposal delivery with automated follow-up cadences.' },
      { step: '05', title: 'Integrations & Testing', description: 'Webhook triggers, calendar sync, and end-to-end sequence testing with real lead data.' },
      { step: '06', title: 'Go-Live & Team Training', description: 'Full team onboarding, recorded walkthroughs, and live support through the first week.' },
    ],
    gallery: [],
    testimonial: {
      quote: 'Before Vareweb set up our GHL system, we were losing jobs we didn\'t even know we\'d lost. Now every lead gets a response in under a minute, our team knows exactly what stage every deal is in, and the reviews just come in automatically.',
      author: 'Marcus Reid',
      role: 'Owner, Meridian Roofing'
    }
  },

  {
    slug: 'ghl-automation-yola-fawaz-chiropractic',
    title: 'GHL Automation - Dr. Yola Fawaz Chiropractic',
    categories: ['GHL Automation'],
    featured: true,
    description: 'From voicemail and no-shows to a chiropractic practice running on autopilot.',
    gradient: 'from-vare-purple via-purple-700 to-vare-pink',
    pattern: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 50%)',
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

];
