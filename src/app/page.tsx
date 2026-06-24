import Navigation from '@/components/Navigation';
import AnimatedMockupPopup from '@/components/AnimatedMockupPopup';
import MockupReopenButton from '@/components/MockupReopenButton';
import HeroSection from '@/components/homepage/HeroSection';
import TrustedBySection from '@/components/homepage/TrustedBySection';
import AboutSection from '@/components/homepage/AboutSection';
import ServicesSection from '@/components/homepage/ServicesSection';
import GraphicSection from '@/components/homepage/GraphicSection';
/* import CaseStudiesSection from '@/components/homepage/CaseStudiesSection'; */
import VideoReviewsSection from '@/components/homepage/VideoReviewsSection';
import ProjectsSection from '@/components/homepage/ProjectsSection';
import BlogSection from '@/components/homepage/BlogSection';
import FAQTestimonialsSection from '@/components/homepage/FAQTestimonialsSection';
import OffersSection from '@/components/homepage/OffersSection';
/* import HowItWorksSection from '@/components/homepage/HowItWorksSection'; */
import ContactSection from '@/components/homepage/ContactSection';
import CTABannerSection from '@/components/homepage/CTABannerSection';
/* import FloatingCTA from '@/components/homepage/FloatingCTA'; */
import { getPublishedBlogPosts } from '@/lib/blog';

export const revalidate = 300;

export default async function HomePage() {
  const posts = await getPublishedBlogPosts(3);

  return (
    <main className="relative w-full">
      <Navigation />
      <AnimatedMockupPopup />
      <MockupReopenButton />
      {/* <FloatingCTA /> */}
      <div className="relative w-full">
        <HeroSection />
        <TrustedBySection />
        <AboutSection />
        <ServicesSection />
        {/* <CaseStudiesSection /> */}
        <ProjectsSection />
        <VideoReviewsSection />
        <GraphicSection />
        <FAQTestimonialsSection />
        <OffersSection />
        {/* <HowItWorksSection /> */}
        <BlogSection posts={posts} />
        <ContactSection />
        <CTABannerSection />
      </div>
    </main>
  );
}
