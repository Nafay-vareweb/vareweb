import YolaFawazChiropracticCaseStudy from './YolaFawazChiropracticCaseStudy';
import JacketsCollectionCaseStudy from './JacketsCollectionCaseStudy';
import VikingCoffeeCoCaseStudy from './VikingCoffeeCoCaseStudy';
import ViaraJourneysCaseStudy from './ViaraJourneysCaseStudy';
import SehatDoorCaseStudy from './SehatDoorCaseStudy';
import JosieOwusuRealtyCaseStudy from './JosieOwusuRealtyCaseStudy';
import SpokenMedSpaCaseStudy from './SpokenMedSpaCaseStudy';
import HeardCaseStudy from './HeardCaseStudy';
import AglDroneImageryCaseStudy from './AglDroneImageryCaseStudy';
import FrostButtercreamCaseStudy from './FrostButtercreamCaseStudy';
import ArzDecorCaseStudy from './ArzDecorCaseStudy';
import DrainMechanicsCaseStudy from './DrainMechanicsCaseStudy';

const caseStudyLayouts: Record<string, React.ComponentType> = {
  'ghl-automation-yola-fawaz-chiropractic': YolaFawazChiropracticCaseStudy,
  'woocommerce-jackets-collection': JacketsCollectionCaseStudy,
  'shopify-viking-coffee-co': VikingCoffeeCoCaseStudy,
  'viara-journeys-wordpress-web-design': ViaraJourneysCaseStudy,
  'sehat-door-seo': SehatDoorCaseStudy,
  'josie-owusu-realty-seo': JosieOwusuRealtyCaseStudy,
  'wix-ghl-spoken-med-spa': SpokenMedSpaCaseStudy,
  'ghl-heard-recovery-nonprofit': HeardCaseStudy,
  'web-design-agl-drone-imagery': AglDroneImageryCaseStudy,
  'shopify-frost-buttercream': FrostButtercreamCaseStudy,
  'shopify-arz-decor': ArzDecorCaseStudy,
  'ghl-automation-drain-mechanics': DrainMechanicsCaseStudy,
};

export default caseStudyLayouts;
