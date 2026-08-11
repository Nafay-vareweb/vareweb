import PortfolioLayout from './PortfolioLayout';
import SEOLayout from './SEOLayout';
import EcommerceLayout from './EcommerceLayout';
import UXLayout from './UXLayout';
import AIChatBotFullLayout from './AIChatBotFullLayout';
import AIVoiceAgentFullLayout from './AIVoiceAgentFullLayout';
import SocialMediaLayout from './SocialMediaLayout';
import WebDesignLayout from './WebDesignLayout';
import GHLLayout from './GHLLayout';
import MobileAppLayout from './MobileAppLayout';
import RealEstateLayout from './RealEstateLayout';
import HealthcareLayout from './HealthcareLayout';
import HomeServicesLayout from './HomeServicesLayout';
import EcommerceSEOLayout from './EcommerceSEOLayout';
import WooCommerceLayout from './WooCommerceLayout';
import ShopifyLayout from './ShopifyLayout';
import WebsiteRedesignLayout from './WebsiteRedesignLayout';
import LocalSEOLayout from './LocalSEOLayout';
import ResponsiveDesignLayout from './ResponsiveDesignLayout';
import BrandIdentityLayout from './BrandIdentityLayout';

const layouts: Record<string, any> = {
  portfolio: PortfolioLayout,
  seo: SEOLayout,
  ecommerce: EcommerceLayout,
  ux: UXLayout,
  ai: AIChatBotFullLayout,
  aivoice: AIVoiceAgentFullLayout,
  social: SocialMediaLayout,
  webdesign: WebDesignLayout,
  ghl: GHLLayout,
  mobileapp: MobileAppLayout,
  realestate: RealEstateLayout,
  healthcare: HealthcareLayout,
  homeservices: HomeServicesLayout,
  ecommerceseo: EcommerceSEOLayout,
  woocommerce: WooCommerceLayout,
  shopify: ShopifyLayout,
  websiteredesign: WebsiteRedesignLayout,
  localseo: LocalSEOLayout,
  responsivedesign: ResponsiveDesignLayout,
  brandidentity: BrandIdentityLayout,
};

export default layouts;
