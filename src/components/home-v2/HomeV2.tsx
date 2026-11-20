import type { BlogSummary } from '@/lib/blog';
import './home-v2.css';
import { displayFont, serifFont } from './fonts';
import { SignalRail } from './primitives';
import Hero from './Hero';
import Platforms from './Platforms';
import About from './About';
import Services from './Services';
import Industries from './Industries';
import HowWeBuild from './HowWeBuild';
import Process from './Process';
import Projects from './Projects';
import VideoReviews from './VideoReviews';
import Showcase from './Showcase';
import Reviews from './Reviews';
import Faq from './Faq';
import Blog from './Blog';
import Contact from './Contact';
import Finale from './Finale';

/**
 * Homepage redesign ("Signal"). Same copy, images and links as the current
 * homepage, in the same order, with the section components under
 * src/components/homepage as the single source of their text.
 */
export default function HomeV2({ posts }: { posts: BlogSummary[] }) {
  return (
    <div className={`hv ${displayFont.variable} ${serifFont.variable}`}>
      <Hero />
      <div className="relative">
        <SignalRail />
        <Platforms />
        <About />
        <Services />
        <Industries />
        <HowWeBuild />
        <Process />
        <Projects />
        <VideoReviews />
        <Showcase />
        <Reviews />
        <Faq />
        <Blog posts={posts} />
        <Contact />
      </div>
      <Finale />
    </div>
  );
}
