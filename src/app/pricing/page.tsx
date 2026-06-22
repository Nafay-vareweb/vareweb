'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from '@/components/Navigation';
import PageDecorations from '@/components/PageDecorations';
import ParticleBackground from '@/components/ParticleBackground';
import {
  ArrowRight,
  CheckCircle,
  Sparkles,
  ChevronDown,
  Check,
  X,
  ShieldCheck,
  UserCog,
  Puzzle,
  Headphones,
  FileCheck,
  Phone,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

gsap.registerPlugin(ScrollTrigger);

const pricingData: Record<string, any[]> = {
  'Logo': [
    { name: 'Starter Logo', price: '$149', period: '/project', desc: 'Essential branding for startups.', features: ['2 Design Concepts', 'High-Res Files (JPG, PNG)', 'Social Media Kit', '3 Revision Rounds', '48h Delivery', 'Email Signature', 'Favicon Design', 'Basic Color Palette', 'Standard Support'], popular: false },
    { name: 'Business Identity', price: '$399', period: '/project', desc: 'Complete brand identity system.', features: ['5 Premium Concepts', 'Vector Files (AI, SVG, EPS)', 'Brand Style Guide', 'Unlimited Revisions', 'Stationery Design', 'Favicon & App Icons', 'Presentation Template', 'Social Media Templates', 'Letterhead & Envelopes', 'Typography System', 'Brand Voice Guide', 'Priority Email Support'], popular: true },
    { name: 'Corporate Elite', price: '$899', period: '/project', desc: 'Comprehensive corporate branding.', features: ['10 Elite Concepts', 'Full Brand Strategy', '3D Mockups', 'Trademark Assistance', 'Dedicated Art Director', 'Priority Support', 'Full Brand Book', 'Brand Identity Audit', 'Custom Iconography', 'Packaging Design Guide', '24/7 Brand Support', 'Brand Asset Management', 'Market Competitor Audit'], popular: false },
  ],
  'Ecommerce Solutions': [
    { name: 'Starter Shop', price: '$899', period: '/project', desc: 'Fast-track your online sales.', features: ['Shopify/WooCommerce Setup', 'Up to 20 Products', 'Payment Gateway Integration', 'Mobile Responsive', 'Basic SEO Setup', 'SSL Certificate', 'Standard Email Support', 'Social Media Integration', 'Inventory Tracking'], popular: false },
    { name: 'Growth Commerce', price: '$1,899', period: '/project', desc: 'Advanced features for scaling.', features: ['Custom UI/UX Design', 'Unlimited Products', 'Inventory Management', 'Advanced Analytics', 'Abandon Cart Recovery', 'Product Filtering', 'Gift Cards & Coupons', 'Multi-currency Support', 'Customer Reviews System', 'Upsell & Cross-sell Features', 'Priority Email Support', 'Automated Tax Calculation', 'Wishlist Functionality'], popular: true },
    { name: 'Enterprise Store', price: '$4,499', period: '/project', desc: 'High-performance commerce.', features: ['Headless CMS Architecture', 'Multi-currency/Language', 'Custom API Integrations', 'B2B/Wholesale Features', '24/7 Priority Support', 'Performance Audit', 'Custom Logistics Sync', 'Dedicated Success Manager', 'Advanced Fraud Protection', 'A/B Testing Integration', 'Custom Loyalty Program', 'Headless Storefront', 'Marketplace Integration'], popular: false },
  ],
  'Website': [
    {
      name: 'Starter',
      price: '$299',
      period: '/project',
      desc: 'Perfect for small businesses getting started online.',
      features: ['Custom Website Design', 'Up to 5 Pages', 'Mobile Responsive', 'Contact Form', '1 Month Support', 'Basic SEO Setup', 'SSL Integration', 'Google Maps Sync', 'Speed Optimization', 'Content Management', 'Basic Security'],
      popular: false,
    },
    {
      name: 'Professional',
      price: '$699',
      period: '/project',
      desc: 'Ideal for growing businesses that need more features.',
      features: ['Custom Website Design', 'Up to 15 Pages', 'Mobile Responsive', 'CMS Integration', 'Advanced SEO', '6 Months Support', 'eCommerce Ready', 'Analytics Setup', 'Daily Backups', 'Security Firewall', 'Priority Support', 'Blog Setup', 'Newsletter Integration', 'Performance Audit', 'Custom UI Components'],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: '$1,499',
      period: '/project',
      desc: 'For established businesses needing a complete solution.',
      features: ['Custom Web Application', 'Unlimited Pages', 'Custom Functionality', 'API Integrations', 'Premium SEO', '12 Months Support', 'Performance Optimization', 'Security Audit', 'Dedicated Manager', 'Cloud Hosting Setup', 'Custom Internal Search', 'Multilingual Support', 'Accessibility Compliance (WCAG)', '24/7 Priority Response', 'Penetration Testing'],
      popular: false,
    },
  ],
  'Animations': [
    { name: 'Logo Motion', price: '$199', period: '/project', desc: 'Dynamic logo animation.', features: ['2D/3D Animation', 'Sound Effects', 'Transparent Background', 'Lottie & Video Formats', '48h Turnaround', 'Multiple Loop Styles', 'Web Optimized Files', 'Source File Access'], popular: false },
    { name: 'Explainer Pro', price: '$999', period: '/project', desc: 'Engage with visual storytelling.', features: ['60 Seconds Duration', 'Professional Voiceover', 'Custom Storyboard', 'Character Animation', 'Background Music', 'Subtitle Integration', 'Branded Color Palette', 'Revision Rounds (5)', 'Social Media Snippets'], popular: true },
    { name: 'Cinema 3D', price: '$2,499', period: '/project', desc: 'Elite 3D product showcase.', features: ['Photorealistic Rendering', 'Complex 3D Modeling', 'Cinematic Lighting', 'Visual Effects (VFX)', 'High-End Color Grading', 'Liquid Simulations', '8K Export Quality', 'Motion Tracking', 'Custom Sound Design', 'Interactive 3D Preview'], popular: false },
  ],
  'Web Portal': [
    { name: 'Client Portal', price: '$1,299', period: '/project', desc: 'Secure client interaction hub.', features: ['User Authentication', 'File Sharing System', 'Messaging Module', 'Responsive Dashboard', 'Basic Reporting', 'Profile Management', 'Email Notifications', 'Standard Security'], popular: false },
    { name: 'Business Portal', price: '$2,999', period: '/project', desc: 'Optimized workflow management.', features: ['Role-Based Access Control', 'Workflow Automation', 'Custom CRM Integration', 'Advanced Data Viz', 'API Connectivity', 'Audit Logs', 'Batch Processing', 'Advanced Search', 'Export Data (CSV/PDF)'], popular: true },
    { name: 'Enterprise SaaS', price: '$6,999', period: '/project', desc: 'Scalable software ecosystem.', features: ['Multi-tenant Architecture', 'High-Security Encryption', 'Global Infrastructure', 'Third-Party Webhooks', 'Dedicated Dev Team', 'SSO Integration', 'Microservices Backend', 'Auto-scaling Clusters', 'Real-time Monitoring'], popular: false },
  ],
  'Branding': [
    { name: 'Brand Foundation', price: '$599', period: '/project', desc: 'Essential brand elements.', features: ['Logo & Submarks', 'Color Palette Selection', 'Typography Pairing', 'Business Card Design', 'Letterhead/Envelope', 'Social Media Icons', 'Basic Guidelines PDF'], popular: false },
    { name: 'Identity Suite', price: '$1,499', period: '/project', desc: 'Complete visual universe.', features: ['Full Brand Guidelines', 'Social Media Templates', 'Marketing Collateral', 'Brand Voice & Tone', 'Icons & Patterns', 'Presentation Design', 'Packaging Concepts', 'Brand Asset Library', 'Style Variations'], popular: true },
    { name: 'Market Leader', price: '$3,999', period: '/project', desc: 'Strategic market positioning.', features: ['Market Research', 'Competitor Analysis', 'Full Brand Strategy', 'Employer Branding', 'Launch Campaign Assets', 'Content Pillar Strategy', 'Brand Workshop Sessions', 'Naming & Tagline', 'Ongoing Brand Consult'], popular: false },
  ],
  'SEO': [
    { name: 'Local Visibility', price: '$249', period: '/month', desc: 'Own your local market.', features: ['GMB Optimization', 'Local Citation Building', 'Keyword Tracking', 'Review Management', 'Monthly Performance Report', 'Local Backlink Audit', 'Competitor Maps Tracking'], popular: false },
    { name: 'Organic Growth', price: '$649', period: '/month', desc: 'Rank higher nationwide.', features: ['Technical SEO Audit', 'On-Page Optimization', 'Content Strategy (4/mo)', 'Backlink Strategy', 'Competitor Analysis', 'Schema Implementation', 'Broken Link Building', 'Core Web Vitals Fix', 'Search Console Mgmt'], popular: true },
    { name: 'Search Authority', price: '$1,499', period: '/month', desc: 'Dominating search results.', features: ['Elite Link Building', 'PR Outreach', 'Schema Markup Elite', 'Conversion Optimization', 'Dedicated SEO Manager', 'Weekly Strategy Calls', 'International SEO', 'Voice Search Audit', 'Video SEO Strategy'], popular: false },
  ],
  'SMM': [
    { name: 'Social Lite', price: '$349', period: '/month', desc: 'Consistent social presence.', features: ['2 Platforms Managed', '12 Custom Posts', 'Basic Community Mgmt', 'Static Graphics', 'Hashtag Strategy', 'Monthly Analytics', 'Basic Engagement'], popular: false },
    { name: 'Social Pro', price: '$799', period: '/month', desc: 'Strategic community growth.', features: ['4 Platforms Managed', '20 Custom Posts', 'Video/Reels Content', 'Paid Ad Management', 'Competitor Tracking', 'Comment Moderation', 'Influencer Discovery', 'Story Campaigns', 'Audience Growth Plan'], popular: true },
    { name: 'Social Omnipresence', price: '$1,699', period: '/month', desc: 'Full-scale brand authority.', features: ['All Major Platforms', 'Daily Posting/Stories', 'Influencer Outreach', 'Crisis Management', 'Custom Content Shoots', 'Live Event Coverage', 'Monthly Strategy Recap', 'Viral Content Hooking', 'Paid Ad Scaling'], popular: false },
  ],
  'Print': [
    { name: 'Stationery Pack', price: '$199', period: '/project', desc: 'Professional office print.', features: ['Business Cards', 'Letterheads', 'Envelopes', 'Email Signatures', 'Presentation Folders', 'Note Cards', 'Thank You Cards'], popular: false },
    { name: 'Promo Package', price: '$599', period: '/project', desc: 'High-impact marketing print.', features: ['Bifold/Trifold Brochures', 'Event Flyers', 'Product Catalogs', 'Roll-up Banners', 'Poster Designs', 'Sticker Packs', 'Direct Mail Design', 'Trade Show Graphics'], popular: true },
    { name: 'Exhibition Deluxe', price: '$1,499', period: '/project', desc: 'Full event branding kit.', features: ['Complete Booth Design', 'Custom Merchandise', 'Press Wall Design', 'Packaging Design', '3D Stand Visualization', 'Wayfinding Signage', 'Digital Backdrop Design', 'Staff Apparel Design', 'Event Invitations'], popular: false },
  ],
};

const categories = Object.keys(pricingData);

const comparisonData: Record<string, any[]> = {
  'Logo': [
    { feature: 'Design Concepts', starter: '2', professional: '5', enterprise: '10' },
    { feature: 'Revision Rounds', starter: '3', professional: 'Unlimited', enterprise: 'Unlimited' },
    { feature: 'Vector Files (AI, SVG)', starter: false, professional: 'check', enterprise: 'check' },
    { feature: 'Social Media Kit', starter: 'check', professional: 'check', enterprise: 'check' },
    { feature: 'Brand Style Guide', starter: false, professional: 'check', enterprise: 'check' },
    { feature: '3D Mockups', starter: false, professional: 'Basic', enterprise: 'Premium' },
    { feature: 'Trademark Assistance', starter: false, professional: false, enterprise: 'check' },
    { feature: 'Typography System', starter: false, professional: 'check', enterprise: 'check' },
    { feature: 'Brand Voice Guide', starter: false, professional: 'Basic', enterprise: 'Full' },
    { feature: 'Market Audit', starter: false, professional: false, enterprise: 'check' },
    { feature: 'Delivery Time', starter: '48 Hours', professional: '72 Hours', enterprise: 'Priority' },
  ],
  'Ecommerce Solutions': [
    { feature: 'Product Limit', starter: '20', professional: 'Unlimited', enterprise: 'Unlimited' },
    { feature: 'Payment Gateways', starter: '2', professional: 'All', enterprise: 'All + Custom' },
    { feature: 'Inventory Management', starter: 'Basic', professional: 'Advanced', enterprise: 'Enterprise' },
    { feature: 'Custom UI/UX', starter: 'Template', professional: 'Custom', enterprise: 'Elite' },
    { feature: 'Multi-currency', starter: false, professional: 'check', enterprise: 'check' },
    { feature: 'Abandoned Cart Recovery', starter: false, professional: 'check', enterprise: 'check' },
    { feature: 'API Integrations', starter: false, professional: 'check', enterprise: 'Full Suite' },
    { feature: 'Fraud Protection', starter: false, professional: 'Basic', enterprise: 'Advanced' },
    { feature: 'A/B Testing', starter: false, professional: false, enterprise: 'check' },
    { feature: 'Loyalty Program', starter: false, professional: false, enterprise: 'Custom' },
    { feature: 'Mobile App Support', starter: false, professional: false, enterprise: 'check' },
  ],
  'Website': [
    { feature: 'Custom Pages', starter: 'Up to 5', professional: 'Up to 15', enterprise: 'Unlimited' },
    { feature: 'Responsive Design', starter: 'check', professional: 'check', enterprise: 'check' },
    { feature: 'SEO Optimization', starter: 'Basic', professional: 'Advanced', enterprise: 'Full Suite' },
    { feature: 'SSL Certificate', starter: 'check', professional: 'check', enterprise: 'check' },
    { feature: 'CMS Integration', starter: false, professional: 'check', enterprise: 'check' },
    { feature: 'Newsletter Sync', starter: false, professional: 'check', enterprise: 'check' },
    { feature: 'Daily Backups', starter: false, professional: 'check', enterprise: 'check' },
    { feature: 'Multilingual', starter: false, professional: false, enterprise: 'check' },
    { feature: 'Analytics', starter: 'Basic', professional: 'Advanced', enterprise: 'Custom Dashboard' },
    { feature: 'Support Period', starter: '1 Month', professional: '6 Months', enterprise: '12 Months' },
  ],
  'Animations': [
    { feature: 'Duration', starter: '15 Sec', professional: '60 Sec', enterprise: 'Custom' },
    { feature: 'Resolution', starter: '1080p', professional: '4K', enterprise: '8K/Custom' },
    { feature: 'Voiceover', starter: false, professional: 'check', enterprise: 'check' },
    { feature: 'Background Music', starter: 'Stock', professional: 'Premium', enterprise: 'Custom Score' },
    { feature: '3D Elements', starter: false, professional: 'Basic', enterprise: 'Advanced' },
    { feature: 'Sound Design', starter: 'Basic', professional: 'Premium', enterprise: 'Custom' },
    { feature: 'VFX / Liquid Sim', starter: false, professional: false, enterprise: 'check' },
    { feature: 'Commercial Rights', starter: 'check', professional: 'check', enterprise: 'check' },
  ],
  'Web Portal': [
    { feature: 'User Roles', starter: '2', professional: 'Unlimited', enterprise: 'Unlimited' },
    { feature: 'Storage Limit', starter: '5GB', professional: '100GB', enterprise: 'Unlimited' },
    { feature: 'Custom CRM', starter: false, professional: 'check', enterprise: 'check' },
    { feature: 'Activity Logging', starter: 'Basic', professional: 'Advanced', enterprise: 'Full Audit' },
    { feature: 'Batch Processing', starter: false, professional: 'check', enterprise: 'check' },
    { feature: 'SSO Integration', starter: false, professional: false, enterprise: 'check' },
    { feature: 'SLA Guarantee', starter: false, professional: '99.5%', enterprise: '99.99%' },
  ],
  'Branding': [
    { feature: 'Brand Strategy', starter: 'Basic', professional: 'Advanced', enterprise: 'Full Market' },
    { feature: 'Logo Variations', starter: '2', professional: '5', enterprise: 'Unlimited' },
    { feature: 'Social Templates', starter: '5', professional: '15', enterprise: 'Unlimited' },
    { feature: 'Brand Book', starter: 'PDF', professional: 'Premium', enterprise: 'Interactive' },
    { feature: 'Packaging Design', starter: false, professional: 'Concepts', enterprise: 'Full' },
    { feature: 'Brand Workshop', starter: false, professional: false, enterprise: 'check' },
    { feature: 'Consultation', starter: '1 Hr', professional: 'Weekly', enterprise: 'Dedicated' },
  ],
  'SEO': [
    { feature: 'Keywords Tracked', starter: '10', professional: '50', enterprise: 'Unlimited' },
    { feature: 'On-page Audit', starter: 'Monthly', professional: 'Weekly', enterprise: 'Real-time' },
    { feature: 'Backlink Building', starter: '2/mo', professional: '10/mo', enterprise: 'Custom PR' },
    { feature: 'Content Strategy', starter: '2 Posts/mo', professional: '4 Posts/mo', enterprise: 'Daily' },
    { feature: 'Core Web Vitals', starter: false, professional: 'check', enterprise: 'check' },
    { feature: 'Schema Markup', starter: 'Basic', professional: 'Advanced', enterprise: 'Elite' },
    { feature: 'Conversion Tracking', starter: false, professional: 'check', enterprise: 'check' },
  ],
  'SMM': [
    { feature: 'Platforms', starter: '2', professional: '4', enterprise: 'Unlimited' },
    { feature: 'Post Frequency', starter: '3/week', professional: '5/week', enterprise: 'Daily + Stories' },
    { feature: 'Ad Mgmt', starter: false, professional: 'Up to $1k', enterprise: 'Unlimited' },
    { feature: 'Comment Moderation', starter: false, professional: 'check', enterprise: '24/7' },
    { feature: 'Content Creation', starter: 'Static', professional: 'Video/Static', enterprise: 'Full Media' },
    { feature: 'Influencer Outreach', starter: false, professional: false, enterprise: 'check' },
    { feature: 'Growth Strategy', starter: 'Organic', professional: 'Combined', enterprise: 'Aggressive' },
  ],
  'Print': [
    { feature: 'Design Items', starter: '3', professional: '10', enterprise: 'Unlimited' },
    { feature: 'Print Management', starter: false, professional: 'check', enterprise: 'check' },
    { feature: 'Revisions', starter: '2', professional: '5', enterprise: 'Unlimited' },
    { feature: 'Merchandise Design', starter: false, professional: 'check', enterprise: 'check' },
    { feature: '3D Visualization', starter: false, professional: false, enterprise: 'check' },
    { feature: 'Packaging Specs', starter: false, professional: 'Basic', enterprise: 'Custom' },
    { feature: 'Urgent Delivery', starter: false, professional: 'check', enterprise: 'Priority' },
  ],
};

const faqs = [
  {
    question: 'How long does it take to build a website?',
    answer: 'Typical project timelines range from 2-8 weeks depending on complexity. A simple 5-page website can be delivered in as little as 5 business days, while complex web applications may take 8-12 weeks. We provide a detailed timeline during our initial consultation.',
  },
  {
    question: 'Do you offer ongoing maintenance and support?',
    answer: 'Yes! All our plans include post-launch support (1 month for Starter, 6 months for Professional, 12 months for Enterprise). We also offer dedicated maintenance packages for ongoing updates, security patches, and performance optimization.',
  },
  {
    question: 'Can I make changes after the project is delivered?',
    answer: 'Absolutely. During your support period, minor revisions and bug fixes are included at no extra cost. For significant changes or new features, we offer competitive hourly rates or can set up a retainer agreement.',
  },
  {
    question: 'What technologies do you use?',
    answer: 'We use modern, industry-standard technologies including Next.js, React, TypeScript, Tailwind CSS, and various CMS platforms. For eCommerce, we work with Shopify, WooCommerce, and custom solutions. We choose the best tech stack for each project\'s specific needs.',
  },
  {
    question: 'Do you provide hosting and domain services?',
    answer: 'While we don\'t directly provide hosting, we partner with top-tier hosting providers and can manage your hosting setup, domain configuration, SSL certificates, and DNS management as part of your project.',
  },
  {
    question: 'What is your payment process?',
    answer: 'We typically work with a 50% upfront deposit and 50% upon completion. For larger projects, we can arrange milestone-based payments. We accept credit cards, bank transfers, and PayPal for your convenience.',
  },
];

export default function PricingPage() {
  const [activeCategory, setActiveCategory] = useState('Website');
  const heroRef = useRef<HTMLElement>(null);
  const pricingRef = useRef<HTMLElement>(null);
  const comparisonRef = useRef<HTMLElement>(null);
  const guaranteeRef = useRef<HTMLElement>(null);
  const enterpriseRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.querySelectorAll('.hero-anim'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out' }
        );
      }

      if (pricingRef.current) {
        gsap.fromTo(
          pricingRef.current.querySelector('.section-header'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: pricingRef.current, start: 'top 75%' } }
        );
        gsap.fromTo(
          pricingRef.current.querySelectorAll('.pricing-card'),
          { y: 60, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: pricingRef.current.querySelector('.pricing-grid'), start: 'top 80%' } }
        );
      }

      if (comparisonRef.current) {
        gsap.fromTo(
          comparisonRef.current.querySelector('.section-header'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: comparisonRef.current, start: 'top 75%' } }
        );
        gsap.fromTo(
          comparisonRef.current.querySelectorAll('.comparison-row'),
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out', scrollTrigger: { trigger: comparisonRef.current.querySelector('.comparison-table'), start: 'top 80%' } }
        );
      }

      if (guaranteeRef.current) {
        gsap.fromTo(
          guaranteeRef.current.querySelectorAll('.guarantee-anim'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: guaranteeRef.current, start: 'top 75%' } }
        );
      }

      if (enterpriseRef.current) {
        gsap.fromTo(
          enterpriseRef.current.querySelector('.section-header'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: enterpriseRef.current, start: 'top 75%' } }
        );
        gsap.fromTo(
          enterpriseRef.current.querySelectorAll('.benefit-card'),
          { y: 50, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: enterpriseRef.current.querySelector('.benefit-grid'), start: 'top 80%' } }
        );
      }

      if (faqRef.current) {
        gsap.fromTo(
          faqRef.current.querySelector('.section-header'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: faqRef.current, start: 'top 75%' } }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  const handleCopy = (plan: any) => {
    // Hidden copy function: copies package details to clipboard
    const text = `Package: ${plan.name}
Price: ${plan.price} ${plan.period}
Description: ${plan.desc}
Features:
${plan.features.map((f: string) => `• ${f}`).join('\n')}`;

    navigator.clipboard.writeText(text).then(() => {
      // Discreet console log as requested "so you know it"
      console.log(`%c[VareWeb] ${plan.name} details copied to clipboard!`, "color: #7C4DBB; font-weight: bold; font-size: 12px;");
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  };

  const renderCellValue = (value: string | boolean) => {
    if (value === false) {
      return <X className="w-5 h-5 text-black/20 dark:text-white/20 mx-auto" />;
    }
    if (value === 'check') {
      return <Check className="w-5 h-5 text-emerald-500 mx-auto" />;
    }
    return <span className="text-sm text-black/80 dark:text-white/80 font-medium">{value}</span>;
  };

  return (
    <>
      <Navigation />
      <PageDecorations />
      <main>
        {/* Hero */}
        <section ref={heroRef} className="relative pt-32 pb-24 lg:pt-48 lg:pb-36 overflow-hidden mesh-gradient-purple">
          <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />
          <div className="absolute inset-0">
             <div className="absolute top-20 left-10 w-96 h-96 bg-vare-purple/20 rounded-full blur-[120px] animate-pulse" />
             <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-vare-gold/10 rounded-full blur-[150px]" />
          </div>
          <ParticleBackground count={100} interactive={true} zIndex={5} />
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="hero-anim inline-flex items-center px-4 py-1.5 rounded-full glass-card border border-white/10 text-white/90 text-xs font-bold uppercase tracking-widest mb-8 opacity-0">
              <Sparkles className="w-4 h-4 mr-2 text-vare-gold" /> Investment Plans
            </span>
            <h1 className="hero-anim text-5xl sm:text-6xl md:text-8xl font-black text-white mb-8 opacity-0  leading-[0.9]">
              Transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-gold to-yellow-300">Solutions</span>
            </h1>
            <p className="hero-anim max-w-2xl mx-auto text-lg md:text-xl text-white/70 leading-relaxed opacity-0 font-medium">
              No hidden fees. No legacy constraints. Choose a roadmap that fits your vision and your budget — engineered for growth.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section ref={pricingRef} className="py-24 sm:py-32 bg-background relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="section-header text-center mb-12 px-4">
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 tracking-tight">
                Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple-light to-blue-400">Scale</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 max-w-2xl mx-auto text-lg">
                Every tier is curated to deliver maximum value, from rapid startups to global enterprises.
              </p>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center items-center gap-3 mb-16 max-w-6xl mx-auto px-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 relative overflow-hidden group ${
                    activeCategory === category
                      ? 'text-white'
                      : 'bg-[#E8E9FF] dark:bg-white/[0.08] text-[#312E81] dark:text-white/70 hover:bg-[#D9DAFF] dark:hover:bg-white/10'
                  }`}
                >
                  {activeCategory === category && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 gradient-purple"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              ))}
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="pricing-grid grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch"
              >
                {pricingData[activeCategory].map((plan, i) => {
                  const isEnterprise = plan.name.includes('Enterprise') || plan.name.includes('Elite') || plan.name.includes('Dominance') || plan.name.includes('Exhibition');
                  return (
                    <div
                      key={i}
                      className={`pricing-card relative rounded-[2rem] p-8 lg:p-10 border transition-all duration-700 hover:shadow-2xl flex flex-col ${
                        plan.popular
                          ? 'glass-card-accent border-vare-purple-light/30 shadow-[0_0_40px_rgba(124,77,187,0.2)] scale-105 z-10'
                          : isEnterprise
                          ? 'glass-card border-blue-500/30 hover:shadow-blue-500/5'
                          : 'glass-card border-gray-200 dark:border-white/5 hover:border-vare-purple-light/20'
                      }`}
                    >
                      {plan.popular && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 gradient-purple text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-xl">
                          Most Popular
                        </div>
                      )}
                      {isEnterprise && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-xl">
                          Priority Tier
                        </div>
                      )}
                      
                      <div className="mb-8">
                        <div className="flex justify-between items-center mb-4">
                          <h3
                            onClick={() => handleCopy(plan)}
                            className="text-2xl font-black text-black dark:text-white tracking-tight cursor-pointer hover:text-vare-purple-light transition-colors"
                          >
                            {plan.name}
                          </h3>
                          {isEnterprise && <ShieldCheck className="w-6 h-6 text-blue-400 opacity-50" />}
                          {plan.popular && <Sparkles className="w-5 h-5 text-vare-gold opacity-50" />}
                        </div>
                        <p className="text-black/40 dark:text-white/40 text-sm font-medium leading-relaxed">{plan.desc}</p>
                      </div>

                      <div className="mb-10">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-5xl font-black text-black dark:text-white">{plan.price}</span>
                          <span className="text-black/30 dark:text-white/30 text-sm font-bold uppercase tracking-widest">{plan.period}</span>
                        </div>
                      </div>

                      <div className="flex-1 mb-12 overflow-hidden relative group/features">
                        <div className="max-h-[320px] overflow-y-auto pr-2 custom-scrollbar scroll-smooth">
                          <ul className="space-y-5">
                            {plan.features.map((feature: string, j: number) => (
                              <li key={j} className="flex items-start text-sm text-black/70 dark:text-white/70 group/item">
                                <div className={`w-5 h-5 rounded-full flex items-center justify-center mr-3.5 mt-0.5 flex-shrink-0 transition-transform group-hover/item:scale-110 ${
                                  isEnterprise ? 'bg-blue-500/10' : 'bg-emerald-500/10'
                                }`}>
                                  <Check className={`w-3 h-3 ${isEnterprise ? 'text-blue-400' : 'text-emerald-500'}`} />
                                </div>
                                <span className="group-hover/item:text-black dark:group-hover/item:text-white transition-colors leading-snug">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        {/* Subtle fade effect for scroll indicator */}
                        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-background/40 to-transparent pointer-events-none opacity-0 group-hover/features:opacity-100 transition-opacity" />
                      </div>

                      <Link
                        href={`/contact?package=${encodeURIComponent(plan.name)}&price=${encodeURIComponent(plan.price)}&category=${encodeURIComponent(activeCategory)}`}
                        className={`group relative w-full text-center py-5 rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all duration-500 overflow-hidden ${
                          plan.popular
                            ? 'gradient-purple text-white hover:shadow-[0_20px_40px_rgba(124,77,187,0.3)] transform hover:-translate-y-1.5'
                            : isEnterprise
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-[0_20px_40px_rgba(37,99,235,0.3)] transform hover:-translate-y-1.5'
                            : 'bg-gray-50 dark:bg-white/5 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-white/10 hover:border-gray-300 dark:hover:border-white/20'
                        }`}
                      >
                        <span className="relative z-10">{isEnterprise ? 'Speak to Sales' : 'Get Started Now'}</span>
                      </Link>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Comparison Table */}
        <section ref={comparisonRef} className="py-24 sm:py-32 mesh-gradient-dark relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="section-header text-center mb-24 px-4">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-vare-purple-light text-xs font-bold uppercase tracking-widest mb-6">
                Direct Comparison
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-8 ">
                Full Feature <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple-light to-blue-400">Breakdown</span>
              </h2>
            </div>

            <div className="comparison-table hidden md:block glass-card rounded-[2.5rem] border border-gray-200 dark:border-white/5 shadow-2xl overflow-hidden relative group">
              <div className="absolute inset-0 bg-gray-50/50 dark:bg-white/[0.01] pointer-events-none" />
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-white/[0.03] border-b border-gray-200 dark:border-white/5">
                      <th className="py-8 px-10 text-left text-xs font-black uppercase tracking-[0.3em] text-black/30 dark:text-white/30 w-1/3">Feature</th>
                      <th
                        onClick={() => handleCopy(pricingData[activeCategory][0])}
                        className="py-8 px-6 text-center text-xs font-black uppercase tracking-[0.3em] text-black/50 dark:text-white/50 cursor-pointer hover:text-black dark:hover:text-white transition-colors"
                      >
                        Starter
                      </th>
                      <th
                        onClick={() => handleCopy(pricingData[activeCategory][1])}
                        className="py-8 px-6 text-center text-xs font-black uppercase tracking-[0.3em] text-vare-purple-light bg-vare-purple/5 cursor-pointer hover:brightness-125 transition-all"
                      >
                        Professional
                      </th>
                      <th
                        onClick={() => handleCopy(pricingData[activeCategory][2])}
                        className="py-8 px-10 text-center text-xs font-black uppercase tracking-[0.3em] text-blue-400 cursor-pointer hover:text-blue-300 transition-colors"
                      >
                        Enterprise
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-white/[0.04]">
                    {comparisonData[activeCategory].map((row) => (
                      <tr key={row.feature} className="comparison-row group/row hover:bg-gray-50 dark:hover:bg-white/[0.03] transition-colors">
                        <td className="py-6 px-10 text-sm font-bold text-black/80 dark:text-white/80 group-hover/row:text-black dark:group-hover/row:text-white transition-colors">{row.feature}</td>
                        <td className="py-6 px-6 text-center">{renderCellValue(row.starter)}</td>
                        <td className="py-6 px-6 text-center bg-vare-purple/[0.02] group-hover/row:bg-vare-purple/[0.05] transition-colors">{renderCellValue(row.professional)}</td>
                        <td className="py-6 px-10 text-center">{renderCellValue(row.enterprise)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile View */}
            <div className="md:hidden space-y-8">
               {pricingData[activeCategory].map((plan: any) => (
                 <div
                   key={plan.name}
                   className="glass-card rounded-3xl border border-gray-200 dark:border-white/5 overflow-hidden"
                 >
                    <div className={`p-6 ${plan.popular ? 'gradient-purple' : 'bg-gray-50 dark:bg-white/5'}`}>
                       <h3
                         onClick={() => handleCopy(plan)}
                         className={`text-xl font-black tracking-widest uppercase cursor-pointer ${plan.popular ? 'text-white' : 'text-black dark:text-white'}`}
                       >
                         {plan.name}
                       </h3>
                    </div>
                    <div className="p-4 overflow-hidden">
                       <div className="max-h-[300px] overflow-y-auto pr-2 custom-scrollbar space-y-4">
                          {comparisonData[activeCategory].map(row => (
                            <div key={row.feature} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-white/5 last:border-0">
                               <span className="text-xs text-black/40 dark:text-white/40 font-bold uppercase">{row.feature}</span>
                               <span>{renderCellValue(plan.name.includes('Starter') || plan.name.includes('Basic') || plan.name.includes('Foundation') || plan.name.includes('Local') || plan.name.includes('Lite') || plan.name.includes('Stationery') ? row.starter : plan.name.includes('Professional') || plan.name.includes('Pro') || plan.name.includes('Business') || plan.name.includes('Identity') || plan.name.includes('Organic') || plan.name.includes('Growth') || plan.name.includes('Promo') ? row.professional : row.enterprise)}</span>
                            </div>
                          ))}
                       </div>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* Satisfaction Guarantee Banner */}
        <section ref={guaranteeRef} className="py-24 sm:py-32 relative overflow-hidden bg-background">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="glass-card rounded-[3rem] p-8 md:p-16 border border-gray-200 dark:border-white/5 relative overflow-hidden flex flex-col lg:flex-row items-center gap-16">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full -mr-64 -mt-64" />
                
                <div className="lg:w-1/2 text-center lg:text-left relative z-10">
                   <div className="guarantee-anim w-24 h-24 rounded-[2rem] gradient-purple flex items-center justify-center mb-10 mx-auto lg:mx-0 shadow-2xl shadow-purple-500/30">
                      <ShieldCheck className="w-10 h-10 text-white" />
                   </div>
                   <h2 className="guarantee-anim text-4xl md:text-6xl font-black text-black dark:text-white mb-8  leading-none">
                     Your Success <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">Guaranteed.</span>
                   </h2>
                   <p className="guarantee-anim text-black/50 dark:text-white/50 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
                     We don&apos;t just build websites; we build partnerships. If you&apos;re not thrilled with your launch within 30 days, we issue a full refund. No questions, no friction.
                   </p>
                </div>

                <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                    {[
                      { icon: ShieldCheck, title: 'Risk-Free 30 Days', desc: "Full refund if expectations aren't met.", colorClass: 'bg-emerald-500/10' },
                      { icon: CheckCircle, title: 'No Hidden Costs', desc: 'What we quote is exactly what you pay.', colorClass: 'bg-vare-purple/10' },
                      { icon: Sparkles, title: 'Premium Revisions', desc: 'Refinement until it is perfect for you.', colorClass: 'bg-vare-gold/10' },
                      { icon: Headphones, title: 'Lifetime Care', desc: 'We stay with you long after the launch.', colorClass: 'bg-blue-500/10' }
                    ].map((item, i) => (
                      <div key={i} className="guarantee-anim p-8 rounded-3xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/5 hover:border-white/10 transition-all group">
                         <div className={`w-12 h-12 rounded-xl ${item.colorClass} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                            <item.icon className="w-6 h-6 text-black/80 dark:text-white/80" />
                         </div>
                         <h4 className="text-black dark:text-white font-black text-base mb-2 tracking-tight">{item.title}</h4>
                         <p className="text-black/40 dark:text-white/40 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                </div>
             </div>
          </div>
        </section>

        {/* Enterprise Custom Solutions */}
        <section ref={enterpriseRef} className="py-24 sm:py-32 bg-background relative overflow-hidden">
          {/* Subtle Background Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-vare-purple/5 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="section-header text-center mb-16 px-4">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-vare-gold/10 text-vare-gold text-xs font-bold uppercase tracking-widest mb-6 border border-vare-gold/20">
                Enterprise Grade
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-black dark:text-white mb-8 ">
                Scale Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-gold to-yellow-300">Empire</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">
                Unlock full-scale digital transformation with custom-engineered solutions designed 
                specifically for institutional growth and global scalability.
              </p>
            </div>

            <div className="benefit-grid grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
              {/* Feature 1: Large Card */}
              <div className="benefit-card md:col-span-2 glass-card rounded-3xl p-8 lg:p-12 border border-gray-200 dark:border-white/5 hover:border-vare-gold/20 transition-all duration-700 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-vare-gold/5 blur-3xl -mr-32 -mt-32 transition-opacity group-hover:opacity-100 opacity-50" />
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-vare-gold/10 flex items-center justify-center text-vare-gold border border-vare-gold/20">
                      <Puzzle className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-black dark:text-white">Custom Integrations</h3>
                      <p className="text-vare-gold/60 text-xs font-bold uppercase tracking-widest">Architectural Engineering</p>
                    </div>
                  </div>
                  <p className="text-black/50 dark:text-white/50 text-base lg:text-lg leading-relaxed mb-8 max-w-2xl">
                    Tailored third-party integrations with your existing enterprise ecosystem — from complex CRMs 
                    and ERPs to proprietary payment gateways and custom API layers. We build the bridge 
                    between your data and your vision.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {['ERP Sync', 'Custom APIs', 'Legacy Migration', 'Security Layer'].map((tag) => (
                      <span key={tag} className="px-4 py-1.5 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-black/40 dark:text-white/40 text-xs font-bold uppercase tracking-tight">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Feature 2: Side Card */}
              <div className="benefit-card glass-card rounded-3xl p-8 lg:p-10 border border-gray-200 dark:border-white/5 hover:border-vare-purple-light/20 transition-all duration-700 flex flex-col justify-between group">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-vare-purple/10 flex items-center justify-center text-vare-purple-light mb-8 border border-vare-purple/20 group-hover:scale-110 transition-transform">
                    <UserCog className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-black dark:text-white mb-4">Dedicated Manager</h3>
                  <p className="text-black/60 dark:text-white/60 text-sm leading-relaxed mb-6">
                    A personal strategist who coordinates your roadmap, ensuring every milestone aligns with your corporate objectives.
                  </p>
                </div>
                <div className="pt-6 border-t border-gray-200 dark:border-white/5">
                   <div className="flex -space-x-3 mb-4">
                      {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0a0612] bg-gray-800" />)}
                      <div className="w-10 h-10 rounded-full border-2 border-[#0a0612] bg-vare-purple flex items-center justify-center text-[10px] font-bold">+5</div>
                   </div>
                   <p className="text-black/30 dark:text-white/30 text-[10px] uppercase font-bold tracking-widest">Available 24/7 Priority</p>
                </div>
              </div>

              {/* Feature 3: Side Card */}
              <div className="benefit-card glass-card rounded-3xl p-8 lg:p-10 border border-gray-200 dark:border-white/5 hover:border-blue-400/20 transition-all duration-700 group">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-8 border border-blue-500/20 group-hover:scale-110 transition-transform">
                  <FileCheck className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-black dark:text-white mb-4">SLA Guarantee</h3>
                <p className="text-black/60 dark:text-white/60 text-sm leading-relaxed mb-6">
                  Iron-clad Service Level Agreements guaranteeing 99.9% uptime and rigorous performance benchmarks.
                </p>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/5 flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                   <span className="text-black/40 dark:text-white/40 text-xs font-bold">100% Performance Audit</span>
                </div>
              </div>

              {/* Feature 4: Large Horizontal Card */}
              <div className="benefit-card md:col-span-2 glass-card rounded-3xl p-8 lg:p-12 border border-gray-200 dark:border-white/5 hover:border-vare-purple-light/20 transition-all duration-700 relative overflow-hidden group">
                <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-vare-purple/10 blur-[100px] pointer-events-none" />
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-10">
                  <div className="flex-1">
                    <div className="w-16 h-16 rounded-2xl bg-vare-purple/10 flex items-center justify-center text-vare-purple-light mb-8 border border-vare-purple/20">
                      <Headphones className="w-8 h-8" />
                    </div>
                    <h3 className="text-3xl font-black text-black dark:text-white mb-4 tracking-tight">VIP Priority Support</h3>
                    <p className="text-black/50 dark:text-white/50 text-base leading-relaxed mb-8">
                       Skip the queue with a direct hotline to our senior engineering team. 
                       Enterprise-exclusive response windows and dedicated emergency protocols.
                    </p>
                  </div>
                  <div className="lg:w-72">
                    <div className="p-6 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/5 space-y-4">
                       <div className="flex items-center justify-between text-xs">
                          <span className="text-black/40 dark:text-white/40 font-bold uppercase">Response Time</span>
                          <span className="text-vare-purple-light font-bold">{'<'} 30 Mins</span>
                       </div>
                       <div className="w-full bg-gray-50 dark:bg-white/5 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-vare-purple-light h-full w-[95%]" />
                       </div>
                       <div className="flex items-center justify-between text-xs pt-2">
                          <span className="text-black/40 dark:text-white/40 font-bold uppercase">Up-time</span>
                          <span className="text-emerald-400 font-bold">99.99%</span>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-20">
              <div className="inline-flex flex-col items-center">
                 <Link
                  href="/contact"
                  className="group relative inline-flex items-center px-12 py-5 text-lg font-black text-white gradient-purple rounded-2xl hover:shadow-[0_0_50px_rgba(124,77,187,0.4)] transform hover:-translate-y-1 transition-all duration-500 border border-white/10"
                >
                  <span className="relative z-10">Consult with Architects</span>
                  <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
                </Link>
                <p className="mt-6 text-black/30 dark:text-white/30 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                   <Phone className="w-4 h-4" /> Priority Line: +1 659 200 6383
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section ref={faqRef} className="py-24 sm:py-32 mesh-gradient-dark">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="section-header text-center mb-16">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-vare-purple-light text-xs font-bold uppercase tracking-widest mb-6">
                Direct Answers
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 ">
                Common <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple-light to-blue-400">Questions</span>
              </h2>
            </div>
            <div className="glass-card rounded-[2.5rem] border border-gray-200 dark:border-white/5 overflow-hidden">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="px-10 border-b border-gray-100 dark:border-white/[0.04] last:border-b-0 group">
                    <AccordionTrigger className="text-left text-black/80 dark:text-white/80 font-bold hover:text-black dark:hover:text-white hover:no-underline py-8 text-lg">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-black/40 dark:text-white/40 text-base leading-relaxed pb-8">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <section className="py-24 sm:py-32 bg-background relative overflow-hidden">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
              <div className="glass-card rounded-[3rem] p-10 sm:p-20 border border-gray-200 dark:border-white/5 relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-vare-purple/5 to-transparent pointer-events-none" />
                 <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white mb-8 ">Ready to <span className="text-vare-purple-light">Launch?</span></h2>
                 <p className="text-black/40 dark:text-white/40 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
                   Every project starts with a single conversation. Whether you need a simple landing page or a complex digital ecosystem, we have the expertise to bring it to life.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <Link href="/contact" className="px-12 py-5 gradient-purple text-white font-black text-base uppercase tracking-widest rounded-2xl hover:shadow-[0_20px_40px_rgba(124,77,187,0.3)] transition-all transform hover:-translate-y-1 border border-white/10">
                      Start Your Project
                    </Link>
                 </div>
              </div>
           </div>
        </section>
      </main>
    </>
  );
}
