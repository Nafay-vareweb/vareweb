import AurelioHomeCaseStudy from './AurelioHomeCaseStudy';
import SolsticeDentalCaseStudy from './SolsticeDentalCaseStudy';
import PulseFitCaseStudy from './PulseFitCaseStudy';
import GHLMeridianRoofingCaseStudy from './GHLMeridianRoofingCaseStudy';
import YolaFawazChiropracticCaseStudy from './YolaFawazChiropracticCaseStudy';
import JacketsCollectionCaseStudy from './JacketsCollectionCaseStudy';
import VikingCoffeeCoCaseStudy from './VikingCoffeeCoCaseStudy';
import ViaraJourneysCaseStudy from './ViaraJourneysCaseStudy';

const caseStudyLayouts: Record<string, React.ComponentType> = {
  'aurelio-home': AurelioHomeCaseStudy,
  'solstice-dental': SolsticeDentalCaseStudy,
  'pulse-fit': PulseFitCaseStudy,
  'ghl-automation-meridian-roofing': GHLMeridianRoofingCaseStudy,
  'ghl-automation-yola-fawaz-chiropractic': YolaFawazChiropracticCaseStudy,
  'woocommerce-jackets-collection': JacketsCollectionCaseStudy,
  'shopify-viking-coffee-co': VikingCoffeeCoCaseStudy,
  'viara-journeys-wordpress-web-design': ViaraJourneysCaseStudy,
};

export default caseStudyLayouts;
