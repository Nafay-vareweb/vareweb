import PortfolioLayout from './PortfolioLayout';
import SEOLayout from './SEOLayout';
import EcommerceLayout from './EcommerceLayout';
import UXLayout from './UXLayout';
import AIChatBotLayout from './AIChatBotLayout';
import SocialMediaLayout from './SocialMediaLayout';
import WebDesignLayout from './WebDesignLayout';
import GHLLayout from './GHLLayout';
import MobileAppLayout from './MobileAppLayout';

const layouts: Record<string, any> = {
  portfolio: PortfolioLayout,
  seo: SEOLayout,
  ecommerce: EcommerceLayout,
  ux: UXLayout,
  ai: AIChatBotLayout,
  social: SocialMediaLayout,
  webdesign: WebDesignLayout,
  ghl: GHLLayout,
  mobileapp: MobileAppLayout,
};

export default layouts;
