import {
  Monitor, Smartphone, RefreshCw, Palette, Search, ShoppingCart,
  Code, Zap, TrendingUp, Layers, CheckCircle2,
  BarChart3, Globe, Server, Shield, Target, Users,
  FileText, Megaphone, Share2, PenTool, BookOpen, Database,
  AppWindow, Rocket, Eye, Layout, Settings, Star,
  MessageSquare, Mic, Headphones,
  Calendar, Phone, PhoneIncoming, PhoneOutgoing, PhoneForwarded, PhoneCall,
  type LucideIcon,
} from 'lucide-react';

export interface ServiceFeature {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
  icon: LucideIcon;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  badge: string;
  icon: LucideIcon;
  color: string;
  heroDesc: string;
  layoutVariant?: string;
  overviewP1: string;
  overviewP2: string;
  highlights: string[];
  features: ServiceFeature[];
  process: ProcessStep[];
  technologies: string[];
  faqs: FAQ[];
  metaTitle: string;
  metaDesc: string;
  /** The layout renders its own JSON-LD, so the route skips its generic Service/Breadcrumb/FAQ schema. */
  ownSchema?: boolean;
}

export const servicesData: ServiceData[] = [
  // 1 ── Custom Web Design
  {
    slug: 'custom-web-design',
    title: 'Custom Web Design',
    layoutVariant: 'webdesign',
    badge: 'Bespoke Websites',
    icon: Monitor,
    color: 'from-purple-500 to-indigo-600',
    heroDesc: 'We craft stunning, one-of-a-kind websites tailored precisely to your brand identity, business goals, and target audience. Every pixel is purposeful, every interaction is intentional.',
    overviewP1: 'Our custom web design service goes far beyond templates and drag-and-drop builders. We begin every project with deep-dive discovery sessions to understand your brand personality, competitive landscape, and growth objectives. Our designers then create bespoke wireframes, mood boards, and high-fidelity mockups that reflect your unique value proposition and resonate with your ideal customers.',
    overviewP2: 'From dynamic landing pages to complex multi-page corporate websites, we build responsive, performance-optimized designs that look incredible on every device. Our collaborative design process includes multiple revision rounds, real-time previews, and pixel-perfect implementation to ensure the final product exceeds your expectations and drives measurable results.',
    highlights: ['100% original, template-free designs', 'Unlimited revision rounds included', 'Mobile-first responsive approach', 'SEO-optimized architecture', 'Fast load times under 3 seconds', 'Cross-browser compatibility guaranteed'],
    features: [
      { icon: Palette, title: 'Bespoke Visual Identity', desc: 'Custom color palettes, typography systems, and graphic elements designed exclusively for your brand to create a cohesive and memorable digital presence.' },
      { icon: Layout, title: 'Custom Page Layouts', desc: 'Unique page structures and component arrangements crafted for optimal content hierarchy, readability, and user engagement across every screen size.' },
      { icon: Zap, title: 'Interactive Animations', desc: 'Scroll-triggered animations, micro-interactions, and dynamic visual elements using GSAP and CSS that add polish without sacrificing performance.' },
      { icon: Eye, title: 'Conversion-Focused Design', desc: 'Strategic placement of CTAs, trust signals, and persuasive design patterns based on behavioral psychology and conversion rate optimization best practices.' },
      { icon: Code, title: 'Clean Semantic Code', desc: 'Well-structured HTML5 and CSS3 code that ensures accessibility, maintainability, and seamless integration with your CMS or backend systems.' },
      { icon: Globe, title: 'Multilingual Support', desc: 'Built-in support for multiple languages and RTL layouts, enabling your website to serve global audiences with culturally appropriate design adaptations.' },
    ],
    process: [
      { num: '01', title: 'Discovery & Strategy', desc: 'We conduct in-depth interviews, competitive audits, and audience research to define the project scope, creative direction, and measurable success metrics.', icon: Search },
      { num: '02', title: 'Wireframing & Design', desc: 'Our team creates low-fidelity wireframes, then evolves them into polished high-fidelity mockups with full interactivity and responsive breakpoints.', icon: Palette },
      { num: '03', title: 'Development & QA', desc: 'Frontend developers bring designs to life with pixel-perfect code, followed by rigorous cross-browser testing and performance optimization.', icon: Code },
      { num: '04', title: 'Launch & Iteration', desc: 'After a smooth deployment, we monitor analytics, gather user feedback, and implement data-driven improvements for ongoing optimization.', icon: Rocket },
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Figma', 'Adobe Creative Suite', 'Vercel', 'Cloudflare', 'Google Analytics'],
    faqs: [
      { question: 'How long does a custom web design project typically take?', answer: 'Most custom web design projects are completed within 4-8 weeks, depending on complexity. A simple 5-10 page website may take 4 weeks, while a complex multi-section site with custom animations and integrations can take 8+ weeks. We provide a detailed timeline during the discovery phase.' },
      { question: 'Will my website be unique or based on a template?', answer: 'Every website we create is 100% custom and built from scratch. We never use templates or pre-made themes. Your design is crafted specifically for your brand, ensuring a one-of-a-kind online presence that sets you apart from competitors.' },
      { question: 'How many revision rounds are included?', answer: 'We include unlimited revision rounds during the design phase. We believe in iterating until you are completely satisfied. Our collaborative approach ensures we are aligned at every step, which typically reduces the number of revisions needed.' },
      { question: 'Do you provide hosting and domain setup?', answer: 'Yes, we offer comprehensive hosting solutions including domain registration, SSL certificate setup, email configuration, and ongoing server management. We recommend and set up the best hosting infrastructure for your specific needs and traffic requirements.' },
      { question: 'Will my website be optimized for search engines?', answer: 'Absolutely. SEO is baked into our design and development process from day one. We implement semantic HTML, optimized meta tags, structured data markup, fast loading speeds, mobile responsiveness, and clean URL structures to give your site the best possible search engine visibility.' },
    ],
    metaTitle: 'Custom Web Design Services for Businesses | Vareweb',
    metaDesc: 'Vareweb delivers custom web design services for small businesses, B2B companies and enterprises, creating responsive websites built to convert and grow.',
  },

  // 2 ── Responsive Web Design
  {
    slug: 'responsive-web-design',
    title: 'Responsive Web Design',
    badge: 'Device-Adaptive',
    icon: Smartphone,
    color: 'from-blue-500 to-cyan-500',
    layoutVariant: 'responsivedesign',
    heroDesc: 'We create fluid, adaptive websites that deliver flawless experiences across every device and screen size - from smartphones to ultra-wide desktop monitors.',
    overviewP1: 'With over 60% of web traffic coming from mobile devices, responsive design is no longer optional - it is essential. Our mobile-first approach ensures your website performs brilliantly on the smallest screens first, then progressively enhances the experience for tablets, laptops, and large displays. We use fluid grids, flexible images, and CSS media queries to create layouts that adapt seamlessly to any viewport.',
    overviewP2: 'Our responsive design process includes extensive device testing across real iPhones, Android phones, iPads, and various desktop resolutions. We optimize touch targets for mobile interaction, ensure readable typography at every breakpoint, and implement performance-critical techniques like lazy loading and responsive images to deliver fast, engaging experiences regardless of the device being used.',
    highlights: ['Mobile-first design methodology', 'Tested on 50+ real devices', 'Touch-optimized interactions', 'Responsive images with WebP/AVIF', 'Sub-2-second mobile load times', 'Progressive web app capabilities'],
    features: [
      { icon: Smartphone, title: 'Mobile-First Approach', desc: 'Designs are conceived for small screens first, then scaled upward, ensuring every mobile user gets a premium experience without compromise or clutter.' },
      { icon: Monitor, title: 'Fluid Grid Systems', desc: 'Proportional grid layouts that flex and reflow based on viewport width, maintaining visual harmony and content hierarchy across all breakpoints.' },
      { icon: Zap, title: 'Performance Optimization', desc: 'Responsive images served in modern formats, critical CSS inlining, lazy loading, and code splitting to achieve blazing-fast load times on any connection speed.' },
      { icon: Eye, title: 'Adaptive Typography', desc: 'Fluid type scales using clamp() and modular scales that maintain readability from 320px mobile screens to 2560px ultra-wide displays.' },
      { icon: Layout, title: 'Flexible Navigation Patterns', desc: 'Context-aware navigation that transforms between hamburger menus, off-canvas drawers, and full horizontal navigation based on available screen space.' },
      { icon: Target, title: 'Touch-Friendly Interactions', desc: 'Optimized touch targets (minimum 44px), gesture support for swiping and scrolling, and elimination of hover-dependent elements on mobile devices.' },
    ],
    process: [
      { num: '01', title: 'Device Audit & Planning', desc: 'We analyze your current analytics to identify the most common devices and screen sizes used by your audience, then define an optimal breakpoint strategy.', icon: Search },
      { num: '02', title: 'Mobile-First Design', desc: 'Starting from the smallest viewport, we design and prototype the mobile experience before expanding to tablet and desktop layouts with progressive enhancement.', icon: Palette },
      { num: '03', title: 'Cross-Device Development', desc: 'Developers implement fluid layouts with CSS Grid, Flexbox, and container queries, then rigorously test on physical devices across all major platforms.', icon: Code },
      { num: '04', title: 'Performance & Launch', desc: 'We run Lighthouse audits, optimize Core Web Vitals, implement responsive image strategies, and deploy with confidence across all target environments.', icon: Rocket },
    ],
    technologies: ['CSS Grid', 'Flexbox', 'Container Queries', 'React', 'Next.js', 'TypeScript', 'Lighthouse', 'Chrome DevTools', 'BrowserStack', 'WebP / AVIF'],
    faqs: [
      { question: 'What is the difference between responsive and adaptive design?', answer: 'Responsive design uses fluid grids and CSS media queries to continuously adjust layout based on viewport width. Adaptive design uses predefined layouts for specific breakpoints. We use a hybrid approach - fluid responsive design with strategically placed breakpoints - to ensure the best experience on every device.' },
      { question: 'Will my existing website work well on mobile after redesign?', answer: 'Yes. We rebuild your website with a mobile-first philosophy, which means it will not just work on mobile - it will excel. Every element, from navigation to forms to media, is designed and tested specifically for touch-based interaction on small screens.' },
      { question: 'How do you test across so many different devices?', answer: 'We maintain a device lab with the most popular iPhones, Android phones, iPads, and desktop monitors. We also use cloud-based testing platforms like BrowserStack to cover hundreds of additional device and browser combinations, ensuring comprehensive coverage.' },
      { question: 'Does responsive design affect my SEO rankings?', answer: 'Yes, positively. Google uses mobile-first indexing, meaning it primarily uses the mobile version of your site for ranking and indexing. A well-built responsive design improves Core Web Vitals, reduces bounce rates, and increases engagement - all of which directly benefit your search rankings.' },
    ],
    metaTitle: 'Responsive Web Design Services for Every Screen - Vareweb',
    metaDesc: 'Vareweb delivers responsive web design services that create fast, user-friendly websites built to work smoothly across mobiles, tablets and desktops.',
  },

  // 3 ── Website Redesign
  {
    slug: 'website-redesign',
    title: 'Website Redesign',
    badge: 'Modernization',
    icon: RefreshCw,
    color: 'from-emerald-500 to-teal-500',
    layoutVariant: 'websiteredesign',
    heroDesc: 'Transform your outdated website into a modern, high-converting digital asset. We preserve your SEO equity while dramatically improving design, performance, and user experience.',
    overviewP1: 'An outdated website damages credibility and loses customers. Our website redesign service modernizes your digital presence with contemporary design trends, improved user flows, and cutting-edge technology - while carefully preserving your existing SEO authority and brand recognition. We conduct thorough audits of your current site to identify pain points, technical debt, and missed conversion opportunities.',
    overviewP2: 'Our redesign methodology includes comprehensive content strategy, information architecture restructuring, and UX analysis to ensure the new site not only looks beautiful but performs significantly better. We implement proper 301 redirect mapping, migrate all valuable content, and set up analytics tracking from day one to measure the impact of every design decision on your key business metrics.',
    highlights: ['SEO equity preservation with 301 redirects', 'Conversion rate optimization included', 'Content strategy and migration', 'Analytics before-and-after comparison', 'Staged rollout option available', 'Brand consistency evolution'],
    features: [
      { icon: Search, title: 'Comprehensive Site Audit', desc: 'Deep analysis of your existing site covering technical SEO, content performance, user behavior flows, accessibility compliance, and competitive benchmarking.' },
      { icon: BarChart3, title: 'Conversion Rate Analysis', desc: 'Heatmap studies, funnel analysis, and user session recordings to identify exactly where visitors drop off and where design improvements will have the greatest impact.' },
      { icon: RefreshCw, title: 'Progressive Redesign Strategy', desc: 'We can redesign your site in stages - prioritizing high-impact pages first - so you see improvements incrementally without any downtime or disruption.' },
      { icon: FileText, title: 'Content Strategy & Migration', desc: 'Expert content auditing, restructuring, and migration that eliminates redundant pages, consolidates thin content, and strengthens your topical authority.' },
      { icon: Shield, title: 'SEO Preservation Protocol', desc: 'Meticulous URL mapping, 301 redirect implementation, canonical tag management, and structured data migration to protect and improve your search rankings.' },
      { icon: TrendingUp, title: 'Performance Benchmarking', desc: 'Before-and-after performance comparisons using Core Web Vitals, page speed scores, and engagement metrics to quantify the redesign impact on business outcomes.' },
    ],
    process: [
      { num: '01', title: 'Audit & Discovery', desc: 'We perform a comprehensive audit of your current website including SEO analysis, user behavior review, content inventory, and stakeholder interviews to define redesign goals.', icon: Search },
      { num: '02', title: 'Strategy & Redesign', desc: 'Based on audit findings, we develop an information architecture, create new design mockups, and plan a phased migration that minimizes risk to your existing traffic.', icon: Palette },
      { num: '03', title: 'Build & Migrate', desc: 'Development team builds the new site while our SEO specialists implement redirect maps, migrate content, and set up analytics tracking for a seamless transition.', icon: Code },
      { num: '04', title: 'Launch & Optimize', desc: 'After a controlled launch with thorough QA testing, we monitor performance closely for 30 days and make data-driven adjustments to maximize the redesign ROI.', icon: TrendingUp },
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Google Analytics 4', 'Google Search Console', 'Screaming Frog', 'Hotjar', 'Figma', 'Contentful', 'Vercel'],
    faqs: [
      { question: 'Will I lose my search engine rankings during the redesign?', answer: 'No. We follow a rigorous SEO preservation protocol that includes comprehensive 301 redirect mapping, URL structure planning, meta data migration, and structured data transfer. Most clients see improved rankings within 2-4 weeks after launch due to better user experience and faster page speeds.' },
      { question: 'Can I keep my existing content management system?', answer: 'Yes, we can redesign your site on your existing CMS if preferred. However, we often recommend migrating to a more modern platform like Next.js with a headless CMS for better performance and flexibility. We will discuss all options during the discovery phase.' },
      { question: 'How do you handle the redesign without causing downtime?', answer: 'We build the new site in a staging environment while your current site remains live. When everything is ready, we perform a seamless switch with proper DNS propagation and redirect implementation. Most clients experience zero downtime.' },
      { question: 'What if I only want to redesign certain pages?', answer: 'We offer flexible staged redesign options. We can prioritize high-traffic or high-conversion pages first, then progressively redesign the rest of the site. This approach lets you see measurable improvements quickly while managing budget effectively.' },
    ],
    metaTitle: 'Website Redesign Services That Refresh And Convert | Vareweb',
    metaDesc: 'Vareweb provides professional website redesign services that improve usability, mobile performance and conversions while modernizing outdated websites.',
  },

  // 4 ── UX/UI Design
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    layoutVariant: 'ux',
    badge: 'User-Centered',
    icon: Palette,
    color: 'from-orange-500 to-red-500',
    heroDesc: 'We design intuitive, research-driven interfaces that delight users, reduce friction, and transform complex workflows into seamless, engaging digital experiences.',
    overviewP1: 'Great UX/UI design is the intersection of user psychology, visual aesthetics, and business strategy. Our design team combines extensive user research, data analysis, and creative expertise to craft interfaces that users genuinely enjoy interacting with. We follow a human-centered design process that puts your users at the heart of every decision, from initial concept through final pixel-perfect deliverables.',
    overviewP2: 'Our UX/UI process includes persona development, journey mapping, wireframing, interactive prototyping, and usability testing. We validate design decisions with real users at multiple stages, ensuring the final product is not just beautiful but genuinely usable. Every design system we create includes comprehensive component libraries, design tokens, and documentation for seamless developer handoff and scalable future growth.',
    highlights: ['Research-backed design decisions', 'Interactive Figma prototypes', 'WCAG 2.1 AA accessibility compliance', 'Comprehensive design systems', 'Real user usability testing', 'Developer-ready handoff documentation'],
    features: [
      { icon: Users, title: 'User Research & Personas', desc: 'Qualitative interviews, surveys, and behavioral data analysis to create detailed user personas that guide every design decision with empathy and precision.' },
      { icon: FileText, title: 'Journey Mapping', desc: 'Visual maps of the complete user journey that identify pain points, opportunities, and emotional touchpoints to optimize the end-to-end experience.' },
      { icon: Layout, title: 'Wireframing & Prototyping', desc: 'Low-fidelity wireframes evolve into high-fidelity interactive prototypes in Figma, allowing stakeholders to experience and validate designs before development.' },
      { icon: Eye, title: 'Visual Design & Branding', desc: 'Polished visual design with custom iconography, illustration systems, motion design specifications, and brand-aligned color and typography systems.' },
      { icon: CheckCircle2, title: 'Usability Testing', desc: 'Moderated and unmoderated usability testing sessions with real target users to validate design assumptions and uncover issues before costly development.' },
      { icon: Layers, title: 'Design System Creation', desc: 'Scalable component libraries with design tokens, usage guidelines, and Figma components that ensure consistency across all current and future products.' },
    ],
    process: [
      { num: '01', title: 'Research & Empathize', desc: 'We conduct user interviews, analyze analytics, review competitors, and create detailed personas and journey maps that form the foundation of all design work.', icon: Users },
      { num: '02', title: 'Design & Prototype', desc: 'From information architecture and wireframes to high-fidelity mockups and interactive prototypes, we iterate rapidly with your feedback at every stage.', icon: Palette },
      { num: '03', title: 'Test & Refine', desc: 'Real users test the prototype in moderated sessions. We analyze findings, prioritize improvements, and refine the design until it meets all usability benchmarks.', icon: Target },
      { num: '04', title: 'Deliver & Support', desc: 'Final design handoff includes annotated specs, asset exports, a comprehensive design system, and ongoing design support during the development phase.', icon: Rocket },
    ],
    technologies: ['Figma', 'FigJam', 'Maze', 'Hotjar', 'Adobe XD', 'Principle', 'Zeplin', 'Storybook', 'React', 'Tailwind CSS'],
    faqs: [
      { question: 'What is the difference between UX and UI design?', answer: 'UX (User Experience) design focuses on the overall feel and functionality of a product - research, information architecture, user flows, and usability. UI (User Interface) design focuses on the visual elements - layouts, colors, typography, and interactive elements. Our service covers both disciplines holistically.' },
      { question: 'Do you conduct real user testing?', answer: 'Yes. We recruit real users from your target demographic for moderated usability testing sessions. We observe how they interact with the design, identify confusion points, and measure task completion rates. This real-world validation catches issues that assumptions and internal reviews would miss.' },
      { question: 'What deliverables will I receive?', answer: 'You will receive a comprehensive Figma file with all screens and states, an interactive prototype, a design system with reusable components, annotated developer handoff specs, user research reports, journey maps, and usability testing results. Everything needed for seamless implementation.' },
      { question: 'Can you work with our existing brand guidelines?', answer: 'Absolutely. We can extend your existing brand guidelines into a comprehensive digital design system. If your brand needs refreshing, we can evolve it thoughtfully to maintain recognition while modernizing the visual identity for digital contexts.' },
      { question: 'How do you ensure accessibility compliance?', answer: 'We design and test against WCAG 2.1 AA standards throughout the process. This includes proper color contrast ratios (4.5:1 minimum), keyboard navigation support, screen reader compatibility, focus management, and ARIA labeling. We also provide VPAT documentation when needed.' },
    ],
    metaTitle: 'UI/UX Design Services for Better Digital Experiences | Vareweb',
    metaDesc: 'Vareweb provides UI/UX design services for websites and digital products, creating intuitive interfaces that improve usability, engagement and conversions.',
  },

  // 5 ── Search Engine Optimization
  {
    slug: 'search-engine-optimization',
    title: 'Search Engine Optimization',
    layoutVariant: 'seo',
    badge: 'Organic Growth',
    icon: Search,
    color: 'from-violet-500 to-purple-600',
    heroDesc: 'Dominate search results with data-driven SEO strategies. From technical optimization to content marketing, we drive qualified organic traffic that converts into customers.',
    overviewP1: 'Search engine optimization is the foundation of sustainable digital growth. Our SEO service combines deep technical expertise with strategic content marketing to improve your visibility where it matters most - Google search results. We conduct exhaustive technical audits, keyword research, and competitive analysis to build a comprehensive SEO roadmap tailored to your industry, audience, and business objectives.',
    overviewP2: 'Our approach is holistic and transparent. We address every ranking factor - from site speed and mobile usability to content quality and backlink authority. Monthly reporting with clear KPIs keeps you informed of progress, and our dedicated SEO specialists proactively adapt strategies to algorithm updates and emerging opportunities. We focus on driving qualified traffic that converts, not just vanity metrics.',
    highlights: ['White-hat, Google-compliant strategies', 'Monthly performance reporting', 'Local SEO and Google Business optimization', 'Technical SEO audit and remediation', 'Content strategy and link building', 'ROI-focused keyword targeting'],
    features: [
      { icon: Server, title: 'Technical SEO Audit', desc: 'Comprehensive crawl analysis identifying indexation issues, crawl errors, schema markup gaps, site speed bottlenecks, mobile usability problems, and internal linking opportunities.' },
      { icon: Target, title: 'Keyword Research & Strategy', desc: 'Deep keyword research using multiple data sources to identify high-intent, achievable keywords with strong commercial value and manageable competition levels.' },
      { icon: FileText, title: 'Content Optimization', desc: 'Strategic content creation and optimization including topic clusters, pillar pages, blog posts, and landing pages designed to capture topical authority and drive organic traffic.' },
      { icon: Globe, title: 'Local SEO Optimization', desc: 'Google Business Profile optimization, local citation building, review management, and location-based content strategy to dominate local search results and map packs.' },
      { icon: Share2, title: 'Link Building Campaigns', desc: 'Ethical, white-hat link acquisition through digital PR, guest posting, resource linking, and relationship building with authoritative websites in your industry.' },
      { icon: BarChart3, title: 'Analytics & Reporting', desc: 'Detailed monthly reports tracking keyword rankings, organic traffic, conversion rates, Core Web Vitals, and competitor movements with actionable insights and recommendations.' },
    ],
    process: [
      { num: '01', title: 'Audit & Research', desc: 'We perform a comprehensive technical SEO audit, competitive analysis, and keyword research to establish baselines and identify the highest-impact opportunities.', icon: Search },
      { num: '02', title: 'Strategy & Implementation', desc: 'Based on findings, we create a prioritized action plan addressing technical fixes, content gaps, on-page optimization, and link building opportunities for maximum ROI.', icon: Target },
      { num: '03', title: 'Content & Authority Building', desc: 'We create optimized content, build quality backlinks, and enhance your domain authority through strategic digital PR and relationship-based outreach campaigns.', icon: FileText },
      { num: '04', title: 'Monitor & Refine', desc: 'Continuous monitoring of rankings, traffic, and conversions with monthly reporting. We adapt strategies based on algorithm changes and emerging opportunities.', icon: TrendingUp },
    ],
    technologies: ['Google Search Console', 'Google Analytics 4', 'Ahrefs', 'SEMrush', 'Screaming Frog', 'Schema.org', 'PageSpeed Insights', 'Surfer SEO', 'Moz', 'BrightLocal'],
    faqs: [
      { question: 'How long does it take to see SEO results?', answer: 'SEO is a long-term investment. Most clients begin seeing meaningful improvements in organic traffic within 3-6 months, with significant ranking improvements typically appearing around 6-12 months. The timeline depends on your industry competitiveness, current domain authority, and the aggressiveness of the campaign.' },
      { question: 'Do you guarantee first-page rankings?', answer: 'No reputable SEO agency can guarantee specific rankings because Google algorithms consider hundreds of factors. What we do guarantee is a data-driven, transparent approach that consistently improves visibility and organic traffic. We focus on sustainable, white-hat strategies that deliver lasting results.' },
      { question: 'What is included in monthly SEO reporting?', answer: 'Our monthly reports include keyword ranking changes, organic traffic trends, top-performing pages, conversion data, backlink acquisition summary, technical health score, competitor benchmarking, and a prioritized action plan for the upcoming month.' },
      { question: 'Will SEO work conflict with my paid advertising?', answer: 'Not at all - SEO and PPC complement each other perfectly. SEO builds long-term organic visibility while PPC provides immediate results. Our integrated approach ensures both channels work together, sharing keyword data and conversion insights for maximum ROI across your entire digital marketing strategy.' },
    ],
    metaTitle: 'Professional SEO Services for Google & AI Search - Vareweb',
    metaDesc: 'An SEO agency that counts its work: pages optimized, backlinks built and blog posts published every month. Rank on Google and in AI answers. Free audit.',
    ownSchema: true,
  },

  // 6 ── eCommerce Design & Development
  {
    slug: 'ecommerce-development',
    title: 'eCommerce Design & Development',
    layoutVariant: 'ecommerce',
    badge: 'Sell Online',
    icon: ShoppingCart,
    color: 'from-pink-500 to-rose-500',
    heroDesc: 'Build powerful, conversion-optimized online stores that turn browsers into loyal customers. From custom storefronts to complex marketplaces, we deliver eCommerce excellence.',
    overviewP1: 'A successful eCommerce store requires more than a product catalog - it demands an immersive shopping experience that builds trust, reduces friction, and maximizes average order value. Our eCommerce service covers everything from custom storefront design and secure payment integration to inventory management and abandoned cart recovery. We build stores on robust, scalable platforms that grow with your business.',
    overviewP2: 'Whether you need a simple single-brand store or a complex multi-vendor marketplace, our team has the expertise to deliver. We specialize in optimizing the entire purchase funnel - from product discovery and detailed product pages to streamlined checkout and post-purchase engagement. Every design decision is backed by eCommerce best practices and conversion rate optimization data to ensure maximum revenue generation.',
    highlights: ['Custom storefront design and branding', 'Secure payment gateway integration', 'Inventory and order management', 'Abandoned cart recovery automation', 'Multi-currency and multi-language', 'Advanced product search and filtering'],
    features: [
      { icon: Layout, title: 'Custom Storefront Design', desc: 'Visually stunning, brand-aligned storefront designs with product-focused layouts, compelling imagery, and conversion-optimized product pages that drive sales.' },
      { icon: Shield, title: 'Secure Payment Processing', desc: 'PCI-DSS compliant payment integration supporting Stripe, PayPal, Apple Pay, Google Pay, and custom payment gateways with fraud detection and secure checkout flows.' },
      { icon: BarChart3, title: 'Inventory Management', desc: 'Real-time inventory tracking, low-stock alerts, bulk import/export, variant management, and automated stock level synchronization across all sales channels.' },
      { icon: Zap, title: 'Speed Optimization', desc: 'Aggressive performance optimization including image optimization, lazy loading, CDN integration, and database query optimization to achieve sub-2-second page loads.' },
      { icon: Users, title: 'Customer Account System', desc: 'Comprehensive customer profiles with order history, wish lists, saved addresses, loyalty program integration, and personalized product recommendations.' },
      { icon: Megaphone, title: 'Marketing & Promotions', desc: 'Built-in coupon systems, flash sales, bundle pricing, volume discounts, and abandoned cart email automation to maximize revenue from every visitor.' },
    ],
    process: [
      { num: '01', title: 'Store Strategy', desc: 'We analyze your products, target audience, and competitive landscape to define the optimal store architecture, categorization, and customer acquisition strategy.', icon: Search },
      { num: '02', title: 'Design & Build', desc: 'Custom storefront design with conversion-optimized product pages, search and filtering systems, cart and checkout flows, and responsive layouts for all devices.', icon: Code },
      { num: '03', title: 'Integration & Testing', desc: 'Payment gateway setup, shipping provider integration, inventory system connection, tax calculation, and comprehensive end-to-end testing of the entire purchase flow.', icon: Settings },
      { num: '04', title: 'Launch & Grow', desc: 'Store deployment with analytics tracking, conversion monitoring, and ongoing optimization based on real customer behavior and sales data analysis.', icon: TrendingUp },
    ],
    technologies: ['Shopify', 'WooCommerce', 'Next.js Commerce', 'Stripe', 'PayPal', 'Headless CMS', 'Algolia', 'Redis', 'AWS', 'Google Analytics 4'],
    faqs: [
      { question: 'Which eCommerce platform do you recommend?', answer: 'The best platform depends on your business size, product catalog complexity, and growth plans. For most businesses, we recommend Shopify for ease of use or Next.js Commerce for maximum customization. We will recommend the optimal platform during our discovery phase based on your specific requirements.' },
      { question: 'Can you integrate with my existing inventory system?', answer: 'Yes. We regularly integrate with ERP systems, warehouse management software, POS systems, and dropshipping platforms. We use APIs and middleware solutions to ensure real-time inventory synchronization across all your sales channels.' },
      { question: 'How do you handle abandoned cart recovery?', answer: 'We implement automated abandoned cart email sequences triggered at strategic intervals (1 hour, 24 hours, 72 hours), exit-intent popups with discount offers, and retargeting pixel integration for social media advertising. Our clients typically recover 10-15% of abandoned carts.' },
      { question: 'Will my store be fast enough to handle high traffic?', answer: 'Absolutely. We build stores with scalability in mind, using CDN integration, database optimization, caching strategies, and cloud infrastructure that can handle traffic spikes during sales events, product launches, and holiday seasons without performance degradation.' },
    ],
    metaTitle: 'Ecommerce Website Development Services | Vareweb',
    metaDesc: 'Ecommerce website development for US brands on Shopify, WooCommerce and other platforms. Small projects from $1,000, full store builds in 6 to 10 weeks.',
    ownSchema: true,
  },

  // 8 ── GHL Development
  {
    slug: 'gohighlevel-automation',
    title: 'GHL (GoHighLevel) Development & Automation',
    layoutVariant: 'ghl',
    badge: 'Business Automation',
    icon: Zap,
    color: 'from-amber-500 to-orange-500',
    heroDesc: 'Unlock the full power of GoHighLevel with custom automation, pipeline configurations, and workflow integrations that streamline your operations and accelerate growth.',
    overviewP1: 'GoHighLevel is a powerful all-in-one marketing and CRM platform, but most businesses only scratch the surface of its capabilities. Our GHL development service helps you harness its full potential through custom workflow automations, pipeline configurations, funnel builds, and third-party integrations. We transform GHL from a basic tool into a revenue-generating machine that runs your business on autopilot.',
    overviewP2: 'Our GHL specialists have deep experience building complex automation sequences, custom funnel systems, membership sites, and advanced reporting dashboards within the GoHighLevel ecosystem. Whether you are an agency managing multiple client accounts or a business optimizing your own sales and marketing operations, we design and implement GHL solutions that save hours of manual work, improve lead quality, and dramatically increase conversion rates.',
    highlights: ['Custom workflow automation', 'Pipeline and funnel optimization', 'Third-party API integrations', 'SMS and email sequence design', 'Membership site setup', 'Agency dashboard customization'],
    features: [
      { icon: Zap, title: 'Workflow Automation', desc: 'Multi-step automation sequences that trigger based on lead behavior, calendar actions, pipeline stage changes, and custom field values. Built to your actual sales process, not a generic template. Every trigger, every delay, every branch mapped to how your business actually closes deals.' },
      { icon: Layers, title: 'Funnel and Pipeline Design', desc: 'High-converting funnel architecture with strategically designed landing pages, opt-in forms, order flows, and CRM pipeline stages built to match your specific sales cycle. No generic stages. Built around how your prospects actually move from inquiry to close.' },
      { icon: Globe, title: 'Third-Party Integrations', desc: 'Custom API integrations connecting GHL to your existing tools: payment processors, accounting software, eCommerce platforms, scheduling systems, and more. We handle the mapping, the testing, and the documentation so every integration is reliable and your team understands how it works.' },
      { icon: Megaphone, title: 'SMS and Email Automation', desc: 'Multi-channel follow-up sequences written in your business\'s voice, not a generic template tone. Personalized messaging, behavioral triggers, engagement-based branching, and deliverability optimization so your messages actually land in inboxes and get read rather than filtered as spam.' },
      { icon: BarChart3, title: 'Custom Reporting Dashboards', desc: 'Analytics dashboards combining GHL pipeline data with lead source attribution, conversion rates by stage, and campaign performance metrics. Every number tied to a business outcome, not a vanity metric sitting in a dashboard nobody opens because it does not tell them what to do next.' },
      { icon: Users, title: 'Agency and Multi-Location Setup', desc: 'Multi-account agency configurations with role-based permissions, client onboarding automations, snapshot templates for rapid deployment across subaccounts, and white-label branding for agencies reselling GHL to their own clients. Built to scale beyond the first account from day one.' },
    ],
    process: [
      { num: '01', title: 'Business Process Mapping', desc: 'We analyze your current sales, follow-up, and operational workflows in detail: how leads come in, what happens next, where things fall through the cracks, and what your team\'s actual capacity allows. The output is a process map that becomes the blueprint for everything we build. No assumptions. No generic templates used without modification.', icon: Search },
      { num: '02', title: 'GHL Build and Automation', desc: 'Our GHL specialists build the workflows, pipelines, funnels, and integrations defined in the process map. Every automation sequence is written in your business\'s voice. Every trigger is tested in isolation before it goes into a connected sequence. Every integration is validated end to end before we touch your live account data.', icon: Code },
      { num: '03', title: 'End-to-End Testing and Training', desc: 'We run full end-to-end tests on every automation path: form submissions, SMS delivery, email sequences, calendar booking flows, pipeline stage transitions, and integration data sync. Once everything passes, we provide complete training for your team with written documentation and recorded walkthroughs covering every workflow we built.', icon: Users },
      { num: '04', title: 'Optimize and Scale', desc: 'Post-launch monitoring identifies what is working, what needs adjustment, and where additional automation would compound the results already running. Monthly optimization reviews, A/B testing of messaging sequences, and scaling support as your lead volume grows. A GHL system that was built correctly gets better over time, not worse.', icon: TrendingUp },
    ],
    technologies: ['GoHighLevel', 'Zapier', 'Make (Integromat)', 'Webhooks', 'REST APIs', 'Twilio', 'Stripe', 'Calendly', 'Google Sheets', 'Power BI'],
    faqs: [
      { question: 'Can you help me migrate from another CRM to GoHighLevel?', answer: 'Yes. We handle complete CRM migrations including data export/import, contact and deal mapping, email template transfer, automation recreation, and team training. We ensure zero data loss and minimal disruption to your ongoing operations during the transition.' },
      { question: 'Do you work with both GHL agencies and individual businesses?', answer: 'We serve both. For agencies, we build custom snapshots, automate client onboarding, and create scalable systems. For individual businesses, we optimize GHL for their specific sales and marketing processes. Our expertise covers the full spectrum of GHL use cases.' },
      { question: 'What kind of automations can you build in GHL?', answer: 'We build virtually any automation GHL supports - lead nurturing sequences, appointment scheduling workflows, review request systems, referral programs, course enrollment triggers, payment processing sequences, and complex multi-condition branching logic based on any contact field or behavior.' },
      { question: 'Can you integrate GHL with tools not in its native marketplace?', answer: 'Yes. We use webhooks, REST APIs, and middleware platforms like Zapier and Make to connect GHL with virtually any external tool. We have built custom integrations with accounting software, ERPs, proprietary databases, and industry-specific platforms.' },
    ],
    metaTitle: 'GoHighLevel Automation Services To Simply Lead Management - Vareweb',
    metaDesc: 'Vareweb provides GoHighLevel automation services for CRM setup, lead follow-up, booking workflows and integrations that simplify lead management.',
  },

  // NEW ── AI Chat & Voice Bots
  {
    slug: 'ai-chatbot-development',
    title: 'AI Chatbot Development',
    layoutVariant: 'ai',
    badge: 'Conversational AI',
    icon: MessageSquare,
    color: 'from-indigo-500 to-violet-600',
    heroDesc: 'Custom AI chatbot development services that answer, qualify, and convert website visitors around the clock, trained on your actual business content and integrated with the tools you already use.',
    overviewP1: 'Vareweb designs and builds custom AI chatbots trained on your actual products, pricing, policies, and support history, not a generic template. Every bot is built to answer accurately, qualify leads, and take real actions inside your CRM and helpdesk, deployed across the web, SMS, and WhatsApp channels your customers already use.',
    overviewP2: 'From a single-site FAQ bot to a full enterprise deployment with CRM, helpdesk, and multi-department routing, our AI chatbot developers map your business before writing a single conversation flow, so the first conversation a real customer has has already been tested.',
    highlights: ['Custom-trained conversational AI', 'Lead qualification and appointment booking', 'CRM & helpdesk integrations', 'Custom intents & entities', 'Conversation analytics & retraining', 'Multi-channel deployment'],
    features: [
      { icon: MessageSquare, title: 'Custom AI Chatbot Development', desc: 'End-to-end custom AI chatbot development services covering intent mapping, conversation flow design, training data creation, model fine-tuning, frontend widget build, and deployment. Built on your content, trained on your actual customer language, and tested against your real query history before going live.' },
      { icon: Share2, title: 'Multi-Channel Chat Deployment', desc: 'Deploy the same trained chatbot across your website, SMS, WhatsApp, and Facebook Messenger with consistent conversational state and a single source of truth for training data. One bot, trained once, live everywhere your customers already message you.' },
      { icon: Target, title: 'Lead Qualification Bots', desc: 'Conversational qualification flows that ask the right pre-sales questions, score leads based on your criteria, capture contact information, and route qualified prospects to your CRM, calendar, or sales team. Designed to convert more of the traffic you are already paying to acquire without adding any headcount to the qualification process.' },
      { icon: Database, title: 'AI Chatbot Integration Services', desc: 'Native integrations connecting your chatbot to CRM platforms, helpdesk systems, appointment calendars, payment processors, eCommerce platforms, and custom internal APIs. A chatbot that only answers questions is a start. A chatbot that takes actions and updates your business systems is a genuine operational upgrade.' },
      { icon: BarChart3, title: 'Conversation Analytics and Retraining', desc: 'Post-launch conversation monitoring dashboards showing intent performance, resolution rates, escalation triggers, and friction points in the conversation flow. Monthly retraining cycles based on what the bot gets wrong, what it escalates unnecessarily, and what new questions are emerging from your customer base.' },
      { icon: Shield, title: 'Enterprise AI Chatbot Development', desc: 'Enterprise AI chatbot development service engagements covering multi-channel or multi-department deployments, SSO and role-based access controls, compliance requirements for regulated industries, legacy system integration via custom middleware, load testing for high-volume environments, and white-label branding for enterprise client deployments.' },
    ],
    process: [
      { num: '01', title: 'Intent Mapping and Persona Design', desc: 'We map every category of question and action your customers initiate with your business. We gather training data from your existing support tickets, sales transcripts, FAQ documents, and product content. We define the bot\'s personality, response tone, escalation logic, and the exact knowledge boundaries it should stay within. No assumptions. No borrowed personas.', icon: Search },
      { num: '02', title: 'Model Training and Flow Development', desc: 'Our AI chatbot developers build and label the training dataset, fine-tune or prompt-engineer the model on your business content, build the conversation flows covering every intent category, design the frontend widget to match your brand, and develop all required backend integrations. Tested in isolation before any component connects to a live system.', icon: Code },
      { num: '03', title: 'End-to-End QA and Integration Validation', desc: 'Full quality assurance across every conversation path: edge case testing, adversarial query testing, CRM sync validation, escalation path verification, and load testing for high-volume environments. We test the bot against 500 to 1,000 real queries from your historical data before it goes live so the first conversation a real customer has has already happened in a test environment.', icon: CheckCircle2 },
      { num: '04', title: 'Deploy, Monitor, and Retrain', desc: 'Go-live on your chosen channels with full monitoring active from day one. Weekly performance review in the first month, monthly thereafter. Every escalation the bot triggers unnecessarily is a retraining opportunity. Every new question category that emerges from real traffic is a knowledge expansion. The bot gets more accurate over time, not less.', icon: Rocket },
    ],
    technologies: ['OpenAI', 'HubSpot', 'Salesforce', 'GoHighLevel', 'Zendesk', 'Node.js', 'WebSockets', 'Postgres', 'Redis', 'Vercel'],
    faqs: [
      { question: 'Can the bot handle complex, multi-turn conversations?', answer: 'Yes - we design contextual state management and slot-filling patterns to handle multi-turn flows reliably. Complex logic can be model-assisted and backed by deterministic rules where needed.' },
      { question: 'Do you integrate with our CRM and helpdesk?', answer: 'Yes - we integrate with HubSpot, Salesforce, GoHighLevel, Zendesk, and most major CRM and helpdesk platforms so every conversation syncs to the systems your team already works from.' },
    ],
    metaTitle: 'AI Chatbot Development Services for 24/7 Support - Vareweb',
    metaDesc: 'Vareweb provides custom AI chatbot development services with CRM integrations, automated workflows and 24/7 conversational support.',
  },

  // 8b ── AI Voice Agent Development
  {
    slug: 'ai-voice-agent-development',
    title: 'AI Voice Agent Development',
    layoutVariant: 'aivoice',
    badge: 'AI Voice Agents',
    icon: Phone,
    color: 'from-orange-500 to-red-500',
    heroDesc: 'Build custom AI voice agents that answer every call, book appointments, and run as your 24/7 AI receptionist - inbound, outbound, and everything in between.',
    overviewP1: 'Vareweb is an AI voice agent development company building custom AI voice agents for businesses that cannot afford to miss a call, leave a lead in voicemail, or pay receptionist rates at 11pm on a Saturday. Our voice bot development services cover inbound and outbound calls, appointment booking, lead follow-ups, customer support, call routing, CRM and telephony integration, and full AI receptionist deployments.',
    overviewP2: 'The phone gets answered every time, handled correctly every time, and the right action taken before a human needs to be involved.',
    highlights: ['Inbound and outbound call handling', 'AI appointment booking', 'CRM and telephony integration', 'Intelligent call routing', 'Post-call automation', 'Full AI receptionist deployments'],
    features: [
      { icon: PhoneIncoming, title: 'Inbound Call Handling', desc: 'AI voice agents that answer every inbound call, determine caller intent in natural conversation, handle routine queries directly, and route complex situations with context to the right human or department. No hold music. No IVR menus. No missed calls.' },
      { icon: PhoneOutgoing, title: 'Outbound Lead Follow-Up', desc: 'Automated outbound calling campaigns that dial lead lists, deliver personalized follow-up in your brand\'s voice, qualify interest and intent, and transfer hot leads to your team or book callbacks directly. The follow-up calls that never happened now run automatically on your schedule.' },
      { icon: Calendar, title: 'AI Appointment Booking', desc: 'Voice agents that check real calendar availability during the call, offer appointment options in natural language, confirm the booking with the caller, send confirmation SMS, and sync the appointment to your booking system without any staff involvement from first ring to confirmed slot.' },
      { icon: Headphones, title: 'AI Customer Service Voice Bot', desc: 'Custom AI customer service voice bot development services covering FAQ handling, order and account status, billing inquiries, policy questions, and common support scenarios. Trained on your actual support content. Resolves the routine 70% without escalation. Escalates the complex 30% with the conversation context already captured.' },
      { icon: PhoneForwarded, title: 'Intelligent Call Routing', desc: 'Multi-department routing logic built on spoken intent rather than key presses. The caller says what they need. The AI routes them to the right team, individual, or queue with a warm handoff that tells the receiving agent who is calling and why before the first word is spoken.' },
      { icon: Database, title: 'CRM and Telephony Integration', desc: 'Real-time sync between the AI voice agent and your CRM, helpdesk, and booking systems. Caller records pulled during the call. Outcomes logged automatically. Pipeline stages updated. Follow-up sequences triggered. The data from every call is in your CRM before the caller has hung up.' },
      { icon: PhoneCall, title: 'AI Receptionist Systems', desc: 'Full AI receptionist deployments combining inbound handling, appointment booking, routing, and after-hours coverage into a single integrated voice system that represents your business on the phone 24/7. The caller experience from first ring to booked appointment or transferred call is seamless, branded, and consistent every single time.' },
    ],
    process: [
      { num: '01', title: 'Call Flow Mapping and Voice Design', desc: 'We analyze your existing call recordings, map every inbound and outbound call scenario, define intent categories, design conversation flows for each, select and configure the voice model to match your brand\'s tone, and document the full escalation logic before any build work begins. No assumptions. No borrowed flows from another industry.', icon: Search },
      { num: '02', title: 'Agent Training and Configuration', desc: 'Our AI voice agent developers configure the NLP model, fine-tune it on your business vocabulary and conversation history, build the complete call flow logic, set up telephony routing on your provider of choice, connect the CRM and calendar integrations, and configure post-call automation including review requests and follow-up triggers.', icon: Settings },
      { num: '03', title: 'Scenario Testing and Telephony QA', desc: 'Full end-to-end scenario testing across 50 to 100 real call simulations before the agent goes live. Edge case testing covering unusual requests, emotional callers, background noise, and mid-call topic changes. CRM sync validation, booking flow testing, escalation path verification. Load testing at your expected call volume. The agent handles simulated calls before it handles real ones.', icon: CheckCircle2 },
      { num: '04', title: 'Deploy, Monitor, and Retrain', desc: 'Go-live on your phone system with full call monitoring active from day one. Weekly review in the first month covering escalation rate, first-call resolution, and any call scenarios the agent mishandled. Monthly retraining based on real call data. The agent improves with every month of live traffic because every call it handles adds to the dataset it learns from.', icon: Rocket },
    ],
    technologies: ['Twilio', 'Vonage', 'ElevenLabs', 'OpenAI Realtime', 'Deepgram', 'GoHighLevel', 'Calendly', 'Zendesk', 'HubSpot', 'Salesforce'],
    faqs: [
      { question: 'Can an AI voice agent handle both inbound and outbound calls?', answer: 'Yes. The same AI voice agent platform handles inbound call handling and outbound campaigns. Most businesses start with inbound to cover missed calls and after-hours gaps, then extend the same system to outbound lead follow-up campaigns.' },
      { question: 'How natural does an AI voice agent actually sound in 2026?', answer: 'AI voice agents built on platforms like ElevenLabs, OpenAI Realtime, and Deepgram are indistinguishable from human agents in most call scenarios. They handle natural pauses, interruptions, and regional accents without breaking the conversation.' },
    ],
    metaTitle: 'AI Voice Agent Development Services for Smarter Calls - Vareweb',
    metaDesc: 'Vareweb develops custom AI voice agents and voice bots that answer calls, qualify leads, book appointments and connect with your CRM and workflows.',
  },

  // 9 ── Mobile App Development
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    layoutVariant: 'mobileapp',
    badge: 'Native & Cross-Platform',
    icon: AppWindow,
    color: 'from-cyan-500 to-blue-500',
    heroDesc: 'From concept to App Store launch, we build high-performance mobile applications that users love - using native and cross-platform technologies for iOS and Android.',
    overviewP1: 'Mobile apps are the most direct channel to your customers. Our mobile development team builds polished, performant applications for iOS and Android that deliver native-quality experiences whether you choose native development or a cross-platform approach. We handle the entire lifecycle from initial concept and UI design through development, testing, App Store submission, and post-launch support.',
    overviewP2: 'We specialize in building apps that combine beautiful interfaces with robust backend systems. Our apps feature smooth animations, offline capabilities, push notifications, in-app purchases, and real-time data synchronization. We follow Apple Human Interface Guidelines and Material Design principles while adding your unique brand personality to create apps that users genuinely enjoy using every day.',
    highlights: ['iOS and Android development', 'React Native cross-platform option', 'App Store submission management', 'Push notifications and real-time features', 'In-app purchase integration', 'Offline-first architecture'],
    features: [
      { icon: Smartphone, title: 'Native-Grade Performance', desc: 'Smooth 60fps animations, efficient memory management, and optimized rendering that delivers native-app performance whether built with native or cross-platform technologies.' },
      { icon: Palette, title: 'Intuitive UI Design', desc: 'Mobile-first interface design following Apple HIG and Material Design guidelines with custom theming, gesture-based navigation, and delightful micro-interactions.' },
      { icon: Shield, title: 'Secure Authentication', desc: 'Biometric authentication (Face ID, Touch ID), OAuth integration, encrypted data storage, and secure API communication to protect user data and privacy.' },
      { icon: Zap, title: 'Real-Time Features', desc: 'WebSocket-powered real-time messaging, live data synchronization, push notifications, and instant content updates that keep users engaged and informed.' },
      { icon: Database, title: 'Offline-First Architecture', desc: 'Apps that work seamlessly without internet connection using local data caching, background sync, and conflict resolution strategies for uninterrupted user experiences.' },
      { icon: BarChart3, title: 'Analytics & Crash Reporting', desc: 'Comprehensive in-app analytics tracking user behavior, feature usage, and conversion funnels, plus real-time crash reporting and performance monitoring dashboards.' },
    ],
    process: [
      { num: '01', title: 'Concept & Strategy', desc: 'We define the app concept, target platforms, monetization model, and feature roadmap through stakeholder workshops, competitive analysis, and user research.', icon: Search },
      { num: '02', title: 'Design & Prototype', desc: 'Mobile UI/UX design with interactive prototypes, user flow diagrams, and visual design mockups validated through user testing before any development begins.', icon: Palette },
      { num: '03', title: 'Development & Testing', desc: 'Agile development with bi-weekly builds, automated testing on real devices, performance optimization, and continuous integration for reliable, rapid iteration.', icon: Code },
      { num: '04', title: 'Launch & Support', desc: 'App Store submission with optimized descriptions and screenshots, launch marketing support, crash monitoring, and ongoing feature updates based on user feedback.', icon: Rocket },
    ],
    technologies: ['React Native', 'Swift', 'Kotlin', 'Flutter', 'Firebase', 'Node.js', 'PostgreSQL', 'Expo', 'AWS Amplify', 'OneSignal'],
    faqs: [
      { question: 'Should I build a native or cross-platform app?', answer: 'It depends on your requirements. Native development (Swift/Kotlin) offers the best performance and deepest platform integration for complex apps. Cross-platform (React Native/Flutter) provides faster development and lower costs with near-native performance for most use cases. We will recommend the best approach during our discovery phase.' },
      { question: 'How long does it take to develop a mobile app?', answer: 'A simple app with core features typically takes 8-12 weeks. A feature-rich app with backend integrations, real-time features, and complex UI may take 16-24 weeks. We provide a detailed timeline and milestone schedule during the planning phase based on your specific feature requirements.' },
      { question: 'Do you handle App Store approval?', answer: 'Yes. We manage the entire App Store submission process for both Apple App Store and Google Play Store. This includes preparing app listings with optimized descriptions, screenshots, privacy policies, and handling any review feedback or rejections until your app is approved and live.' },
      { question: 'Can my app work offline?', answer: 'Yes. We implement offline-first architecture using local databases and intelligent caching strategies. Your app will function normally without internet, automatically syncing data when connectivity is restored. This is especially valuable for apps used in areas with unreliable network coverage.' },
    ],
    metaTitle: 'Mobile App Development Services | Vareweb',
    metaDesc: 'Native and cross-platform mobile app development for iOS and Android. From concept to App Store launch with stunning UI and robust backend systems.',
  },

  // 11 ── Social Media Management
  {
    slug: 'social-media-management',
    title: 'Social Media Management',
    layoutVariant: 'social',
    badge: 'Brand Building',
    icon: Share2,
    color: 'from-fuchsia-500 to-purple-500',
    heroDesc: 'Build a powerful social media presence that engages your audience, strengthens your brand, and drives real business results across all major platforms.',
    overviewP1: 'Social media is where your audience lives, and effective management requires more than occasional posts. Our social media management service provides end-to-end handling of your brand presence across Instagram, Facebook, LinkedIn, Twitter/X, TikTok, and YouTube. We develop platform-specific content strategies, create engaging visual and written content, manage community interactions, and continuously optimize based on performance analytics.',
    overviewP2: 'Our approach combines creative storytelling with data-driven strategy. We conduct thorough audience research to understand exactly who you are trying to reach and what content resonates with them. Our content calendar is built around strategic themes, trending topics, and optimal posting times for each platform. We handle everything from photography and video production to graphic design and copywriting, ensuring your social feeds look professional and feel authentic.',
    highlights: ['Multi-platform content creation', 'Strategic content calendar', 'Community management and engagement', 'Social media analytics reporting', 'Influencer outreach coordination', 'Crisis management and response'],
    features: [
      { icon: PenTool, title: 'Content Strategy and Calendar', desc: 'Every post is planned, not improvised. We build a 30-day content calendar each month covering themes, post types, platform-specific formats, and timing. You review and approve the plan before a single piece of content goes live. Zero surprises, full visibility into what is being published and why.' },
      { icon: Share2, title: 'Platform-Specific Content Creation', desc: 'Captions, graphics, short-form video scripts, and Reels built for the specific platform and its current algorithm. What performs on LinkedIn is not what performs on Instagram. What worked in 2022 is not what wins in 2026. We stay current on platform behavior so you do not have to keep up with it yourself.' },
      { icon: Users, title: 'Community Management', desc: 'Active monitoring and response across all managed platforms within defined time windows. Every comment, DM, mention, and review addressed by a human who knows your brand voice and can represent it accurately. Unanswered conversations are where leads go cold and where the wrong response goes viral.' },
      { icon: MessageSquare, title: 'Brand Voice Documentation', desc: 'A documented brand voice guide covering tone, language, content pillars, and platform personality. Built once, applied consistently across every piece of content so the brand sounds like one coherent thing everywhere it appears and not like whoever happened to be available to write it that day.' },
      { icon: BarChart3, title: 'Analytics and Performance Reporting', desc: 'Monthly reports covering reach, engagement, follower growth, content performance by format, and competitive benchmarking. Every number tied to strategic context and direction, not a dashboard screenshot emailed at the end of the month with no interpretation attached to it.' },
      { icon: Globe, title: 'AI Presence and Citation Building', desc: 'Content structured to build the consistent brand signals that AI engines read when answering questions about businesses in your category. In 2026, social consistency is a citation signal. If your brand is not showing up consistently with structured, findable content, it is not getting cited when a buyer asks AI who to call. We build the content system that fixes that.' },
    ],
    process: [
      { num: '01', title: 'Brand Audit and Strategy', desc: "We audit your current social presence and your top competitors', research your target audience's actual platform behaviors, document your brand voice, and build a platform-specific strategy with defined content pillars and growth goals. Nothing generic. Built for your actual situation and the competitive environment you are in right now.", icon: Search },
      { num: '02', title: 'Content Production', desc: "Our creative team produces a full month of content: graphics, captions, short-form video scripts, and stories, all aligned to the brand voice guide and each platform's current algorithm preferences. You review everything before it is scheduled. Nothing publishes without your approval in the first 30 days, and nothing ever surprises you.", icon: PenTool },
      { num: '03', title: 'Publish and Engage', desc: 'Scheduled publishing at the optimal time for each platform, active community management during business hours, real-time response handling for comments and DMs, and proactive engagement with target accounts and relevant industry conversations. The account stays alive whether you are watching it or not.', icon: Share2 },
      { num: '04', title: 'Analyze and Evolve', desc: 'Monthly performance review identifying which content formats, topics, and platforms are driving real results. Strategy updated every month based on what is actually working, not what we assumed would work at the start. Social media management is a compounding discipline and the strategy has to compound alongside the audience.', icon: BarChart3 },
    ],
    technologies: ['Hootsuite', 'Buffer', 'Canva Pro', 'Adobe Creative Suite', 'Later', 'Sprout Social', 'Meta Business Suite', 'TikTok Business', 'Google Analytics 4', 'Brandwatch'],
    faqs: [
      { question: 'Which social media platforms should my business be on?', answer: 'The ideal platforms depend on your industry, target audience, and content type. B2B companies typically thrive on LinkedIn and Twitter. Visual brands excel on Instagram and Pinterest. Younger audiences prefer TikTok. We analyze your specific situation and recommend the platforms that will deliver the best ROI for your investment.' },
      { question: 'How many posts per week do you recommend?', answer: 'It varies by platform and audience expectations. Generally, we recommend 3-5 posts per week on Instagram, 5-7 on Twitter/X, 3-5 on LinkedIn, and 3-5 on Facebook. We also include daily Stories and Reels as part of our strategy. Quality always takes priority over quantity.' },
      { question: 'Do you handle negative comments and crisis situations?', answer: 'Yes. We have established protocols for handling negative comments, complaints, and potential crisis situations. We respond promptly, professionally, and in alignment with your brand voice. For serious issues, we immediately escalate to your designated contact with recommended response strategies.' },
      { question: 'Can I approve content before it is published?', answer: 'Absolutely. All content goes through our internal creative review and is submitted to you for approval before publishing. We use collaborative content calendars where you can review, request changes, and approve every post before it goes live.' },
    ],
    metaTitle: 'Social Media Management Services for Brand Growth - Vareweb',
    metaDesc: 'Vareweb provides social media management services covering content strategy, publishing, community engagement and performance reporting.',
  },

  // 12 ── Brand Identity & Logo Design
  {
    slug: 'brand-identity-design',
    title: 'Brand Identity & Logo Design',
    badge: 'Brand Creation',
    icon: Star,
    color: 'from-yellow-500 to-amber-500',
    layoutVariant: 'brandidentity',
    heroDesc: 'Craft a memorable brand identity that resonates with your audience and sets you apart. From logo design to comprehensive brand guidelines, we build brands that last.',
    overviewP1: 'Your brand is more than a logo - it is the complete experience people have with your business. Our brand identity service creates a cohesive visual and verbal identity system that communicates your values, personality, and promise at every touchpoint. We start with strategic brand positioning workshops to define your brand archetype, voice, and market differentiation before any design work begins.',
    overviewP2: 'The deliverables include a custom logo with multiple variations, a comprehensive color palette, typography system, iconography, pattern library, and detailed brand guidelines documentation. We also create brand collateral such as business card designs, letterhead, social media templates, and presentation decks. Every element is designed to work harmoniously across both digital and print applications, ensuring your brand looks professional and consistent everywhere it appears.',
    highlights: ['Strategic brand positioning', 'Multiple logo concepts and revisions', 'Complete brand guidelines document', 'Digital and print collateral', 'Social media brand templates', 'Brand voice and messaging framework'],
    features: [
      { icon: Palette, title: 'Logo Design System', desc: 'Multiple logo concepts refined into a final design with primary, secondary, and icon-only variations, plus clear spacing guidelines and usage rules for every application.' },
      { icon: Eye, title: 'Color & Typography', desc: 'A carefully curated color palette with primary, secondary, and accent colors including hex, RGB, CMYK, and Pantone values paired with a typography system for headings and body text.' },
      { icon: Layers, title: 'Brand Guidelines', desc: 'A comprehensive 40-60 page brand book documenting logo usage, color specifications, typography rules, imagery style, tone of voice, and application examples.' },
      { icon: Globe, title: 'Collateral Design', desc: 'Business cards, letterheads, envelopes, email signatures, social media templates, presentation templates, and other branded materials ready for immediate use.' },
      { icon: FileText, title: 'Brand Messaging', desc: 'A clear messaging framework including brand tagline, value propositions, elevator pitch, brand voice guidelines, and key messaging pillars for consistent communication.' },
      { icon: Users, title: 'Brand Strategy Workshop', desc: 'An interactive workshop session covering brand positioning, target audience personas, competitive differentiation, brand archetype identification, and long-term brand vision.' },
    ],
    process: [
      { num: '01', title: 'Brand Discovery', desc: 'We facilitate a brand strategy workshop, conduct competitive analysis, research your target audience, and define your brand positioning and personality attributes.', icon: Search },
      { num: '02', title: 'Concept Development', desc: 'Our designers create 3-4 distinct logo concepts with mood boards, color exploration, and typography studies. You select a direction for refinement and further development.', icon: Palette },
      { num: '03', title: 'Refinement & Extension', desc: 'The chosen concept is refined through multiple revision rounds, then extended into a complete identity system including all variations, patterns, and collateral designs.', icon: Layers },
      { num: '04', title: 'Delivery & Guidelines', desc: 'Final asset delivery in all required formats, comprehensive brand guidelines documentation, and a handoff session to ensure your team can apply the brand consistently.', icon: Rocket },
    ],
    technologies: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma', 'Adobe InDesign', 'Adobe Color', 'Google Fonts', 'Fontspring', 'Coolors', 'Canva', 'Looka'],
    faqs: [
      { question: 'How many logo concepts will I receive?', answer: 'We typically present 3-4 distinct logo concepts in the first round, each with its own creative direction and rationale. You select one or two concepts for refinement, and we then develop those through multiple revision rounds until you are completely satisfied with the final design.' },
      { question: 'What file formats will I receive?', answer: 'You will receive all logo variations in SVG, PNG (transparent background), JPEG, PDF, and AI/EPS source files. Print-ready files include CMYK color versions. We also provide favicon files, social media profile images, and any other format-specific assets you need.' },
      { question: 'Can you redesign my existing brand identity?', answer: 'Yes. Brand redesigns are one of our specialties. We conduct a thorough analysis of your current brand equity, identify what works and what does not, and evolve the identity to be more contemporary while maintaining recognition. This includes logo evolution, not just a complete replacement.' },
      { question: 'Do you include brand voice and messaging?', answer: 'Yes. Our brand identity service includes a comprehensive messaging framework covering brand tagline, mission and vision statements, value propositions, elevator pitch, brand voice guidelines (tone, language, and style), and key messaging pillars for different audiences and situations.' },
    ],
    metaTitle: 'Brand Identity Design Services - Vareweb',
    metaDesc: 'Vareweb provides brand identity design services, including logo design, color, typography and brand guidelines, to create a consistent and memorable brand.',
  },

  // 15 ── Real Estate SEO
  {
    slug: 'real-estate-seo',
    title: 'Real Estate SEO',
    badge: 'SEO',
    icon: Search,
    color: 'from-emerald-500 to-teal-500',
    layoutVariant: 'realestate',
    heroDesc: 'SEO built for how agents actually lose visibility - listings that vanish, MLS duplication, and map packs you\'re nowhere in.',
    overviewP1: 'Real estate has unique problems generic local SEO doesn\'t account for - listings that disappear when sold, MLS syndication creating duplicate content across hundreds of sites, and competing directly with billion-dollar portals like Zillow for the exact same searches.',
    overviewP2: 'We fix the real estate-specific problems generic SEO agencies don\'t even know to look for.',
    highlights: ['185% avg. qualified lead growth', '50+ agents & brokerages ranked', '3x avg. map-pack visibility', 'Google Business Profile optimization', 'Listing schema implementation', 'Neighborhood page architecture'],
    features: [
      { icon: Search, title: 'Neighborhood Page Architecture', desc: 'A clear, cannibalization-free hierarchy of city, neighborhood, and listing pages built around real local search intent.' },
      { icon: Target, title: 'Google Business Profile & Map Pack', desc: 'Full GBP optimization and local citation building targeting the map-pack visibility that drives the highest-intent local traffic.' },
      { icon: FileText, title: 'Listing & Schema Optimization', desc: 'RealEstateListing schema and genuinely original listing copy that doesn\'t compete with syndicated MLS content.' },
      { icon: Users, title: 'Agent & Brokerage Authority Pages', desc: 'Bio and About pages rebuilt around real credentials and local expertise, not a headshot and a phone number.' },
      { icon: BookOpen, title: 'Evergreen Content Strategy', desc: 'Buyer and seller guide content built for every stage of the funnel, ranking long before someone\'s ready to transact.' },
      { icon: BarChart3, title: 'Lead-Tied Reporting', desc: 'Monthly reporting connecting rankings and traffic to actual inquiries and showings, not just impressions.' },
    ],
    process: [
      { num: '01', title: 'Technical & Local Audit', desc: 'Full-site crawl, cannibalization mapping, and a Google Business Profile and citation health check across the local market.', icon: Search },
      { num: '02', title: 'Architecture & Schema', desc: 'Neighborhood page hierarchy rebuilt, listing schema implemented, and sold-listing redirect strategy put in place.', icon: Settings },
      { num: '03', title: 'Content & Authority', desc: 'Evergreen buyer/seller content and agent authority pages built, supported by ongoing local citation and review growth.', icon: TrendingUp },
      { num: '04', title: 'Monitor & Scale', desc: 'Monthly reporting tied to inquiries and showings, with strategy adjusted around market seasonality.', icon: BarChart3 },
    ],
    technologies: ['Google Business Profile', 'Schema.org', 'Ahrefs', 'Google Search Console', 'BrightLocal', 'Semrush'],
    faqs: [
      { question: 'How is real estate SEO different from regular local SEO?', answer: 'Real estate has unique problems generic local SEO doesn\'t account for - listings that disappear when sold, MLS syndication creating duplicate content across hundreds of sites, and competing directly with billion-dollar portals like Zillow for the exact same searches.' },
      { question: 'Can you really compete with Zillow and Realtor.com in search results?', answer: 'Not for every keyword, and we won\'t pretend otherwise. But for hyperlocal, map-pack, and "near me" searches - where local authority and reviews matter more than raw domain size - agents and brokerages can and do consistently outrank the portals.' },
      { question: 'What happens to our content when a listing sells?', answer: 'Instead of letting the page 404 and losing its SEO equity, we redirect sold listings into relevant evergreen neighborhood pages - so the ranking value you built carries forward instead of resetting to zero.' },
      { question: 'Do you work with brokerages with many agents, or just individuals?', answer: 'Both. Brokerage engagements require additional coordination to make sure individual agent pages support the brokerage\'s overall strategy instead of competing against each other for the same keywords.' },
      { question: 'How long before we see ranking improvements?', answer: 'Map-pack and Google Business Profile improvements can show movement within 4 to 8 weeks. Organic content and authority-building gains typically compound over 3 to 6 months, depending on competition in your specific market.' },
      { question: 'Will this work alongside our paid ads or current website?', answer: 'Yes. SEO improvements often improve paid landing page quality scores too, and our SEO and web design teams coordinate directly if you run both engagements with us.' },
    ],
    metaTitle: 'SEO Services for Real Estate Leads And Visibility - Vareweb',
    metaDesc: 'Vareweb delivers SEO services for real estate agents, investors and companies, improving local rankings, organic visibility and qualified lead generation.',
  },

  // 16 ── Healthcare SEO
  {
    slug: 'healthcare-seo',
    title: 'Healthcare & Clinics SEO',
    badge: 'SEO',
    icon: Search,
    color: 'from-cyan-500 to-blue-500',
    layoutVariant: 'healthcare',
    heroDesc: 'SEO built for how patients actually search - thin provider bios, department page cannibalization, and reviews scattered across five platforms.',
    overviewP1: 'Healthcare SEO has unique problems generic local SEO doesn\'t account for - Google holds medical content to YMYL standards, provider bios need verifiable E-E-A-T signals, and multi-location practices cannibalize themselves without proper architecture.',
    overviewP2: 'We fix the healthcare-specific problems generic SEO agencies don\'t know to look for - for solo practices, specialty clinics, and hospital systems alike.',
    highlights: ['160% avg. patient inquiry growth', '45+ practices & clinics ranked', '92% pass medical E-E-A-T review', 'Provider credential structuring', 'MedicalOrganization schema', 'Multi-location SEO architecture'],
    features: [
      { icon: Search, title: 'Provider Bio & Credential Pages', desc: 'Bios rebuilt around verifiable credentials, board certifications, and specializations - built to satisfy both patients and medical E-E-A-T standards.' },
      { icon: Target, title: 'Service & Department Architecture', desc: 'Cannibalization fixes and a clear content hierarchy across specialties, departments, and conditions treated.' },
      { icon: FileText, title: 'Multi-Location SEO', desc: 'Dedicated, locally-optimized pages and Google Business Profiles for every location - not just the flagship address.' },
      { icon: Users, title: 'Patient-Intent Content', desc: 'Symptom and condition content written in the language patients actually search, reviewed by licensed providers for accuracy.' },
      { icon: BookOpen, title: 'Reputation & Review Management', desc: 'A consolidated strategy across Google, Healthgrades, Vitals, and ZocDoc, with monitoring for new reviews requiring a response.' },
      { icon: BarChart3, title: 'Patient-Tied Reporting', desc: 'Monthly reporting connecting rankings and traffic to actual appointment requests and call volume, not just impressions.' },
    ],
    process: [
      { num: '01', title: 'Technical & E-E-A-T Audit', desc: 'Full-site crawl, cannibalization mapping, and a review of every provider page against medical E-E-A-T standards.', icon: Search },
      { num: '02', title: 'Architecture & Credentials', desc: 'Department and location page hierarchy rebuilt, provider credentials structured, and schema implemented.', icon: Settings },
      { num: '03', title: 'Content & Reputation', desc: 'Patient-intent content built with provider review, supported by a consolidated reputation management strategy.', icon: TrendingUp },
      { num: '04', title: 'Monitor & Scale', desc: 'Monthly reporting tied to appointment requests and call volume, with strategy refined every cycle.', icon: BarChart3 },
    ],
    technologies: ['Google Business Profile', 'Schema.org', 'Healthgrades', 'Vitals', 'ZocDoc', 'Google Search Console'],
    faqs: [
      { question: 'What makes healthcare SEO different from other industries?', answer: 'Health content falls under Google\'s "Your Money or Your Life" classification, which means it\'s evaluated against stricter Experience, Expertise, Authoritativeness, and Trust standards than almost any other content category. Tactics that work for retail or local services often don\'t transfer.' },
      { question: 'Do you write the medical content, or does our clinical staff need to?', answer: 'We write the content and structure it correctly for SEO, but it\'s reviewed and attributed to a licensed provider on your team - that named, credentialed review is part of what satisfies medical E-E-A-T standards, and it\'s not something we can substitute with generic content writing alone.' },
      { question: 'Can you help with HIPAA-compliant content and marketing?', answer: 'We build content and site structure with HIPAA-aware practices in mind - no patient-identifying information, careful handling of any forms or intake tools. For organization-wide HIPAA compliance policy, we\'d recommend pairing our work with your compliance officer\'s review.' },
      { question: 'We have providers across multiple specialties - can you handle that complexity?', answer: 'Yes. Multi-specialty and multi-location practices are exactly where cannibalization and architecture problems tend to be worst, and where a clear content hierarchy makes the biggest difference.' },
      { question: 'How do you handle negative reviews as part of SEO?', answer: 'We don\'t remove legitimate reviews - that\'s neither possible nor appropriate. Instead, we build a steady, current review generation strategy so a handful of older negative reviews don\'t dominate your overall rating, and flag any reviews that may violate platform policies for formal dispute.' },
      { question: 'How long before we see ranking improvements?', answer: 'Provider bio and credential fixes can show local ranking movement within 4 to 8 weeks. Content authority and review-based gains typically compound over 3 to 6 months, depending on your specialty\'s competition level.' },
    ],
    metaTitle: 'Healthcare SEO Services to Reach More Patients - Vareweb',
    metaDesc: 'Vareweb delivers healthcare SEO services that improve medical search visibility, strengthen local rankings and help clinics connect with more patients.',
  },

  // 17 ── Home Services SEO
  {
    slug: 'seo-for-home-services',
    title: 'Home Services SEO',
    badge: 'SEO',
    icon: Search,
    color: 'from-orange-500 to-amber-500',
    layoutVariant: 'homeservices',
    heroDesc: 'Local SEO for HVAC, plumbing, and roofing companies built around how homeowners actually search - "emergency plumber near me," not "plumbing services."',
    overviewP1: 'Home services has unique patterns generic local SEO doesn\'t account for - emergency search intent, severe seasonality, and trust deficits unique to letting a stranger into your home.',
    overviewP2: 'We get you into the map pack and the phone ringing, not just into a ranking report.',
    highlights: ['275% avg. map-pack impression growth', '70+ trade businesses ranked', '+45% avg. booked job rate', 'Service area page build-out', 'Emergency intent optimization', 'Call tracking & missed-call follow-up'],
    features: [
      { icon: Target, title: 'Google Business Profile & Map Pack', desc: 'Full GBP optimization and local citation building targeting the map-pack visibility that drives the highest-intent calls.' },
      { icon: Globe, title: 'Service Area Page Build-Out', desc: 'A dedicated, locally-relevant page for every town and neighborhood you actually serve - not a thin template swap.' },
      { icon: Zap, title: 'Emergency & Urgent-Intent Pages', desc: 'Dedicated pages built around urgent search behavior, with click-to-call and availability front and center.' },
      { icon: FileText, title: 'Seasonal Content Calendar', desc: 'AC, heating, and roofing content built months ahead of seasonal demand spikes, not scrambled together during them.' },
      { icon: Star, title: 'Review Generation & Reputation', desc: 'A consistent post-job review request system, with response management across Google and trade-specific directories.' },
      { icon: BarChart3, title: 'Call-Tied Reporting', desc: 'Monthly reporting connecting rankings and traffic to actual call volume and booked jobs, not just impressions.' },
    ],
    process: [
      { num: '01', title: 'Local & Technical Audit', desc: 'Full-site crawl, Google Business Profile health check, and a service-area gap analysis across your actual coverage zone.', icon: Search },
      { num: '02', title: 'Service Area & Emergency Pages', desc: 'Dedicated pages built for every town you serve plus urgent-intent searches, with schema and call tracking implemented.', icon: Settings },
      { num: '03', title: 'Seasonal Content Calendar', desc: 'Content built and scheduled months ahead of seasonal demand, so you\'re ranking before the rush, not during it.', icon: TrendingUp },
      { num: '04', title: 'Reviews & Reporting', desc: 'Ongoing review generation and monthly reporting tied to call volume and booked jobs, refined every cycle.', icon: BarChart3 },
    ],
    technologies: ['Google Business Profile', 'ServiceTitan', 'Housecall Pro', 'CallRail', 'Schema.org', 'Google Search Console'],
    faqs: [
      { question: 'How is home services SEO different from regular local SEO?', answer: 'Home services has unique patterns generic local SEO doesn\'t account for - emergency search intent, severe seasonality, and trust deficits unique to letting a stranger into your home. We build specifically around those rather than a generic local-business playbook.' },
      { question: 'We serve a lot of towns - do we need a page for every one of them?', answer: 'Generally yes, if you\'re actually generating business there. A single page per town with genuinely local content outperforms one generic page trying to rank everywhere, and we prioritize build-out based on where your actual job volume is highest.' },
      { question: 'How far ahead do you build seasonal content?', answer: 'Typically 8 to 12 weeks ahead of peak demand, since content needs time to get indexed and start ranking before the season\'s actual search volume arrives. We build a calendar around your trade\'s specific seasonal pattern.' },
      { question: 'Can you help with our Google reviews?', answer: 'Yes - we build a consistent, automated post-job review request system and help with response management. We never generate fake reviews or pay for them; the strategy is making it easy for real, satisfied customers to leave one.' },
      { question: 'How long before we see ranking improvements?', answer: 'Google Business Profile and map-pack improvements can show movement within 4 to 6 weeks. Service-area page rankings and broader organic gains typically compound over 3 to 6 months, depending on competition in your market.' },
      { question: 'Do you also handle missed-call follow-up or just rankings?', answer: 'Our SEO engagement focuses on rankings and visibility, but we work directly alongside our GHL automation team for missed-call text-back and follow-up - many clients run both, since ranking improvements are wasted if calls aren\'t answered.' },
    ],
    metaTitle: 'SEO for Home Services to Generate More Calls - Vareweb',
    metaDesc: 'Vareweb provides SEO for home services, helping HVAC, plumbing and roofing companies rank locally, attract qualified leads and generate more calls.',
  },

  // 18 ── eCommerce SEO
  {
    slug: 'ecommerce-seo',
    title: 'eCommerce SEO',
    badge: 'SEO',
    icon: Search,
    color: 'from-pink-500 to-rose-500',
    layoutVariant: 'ecommerceseo',
    heroDesc: 'Category pages cannibalizing each other, thin collection content, and Merchant Center feed disapprovals - we fix the eCommerce-specific SEO problems generic agencies miss.',
    overviewP1: 'eCommerce SEO has its own failure modes: faceted navigation, stock status, feed health, and a content depth problem unique to pages built primarily to sell rather than inform.',
    overviewP2: 'We treat your product and category pages as the primary SEO asset they are, with feed health monitoring and revenue-tied reporting.',
    highlights: ['210% avg. organic revenue lift', '60+ online stores ranked', '94% Merchant Center approval rate', 'Category page optimization', 'Product schema implementation', 'Feed health monitoring'],
    features: [
      { icon: Search, title: 'Category & Collection Page Optimization', desc: 'Cannibalization fixes, buying-guide content, and internal linking that turns your category pages into your strongest organic asset.' },
      { icon: Target, title: 'Technical & Crawl Audit', desc: 'Faceted navigation cleanup, canonical implementation, and crawl budget protection across stores with thousands of SKUs.' },
      { icon: ShoppingCart, title: 'Merchant Center Feed Management', desc: 'Ongoing feed health monitoring and fixes, so disapprovals get caught and resolved before they cost you Shopping visibility.' },
      { icon: FileText, title: 'Product Page SEO', desc: 'Title, schema, and content optimization at the individual product level - the page closest to the actual sale.' },
      { icon: Globe, title: 'Link Building for Retail', desc: 'Authority-building outreach targeting genuine retail, review, and gift-guide placements relevant to your product category.' },
      { icon: BarChart3, title: 'Revenue-Tied Reporting', desc: 'Monthly reporting connecting rankings and traffic to actual organic revenue, not just impressions and clicks.' },
    ],
    process: [
      { num: '01', title: 'Technical & Feed Audit', desc: 'Full crawl, cannibalization mapping, and Merchant Center feed health check.', icon: Search },
      { num: '02', title: 'Technical Remediation', desc: 'Cannibalization consolidation, faceted navigation cleanup, and feed corrections.', icon: Settings },
      { num: '03', title: 'Content & Link Building', desc: 'Category and product page content built around real shopper intent.', icon: TrendingUp },
      { num: '04', title: 'Monitor & Scale', desc: 'Monthly reporting tied to organic revenue, with strategy adjusted around seasonality.', icon: BarChart3 },
    ],
    technologies: ['Shopify', 'WooCommerce', 'BigCommerce', 'Magento', 'Google Merchant Center', 'Ahrefs'],
    faqs: [
      { question: 'How is eCommerce SEO different from regular SEO?', answer: 'Category and product pages have different ranking challenges than blog content - cannibalization, faceted navigation, stock status, and Merchant Center feed health all play a role.' },
      { question: 'Do you work with our specific platform?', answer: 'Yes - we work across Shopify, WooCommerce, BigCommerce, and Magento.' },
      { question: 'Can you fix our Google Merchant Center disapprovals?', answer: 'Yes. Feed audits and fixes are part of our standard eCommerce SEO engagement.' },
      { question: 'How long before we see ranking improvements?', answer: 'Technical fixes can show movement within 4 to 8 weeks. Content and link-building gains compound over 3 to 6 months.' },
    ],
    metaTitle: 'Ecommerce SEO Services | Ecommerce AEO Services - Vareweb',
    metaDesc: 'Ecommerce SEO services and ecommerce AEO services that get your store ranked in Google and AI engines. Free store SEO audit first, plans from $500 a month.',
    ownSchema: true,
  },

  // 19 ── WooCommerce Development
  {
    slug: 'woocommerce-development',
    title: 'WooCommerce Development',
    badge: 'Development',
    icon: Code,
    color: 'from-purple-600 to-indigo-600',
    layoutVariant: 'woocommerce',
    heroDesc: 'Custom WooCommerce stores with clean plugin architecture, proper hosting, and the content-plus-commerce flexibility WordPress does better than anything else - without the bloat.',
    overviewP1: 'Most WooCommerce stores underperform because of plugin bloat, mismatched hosting, and unmaintained themes - not because WooCommerce itself is a weak platform.',
    overviewP2: 'We treat every WooCommerce build as a stack decision: the right hosting, a minimal plugin list, and clean custom code wherever a plugin would otherwise do the job worse.',
    highlights: ['80+ WooCommerce stores built', '<1.5s avg. page load time', '-60% avg. plugin count reduction', 'Custom theme development', 'WooCommerce-optimized hosting', 'Ongoing security & maintenance'],
    features: [
      { icon: Code, title: 'Custom Theme Development', desc: 'A custom or carefully customized theme built around your brand, with clean code instead of stacking page-builder modules.' },
      { icon: ShoppingCart, title: 'Checkout & Payment Setup', desc: 'Custom checkout flows, payment gateway configuration, and tax/shipping logic built to minimize abandonment.' },
      { icon: Server, title: 'Hosting & Performance Setup', desc: 'Migration to or configuration of WooCommerce-optimized hosting, with caching and CDN setup tuned for your store.' },
      { icon: Shield, title: 'Plugin Audit & Consolidation', desc: 'A full plugin audit replacing redundant or abandoned tools with clean code or genuinely necessary alternatives.' },
      { icon: FileText, title: 'Content + Commerce Integration', desc: 'Blog-to-product linking, buying guides, and content architecture that uses WordPress\'s strengths instead of ignoring them.' },
      { icon: Zap, title: 'Security & Maintenance', desc: 'Scheduled updates, backups, and security monitoring, so the self-hosted flexibility of WordPress doesn\'t become a liability.' },
    ],
    process: [
      { num: '01', title: 'Stack & Hosting Audit', desc: 'Full plugin, theme, and hosting review to identify exactly what\'s slowing the site down or putting it at risk.', icon: Search },
      { num: '02', title: 'Architecture & Hosting Plan', desc: 'A clear plan for plugin consolidation, hosting migration if needed, and any custom development.', icon: Settings },
      { num: '03', title: 'Development & Migration', desc: 'Theme and custom development on a staging environment, with careful migration and testing before anything goes live.', icon: Code },
      { num: '04', title: 'Launch & Ongoing Care', desc: 'Coordinated launch followed by scheduled updates, security monitoring, and performance checks on an ongoing basis.', icon: TrendingUp },
    ],
    technologies: ['WooCommerce', 'WordPress', 'Elementor', 'Custom Themes', 'WP Engine', 'Kinsta', 'WP CLI'],
    faqs: [
      { question: 'Is WooCommerce actually a good choice, or should I just use Shopify?', answer: 'It depends on your business. WooCommerce is the better fit if content, blogging, custom logic, or avoiding platform transaction fees matter to you. If you mainly need fast, low-maintenance product sales, Shopify is usually simpler. We\'ll give you an honest recommendation either way.' },
      { question: 'Why is our current WooCommerce site so slow?', answer: 'In our experience, it\'s almost always some combination of plugin bloat, inadequate hosting, and an unoptimized database - rarely WooCommerce itself. A stack audit usually identifies the specific cause within the first review.' },
      { question: 'Do you require a specific hosting provider?', answer: 'No, but we will recommend WooCommerce-optimized managed hosting over generic shared hosting, since hosting quality directly determines store performance. We can work with your existing host if it\'s a good fit, or recommend a migration if it isn\'t.' },
      { question: 'Can you migrate us from Shopify to WooCommerce, or the other way?', answer: 'Yes, in both directions. We handle full product, customer, and content migration along with redirect mapping to protect your existing SEO rankings through the transition.' },
      { question: 'How many plugins will our store actually need?', answer: 'Far fewer than most existing WooCommerce sites have - usually 10 to 15 well-chosen, well-maintained plugins covering genuine needs, with custom code handling anything a plugin would otherwise do redundantly or poorly.' },
      { question: 'Do you handle ongoing updates and security after launch?', answer: 'Yes - ongoing maintenance packages cover scheduled updates, security monitoring, and backups, since self-hosted WordPress requires active maintenance in a way Shopify doesn\'t.' },
    ],
    metaTitle: 'WooCommerce Website Development Services - Vareweb',
    metaDesc: 'WooCommerce development services for stores that load fast and rank: hosting, caching and speed fixed, category pages rebuilt for search. Get a free audit.',
    ownSchema: true,
  },

  // 20 ── Shopify Development
  {
    slug: 'shopify-development',
    title: 'Shopify Development',
    badge: 'Development',
    icon: Code,
    color: 'from-emerald-500 to-green-600',
    layoutVariant: 'shopify',
    heroDesc: 'Custom Shopify and Shopify Plus development with clean Liquid theme architecture and a lean app stack - fast storefronts that work with the platform, not against it.',
    overviewP1: 'Most underperforming Shopify stores aren\'t failing because of the platform - they\'re failing because of app bloat, a stock theme stretched past its limits, and checkout decisions made without understanding what Shopify actually allows you to customize.',
    overviewP2: 'We build Shopify stores that respect the platform\'s real boundaries and maximize what\'s genuinely customizable within them.',
    highlights: ['95+ Shopify stores built', '<1.3s avg. page load time', '-55% avg. app count reduction', 'Online Store 2.0 architecture', 'Clean Liquid theme development', 'App audit & consolidation'],
    features: [
      { icon: Code, title: 'Custom Theme Development', desc: 'Clean, custom Liquid theme development on Online Store 2.0 architecture - not a heavily modified free theme stretched thin.' },
      { icon: ShoppingCart, title: 'Checkout Optimization', desc: 'Everything customizable within standard Shopify or checkout.liquid on Plus, optimized for conversion within real platform limits.' },
      { icon: Search, title: 'App Audit & Strategy', desc: 'A full app audit replacing redundant or poorly-built apps with lightweight custom functionality wherever it\'s actually faster.' },
      { icon: FileText, title: 'Metafields & Content Architecture', desc: 'Structured product and collection data built correctly from the start, supporting both merchandising and SEO/AEO visibility.' },
      { icon: Globe, title: 'Migration to Shopify', desc: 'Full data, SEO, and content migration from WooCommerce or another platform, with redirect mapping to protect existing rankings.' },
      { icon: Zap, title: 'Shopify Plus & Headless Builds', desc: 'Enterprise-tier builds for multi-storefront operations or fully custom front ends using Hydrogen and headless architecture.' },
    ],
    process: [
      { num: '01', title: 'Theme & App Audit', desc: 'Full review of theme architecture, app stack, and Core Web Vitals to identify exactly what\'s slowing the store down.', icon: Search },
      { num: '02', title: 'Architecture & App Strategy', desc: 'A clear plan for theme rebuild scope, app consolidation, and any Plus or headless considerations.', icon: Settings },
      { num: '03', title: 'Development & Migration', desc: 'Custom Liquid development on a staging environment, with careful data migration and testing before launch.', icon: Code },
      { num: '04', title: 'Launch & Optimization', desc: 'Coordinated launch followed by performance monitoring and ongoing theme and app maintenance.', icon: TrendingUp },
    ],
    technologies: ['Shopify', 'Shopify Plus', 'Liquid', 'Online Store 2.0', 'Hydrogen', 'Headless'],
    faqs: [
      { question: 'Do we need Shopify Plus, or is standard Shopify enough?', answer: 'Standard Shopify is enough for the large majority of single-brand stores. Plus becomes worth it specifically when you need checkout customization, multi-storefront management, or higher API limits - we\'ll tell you honestly if you\'ve actually hit that point or not.' },
      { question: 'Why is our current Shopify store so slow?', answer: 'In our experience, it\'s almost always app bloat - too many apps each injecting their own scripts - combined with a theme that\'s been patched past what it was built to handle. A theme and app audit usually identifies the specific cause quickly.' },
      { question: 'Can you fully customize our checkout?', answer: 'On standard Shopify, checkout customization is genuinely limited by the platform - we won\'t promise changes that aren\'t actually possible. On Shopify Plus, checkout.liquid and checkout extensibility open up significantly more customization, which we can scope if that level of control matters to your business.' },
      { question: 'Can you migrate us from WooCommerce to Shopify?', answer: 'Yes. We handle full product, customer, and content migration along with redirect mapping to protect your existing SEO rankings through the transition.' },
      { question: 'How many apps will our store actually need?', answer: 'Far fewer than most existing Shopify stores have. We typically consolidate to 6-10 well-chosen apps, with lightweight custom code handling anything an app would otherwise do poorly or redundantly.' },
      { question: 'Do you handle ongoing theme and app maintenance?', answer: 'Yes - ongoing maintenance packages cover theme updates, app compatibility monitoring, and performance checks, since even Shopify\'s managed platform requires active theme-level care.' },
    ],
    metaTitle: 'Shopify Development Services for Scalable Stores - Vareweb',
    metaDesc: 'Shopify development services for new and growing stores. We build, fix and migrate stores you can edit yourself, with SEO built in. Get a free quote.',
    ownSchema: true,
  },

  // 21 ── Local SEO
  {
    slug: 'local-seo',
    title: 'Local SEO',
    badge: 'SEO',
    icon: Search,
    color: 'from-emerald-500 to-cyan-500',
    layoutVariant: 'localseo',
    heroDesc: 'Local SEO built around Google Business Profile optimization, consistent citations, and map-pack visibility - for single-location businesses and multi-location operations alike, in any industry.',
    overviewP1: 'Local search ranking is driven primarily by three factors: relevance, distance, and prominence - and most local SEO work only addresses one of the three.',
    overviewP2: 'We build around all three ranking factors directly: GBP optimization and content for relevance, accurate service-area data for distance, and a genuine review and citation strategy for prominence.',
    highlights: ['240% avg. map-pack impression growth', '90+ local businesses ranked', '+95% avg. "near me" visibility lift', 'Google Business Profile management', 'Citation building & NAP consistency', 'Location page development'],
    features: [
      { icon: Search, title: 'Google Business Profile Management', desc: 'Full optimization and ongoing management of your GBP - categories, posts, photos, Q&A, and the services tab kept active.' },
      { icon: Target, title: 'Citation Building & Cleanup', desc: 'An audit and correction pass across every major directory and data aggregator, plus new citation building where relevant.' },
      { icon: FileText, title: 'Location Page Development', desc: 'A genuinely unique, locally-optimized page for every business location, not a templated city-name swap.' },
      { icon: Star, title: 'Review Generation & Management', desc: 'A consistent review request system tied to customer touchpoints, with response management across platforms.' },
      { icon: Globe, title: 'Local Schema Implementation', desc: 'LocalBusiness structured data on your website reinforcing the same information shown across citations and GBP.' },
      { icon: BarChart3, title: 'Local Visibility Reporting', desc: 'Monthly reporting on map-pack rankings, GBP insights, and review growth - tied to calls and direction requests.' },
    ],
    process: [
      { num: '01', title: 'GBP & Citation Audit', desc: 'Full review of your Google Business Profile, NAP consistency across directories, and current map-pack visibility.', icon: Search },
      { num: '02', title: 'Profile & Citation Cleanup', desc: 'Category corrections, citation fixes, and full GBP completion implemented across every relevant location.', icon: Settings },
      { num: '03', title: 'Content & Reviews', desc: 'Location page content built or refreshed, with a review generation system put in place and running.', icon: TrendingUp },
      { num: '04', title: 'Monitor & Scale', desc: 'Monthly reporting on map-pack visibility and local leads, with strategy refined every cycle.', icon: BarChart3 },
    ],
    technologies: ['Google Business Profile', 'BrightLocal', 'Moz Local', 'Schema.org', 'Google Search Console', 'CallRail'],
    faqs: [
      { question: 'What\'s the difference between local SEO and regular SEO?', answer: 'Local SEO focuses specifically on visibility in location-based searches and the map pack, driven by factors like Google Business Profile optimization, citation consistency, and proximity - which barely factor into general organic SEO at all. Most businesses need both, but they\'re genuinely different disciplines.' },
      { question: 'How important is Google Business Profile, really?', answer: 'For most local businesses, it\'s the single highest-leverage local SEO asset available - often outperforming website changes alone, especially in the short term. A fully optimized, actively managed GBP is foundational, not optional.' },
      { question: 'How long before we see map-pack improvements?', answer: 'GBP optimization and citation fixes can show movement within 3 to 6 weeks. Sustained map-pack improvement and broader local ranking gains typically compound over 2 to 4 months, depending on competition in your market.' },
      { question: 'We have multiple locations - do you manage each GBP separately?', answer: 'Yes. Each location gets its own properly optimized GBP and dedicated page, with a strategy that prevents locations from cannibalizing each other\'s rankings - a common problem we see in multi-location audits.' },
      { question: 'Can you help with reviews, or just rankings?', answer: 'Both - we build a consistent review generation system and help with response management, since review volume and recency are direct local ranking factors, not just a reputation nice-to-have. We never generate fake reviews or pay for them.' },
      { question: 'Does this work for any industry?', answer: 'Yes - local SEO fundamentals apply across industries, though execution details vary. We tailor category selection, content, and citation strategy to your specific business type rather than running an identical playbook for every client.' },
    ],
    metaTitle: 'Local SEO Services to Rank Higher on Google Maps - Vareweb',
    metaDesc: 'Not showing up when people nearby search for what you do? We fix your Google listing, reviews and local pages so they find you first. Get a free audit.',
    ownSchema: true,
  },
];
