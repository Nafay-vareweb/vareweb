import dynamic from 'next/dynamic';

// One full-page layout per service. Each is loaded as its own chunk, so a
// service page downloads only the layout it renders instead of all twenty
// (statically importing them all added ~250 KB of gzipped JavaScript to
// every service page). Still server-rendered: dynamic() keeps SSR on.
const layouts: Record<string, any> = {
  portfolio: dynamic(() => import('./PortfolioLayout')),
  seo: dynamic(() => import('./SEOLayout')),
  ecommerce: dynamic(() => import('./EcommerceLayout')),
  ux: dynamic(() => import('./UXLayout')),
  ai: dynamic(() => import('./AIChatBotFullLayout')),
  aivoice: dynamic(() => import('./AIVoiceAgentFullLayout')),
  social: dynamic(() => import('./SocialMediaLayout')),
  webdesign: dynamic(() => import('./WebDesignLayout')),
  ghl: dynamic(() => import('./GHLLayout')),
  mobileapp: dynamic(() => import('./MobileAppLayout')),
  realestate: dynamic(() => import('./RealEstateLayout')),
  healthcare: dynamic(() => import('./HealthcareLayout')),
  homeservices: dynamic(() => import('./HomeServicesLayout')),
  ecommerceseo: dynamic(() => import('./EcommerceSEOLayout')),
  woocommerce: dynamic(() => import('./WooCommerceLayout')),
  shopify: dynamic(() => import('./ShopifyLayout')),
  websiteredesign: dynamic(() => import('./WebsiteRedesignLayout')),
  localseo: dynamic(() => import('./LocalSEOLayout')),
  responsivedesign: dynamic(() => import('./ResponsiveDesignLayout')),
  brandidentity: dynamic(() => import('./BrandIdentityLayout')),
};

export default layouts;
