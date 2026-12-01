import Navigation from '@/components/Navigation';
import AnimatedMockupPopup from '@/components/AnimatedMockupPopup';
import MockupReopenButton from '@/components/MockupReopenButton';
import HeroSection from '@/components/homepage/HeroSection';
import TrustedBySection from '@/components/homepage/TrustedBySection';
import AboutSection from '@/components/homepage/AboutSection';
import ServicesSection from '@/components/homepage/ServicesSection';
import WhoWeWorkWithSection from '@/components/homepage/WhoWeWorkWithSection';
import HowWeBuildSection from '@/components/homepage/HowWeBuildSection';
import HowItWorksSection from '@/components/homepage/HowItWorksSection';
import GraphicSection from '@/components/homepage/GraphicSection';
import ProjectsSection from '@/components/homepage/ProjectsSection';
import VideoReviewsSection from '@/components/homepage/VideoReviewsSection';
import TestimonialsSection from '@/components/homepage/TestimonialsSection';
import BlogSection from '@/components/homepage/BlogSection';
import FAQTestimonialsSection from '@/components/homepage/FAQTestimonialsSection';
/* import OffersSection from '@/components/homepage/OffersSection'; */
import ContactSection from '@/components/homepage/ContactSection';
import CTABannerSection from '@/components/homepage/CTABannerSection';
import { getPublishedBlogPosts } from '@/lib/blog';


export const revalidate = 300;

export default async function HomePage() {
  // The blog strip is optional — if the DB is unreachable, render the
  // homepage without it rather than erroring the whole page.
  const posts = await getPublishedBlogPosts(3).catch(() => []);

  return (
    <main className="relative w-full">
      <Navigation />
      <AnimatedMockupPopup />
      <MockupReopenButton />
      <div className="relative w-full">
        <HeroSection />
        <TrustedBySection />
        <AboutSection />
        <ServicesSection />
        <WhoWeWorkWithSection />
        <HowWeBuildSection />
        <HowItWorksSection />
        <ProjectsSection />
        <VideoReviewsSection />
        <GraphicSection />
        <TestimonialsSection />
        <FAQTestimonialsSection />
        {/* <OffersSection /> */}
        <BlogSection posts={posts} />
        <ContactSection />
        <CTABannerSection />
      </div>
    </main>
  );
}
