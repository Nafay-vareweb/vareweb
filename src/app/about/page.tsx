'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/Navigation';
import PageDecorations from '@/components/PageDecorations';
import {
  ArrowRight, Users, Heart, Briefcase, Globe, Sparkles, Code, Palette, Zap, Cpu,
  Target, Shield, Search, Star, CheckCircle2, Handshake, TrendingUp, Mail,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const heroTags = ['Web Design', 'Logo Design', 'SEO & AEO', 'Social Media', 'GHL Automation', 'AI Chatbots', 'AI Voice Agents'];

const stats = [
  { label: 'Founded', value: '2022', sub: 'Dallas, TX' },
  { label: 'Active Since', value: '4+', sub: 'Years Building' },
  { label: 'Reach', value: '15+', sub: 'Countries Served' },
  { label: 'Delivered', value: '300+', sub: 'Projects Completed' },
  { label: 'Satisfaction', value: '94%', sub: 'Client Retention Rate' },
  { label: 'Availability', value: '24/7', sub: 'Across Time Zones' },
  { label: 'Team', value: '15+', sub: 'Creative Specialists' },
];

const values = [
  {
    number: '01',
    tag: 'Craft First',
    title: 'The Work Has to Be Good. Not Presentable. Good.',
    desc: 'We have been a design agency long enough to know the difference between work that looks good in a Zoom presentation and work that holds up six months after launch. The logo that works at any size. The website that still converts when the original designer is long gone. The automation that keeps firing correctly when the team forgets to check it. Craft at every layer is not a positioning statement. It is what gets clients to send referrals instead of needing to be chased for testimonials.',
  },
  {
    number: '02',
    tag: 'Grow With the Client',
    title: 'The Relationship Should Get More Useful Over Time, Not Less.',
    desc: 'We have had clients since 2022 who started with a logo and a basic website. Some of them now run SEO campaigns, social media management, and AI chatbots with us because we kept being the team that knew their business well enough to do the next thing well. That kind of compounding relationship only exists if the agency stays curious about the client’s business and honest when a new service is genuinely the right next step versus something being sold because the margin is good.',
  },
  {
    number: '03',
    tag: 'Direct Always',
    title: 'We Say the Uncomfortable Thing Before It Becomes the Expensive Thing.',
    desc: 'If your website cannot rank because the content strategy is wrong, we say it before we take the SEO contract. If the logo direction you love will not work at mobile scale, we show you before we finalize the files. If the social media strategy being proposed is the same thing every agency proposes because it is safe, we tell you why it will not differentiate you. Honesty early costs less than honesty late. We prefer to deliver it early.',
  },
  {
    number: '04',
    tag: 'Adapt or Fall Behind',
    title: 'The Agency That Stopped Learning in 2020 Is Selling Yesterday’s Solutions Today.',
    desc: 'Vareweb launched AI and automation services in 2026 because we spent 2024 and 2025 learning the tools properly before recommending them to clients. We do not add services to the website because they are trending. We add them when we can deliver them at a standard we are not embarrassed by. The businesses that hired us for web design four years ago trust us with AI voice agents today because we have earned that expansion one service at a time.',
  },
];

const milestones = [
  {
    year: '2022',
    title: 'Founded in Dallas, TX as a Web Design and Logo Design Studio',
    desc: 'Vareweb launched with a small founding team and a simple brief: design brands and build websites that people are proud of. The first services offered were logo and brand identity design, custom web design, and landing page development. First clients were local Dallas businesses, small eCommerce brands, and professionals who needed a credible digital presence and were not being well served by template shops. Growth was entirely through referrals from satisfied clients.',
    tag: 'Services: Logo Design · Brand Identity · Web Design',
  },
  {
    year: '2023',
    title: '50+ Clients. Team Expanded. International Work Begins.',
    desc: 'Strong referral growth through 2023 brought Vareweb past the 50-client milestone. The team expanded to handle the volume without compromising the quality that drove the referrals. First international projects were completed this year, opening service relationships beyond the US for the first time. The Pakistan delivery hub was formalized as a permanent operational structure, enabling Vareweb to serve more clients without a proportional increase in cost or delivery time.',
    tag: 'Milestone: 50+ clients · International reach begins',
  },
  {
    year: '2024',
    title: 'Digital Marketing Services Launched. SEO, Social Media, and Paid Strategy Added.',
    desc: 'The most common question from existing web design clients became the clearest signal for the next expansion: “We have the site. How do people find it?” Vareweb launched SEO and AEO services, social media management, and digital marketing strategy in 2024 as direct responses to what clients were already asking for. The expansion did not change what Vareweb was. It completed it. A website without a traffic strategy is an asset with no audience. The marketing services fixed that gap for every client who already had a Vareweb site.',
    tag: 'Services Added: SEO & AEO · Social Media Management · Digital Strategy',
  },
  {
    year: '2025',
    title: '150+ Clients. Full-Service Digital Partner Status Established.',
    desc: 'By 2025, Vareweb had crossed 150 active clients across multiple industries and more than a dozen countries. The combination of design, web development, and digital marketing had proven that the integrated approach produced better results than single-service engagements, and the retention rate reflected that. More than half of all clients were using two or more Vareweb services. The agency was no longer a design studio or a marketing shop. It was the team businesses called when they needed their entire digital operation running properly.',
    tag: 'Milestone: 150+ clients · 15+ countries · Multi-service majority',
  },
  {
    year: '2026',
    title: 'AI and Automation Suite Launched. GoHighLevel, Chatbots, and Voice Agents Added.',
    desc: 'The AI shift that the industry had been anticipating arrived faster and more comprehensively than most agencies were prepared for. Vareweb had been building toward it since late 2024, investing time in learning GoHighLevel CRM automation, AI chatbot development platforms, and AI voice agent technology before adding them to the service menu. The 2026 launch brought three new pillars: GoHighLevel setup and automation, custom AI chatbot development, and AI voice agent development. Each one connects directly to the web design and marketing infrastructure Vareweb had already built for its clients. 50+ AI and automation systems delivered in the first year alone.',
    tag: 'Milestone: AI suite launched · 50+ systems delivered',
  },
];

const impactStats = [
  { Icon: Briefcase, title: '300+ Projects Delivered', desc: 'Web design, brand identity, SEO campaigns, social media setups, AI builds, and automation systems completed since the agency opened in 2022.' },
  { Icon: Users, title: '200+ Active Clients', desc: 'Businesses across industries and countries that have worked with Vareweb, from founding-stage startups getting their first professional brand to established businesses adding AI to an existing digital operation.' },
  { Icon: Heart, title: '94% Client Retention Rate', desc: 'The percentage of clients who continued working with Vareweb beyond their initial engagement. The direct result of delivering what was promised and being honest when something is not working.' },
  { Icon: Globe, title: '15+ Countries Served', desc: 'Active and completed projects across the USA, UK, UAE, Saudi Arabia, Canada, Australia, and additional markets. International work began in 2023 and has grown every year since.' },
  { Icon: Cpu, title: '50+ AI and Automation Systems', desc: 'GoHighLevel automation setups, AI chatbot deployments, and AI voice agent systems delivered since the AI service suite launched in 2026. Newer services, built to the same standard as everything before them.' },
  { Icon: Star, title: '4.9 Average Client Rating', desc: 'Collected from post-engagement client feedback across service pillars. Design quality, delivery reliability, and communication responsiveness are the three factors clients cite most when rating their Vareweb experience.' },
];

const toolsRow1 = ['Meta Business Suite', 'Google Analytics', 'Ahrefs', 'SEMrush', 'HubSpot', 'WordPress', 'Next.js', 'Figma', 'Adobe Creative Suite', 'Shopify', 'GoHighLevel', 'OpenAI', 'Anthropic Claude', 'ElevenLabs', 'Twilio', 'Deepgram'];
const toolsRow2 = ['Canva Pro', 'Calendly', 'Google Search Console', 'Klaviyo', 'Zendesk', 'SendGrid', 'Make', 'Zapier', 'Vonage', 'Intercom', 'React', 'TailwindCSS', 'WooCommerce', 'Stripe', 'Salesforce', 'Zoho CRM'];

const cultureCards = [
  { icon: Globe, title: 'Remote-First, Always Has Been', desc: 'Vareweb has operated as a distributed team from the first month. Our people are in Dallas and in Pakistan, working on the same projects across time zones. We did not adapt to remote work. We were built for it. The communication protocols, documentation habits, and project management structures that make distributed work actually work were in place before we had more than ten people. We have no plans to change that.' },
  { icon: TrendingUp, title: 'Grow With the Business or Get Left Behind', desc: 'Vareweb went from a design studio to a full-service digital agency by following the market honestly. Every service we added in 2024 and 2026 came from watching what clients needed next and building the capability to deliver it before they had to go somewhere else. The people on the Vareweb team who have lasted are the ones who stayed curious and stayed current. The digital industry does not reward agencies that perfect last year’s service. We train, experiment, and ship new capabilities before they become urgent.' },
  { icon: CheckCircle2, title: 'Ship It Properly or Do Not Ship It', desc: 'We have a reputation that came entirely from referrals in our first year. That kind of reputation only survives if the work holds up after the client stops actively watching it. We have a culture of doing the extra twenty minutes that prevents the embarrassing bug six weeks later. Of writing the documentation nobody asked for so the client can actually manage what was built. Of telling a client honestly when something is not ready rather than launching it anyway and hoping nobody notices. Our 94% retention rate is built on this standard more than anything else.' },
  { icon: Handshake, title: 'Small Team, High Trust, Real Accountability', desc: 'At 15+ people, everyone at Vareweb knows what everyone else is working on and why it matters. There is no layer of management insulating the people doing the work from the clients talking to them. When something goes wrong, the person responsible identifies it, owns it, and fixes it. When something goes well, it gets documented so the next project benefits from it. We do not have politics because we do not have enough people to sustain them, and we intend to keep it that way as long as possible.' },
];

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-vare-purple-light text-xs font-bold uppercase tracking-widest mb-6">
      <span className="w-1.5 h-1.5 rounded-full bg-vare-purple mr-2" /> {children}
    </span>
  );
}

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLElement>(null);
  const valuesRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLElement>(null);
  const globalFootprintRef = useRef<HTMLElement>(null);
  const awardsRef = useRef<HTMLElement>(null);
  const partnersRef = useRef<HTMLElement>(null);
  const cultureRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.querySelectorAll('.hero-anim'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out' }
        );
      }

      // Story
      if (storyRef.current) {
        gsap.fromTo(
          storyRef.current.querySelectorAll('.story-anim'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: storyRef.current, start: 'top 75%' } }
        );
      }

      // Stats
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current.querySelectorAll('.stat-card'),
          { y: 40, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: statsRef.current, start: 'top 80%' } }
        );
      }

      // Values
      if (valuesRef.current) {
        gsap.fromTo(
          valuesRef.current.querySelectorAll('.value-card'),
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: valuesRef.current.querySelector('.values-grid'), start: 'top 80%' } }
        );
      }

      // Timeline - center line draws in, items stagger from sides
      if (timelineRef.current) {
        const centerLine = timelineRef.current.querySelector('.timeline-center-line');
        if (centerLine) {
          gsap.fromTo(
            centerLine,
            { scaleY: 0, transformOrigin: 'top center' },
            {
              scaleY: 1,
              transformOrigin: 'top center',
              duration: 1.2,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: timelineRef.current,
                start: 'top 70%',
                end: 'bottom 40%',
                scrub: 0.6,
              },
            }
          );
        }

        // Each timeline item slides from alternating sides with glow
        const items = timelineRef.current.querySelectorAll('.timeline-item');
        items.forEach((item, i) => {
          const isLeft = i % 2 === 0;
          const card = item.querySelector('.timeline-card');
          const badge = item.querySelector('.timeline-badge');

          // Card slides in from side
          gsap.fromTo(
            card,
            { x: isLeft ? -60 : 60, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 80%',
              },
            }
          );

          // Card content fades in with delay
          const content = item.querySelectorAll('.timeline-content > *');
          gsap.fromTo(
            content,
            { y: 15, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 75%',
              },
              delay: 0.15,
            }
          );

          // Year badge scales in with pop
          if (badge) {
            gsap.fromTo(
              badge,
              { scale: 0, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.5,
                ease: 'back.out(2.5)',
                scrollTrigger: {
                  trigger: item,
                  start: 'top 82%',
                },
              }
            );
          }

          // Subtle glow pulse on visible items (apply to card only to avoid a full-width background box)
          if (card) {
            gsap.to(card, {
              boxShadow: '0 0 30px rgba(124, 77, 187, 0.08), 0 0 60px rgba(124, 77, 187, 0.04)',
              duration: 0.6,
              ease: 'power1.inOut',
              scrollTrigger: {
                trigger: item,
                start: 'top 70%',
                end: 'top 30%',
                scrub: 1,
                toggleActions: 'play reverse play reverse',
              },
            });
          }
        });
      }

      // Impact stats
      if (awardsRef.current) {
        gsap.fromTo(
          awardsRef.current.querySelectorAll('.award-card'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: awardsRef.current.querySelector('.awards-grid'), start: 'top 80%' } }
        );
      }

      // Tools & Platforms
      if (partnersRef.current) {
        gsap.fromTo(
          partnersRef.current.querySelectorAll('.partners-header'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: partnersRef.current, start: 'top 80%' } }
        );
      }

      // Culture
      if (cultureRef.current) {
        gsap.fromTo(
          cultureRef.current.querySelectorAll('.culture-card'),
          { y: 50, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: cultureRef.current.querySelector('.culture-grid'), start: 'top 80%' } }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <Navigation />
      <PageDecorations />
      <main>

        {/* Hero */}
        <section ref={heroRef} className="relative pt-32 pb-20 lg:pt-48 lg:pb-20 overflow-hidden mesh-gradient-purple">
          <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />
          <div className="absolute inset-0">
             <div className="absolute top-20 left-10 w-96 h-96 bg-vare-purple/20 rounded-full blur-[120px] animate-pulse" />
             <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-vare-purple/10 rounded-full blur-[150px]" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="hero-anim inline-flex items-center px-4 py-1.5 rounded-full glass-card border border-gray-200 dark:border-white/10 text-black/90 dark:text-white/90 text-xs font-bold uppercase tracking-widest mb-8 opacity-0">
              <span className="w-1.5 h-1.5 rounded-full bg-vare-purple mr-2" /> Our DNA &nbsp;·&nbsp; Dallas, TX &nbsp;·&nbsp; Founded 2022
            </span>
            <h1 className="hero-anim text-5xl sm:text-6xl md:text-8xl font-black text-black dark:text-white mb-8 opacity-0 ">
              From Pixels to <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Pipelines.</span><br />This Is Our Story.
            </h1>
            <p className="hero-anim max-w-2xl mx-auto text-lg md:text-xl text-black/70 dark:text-white/70 leading-relaxed opacity-0 font-medium mb-10">
              We started by designing logos and building websites. Four years and 300+ projects later, Vareweb is a full-service digital agency running web design, marketing, and AI-powered automation for ambitious businesses across the world.
            </p>
            <div className="hero-anim opacity-0 flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link
                href="/contact"
                className="group relative px-8 py-4 gradient-purple text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl hover:shadow-[0_20px_60px_rgba(124,77,187,0.4)] transition-all transform hover:-translate-y-1 border border-white/10 overflow-hidden inline-flex items-center justify-center min-w-[200px]"
              >
                <span className="relative z-10">Work With Us</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </Link>
              <Link
                href="/services"
                className="px-8 py-4 bg-gray-50 dark:bg-white/5 text-black dark:text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all border border-black dark:border-white/10 shadow-lg flex items-center justify-center min-w-[200px]"
              >
                Explore Our Services
              </Link>
            </div>
            <div className="hero-anim opacity-0 flex flex-wrap gap-3 justify-center max-w-3xl mx-auto">
              {heroTags.map((tag, i) => (
                <span key={i} className="px-4 py-2 rounded-full bg-white/5 border border-gray-200 dark:border-white/10 text-black/70 dark:text-white/60 text-xs font-bold">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section ref={storyRef} className="py-24 sm:py-30 bg-white dark:bg-[#0a0612] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-vare-purple/5 blur-[120px] rounded-full pointer-events-none -mr-96 -mt-96" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
              <div>
                <span className="story-anim inline-flex items-center px-4 py-1.5 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-vare-purple-light text-xs font-bold uppercase tracking-widest mb-8">
                  <span className="w-1.5 h-1.5 rounded-full bg-vare-purple mr-2" /> Our Genesis
                </span>
                <h2 className="story-anim text-4xl md:text-6xl font-black text-black dark:text-white mb-10  leading-[1.1]">
                  A Design Studio That Refused to Stay Small.
                </h2>
                <Link
                  href="/contact"
                  className="story-anim group relative inline-flex items-center gap-3 px-8 py-4 gradient-purple text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl hover:shadow-[0_20px_60px_rgba(124,77,187,0.4)] transition-all transform hover:-translate-y-1 border border-white/10 overflow-hidden"
                >
                  <span className="relative z-10">Partner With Us</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </Link>
              </div>
              <div className="space-y-6">
                <p className="story-anim text-black/80 dark:text-white/60 text-base leading-relaxed">
                  Vareweb opened in Dallas in 2022 doing what most agencies do at the start: <strong className="text-black dark:text-white font-bold">logo design and web design</strong>. A small team, a handful of clients, and a commitment to delivering creative work that looked professional and performed well. The early reputation was built entirely on the quality of the output and the reliability of the delivery. No paid ads. No cold outreach. Referrals from clients who were happy enough to send their peers.
                </p>
                <p className="story-anim text-black/80 dark:text-white/60 text-base leading-relaxed">
                  By 2023 we had crossed 50 clients. That milestone told us two things. First, the quality was working. Second, the clients who had great websites were coming back asking the same question: <strong className="text-black dark:text-white font-bold">&ldquo;Okay, we have the site. Now how do people actually find us?&rdquo;</strong> That question pulled us into digital marketing. SEO, social media management, content, paid strategy. We added each service because clients needed it next, not because we decided to be a full-service agency from a whiteboard session.
                </p>
                <p className="story-anim text-black/80 dark:text-white/60 text-base leading-relaxed">
                  By 2025 we were past 150 clients across industries and countries. The business had grown from a design studio into a genuine digital partner for companies that needed more than a website and a logo. Then 2026 happened. <strong className="text-black dark:text-white font-bold">AI changed the landscape faster than anyone predicted.</strong> Clients started asking about AI chatbots, voice agents, and automation systems. We had seen it coming, spent months learning the right tools and building the right internal capabilities, and launched our AI and automation service suite as a natural next step in the same progression that had defined every Vareweb expansion: the market asked, we built the answer.
                </p>
                <p className="story-anim text-black/80 dark:text-white/60 text-base leading-relaxed">
                  Today Vareweb designs, builds, and operates full digital systems for businesses across 15+ countries. <strong className="text-black dark:text-white font-bold">300+ projects delivered. One team. Every service connected.</strong>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section ref={statsRef} className="py-16 mesh-gradient-dark relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-6 lg:gap-0 lg:divide-x divide-gray-200 dark:divide-white/10">
              {stats.map((stat, i) => (
                <div key={i} className="stat-card text-center px-4 py-4">
                  <div className="text-black/30 dark:text-white/30 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">{stat.label}</div>
                  <div className="text-3xl md:text-4xl font-black text-black dark:text-white mb-1">{stat.value}</div>
                  <div className="text-black/50 dark:text-white/40 text-xs font-medium">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section ref={valuesRef} className="py-24 sm:py-20 bg-background relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-16 lg:mb-20">
              <div>
                <SectionBadge>What Drives Us</SectionBadge>
                <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white ">
                  Our Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Values</span>
                </h2>
              </div>
              <p className="text-black/60 dark:text-white/60 text-lg font-medium lg:pt-4">
                Every agency has values on a website. These are the ones that actually change how we work: what we agree to, what we push back on, and what we are willing to lose a project over rather than compromise on.
              </p>
            </div>
            <div className="values-grid grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {values.map((value, i) => (
                <div key={i} className="value-card group glass-card p-10 md:p-12 hover:bg-white/[0.05] transition-all duration-700 rounded-[3rem] border-white/5 overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-vare-purple/5 blur-3xl -mr-16 -mt-16" />
                  <div className="relative z-10">
                    <div className="text-vare-purple-light font-black text-xs uppercase tracking-[0.3em] mb-4">{value.number} / {value.tag}</div>
                    <h3 className="text-2xl font-black text-black dark:text-white mb-4 tracking-tight">{value.title}</h3>
                    <p className="text-black/70 dark:text-white/70 text-base leading-relaxed font-medium">{value.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Journey - Timeline */}
        <section ref={timelineRef} className="py-24 sm:py-20 bg-background relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-vare-purple/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-16 lg:mb-20">
              <div>
                <SectionBadge>Our Evolution</SectionBadge>
                <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white ">
                  Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Milestones</span>
                </h2>
              </div>
              <p className="text-black/60 dark:text-white/60 text-lg font-medium lg:pt-4">
                Four years of real growth, documented honestly. No inflated founding dates. No fabricated award plaques. The actual story of how a Dallas design studio became a global digital agency, one service expansion and one client milestone at a time.
              </p>
            </div>
            <div className="relative">
              <div className="timeline-center-line absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-vare-purple via-vare-purple-light to-transparent md:-translate-x-px opacity-30" />
              <div className="space-y-16">
                {milestones.map((m, i) => {
                  const isLeft = i % 2 === 0;
                  return (
                    <div key={i} className="timeline-item relative flex items-start gap-10 md:gap-0">
                      <div className="timeline-badge hidden md:flex absolute left-1/2 top-8 -translate-x-1/2 z-10 w-4 h-4 rounded-full bg-vare-purple border-4 border-white shadow-[0_0_20px_rgba(124,77,187,0.5)]" style={{ opacity: 0 }} />
                      <div className={`ml-8 md:ml-0 md:w-[calc(50%-1.5rem)] ${isLeft ? 'md:mr-auto md:text-right' : 'md:ml-auto md:text-left'}`}>
                        <div className="timeline-card glass-card p-8 hover:bg-white/[0.05] transition-all duration-500 rounded-3xl border-gray-200 dark:border-white/5" style={{ opacity: 0 }}>
                          <div className="timeline-content">
                            <div className="text-vare-purple-light font-black text-xs uppercase tracking-[0.3em] mb-3">{m.year}</div>
                            <h3 className="text-xl font-black text-black dark:text-white mb-3 tracking-tight">{m.title}</h3>
                            <p className="text-black/75 dark:text-white/70 text-base leading-relaxed font-medium mb-4">{m.desc}</p>
                            <span className={`inline-block px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[11px] font-bold ${isLeft ? 'md:ml-auto' : ''}`}>
                              {m.tag}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
        {/* Global Footprint Section */}
        <GlobalFootprintSection />

        {/* Our Impact */}
        <section ref={awardsRef} className="py-24 sm:py-20 mesh-gradient-purple relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-16 lg:mb-20">
              <div>
                <SectionBadge>Our Impact</SectionBadge>
                <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white ">
                  The Numbers That Tell <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Our Story</span>
                </h2>
              </div>
              <p className="text-black/60 dark:text-white/60 text-lg font-medium lg:pt-4">
                Four years of consistent work across design, marketing, and now AI and automation. These are the real numbers, internally consistent with every other page on this site, and every one of them is something we can stand behind.
              </p>
            </div>

            <div className="awards-grid grid grid-cols-1 md:grid-cols-3 gap-6">
              {impactStats.map((item, i) => (
                <div
                  key={i}
                  className="award-card group relative glass-card p-10 hover:bg-gray-100 dark:hover:bg-white/[0.08] transition-all duration-500 overflow-hidden rounded-[2.5rem] border-gray-200 dark:border-white/5"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-vare-pink/5 to-transparent rounded-bl-full pointer-events-none" />
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-xl shadow-purple-900/40">
                      <item.Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-black text-black dark:text-white mb-3 tracking-tight leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-black/60 dark:text-white/60 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tools and Platforms */}
        <section ref={partnersRef} className="py-24 sm:py-20 bg-background overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 relative z-10">
            <div className="text-center">
              <span className="partners-header inline-flex items-center px-4 py-1.5 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-vare-purple-light text-xs font-bold uppercase tracking-widest mb-6 opacity-0">
                <span className="w-1.5 h-1.5 rounded-full bg-vare-purple mr-2" /> Global Trust
              </span>
              <h2 className="partners-header text-4xl md:text-6xl font-black text-black dark:text-white mb-8 opacity-0 ">
                The Tools and Platforms <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Behind Our Work</span>
              </h2>
              <p className="partners-header max-w-2xl mx-auto text-black/60 dark:text-white/60 text-lg font-medium opacity-0">
                The platforms, frameworks, and services our team uses daily across web design, digital marketing, AI development, and automation. Not tools we put on slides. Tools we actually run client work on.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white dark:from-[#0a0612] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white dark:from-[#0a0612] to-transparent z-10 pointer-events-none" />

            <div className="mb-6 group">
              <div className="flex animate-scroll-left gap-4 w-max hover:[animation-play-state:paused]">
                {[...toolsRow1, ...toolsRow1].map((name, i) => (
                  <div key={i} className="flex-shrink-0 flex items-center px-8 py-5 glass-card rounded-2xl border-gray-600 dark:border-white/5 hover:border-vare-purple/30 transition-all duration-500">
                    <span className="text-base font-bold text-black dark:text-white whitespace-nowrap">{name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="group">
              <div className="flex animate-scroll-right gap-4 w-max hover:[animation-play-state:paused]">
                {[...toolsRow2, ...toolsRow2].map((name, i) => (
                  <div key={i} className="flex-shrink-0 flex items-center px-8 py-5 glass-card rounded-2xl border-gray-200 dark:border-white/5 hover:border-vare-purple/30 transition-all duration-500">
                    <span className="text-base font-bold text-black dark:text-white whitespace-nowrap">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <style jsx>{`
            @keyframes scrollLeft {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            @keyframes scrollRight {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
            .animate-scroll-left { animation: scrollLeft 50s linear infinite; }
            .animate-scroll-right { animation: scrollRight 50s linear infinite; }
          `}</style>
        </section>

        {/* Culture & Work Environment */}
        <section ref={cultureRef} className="py-24 sm:py-20 mesh-gradient-dark relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-16 lg:mb-20">
              <div>
                <SectionBadge>Our Spirit</SectionBadge>
                <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white  leading-none">
                  Life at <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Vareweb</span>
                </h2>
              </div>
              <p className="text-black/60 dark:text-white/60 text-lg font-medium lg:pt-4">
                We are a distributed, remote-first team that started small in Dallas and now works across two continents. Here is what it is actually like to work here, rather than the version polished for a careers page that nobody believes anyway.
              </p>
            </div>
            <div className="culture-grid grid grid-cols-1 md:grid-cols-2 gap-8">
              {cultureCards.map((card, i) => (
                <div key={i} className="culture-card group relative glass-card p-12 hover:bg-gray-100 dark:hover:bg-white/[0.08] transition-all duration-700 overflow-hidden rounded-[3rem] border-gray-200 dark:border-white/5">
                  <div className="absolute top-0 left-0 w-48 h-48 bg-gradient-to-br from-vare-purple/10 to-vare-pink/5 rounded-br-full transition-all duration-700 group-hover:w-64 group-hover:h-64 opacity-50" />
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-white/5 flex items-center justify-center mb-10 group-hover:bg-vare-purple transition-all duration-500 border border-gray-200 dark:border-white/10">
                      <card.icon className="w-8 h-8 text-vare-purple-light group-hover:text-white transition-colors duration-500" />
                    </div>
                    <h3 className="text-2xl font-black text-black dark:text-white mb-4 tracking-tight">{card.title}</h3>
                    <p className="text-black/70 dark:text-white/70 text-base leading-relaxed font-medium">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 sm:py-32 bg-background relative overflow-hidden">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
              <div className="glass-card rounded-[4rem] p-12 sm:p-24 border border-gray-200 dark:border-white/5 relative overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-br from-vare-purple/10 via-transparent to-vare-pink/5 pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
                 <div className="absolute -top-24 -right-24 w-96 h-96 bg-vare-purple/10 blur-[120px] rounded-full" />
                 <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-vare-purple/5 blur-[120px] rounded-full" />

                 <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-black/90 dark:text-white/90 text-xs font-bold uppercase tracking-widest mb-10">
                      <span className="w-1.5 h-1.5 rounded-full bg-vare-purple" /> Let&apos;s Build Something
                    </div>
                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-black dark:text-white mb-10 ">
                      Ready to Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Something Epic?</span>
                    </h2>
                    <p className="text-black/60 dark:text-white/60 text-lg md:text-xl max-w-3xl mx-auto mb-16 font-medium leading-relaxed">
                       Whether you need a logo, a website, a full marketing engine, or an AI system that runs part of your business automatically, the first conversation is free and it starts with an honest look at what you actually need, not a pitch for every service we offer.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 lg:gap-8 justify-center items-center">
                       <Link
                         href="/contact"
                         className="group relative px-10 py-5 sm:px-14 sm:py-6 gradient-purple text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl hover:shadow-[0_20px_60px_rgba(124,77,187,0.4)] transition-all transform hover:-translate-y-2 border border-white/10 overflow-hidden inline-flex items-center justify-center min-w-[240px]"
                       >
                         <span className="relative z-10">Book a Free Strategy Call</span>
                         <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                       </Link>
                       <Link
                         href="/careers"
                         className="px-10 py-5 sm:px-14 sm:py-6 bg-gray-50 dark:bg-white/5 text-black dark:text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all border border-black shadow-lg dark:border-white/5 flex items-center justify-center gap-4 group min-w-[240px]"
                       >
                         Join the Team <Users className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                       </Link>
                    </div>
                    <div className="mt-20 pt-16 border-t border-gray-200 dark:border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-12">
                       <div className="text-center">
                          <div className="text-4xl font-black text-black dark:text-white  mb-2">300+</div>
                          <p className="text-black/30 dark:text-white/30 text-[10px] font-bold uppercase tracking-[0.3em]">Projects Delivered</p>
                       </div>
                       <div className="text-center">
                          <div className="text-4xl font-black text-black dark:text-white  mb-2">94%</div>
                          <p className="text-black/30 dark:text-white/30 text-[10px] font-bold uppercase tracking-[0.3em]">Client Retention</p>
                       </div>
                       <div className="text-center">
                          <div className="text-4xl font-black text-black dark:text-white  mb-2">15+</div>
                          <p className="text-black/30 dark:text-white/30 text-[10px] font-bold uppercase tracking-[0.3em]">Designers & Specialists</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>
      </main>
    </>
  );
}

// ==================== SECTION: GLOBAL FOOTPRINT ====================
function GlobalFootprintSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 60, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
         <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-vare-purple/20 rounded-full blur-[120px]" />
         <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-vare-purple/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-16">
          <div>
            <div className="inline-block px-4 py-2 rounded-full glass-card border-vare-purple/20 mb-6">
              <span className="text-xs font-black text-vare-purple-light uppercase tracking-[0.2em]">
                <span className="w-1.5 h-1.5 rounded-full bg-vare-purple mr-2 inline-block" />Global Excellence
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-black dark:text-white ">
              Two Hubs. One Standard. No Gaps Between <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Strategy and Delivery.</span>
            </h2>
          </div>
          <p className="text-black/70 dark:text-white/70 text-lg lg:pt-4">
            Vareweb operates with a client-facing strategy team in Dallas and a full-stack delivery team in Pakistan. Both hubs have been part of the Vareweb structure since 2023. The model exists because it is the honest answer to how a focused agency delivers consistently high-quality work at a competitive price point without cutting corners on either the thinking or the execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* USA Card */}
          <div
            ref={(el) => { cardsRef.current[0] = el; }}
            className="glass-card p-8 sm:p-12 rounded-[3rem] relative group overflow-hidden flex flex-col"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
               <Globe className="w-40 h-40" />
            </div>

            <div className="flex items-center gap-6 mb-10">
               <div className="w-20 h-20 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center text-5xl shadow-2xl">🇺🇸</div>
               <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-black dark:text-white">United States · Dallas, TX</h3>
                  <p className="text-vare-purple-light font-black text-sm uppercase tracking-widest">Strategy and Client Relations Hub</p>
               </div>
            </div>

            <div className="space-y-8 flex-1">
              {[
                { title: 'Client Strategy and Onboarding', desc: 'Every engagement starts with a strategy session in the US hub. We map the client’s current situation, define the scope, and build the brief that guides the delivery team. No work starts without a clear, agreed strategy behind it.', icon: Target, color: 'bg-vare-purple/20 text-vare-purple-light' },
                { title: 'Account Management and Communication', desc: 'All client-facing communication, proposals, revisions, and account decisions run through the Dallas team. Clients always have a direct point of contact who understands the project from day one and stays engaged through delivery.', icon: Users, color: 'bg-vare-purple/20 text-vare-purple-light' },
                { title: 'Quality Review and Final Sign-Off', desc: 'Every deliverable from the Pakistan delivery team is reviewed against the original strategy brief before it reaches the client. The US team holds the quality standard and nothing ships without being met.', icon: Shield, color: 'bg-vare-purple/20 text-vare-purple-light' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-5 group/item">
                  <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center flex-shrink-0 transition-transform group-hover/item:scale-110`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-black dark:text-white text-lg font-black tracking-tight">{item.title}</h4>
                    <p className="text-black/75 dark:text-white/70 text-base leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-gray-200 dark:border-white/5 flex flex-wrap gap-x-6 gap-y-2 text-black/50 dark:text-white/40 text-sm font-medium">
              <span>Business hours: CST (UTC-6)</span>
              <span className="inline-flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> contact@vareweb.com</span>
            </div>
          </div>

          {/* Pakistan Card */}
          <div
            ref={(el) => { cardsRef.current[1] = el; }}
            className="glass-card p-8 sm:p-12 rounded-[3rem] relative group overflow-hidden border-vare-purple/20 flex flex-col"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
               <Cpu className="w-40 h-40 text-vare-purple-light" />
            </div>

            <div className="flex items-center gap-6 mb-10">
               <div className="w-20 h-20 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center text-5xl shadow-2xl">🇵🇰</div>
               <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-black dark:text-white">Pakistan</h3>
                  <p className="text-vare-purple-light font-black text-sm uppercase tracking-widest">Design, Development, and Delivery Hub</p>
               </div>
            </div>

            <div className="space-y-8 flex-1">
              {[
                { title: 'Web Design, Branding, and Development', desc: 'Logo and brand identity design, UI and UX design, custom web development in WordPress and Next.js, landing page builds, and eCommerce development. A dedicated design and development team working exclusively on Vareweb client projects.', icon: Code, color: 'bg-vare-purple/20 text-vare-purple-light' },
                { title: 'AI, Automation, and GHL Engineering', desc: 'GoHighLevel setup and automation builds. AI chatbot development and training. AI voice agent configuration and deployment. CRM integration and workflow engineering. The technical layer behind Vareweb’s 2026 AI service expansion.', icon: Zap, color: 'bg-vare-purple/20 text-vare-purple-light' },
                { title: 'SEO, Content, and Social Media Production', desc: 'Technical SEO audits, AEO-structured content writing, social media content creation, community management, link building, and monthly performance reporting. Delivered on consistent schedules against documented briefs from the US strategy team.', icon: Search, color: 'bg-vare-purple/20 text-vare-purple-light' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-5 group/item">
                  <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center flex-shrink-0 transition-transform group-hover/item:scale-110`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-black dark:text-white text-lg font-black tracking-tight">{item.title}</h4>
                    <p className="text-black/75 dark:text-white/70 text-base leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-gray-200 dark:border-white/5 text-black/50 dark:text-white/40 text-sm font-medium">
              Delivery hours: PKT (UTC+5) · 24-hour turnaround on standard deliverables
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
