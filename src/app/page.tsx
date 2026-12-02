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
import ContactSection from '@/components/homepage/ContactSection';
import CTABannerSection from '@/components/homepage/CTABannerSection';
import { getPublishedBlogSummaries } from '@/lib/blog';


// Safety-net refresh once a day. Publishing, editing or deleting a post (or
// author) refreshes affected pages immediately (see blogRevalidate.ts), and a
// failed refresh keeps the last good page.
export const revalidate = 86400;

export default async function HomePage() {
  const posts = await getPublishedBlogSummaries(3);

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
        <BlogSection posts={posts} />
        <ContactSection />
        <CTABannerSection />
      </div>
    </main>
  );
}
