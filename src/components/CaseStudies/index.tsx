import YolaFawazChiropracticCaseStudy from './YolaFawazChiropracticCaseStudy';
import JacketsCollectionCaseStudy from './JacketsCollectionCaseStudy';
import VikingCoffeeCoCaseStudy from './VikingCoffeeCoCaseStudy';
import ViaraJourneysCaseStudy from './ViaraJourneysCaseStudy';
import SehatDoorCaseStudy from './SehatDoorCaseStudy';
import JosieOwusuRealtyCaseStudy from './JosieOwusuRealtyCaseStudy';

const caseStudyLayouts: Record<string, React.ComponentType> = {
  'ghl-automation-yola-fawaz-chiropractic': YolaFawazChiropracticCaseStudy,
  'woocommerce-jackets-collection': JacketsCollectionCaseStudy,
  'shopify-viking-coffee-co': VikingCoffeeCoCaseStudy,
  'viara-journeys-wordpress-web-design': ViaraJourneysCaseStudy,
  'sehat-door-seo': SehatDoorCaseStudy,
  'josie-owusu-realty-seo': JosieOwusuRealtyCaseStudy,
};

export default caseStudyLayouts;
