'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import {
  CheckCircle, ArrowUpRight,
  Palette, Layout, Zap, Eye, Code, Globe, Search, Rocket,
  Monitor, Smartphone, FileText, Target, Star, Shield,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type DeviceView = 'desktop' | 'tablet' | 'phone';

export default function WebDesignLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [device, setDevice] = useState<DeviceView>('desktop');
  const sectionRef = useRef<HTMLDivElement>(null);

  const blogPosts = [
    { title: 'The Web Design Trends in 2026 That Are Actually Worth Adopting', category: 'UI/UX' },
    { title: 'Why Your Homepage Hero Section Is Probably Losing You Customers', category: 'CRO' },
    { title: 'Template vs. Custom Build: What Actually Changes for Your Business', category: 'Technical' },
  ];

  const features = [
    {
      icon: Palette,
      title: 'Bespoke Visual Identity',
      desc: 'Custom color palettes, typography systems, and graphic elements designed exclusively for your brand - creating a cohesive digital presence that\'s recognizable across every touchpoint, not borrowed from a style library that five other companies in your category are also using.',
    },
    {
      icon: Layout,
      title: 'Custom Page Layouts',
      desc: 'Unique page structures and component arrangements built for your specific content hierarchy, readability goals, and user engagement patterns - across every screen size. Not the same layout applied to every page with different content dropped in.',
    },
    {
      icon: Zap,
      title: 'Interactive Animations',
      desc: 'Scroll-triggered animations, micro-interactions, and dynamic visual elements built with GSAP and CSS that add polish and intentionality without sacrificing the sub-2-second load times that keep both users and Core Web Vitals happy.',
    },
    {
      icon: Target,
      title: 'Conversion-Focused Design',
      desc: 'Strategic CTA placement, trust signal positioning, and persuasive design patterns informed by conversion rate optimization principles - because a website that looks stunning but buries the action you want visitors to take is expensive decoration.',
    },
    {
      icon: Code,
      title: 'Clean Semantic Code',
      desc: 'Well-structured HTML5 and CSS3 that ensures accessibility compliance, long-term maintainability, and seamless integration with any CMS or backend system. The code another developer can open six months later and understand without a walkthrough.',
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      desc: 'Built-in support for multiple languages and RTL layouts so your website can serve global audiences with culturally appropriate design adaptations - relevant for enterprise web design services clients operating across multiple markets simultaneously.',
    },
  ];

  const process = [
    {
      num: '01',
      title: 'Discovery and Strategy',
      desc: 'In-depth interviews, competitive audits, and audience research to define project scope, creative direction, and measurable success metrics. For Texas businesses, we also benchmark against the specific competitive landscape you\'re operating in - because what wins in Dallas looks different from what wins in a national B2B market.',
    },
    {
      num: '02',
      title: 'Wireframing and Design',
      desc: 'Low-fidelity wireframes that define information architecture and conversion paths, evolved into polished high-fidelity mockups with full interactivity and responsive breakpoints reviewed before a single line of code is written. Feedback captured at this stage is far less expensive to address than feedback after development.',
    },
    {
      num: '03',
      title: 'Development and QA',
      desc: 'Frontend developers build designs to pixel-perfect precision in clean, maintainable code. Cross-browser testing, performance optimization, and accessibility review run as part of QA - not as afterthoughts when a bug report comes in after launch.',
    },
    {
      num: '04',
      title: 'Launch and Iteration',
      desc: 'Smooth deployment followed by analytics setup, uptime monitoring, and a defined post-launch review period. Data-driven improvements based on real user behavior rather than assumptions from before the site existed in the market.',
    },
  ];

  const technologies = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Figma', 'Adobe Creative Suite', 'Vercel', 'Cloudflare', 'Google Analytics'];

  const faqs = [
    {
      question: 'How long does a custom web design project typically take?',
      answer: 'Most custom web design projects are completed within 4 to 8 weeks, depending on complexity. A focused 5 to 10 page website typically takes 4 weeks. A complex multi-section site with custom animations, integrations, and eCommerce functionality can take 8 weeks or more. We provide a specific, phased timeline during the discovery session - not a vague estimate that shifts every week.',
    },
    {
      question: 'Will my website be unique or based on a template?',
      answer: 'Every website Vareweb creates is 100% custom and built from a blank canvas. We never use templates, pre-made themes, or page builders. Your design is hand-coded specifically for your brand, your audience, and your conversion goals. The resulting site looks and performs distinctly differently from anything a template could produce - because the layout, code, and conversion architecture were all decisions made for you, not borrowed from a library built for everyone.',
    },
    {
      question: 'How many revision rounds are included in your web design services?',
      answer: 'Unlimited revision rounds during the design phase. We iterate until you are completely satisfied with every detail - because custom web design services should deliver a site you\'re confident in, not one you\'ve settled for. Our collaborative review process at each milestone typically reduces the total number of back-and-forth cycles because feedback is captured early at the wireframe stage rather than after full visual design is complete.',
    },
    {
      question: 'Do you provide hosting and domain setup?',
      answer: 'Yes. We offer comprehensive hosting solutions including domain registration, SSL certificate setup, email configuration, and ongoing server management. We recommend and configure the right hosting infrastructure for your specific requirements and traffic levels - not a generic shared plan that underperforms the moment your site starts to grow.',
    },
    {
      question: 'Will my website be optimized for search engines from day one?',
      answer: 'Yes. SEO is built into our web design services from the start, not retrofitted six months after launch when someone finally checks the Lighthouse score. We implement semantic HTML5, optimized meta tags, structured data markup, Core Web Vitals optimization, mobile responsiveness, and clean URL architecture as standard parts of every build - because the structural decisions that make a site rankable are the same decisions made during design and development, not after.',
    },
    {
      question: 'Do you offer web design services for small business owners?',
      answer: 'Yes. Our web design services for small business clients are scoped and priced around what a growing business actually needs - a professional, conversion-focused website that competes with larger competitors without the overhead of an enterprise agency. Small business engagements typically focus on a clean, fast 5 to 10 page site with strong local SEO architecture, clear service presentation, and a direct lead generation path. You get a custom-designed site built to the same standard as our larger projects, not a template with your logo swapped in.',
    },
    {
      question: 'Are you a web design company that handles the full project from design to launch?',
      answer: 'Yes. Vareweb is a full-service web design company handling the complete project from discovery through live launch - strategy, wireframing, visual design, development, QA, and deployment under one team. We don\'t hand designs off to a separate development agency or outsource the stages that require the most coordination. The same team that designs your site builds it, which eliminates the translation errors and timeline gaps that split-team web projects routinely produce.',
    },
    {
      question: 'Do you provide enterprise web design services for larger organizations?',
      answer: 'Yes. Our enterprise web design services are scoped for organizations with complex multi-department sites, multi-brand architectures, custom CMS requirements, advanced integrations, or high-traffic infrastructure needs. Enterprise engagements include a more extensive discovery phase, stakeholder alignment sessions, accessibility compliance review, and architecture planning for scale. We work directly with in-house marketing, IT, and leadership teams rather than through a junior account management layer.',
    },
    {
      question: 'Do you offer B2B web design services?',
      answer: 'Yes. B2B web design services have fundamentally different conversion architecture than consumer sites - longer sales cycles mean more emphasis on credibility signals, content authority, and lead nurturing paths rather than immediate purchase decisions. Our B2B web design services are built around these mechanics: positioning pages that establish expertise, case study and ROI-focused content, demo request and form optimization, and CRM or marketing automation integration so every lead captured connects directly to your sales pipeline.',
    },
    {
      question: 'How affordable is your web design service compared to other agencies?',
      answer: 'Vareweb\'s web design services are priced to be genuinely accessible without compromising the things that actually determine whether a site performs. We don\'t offer an affordable web design service by building on templates and charging custom-site rates - we scope every project honestly against your actual requirements and price accordingly. Small business engagements start significantly below what a traditional agency charges for comparable quality. Every quote is itemized so you know exactly what you\'re paying for before committing to anything. If a project scope is outside your budget, we\'ll tell you directly rather than scaling down the work without telling you.',
    },
  ];

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.wd-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="bg-white dark:bg-[#0a0e1a]">

      {/* ─── Hero ─── */}
      <section className="relative pt-40 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]" />
        <div className="absolute top-1/4 left-1/6 w-[600px] h-[600px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.05] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/6 w-[500px] h-[500px] bg-vare-pink/[0.03] dark:bg-vare-pink/[0.04] rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left column */}
            <div>
              <div className="wd-fade mb-10">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple animate-pulse" />
                  <span className="text-black/60 dark:text-white/60">Web Design Services</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">Dallas, TX</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">2026</span>
                </span>
              </div>
              <h1 className="wd-fade text-[clamp(2rem,4vw,3.5rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Web Design Services That Look as Good as
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light"> They Convert</span>
              </h1>

              <p className="wd-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[540px]">
                100% custom, hand-coded website design services for businesses in Texas and across the USA - no templates, no theme builders, no compromises. Every site is designed around your brand and built to turn visitors into customers, from the first scroll to the final click.
              </p>
              <div className="wd-fade flex gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Start Your Project
                </Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                  View Our Work
                </Link>
              </div>
              {/* Stats row */}
              <div className="wd-fade flex items-end gap-12">
                <div>
                  <div className="text-[1.5rem] md:text-[2rem] sm:text-[1.5rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">250+</div>
                  <div className="text-black/60 dark:text-white/55 text-xs mt-1.5">Websites designed &amp; shipped</div>
                </div>
                <div>
                  <div className="text-[1.5rem] md:text-[2rem] sm:text-[1.5rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">98%</div>
                  <div className="text-black/60 dark:text-white/55 text-xs mt-1.5">Client satisfaction rate</div>
                </div>
                <div>
                  <div className="text-[1.5rem] md:text-[2rem] sm:text-[1.5rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">2–4wk</div>
                  <div className="text-black/60 dark:text-white/55 text-xs mt-1.5">Avg. project turnaround</div>
                </div>
              </div>
            </div>

            {/* Right column - Interactive device preview */}
            <div className="wd-fade flex flex-col items-center">
              {/* Device switcher tabs */}
              <div className="flex items-center gap-1 p-1 rounded-full bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] mb-6">
                {([
                  { key: 'desktop' as DeviceView, icon: Monitor, label: 'Desktop' },
                  { key: 'tablet' as DeviceView, icon: Layout, label: 'Tablet' },
                  { key: 'phone' as DeviceView, icon: Smartphone, label: 'Phone' },
                ]).map((d) => (
                  <button
                    key={d.key}
                    onClick={() => setDevice(d.key)}
                    className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all ${
                      device === d.key
                        ? 'bg-white dark:bg-white/10 text-vare-purple shadow-sm dark:shadow-none'
                        : 'text-black/60 dark:text-white/60 hover:text-black/60 dark:hover:text-white/60'
                    }`}
                  >
                    <d.icon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{d.label}</span>
                  </button>
                ))}
              </div>

              {/* Device frame wrapper */}
              <div className={`mx-auto transition-all duration-500 ease-in-out ${
                device === 'desktop' ? 'w-full max-w-[460px]' :
                device === 'tablet' ? 'w-[300px] sm:w-[340px]' :
                'w-[190px] sm:w-[210px]'
              }`}>
                <div className={`border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225]/80 backdrop-blur-sm overflow-hidden shadow-2xl dark:shadow-none transition-all duration-500 ${
                  device === 'phone' ? 'rounded-[2rem] ring-4 ring-gray-200 dark:ring-white/[0.06]' :
                  device === 'tablet' ? 'rounded-[1.25rem]' : 'rounded-2xl'
                }`}>

                  {/* ── Phone: Status bar ── */}
                  {device === 'phone' && (
                    <div className="flex items-center justify-between px-5 pt-2.5 pb-1">
                      <span className="text-[8px] font-semibold text-black/60 dark:text-white/55">9:41</span>
                      <div className="absolute left-1/2 -translate-x-1/2 w-20 h-[18px] bg-black dark:bg-white/10 rounded-full" />
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-2 rounded-sm border border-black/20 dark:border-white/20"><div className="w-1.5 h-full bg-black/30 dark:bg-white/30 rounded-sm" /></div>
                      </div>
                    </div>
                  )}

                  {/* ── Desktop/Tablet: Browser bar ── */}
                  {device !== 'phone' && (
                    <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                      </div>
                      <div className="flex-1 flex items-center gap-2 mx-2">
                        <div className="flex-1 flex items-center gap-1.5 px-3 py-1 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/[0.06] rounded-md">
                          <Search className="w-2.5 h-2.5 text-black/20 dark:text-white/20" />
                          <span className="text-[9px] text-black/35 dark:text-white/25 font-mono">yourbrand.com</span>
                          <Shield className="w-2.5 h-2.5 text-emerald-500/60 ml-auto" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ── Page content ── */}
                  <div className={`transition-all duration-500 ${
                    device === 'phone' ? 'p-2.5 space-y-2' :
                    device === 'tablet' ? 'p-3.5 space-y-3' : 'p-5 space-y-4'
                  }`}>

                    {/* Navigation bar */}
                    <div className={`flex items-center justify-between ${device === 'phone' ? 'mb-1' : 'mb-1'}`}>
                      <div className={`rounded bg-vare-purple/20 ${device === 'phone' ? 'w-4 h-4' : 'w-5 h-5'}`} />
                      {device === 'phone' ? (
                        <div className="flex flex-col gap-[2px]">
                          <div className="w-3.5 h-[1.5px] bg-black/20 dark:bg-white/25 rounded" />
                          <div className="w-2.5 h-[1.5px] bg-black/20 dark:bg-white/25 rounded" />
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          {(device === 'tablet' ? [1,2,3] : [1,2,3,4,5]).map(n => (
                            <div key={n} className="h-1.5 w-6 bg-black/8 dark:bg-white/10 rounded" />
                          ))}
                          <div className="h-4 px-2 rounded-full bg-vare-purple/80 flex items-center">
                            <span className="text-[6px] text-white font-bold">CTA</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Hero banner */}
                    <div className={`rounded-xl bg-gradient-to-br from-vare-purple/10 via-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/20 dark:via-vare-purple/10 dark:to-vare-pink/10 border border-gray-200 dark:border-white/[0.06] relative overflow-hidden ${
                      device === 'phone' ? 'p-3' : device === 'tablet' ? 'p-4' : 'p-5'
                    }`}>
                      {device !== 'phone' ? (
                        <>
                          <div className="font-black text-black/80 dark:text-white/80 mb-1" style={{fontSize: device === 'tablet' ? '10px' : '12px'}}>Your Brand</div>
                          <div className="text-black/40 dark:text-white/35 mb-3" style={{fontSize: device === 'tablet' ? '7px' : '8px'}}>Headline that converts.</div>
                        </>
                      ) : (
                        <>
                          <div className={`bg-black/12 dark:bg-white/20 rounded mb-1.5 h-2 w-3/4`} />
                          <div className={`bg-black/6 dark:bg-white/10 rounded mb-3 h-1.5 w-2/3`} />
                        </>
                      )}
                      <div className="flex items-center gap-2">
                        <div className={`rounded-full bg-gradient-to-r from-vare-purple to-vare-purple-light text-white font-bold ${
                          device === 'phone' ? 'px-2.5 py-1 text-[7px]' : 'px-3.5 py-1.5 text-[8px]'
                        }`}>Get Started</div>
                        <div className={`rounded-full border border-black/10 dark:border-white/10 text-black/30 dark:text-white/30 font-bold ${
                          device === 'phone' ? 'px-2.5 py-1 text-[7px]' : 'px-3.5 py-1.5 text-[8px]'
                        }`}>Learn More</div>
                      </div>
                      {device !== 'phone' && (
                        <div className="absolute top-2 right-2 w-16 h-12 rounded-lg bg-gradient-to-br from-vare-purple/8 to-vare-pink/5 dark:from-vare-purple/15 dark:to-vare-pink/10 border border-gray-200/50 dark:border-white/[0.04]" />
                      )}
                    </div>

                    {/* Stats row */}
                    <div className={`grid gap-1.5 ${device === 'phone' ? 'grid-cols-2' : device === 'tablet' ? 'grid-cols-3' : 'grid-cols-4'}`}>
                      {(device === 'phone' ? [['250+','SITES'],['98%','SATIS']] : device === 'tablet' ? [['250+','SITES'],['98%','SATIS'],['4.9★','RATING']] : [['250+','SITES'],['98%','SATIS'],['<2s','SPEED'],['4.9★','RATING']]).map(([v, l], i) => (
                        <div key={i} className="rounded-lg bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] p-2 text-center">
                          <div className={`font-black text-vare-purple ${device === 'phone' ? 'text-[9px]' : 'text-[10px]'}`}>{v}</div>
                          <div className={`text-black/25 dark:text-white/20 mt-0.5 ${device === 'phone' ? 'text-[7px]' : 'text-[8px]'}`}>{l}</div>
                        </div>
                      ))}
                    </div>

                    {/* Feature cards */}
                    <div className={`grid gap-2 ${
                      device === 'phone' ? 'grid-cols-1' :
                      device === 'tablet' ? 'grid-cols-2' : 'grid-cols-3'
                    }`}>
                      {(device === 'phone' ? ['Design','Dev'] : device === 'tablet' ? ['Design','Dev','SEO'] : ['Design','Dev','SEO']).map((label, n) => (
                        <div key={n} className={`rounded-lg bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] ${
                          device === 'phone' ? 'p-2 flex items-center gap-2' : 'p-2.5'
                        }`}>
                          {device === 'phone' ? (
                            <>
                              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-vare-purple/15 to-vare-purple/10 flex items-center justify-center flex-shrink-0">
                                <div className="w-3 h-3 rounded-sm bg-vare-purple/30" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-[8px] font-bold text-black/65 dark:text-white/55">{label}</div>
                                <div className="h-1 bg-black/5 dark:bg-white/8 rounded w-full mt-1" />
                              </div>
                            </>
                          ) : (
                            <>
                              <div className={`bg-gradient-to-br from-vare-purple/10 to-vare-purple/5 dark:from-vare-purple/15 dark:to-vare-purple/10 rounded-md mb-2 flex items-center justify-center ${device === 'tablet' ? 'h-8' : 'h-10'}`}>
                                <div className={`rounded bg-vare-purple/25 ${device === 'tablet' ? 'w-4 h-4' : 'w-5 h-5'}`} />
                              </div>
                              <div className="text-[8px] font-bold text-black/65 dark:text-white/55 mb-1">{label}</div>
                              <div className="h-1 bg-black/8 dark:bg-white/10 rounded w-full mb-0.5" />
                              <div className="h-1 bg-black/4 dark:bg-white/6 rounded w-3/4" />
                            </>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Testimonial bar */}
                    {device !== 'phone' && (
                      <div className="rounded-lg bg-gradient-to-r from-vare-purple/5 to-vare-purple/3 dark:from-vare-purple/10 dark:to-vare-purple/5 border border-gray-200 dark:border-white/[0.06] p-3 flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-full bg-vare-purple/20 flex-shrink-0 flex items-center justify-center">
                          <Star className="w-3 h-3 text-vare-purple/60" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="h-1.5 bg-black/8 dark:bg-white/12 rounded w-full mb-1" />
                          <div className="h-1 bg-black/4 dark:bg-white/6 rounded w-2/3" />
                        </div>
                        <div className="flex gap-0.5">
                          {[1,2,3,4,5].map(s => <div key={s} className="w-1.5 h-1.5 rounded-full bg-amber-400/70" />)}
                        </div>
                      </div>
                    )}

                    {/* Footer bar */}
                    <div className={`border-t border-gray-200 dark:border-white/[0.06] pt-2 flex items-center ${device === 'phone' ? 'justify-around' : 'justify-between'}`}>
                      {device === 'phone' ? (
                        <>
                          {[Palette, Search, Star, Smartphone].map((Icon, n) => (
                            <div key={n} className={`w-6 h-6 rounded-lg flex items-center justify-center ${n === 0 ? 'bg-vare-purple/15' : 'bg-transparent'}`}>
                              <Icon className={`w-3 h-3 ${n === 0 ? 'text-vare-purple/70' : 'text-black/15 dark:text-white/15'}`} />
                            </div>
                          ))}
                        </>
                      ) : (
                        <>
                          <div className="h-1.5 w-10 bg-black/6 dark:bg-white/8 rounded" />
                          <span className="text-[8px] text-black/20 dark:text-white/20 font-mono">
                            {device === 'desktop' ? 'Desktop – 1440px – Design / Dev / SEO' : 'Tablet – 768px – Design / Dev / SEO'}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Phone home indicator */}
                  {device === 'phone' && (
                    <div className="flex justify-center pb-2 pt-1">
                      <div className="w-24 h-1 rounded-full bg-black/15 dark:bg-white/15" />
                    </div>
                  )}
                </div>
              </div>

              {/* Resolution label */}
              <p className="text-black/30 dark:text-white/25 text-[10px] mt-4 uppercase tracking-widest font-bold">
                {device === 'desktop' ? 'Desktop · 1440px' : device === 'tablet' ? 'Tablet · 768px' : 'Mobile · 390px'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Tracking Bar ─── */}
      <section className="py-5 border-y border-gray-200 dark:border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <span className="text-black/75 dark:text-white/75 text-xs font-bold uppercase tracking-[0.15em] whitespace-nowrap">Built With</span>
            <div className="flex sm:flex items-center gap-1 md:gap-8">
              {['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Figma'].map((name, i) => (
                <span key={i} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-[0.15em] whitespace-nowrap">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Why Custom Design ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 wd-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Our Philosophy</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-8">
                Why Custom Web Design Services Beat{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Templates Every Time</span>
              </h2>
              <div className="space-y-6 text-base leading-[1.85]">
                <p className="text-black/70 dark:text-white/65">Templates promise speed but deliver compromise. Every template site shares its layout with thousands of others, forcing your brand into a box designed for no one in particular. Custom web design services start from your goals, your audience, and your competitive position - not a theme picker with a color palette swap. The gap between a templated site and a genuinely custom one isn&apos;t aesthetic. It&apos;s structural: different information hierarchy, different conversion paths, different load performance, and a fundamentally different relationship between your brand and the person reading it.</p>
                <p className="text-black/60 dark:text-white/60">As a web design company that hand-codes every project from scratch, we produce sites that load faster because there&apos;s no bloat from a framework built for every use case imaginable. They convert better because every element earns its place against a specific goal. And they scale with you because the architecture was designed for your specific growth trajectory - not retrofitted around the limitations of a theme you didn&apos;t choose. That&apos;s the difference our web design services texas clients notice the first time they see their Lighthouse score.</p>
              </div>
            </div>
            <div className="lg:col-span-5 wd-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06]">
                  <div className="px-6 py-4"><span className="text-black/70 dark:text-white/70 text-xs font-black uppercase tracking-[0.15em]">Template Sites</span></div>
                  <div className="px-6 py-4"><span className="text-vare-purple text-xs font-black uppercase tracking-[0.15em]">Custom by Vareweb</span></div>
                </div>
                {[
                  ['Shared layouts used by thousands of sites', 'One-of-a-kind design built from a blank canvas'],
                  ['Bloated code from every feature nobody asked for', 'Lean, optimized code under 2s page load'],
                  ['Generic user flows designed for nobody in particular', 'Conversion-engineered journeys for your specific buyer'],
                  ['Limited brand expression within someone else\'s system', 'Full creative freedom and complete brand alignment'],
                  ['Plugin-dependent features that break on update day', 'Purpose-built features with no unnecessary dependencies'],
                ].map(([old, custom], i) => (
                  <div key={i} className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06] border-t border-gray-200 dark:border-white/[0.06]">
                    <div className="px-6 py-4"><span className="text-black/55 dark:text-white/50 text-sm leading-snug">{old}</span></div>
                    <div className="px-6 py-4"><span className="text-black/60 dark:text-white/60 text-sm leading-snug">{custom}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Design Specialties ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-pink" />
              <span className="text-vare-pink">Design Specialties</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              The Right Build{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">for How You Sell</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base leading-relaxed">
              Different business models need different website foundations. A B2B web design services project needs lead-generation architecture and trust-building content paths. A small business site needs fast, clean conversion without enterprise overhead. An eCommerce build needs checkout UX engineered around the moment a buyer hesitates. We match the platform and architecture to what your business actually requires.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                tag: 'CUSTOM DESIGN',
                title: 'Custom Web Design',
                desc: 'A 100% bespoke website designed from a blank canvas around your brand - never a recycled template, never a premium theme with your logo swapped in. Custom web design services at this level mean your information hierarchy, visual language, and conversion paths are all decisions made specifically for your audience, not borrowed from another industry entirely.',
                bullets: ['Brand-led visual direction from first wireframe', 'Unlimited design revisions', 'Custom illustrations and iconography', 'Unique, ownable layouts'],
                stat: '100%',
                statLabel: 'custom-coded, zero templates',
              },
              {
                tag: 'MOBILE-FIRST',
                title: 'Responsive Web Design',
                desc: 'Pixel-perfect across every screen size, from a 6-inch phone to a 32-inch monitor - because over 60% of your traffic is arriving on mobile and Google\'s Core Web Vitals assessment uses mobile performance as the primary signal. Affordable web design service options for small business clients are always mobile-first by default, never treated as a responsive "add-on" to a desktop design.',
                bullets: ['Fluid grid and flexible layouts', 'Touch-optimized interactions', 'Breakpoint-specific design review', 'Consistent branding at every screen size'],
                stat: '60%+',
                statLabel: 'avg. traffic share from mobile',
              },
              {
                tag: 'ECOMMERCE',
                title: 'eCommerce-Ready Builds',
                desc: 'Storefronts designed to sell, with checkout flows engineered to reduce the abandonment that happens when friction appears at the wrong moment. Whether you need enterprise web design services for a multi-catalog Shopify Plus build or a focused DTC storefront, the conversion architecture is the same: remove every obstacle between the product and the purchase decision.',
                bullets: ['Shopify and WooCommerce builds', 'Conversion-optimized checkout UX', 'Product page and merchandising design', 'Payment and inventory integration'],
                stat: '+58%',
                statLabel: 'avg. checkout conversion lift',
              },
              {
                tag: 'CMS',
                title: 'CMS and Easy Editing',
                desc: 'A back-end built for your marketing team, not just your developer - because a website that requires a developer to change a headline is a website with an ongoing overhead cost every time the market shifts. Whether you need website design services for an internal content team or a solo operator who needs to update their own site, the editing experience is designed with the same intention as the front end.',
                bullets: ['Intuitive content editor setup', 'No-code page and blog updates', 'Role-based access controls', 'Training and documentation included'],
                stat: 'Zero',
                statLabel: 'code required to update content',
              },
            ].map((item, i) => (
              <div key={i} className="wd-fade group flex flex-col p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
                <div className="text-[10px] text-vare-pink uppercase tracking-[0.15em] font-bold mb-2">{item.tag}</div>
                <h3 className="text-black dark:text-white font-bold text-base mb-3">{item.title}</h3>
                <p className="text-black/65 dark:text-white/60 text-base leading-[1.7] mb-5">{item.desc}</p>
                <ul className="space-y-2 mb-auto">
                  {item.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-black/60 dark:text-white/60 text-[13px]">
                      <span className="text-vare-pink/60 mt-px">→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                  <span className="text-vare-purple text-lg font-black">{item.stat}</span>
                  <span className="text-black/55 dark:text-white/50 text-xs ml-1.5">{item.statLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── What You Get ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">What&apos;s Included</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              End-to-End Website Design Services,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">No Gaps</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base leading-relaxed">
              Every engagement covers strategy, design, development, and launch - a complete pipeline from first conversation to live site. Nothing handed off to a separate team, nothing outsourced, nothing missing from the scope that shows up as a change order later.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <div key={i} className="wd-fade group p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#1a1f35] border border-gray-200 dark:border-white/[0.08] flex items-center justify-center mb-5 group-hover:bg-vare-purple group-hover:border-vare-purple transition-colors">
                  <f.icon className="w-5 h-5 text-vare-purple group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2.5">{f.title}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Selected Work ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-pink" />
              <span className="text-vare-pink">Selected Work</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              Designed, Built,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">and Shipped</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base leading-relaxed">
              A sample of recent web design engagements across eCommerce, SaaS, and service-based brands. Every number is post-launch, measured against the verified baseline before the new site went live.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {[
              {
                tag: 'ECOMMERCE · REDESIGN',
                name: 'GlobalTech Retail',
                stats: [{ value: '+150%', label: 'Revenue' }, { value: '-60%', label: 'Bounce Rate' }],
                quote: 'The new site finally looks and performs like the brand we actually are.',
                author: 'GlobalTech Retail Inc.',
              },
              {
                tag: 'SAAS · DASHBOARD',
                name: 'InsightFlow Analytics',
                stats: [{ value: '+90%', label: 'Trial Signups' }, { value: '4.8/5', label: 'Usability Rating' }],
                quote: 'Our product finally has a front end that matches how powerful it actually is.',
                author: 'InsightFlow Analytics',
              },
              {
                tag: 'HOSPITALITY · BRAND SITE',
                name: 'Epicurean Group',
                stats: [{ value: '+120%', label: 'Online Reservations' }, { value: '-45%', label: 'Page Load Time' }],
                quote: 'Reservations through the site doubled within the first quarter post-launch.',
                author: 'Epicurean Group',
              },
            ].map((cs, i) => (
              <div key={i} className="wd-fade flex flex-col p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                <div className="rounded-xl bg-gray-100 dark:bg-[#0d1225] border border-gray-200 dark:border-white/[0.06] p-4 mb-6 overflow-hidden">
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className="w-2 h-2 rounded-full bg-black/10 dark:bg-white/15" />
                    <div className="w-2 h-2 rounded-full bg-black/10 dark:bg-white/15" />
                    <div className="w-2 h-2 rounded-full bg-black/10 dark:bg-white/15" />
                  </div>
                  <div className="h-2.5 bg-black/10 dark:bg-white/15 rounded w-2/3 mb-2" />
                  <div className="h-2 bg-black/5 dark:bg-white/8 rounded w-full mb-1.5" />
                  <div className="h-2 bg-black/5 dark:bg-white/8 rounded w-5/6" />
                </div>
                <div className="text-[10px] text-vare-pink uppercase tracking-[0.15em] font-bold mb-2">{cs.tag}</div>
                <h3 className="text-black dark:text-white font-bold text-xl mb-6">{cs.name}</h3>
                <div className="flex items-end gap-6 mb-6">
                  {cs.stats.map((s, j) => (
                    <div key={j}>
                      <div className="text-2xl font-black text-vare-purple leading-none">{s.value}</div>
                      <div className="text-black/25 dark:text-white/25 text-[10px] mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-auto pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                  <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.7] italic mb-2">&ldquo;{cs.quote}&rdquo;</p>
                  <p className="text-black/55 dark:text-white/50 text-xs">- {cs.author}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="wd-fade text-center">
            <Link href="/portfolio" className="inline-flex items-center px-8 py-3.5 rounded-full border border-gray-200 dark:border-white/[0.1] text-black/80 dark:text-white/80 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all">
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Built To Be Found ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 wd-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-pink" />
                <span className="text-vare-pink">Built To Be Found</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-6">
                Beautiful Design{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Search Engines Can Actually Read</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 text-base leading-[1.8] mb-10 max-w-[540px]">
                A stunning website that Google can&apos;t crawl is invisible the moment it launches. SEO is built into our web design process itself - not a service you add on after the fact - because the structural decisions that make a site rankable are the same ones made during design and development, not after.
              </p>
              <ul className="space-y-4">
                {[
                  'Semantic HTML5 and clean URL structures that Google can parse without guessing',
                  'Core Web Vitals optimized at build time - LCP, CLS, and INP addressed in the code, not patched after a score report',
                  'Image compression and lazy-loading by default, so page weight doesn\'t balloon as the site grows',
                  'Schema markup for rich search results, implemented during development rather than added retroactively',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-black/60 dark:text-white/60 text-sm">
                    <CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 wd-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { label: 'Core Web Vitals', value: 'All green', color: 'text-emerald-400' },
                    { label: 'Mobile usability', value: 'Passed', color: 'text-emerald-400' },
                    { label: 'Avg. page load time', value: '<1.2s', color: 'text-vare-purple' },
                    { label: 'Lighthouse performance score', value: '96 / 100', color: 'text-emerald-400' },
                    { label: 'Indexable on launch day', value: 'Yes', color: 'text-emerald-400', dot: true },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm">{row.label}</span>
                      <span className={`${row.color} text-sm font-bold flex items-center gap-1.5`}>
                        {row.value}
                        {row.dot && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Our Process ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15]">
              From Concept to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Launch</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {process.map((step, i) => (
              <div key={i} className="wd-fade p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.12em] mb-5">
                  {step.num} / {step.title.split(' ')[0].toUpperCase()}
                </div>
                <h3 className="text-black dark:text-white font-bold text-base mb-3 leading-snug">{step.title}</h3>
                <p className="text-black/65 dark:text-white/60 text-base leading-[1.7]">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="wd-fade border-t border-gray-200 dark:border-white/[0.06] pt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '250+', label: 'Websites Delivered' },
                { value: '98%', label: 'Client Satisfaction' },
                { value: '<2s', label: 'Avg. Load Time' },
                { value: '2–4wk', label: 'Delivery Timeline' },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.value}</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Technologies ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-fade text-center mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Tech Stack</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              Built With{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Modern Tools</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto text-base leading-relaxed">
              The tools we use aren&apos;t chosen for trends - they&apos;re chosen because they produce the fastest, most maintainable, and most scalable websites in their category. Every technology on this list is in production on sites we&apos;ve shipped.
            </p>
          </div>
          <div className="wd-fade flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {technologies.map((tech, i) => (
              <span key={i} className="px-5 py-2.5 rounded-full bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] text-black/70 dark:text-white/65 text-xs font-bold uppercase tracking-wider hover:border-vare-purple/30 dark:hover:border-vare-purple/20 hover:text-vare-purple transition-all cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Latest Web Design Insights (Blog) ─── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-fade flex items-center justify-between mb-12">
            <div>
              <span className="text-vare-pink text-[10px] font-bold uppercase tracking-widest mb-4 block">• From Our Blog</span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-tight">
                Web Design <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-pink to-vare-purple-light">Insights</span>
              </h2>
            </div>
            <Link href="/blog" className="hidden sm:inline-flex items-center gap-2 text-vare-pink text-sm font-bold hover:text-vare-pink transition-colors">
              View All Articles <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {blogPosts.map((post, i) => (
              <Link key={i} href="/blog" className="wd-fade group p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-pink/20 transition-all">
                <div className="w-full h-40 rounded-xl bg-gradient-to-br from-vare-pink/10 to-vare-purple-light/5 border border-gray-100 dark:border-white/[0.04] mb-5 flex items-center justify-center">
                  <FileText className="w-8 h-8 text-vare-pink/30" />
                </div>
                <span className="text-vare-pink/60 text-[9px] font-bold uppercase tracking-widest">{post.category}</span>
                <h3 className="text-black dark:text-white font-bold mt-2 leading-snug group-hover:text-vare-pink transition-colors">{post.title}</h3>
                <p className="text-black/40 dark:text-white/35 text-xs mt-3">Read article →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-fade text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Questions &amp; Answers</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-tight">
              Web Design{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 mt-4 text-base">Everything you need to know before starting a web design project with us.</p>
          </div>
          <div className="space-y-0 divide-y divide-gray-200 dark:divide-white/[0.06]">
            {faqs.map((faq, i) => (
              <div key={i} className="wd-fade py-2">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                >
                  <h3 className={`font-bold text-base transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black/80 dark:text-white/80 group-hover:text-vare-purple'}`}>{faq.question}</h3>
                  <span className={`text-vare-purple text-xl leading-none flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-[32rem] opacity-100 pb-5' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black/60 dark:text-white/60 text-base leading-[1.8] max-w-2xl">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="wd-fade p-12 md:p-20 rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#0d1225] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden shadow-sm dark:shadow-none">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-vare-purple/5 rounded-full blur-[120px]" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-black text-black dark:text-white mb-6 leading-tight">
                Ready to Build Something That Actually{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Works for Your Business?</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 leading-relaxed">
                Tell us about your project and we&apos;ll show you exactly what a custom-designed, conversion-focused website can do for a brand at your stage - whether you&apos;re a Texas small business, a B2B firm, or an enterprise organization ready to replace a site that&apos;s embarrassing to send people to.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-purple-light text-white font-bold text-sm rounded-xl hover:shadow-[0_10px_40px_rgba(139,92,246,0.3)] transition-all hover:-translate-y-0.5">
                  Start Your Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
