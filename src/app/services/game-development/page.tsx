import Navigation from '@/components/Navigation';
import PortalHero from '@/components/gaming/PortalHero';
import GenreMarquee from '@/components/gaming/GenreMarquee';
import SplitWall from '@/components/gaming/SplitWall';
import ReelTheater from '@/components/gaming/ReelTheater';
import SkillTree, { SKILLS } from '@/components/gaming/SkillTree';
import TechStack from '@/components/gaming/TechStack';
import Legends from '@/components/gaming/Legends';
import Arcade from '@/components/gaming/Arcade';
import QuestMap from '@/components/gaming/QuestMap';
import GameBuilder from '@/components/gaming/GameBuilder';
import FinalCTA from '@/components/gaming/FinalCTA';
import { TrophyToasts } from '@/components/gaming/Trophies';
import { PROJECTS, REEL_SRC } from '@/components/gaming/data';
import { GAMING_MEDIA } from '@/components/gaming/media';
import { GAMING_SEO } from '@/components/gaming/seo';
import { legendArt } from '@/lib/server/legendArt';
import { jsonLdScript } from '@/lib/jsonLd';
import '@/components/gaming/gaming.css';

const PAGE_URL = GAMING_SEO.url;

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': PAGE_URL,
      url: PAGE_URL,
      name: GAMING_SEO.title,
      description: GAMING_SEO.description,
      inLanguage: 'en-US',
      isPartOf: { '@id': 'https://vareweb.com/#website' },
      about: { '@id': `${PAGE_URL}#service` },
      primaryImageOfPage: { '@type': 'ImageObject', url: GAMING_SEO.image.url, width: GAMING_SEO.image.width, height: GAMING_SEO.image.height },
      video: { '@id': `${PAGE_URL}#reel` },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://vareweb.com/services' },
        { '@type': 'ListItem', position: 3, name: 'Game Development', item: PAGE_URL },
      ],
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      name: 'Game Development',
      serviceType: 'Game development',
      description:
        'Full-cycle game development: 3D action and adventure, fighting and arcade, multiplayer, mobile, browser (WebGL) and metaverse games, built in Unreal Engine, Unity, Godot and three.js, from concept and prototype to launch and live updates.',
      url: PAGE_URL,
      provider: { '@id': 'https://vareweb.com/#organization' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Game development services',
        itemListElement: SKILLS.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.body } })),
      },
    },
    {
      '@type': 'VideoObject',
      '@id': `${PAGE_URL}#reel`,
      name: 'Vareweb game development showreel',
      description: `In-game footage from six games built by Vareweb: ${PROJECTS.map((p) => `${p.title} (${p.genre.toLowerCase()})`).join(', ')}.`,
      thumbnailUrl: [GAMING_MEDIA.posters.wahm],
      uploadDate: '2026-12-21',
      duration: 'PT2M55S',
      contentUrl: REEL_SRC,
      publisher: { '@id': 'https://vareweb.com/#organization' },
    },
  ],
};

// Hall of Legends portraits are looked up by name in Cloudinary (src/lib/server/legendArt.ts);
// the page is rebuilt at most every ten minutes, so a new upload shows up within that.
export const revalidate = 600;

export default async function GamingPage() {
  const art = await legendArt();
  return (
    // The page follows the site theme (light by default, dark with the toggle).
    <main className="gx-root relative w-full">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <Navigation />
      <PortalHero />
      <GenreMarquee />
      <SplitWall />
      <ReelTheater />
      <SkillTree />
      <TechStack />
      <Legends art={art} />
      <Arcade />
      <QuestMap />
      <GameBuilder />
      <FinalCTA />
      <TrophyToasts />
    </main>
  );
}
