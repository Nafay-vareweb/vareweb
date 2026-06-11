'use client';
import Navigation from '@/components/Navigation';
import AnimatedMockupPopup from '@/components/AnimatedMockupPopup';
import MockupReopenButton from '@/components/MockupReopenButton';
import dynamic from 'next/dynamic';

const HeroSection = dynamic(() => import('@/components/homepage/HeroSection'), { ssr: false });
const TrustedBySection = dynamic(() => import('@/components/homepage/TrustedBySection'), { ssr: false });
const AboutSection = dynamic(() => import('@/components/homepage/AboutSection'), { ssr: false });
const ServicesSection = dynamic(() => import('@/components/homepage/ServicesSection'), { ssr: false });
const GraphicSection = dynamic(() => import('@/components/homepage/GraphicSection'), { ssr: false });
/* const CaseStudiesSection = dynamic(() => import('@/components/homepage/CaseStudiesSection'), { ssr: false }); */
const VideoReviewsSection = dynamic(() => import('@/components/homepage/VideoReviewsSection'), { ssr: false });
const ProjectsSection = dynamic(() => import('@/components/homepage/ProjectsSection'), { ssr: false });
const BlogSection = dynamic(() => import('@/components/homepage/BlogSection'), { ssr: false });
const FAQTestimonialsSection = dynamic(() => import('@/components/homepage/FAQTestimonialsSection'), { ssr: false });
const OffersSection = dynamic(() => import('@/components/homepage/OffersSection'), { ssr: false });
/* const HowItWorksSection = dynamic(() => import('@/components/homepage/HowItWorksSection'), { ssr: false }); */
const ContactSection = dynamic(() => import('@/components/homepage/ContactSection'), { ssr: false });
const CTABannerSection = dynamic(() => import('@/components/homepage/CTABannerSection'), { ssr: false });
const FloatingCTA = dynamic(() => import('@/components/homepage/FloatingCTA'), { ssr: false });

export default function HomePage() {
  return (
    <main className="relative w-full">
      <Navigation />
      <AnimatedMockupPopup />
      <MockupReopenButton />
      <FloatingCTA />
      <div className="relative w-full">
        <HeroSection />
        <TrustedBySection />
        <AboutSection />
        <ServicesSection />
     {/*    <CaseStudiesSection /> */}
        <ProjectsSection />
        <VideoReviewsSection />
           <GraphicSection />
        <FAQTestimonialsSection />
        <OffersSection />
    {/*     <HowItWorksSection /> */}
        <BlogSection />
        <ContactSection />
        <CTABannerSection />
      </div>
    </main>
  );
}
