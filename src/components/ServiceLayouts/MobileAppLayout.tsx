'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, Smartphone, BarChart3, Star, Shield, Database, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceBlogSection from '../ServiceBlogSection';
import ServiceCaseStudiesSection from '../ServiceCaseStudiesSection';

gsap.registerPlugin(ScrollTrigger);

/* ─── Static data ──────────────────────────────────────────────── */

const PAIN_POINTS = [
  {
    num: 'Pain Point 01',
    title: 'Building Before Validating the Core Flow',
    desc: 'Development starts before the main user journey is clearly defined, so weeks of work get thrown out when the flow turns out to be wrong for how users actually think about the problem.',
    fixBold: 'Define and wireframe the critical path first',
    fixRest: ' - the one flow that makes or breaks the app - before a single line of code is written.',
  },
  {
    num: 'Pain Point 02',
    title: 'Choosing Native vs. Cross-Platform for the Wrong Reasons',
    desc: "Teams default to native for prestige or cross-platform to cut costs, neither of which is the right criterion. The platform choice should follow the product, not the other way around.",
    fixBold: "Match the technology to the product's actual requirements",
    fixRest: ' - device hardware use, audience split, timeline, and long-term maintenance cost all matter more than budget alone.',
  },
  {
    num: 'Pain Point 03',
    title: "A Mobile App That's Really Just a Resized Website",
    desc: 'The app technically works on iOS and Android, but it uses web UI patterns - no swipe navigation, no system-native components, no expected mobile interactions - and users immediately recognize the difference.',
    fixBold: "Design specifically for each platform's conventions",
    fixRest: ' - iOS and Android have different navigation patterns, gesture norms, and interaction expectations that the app needs to follow to feel right.',
  },
  {
    num: 'Pain Point 04',
    title: 'App Store Rejection After Months of Development',
    desc: 'The app is submitted to App Store Review after launch is already announced, then rejected for a guideline violation that could have been caught at the start of the project.',
    fixBold: 'Review App Store guidelines at the discovery stage',
    fixRest: ', not submission - common rejections around in-app purchases, data collection, and privacy labels are all avoidable with early planning.',
  },
  {
    num: 'Pain Point 05',
    title: 'No Backend Architecture, Just Glued-Together APIs',
    desc: "The app connects to a payment processor here, an auth layer there, a database somewhere else - with no coherent backend design, so every new feature requires rebuilding what's already there.",
    fixBold: 'Design the backend architecture before the frontend',
    fixRest: ' - auth, data, push notifications, payments, and API contracts scoped upfront so the app can grow without structural rebuilds.',
  },
  {
    num: 'Pain Point 06',
    title: 'Launched Once, Never Updated, Now Broken',
    desc: 'iOS and Android release major OS updates every year. An app with no ongoing maintenance plan degrades predictably - crashes on new OS versions, falls out of App Store compliance, and gets pulled.',
    fixBold: 'Plan for post-launch maintenance from the start',
    fixRest: ' - OS compatibility updates, performance monitoring, and dependency patches are a recurring cost that belongs in the project budget, not as a surprise later.',
  },
];

const COMPARE_ROWS = [
  ['Build starts before flows are validated', 'User flows validated before dev begins'],
  ['Platform chosen on cost, not product fit', 'Platform matched to product requirements'],
  ['Backend assembled feature by feature', 'Backend architecture scoped upfront'],
  ['App Store submission as the finish line', 'Launch planned as the product\'s start'],
  ['No post-launch maintenance plan', 'Ongoing support & OS update coverage'],
];

const PLATFORM_CARDS = [
  {
    type: 'Cross-Platform',
    name: 'React Native',
    rows: [
      { k: 'Best for', v: 'Consumer apps, MVPs', hi: true },
      { k: 'Codebase', v: 'One shared codebase', hi: true },
      { k: 'Performance', v: 'Near-native UI', hi: true },
      { k: 'Dev speed', v: 'Fastest to market', hi: true },
      { k: 'Hardware access', v: 'Good via bridges', hi: true },
      { k: 'Maintenance cost', v: 'One codebase to maintain', hi: true },
    ],
  },
  {
    type: 'Cross-Platform',
    name: 'Flutter',
    rows: [
      { k: 'Best for', v: 'Custom UI, brand-led apps', hi: true },
      { k: 'Codebase', v: 'One shared codebase', hi: true },
      { k: 'Performance', v: 'Consistent 60/120fps', hi: true },
      { k: 'Dev speed', v: 'Fast, hot reload', hi: true },
      { k: 'Hardware access', v: 'Good, growing ecosystem', hi: true },
      { k: 'Maintenance cost', v: 'One codebase to maintain', hi: true },
    ],
  },
  {
    type: 'Native iOS / Android',
    name: 'Swift & Kotlin',
    rows: [
      { k: 'Best for', v: 'Platform-specific, AR/hardware', hi: true },
      { k: 'Codebase', v: 'Separate per platform', hi: false },
      { k: 'Performance', v: 'Maximum possible', hi: true },
      { k: 'Dev speed', v: 'Slowest, two builds', hi: false },
      { k: 'Hardware access', v: 'Full, unrestricted', hi: true },
      { k: 'Maintenance cost', v: 'Two codebases to maintain', hi: false },
    ],
  },
];

const INCLUDED_ITEMS = [
  { tag: 'UX', title: 'Product Strategy & UX Design', desc: 'User flow mapping, wireframes, and high-fidelity prototypes designed for iOS and Android conventions before development begins - not iterated mid-build.' },
  { tag: 'DEV', title: 'iOS & Android Development', desc: 'React Native, Flutter, Swift, or Kotlin - the right technology for your product\'s specific performance, platform, and timeline requirements.' },
  { tag: 'API', title: 'Backend & API Integration', desc: 'Firebase, Node.js, REST and GraphQL APIs, third-party service integrations (payments, auth, notifications) - architected upfront, not assembled on the fly.' },
  { tag: 'QA', title: 'QA, Testing & Performance', desc: 'Device-specific testing across real iOS and Android hardware, performance profiling, crash reporting setup, and accessibility audit before submission.' },
  { tag: 'ASO', title: 'App Store Submission & ASO', desc: 'App Store and Google Play submission managed end-to-end - metadata, screenshots, privacy labels, review guideline compliance, and App Store Optimization for discoverability.' },
  { tag: 'OPS', title: 'Post-Launch Support & Updates', desc: "OS compatibility monitoring, performance dashboards, crash reporting, and scheduled maintenance releases - because an app that isn't maintained degrades on a predictable timeline." },
];

const SERVICE_TYPES = [
  {
    type: 'New Build',
    title: 'App From Scratch',
    desc: 'A new mobile product, built right - strategy, UX, development, and launch handled end-to-end.',
    features: ['Product strategy & flow validation', 'UX wireframes & UI design', 'Cross-platform or native build', 'App Store & Play Store launch'],
    timeline: '8–14 wks typical timeline',
  },
  {
    type: 'MVP Launch',
    title: 'Fast MVP Build',
    desc: 'Validated core functionality to market fast - the right scope to test your product idea without over-building.',
    features: ['Core user journey only, nothing extra', 'Cross-platform for speed', 'Backend with clear expansion path', 'Analytics & user feedback wired in'],
    timeline: '4–8 wks typical timeline',
  },
  {
    type: 'App Rescue',
    title: 'Existing App Overhaul',
    desc: "An app that launched but isn't performing - poor retention, crash rate, or a codebase too fragile to extend.",
    features: ['Full technical & UX audit first', 'Prioritized issue resolution', 'Refactor or rebuild recommendation', 'Performance & stability improvements'],
    timeline: 'Audit in 5 days before scope is set',
  },
  {
    type: 'Ongoing Dev',
    title: 'Continuous Development',
    desc: 'Sprint-based feature development and maintenance for live apps that need a dedicated development partner.',
    features: ['Weekly or biweekly sprint cadence', 'OS update & security maintenance', 'A/B test implementation', 'Analytics-driven iteration'],
    timeline: 'Monthly retainer engagement',
  },
];

const PROCESS_STEPS = [
  { num: '01', phase: 'Strategy', title: 'Product & Flow Definition', desc: 'Core user journeys mapped, platform recommendation made, backend architecture scoped - before wireframes are started.' },
  { num: '02', phase: 'Design', title: 'UX & UI Design', desc: 'Platform-specific wireframes, high-fidelity mockups, and interactive prototype reviewed and signed off before development starts.' },
  { num: '03', phase: 'Build', title: 'Development & Integration', desc: 'Frontend and backend built in parallel sprints with weekly demo checkpoints - no big reveals, no surprises.' },
  { num: '04', phase: 'QA', title: 'Testing & Pre-Launch', desc: 'Real device testing, performance profiling, App Store compliance review, and submission prep - not rushed at the end.' },
  { num: '05', phase: 'Launch', title: 'Launch & Post-Release', desc: 'Managed App Store and Google Play submission, launch monitoring, and the first round of post-release iterations based on real user data.' },
];

const TECH_ROWS = [
  { k: 'UI Framework', v: 'React Native / Flutter' },
  { k: 'iOS language', v: 'Swift' },
  { k: 'Android language', v: 'Kotlin' },
  { k: 'Backend', v: 'Node.js / Firebase / Supabase' },
  { k: 'Auth', v: 'Firebase Auth / Auth0' },
  { k: 'Payments', v: 'Stripe / RevenueCat' },
  { k: 'Crash reporting', v: 'Sentry / Firebase Crashlytics' },
  { k: 'Source code', v: '100% owned by client', dim: true },
];

const FAQ_ITEMS = [
  { q: 'How much does mobile app development cost?', a: 'Custom mobile app development typically ranges from $15,000 to $100,000+, depending on scope, platform, and complexity. A cross-platform MVP with core functionality runs $15,000–$35,000. A full-featured consumer app with a custom backend, third-party integrations, and both iOS and Android coverage typically runs $40,000–$80,000. Native-only builds for both platforms cost more due to maintaining two separate codebases. We provide a detailed estimate after a discovery call - not a range off a pricing page.' },
  { q: 'How long does it take to build a mobile app?', a: "A focused MVP typically takes 4–8 weeks. A full-featured cross-platform app takes 8–12 weeks. Complex apps with extensive backend systems, third-party integrations, or native iOS and Android builds run 12–16 weeks. Timeline is almost always determined by scope, not development speed - the projects that take longest are usually the ones where scope wasn't defined at the start." },
  { q: 'Should I build native iOS and Android apps, or go cross-platform with React Native or Flutter?', a: "For most business apps, React Native or Flutter is the right choice. You get near-native performance, a single codebase to maintain, and significantly faster delivery. Native Swift and Kotlin development makes sense when your app needs deep hardware access (AR, complex camera processing, hardware Bluetooth), platform-specific features that cross-platform bridges don't cover well, or extreme performance requirements like high-frequency game rendering. We recommend based on your product's specific needs, not a template answer." },
  { q: 'Do I own the source code after the project?', a: "Yes. Full source code ownership transfers to you at project close. No licensing, no ongoing fees, no dependency on us to keep it running. You can take the code, hand it to an in-house team, or bring in another developer - we won't hold it over the relationship." },
  { q: 'Can you build an app if I only have an idea and no technical spec?', a: "Yes - that's a normal starting point, not a problem. The discovery and strategy phase of the engagement is specifically designed to go from a product idea to a defined technical scope before development begins. We'll map the core user flows, identify the backend requirements, recommend the right platform, and produce wireframes you can review and iterate on before a line of code is written." },
  { q: 'Will the app be optimized for App Store and Google Play discovery?', a: "App Store Optimization (ASO) is included as part of our App Store submission process - keyword-optimized title and description, properly formatted screenshots and preview videos, and category selection. ASO is to the App Store what SEO is to Google: an ongoing discipline with compounding results over time, so we'll set you up well at launch and can run ongoing ASO work on a retainer basis." },
  { q: 'What happens after the app is launched?', a: "iOS and Android release OS updates annually that can break apps that aren't maintained. We offer post-launch retainer engagements for ongoing OS compatibility updates, crash monitoring, security patches, and feature development sprints. If you have an in-house team, we'll hand over full documentation so they can take it over - without a dependency on us to keep the lights on." },
];

/* ─── Finder logic ─────────────────────────────────────────────── */
function getRecommendation(perf: string, aud: string, speed: string) {
  if (perf === 'extreme') {
    return {
      rec: 'Swift & Kotlin (Native)',
      why: "Your app requires deep hardware access or extreme rendering performance that cross-platform bridges can't reliably deliver. Native development gives you full, unrestricted access to platform APIs and the maximum performance ceiling.",
      tags: ['AR / Camera', 'Hardware Bluetooth', 'Game-level rendering', 'Platform-specific APIs'],
    };
  }
  if (perf === 'smooth' && aud !== 'both') {
    return {
      rec: 'Flutter',
      why: "Flutter's own rendering engine gives you consistent 60/120fps performance with pixel-perfect custom UI. Since your audience leans toward one platform, Flutter's single codebase still ships to both without sacrificing the smooth animations you need.",
      tags: ['Custom UI', '60/120fps', 'Hot reload', 'Consistent cross-platform'],
    };
  }
  if (perf === 'smooth' && aud === 'both') {
    return {
      rec: 'Flutter',
      why: 'When you need custom, brand-driven UI with smooth animations and full cross-platform coverage, Flutter is the strongest choice. Its own rendering pipeline produces consistent results on iOS and Android from a single codebase.',
      tags: ['Cross-platform', 'Custom animations', 'Brand-led UI', 'Single codebase'],
    };
  }
  if (speed === 'fast') {
    return {
      rec: 'React Native',
      why: "React Native's mature ecosystem, JavaScript familiarity, and extensive library support make it the fastest path to a validated, shippable cross-platform MVP. You get near-native UI with one codebase and the largest talent pool if you need to scale the team.",
      tags: ['Fastest to market', 'One codebase', 'Large ecosystem', 'Near-native UI'],
    };
  }
  return {
    rec: 'React Native',
    why: 'For most business applications with standard UI requirements, React Native is the pragmatic choice. You get near-native performance, a single codebase to maintain, and significantly faster delivery than building two native apps.',
    tags: ['Standard performance', 'Business app', 'Single codebase', 'Wide ecosystem'],
  };
}

/* ─── Phone mockup sub-components ─────────────────────────────── */
function PhoneLeft() {
  return (
    <div className="flex flex-col gap-1.5 h-full pt-2">
      <div className="h-1.5 w-full rounded bg-gradient-to-r from-vare-purple/60 to-vare-pink/40" />
      <div className="h-1.5 w-3/4 rounded bg-black/10 dark:bg-white/10" />
      <div className="flex gap-1.5 mt-1">
        <div className="flex-1 h-8 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20" />
        <div className="flex-1 h-8 rounded-lg bg-black/[0.04] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/[0.07]" />
      </div>
      <div className="h-8 rounded-lg bg-black/[0.04] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/[0.07] mt-0.5" />
      <div className="flex-1 rounded-xl bg-gradient-to-br from-vare-purple/[0.08] to-vare-pink/[0.05] dark:from-vare-purple/[0.14] dark:to-vare-pink/[0.08] border border-vare-purple/10 dark:border-vare-purple/20 mt-0.5" />
      <div className="h-1.5 w-1/2 rounded bg-black/10 dark:bg-white/10" />
    </div>
  );
}
function PhoneCenter() {
  return (
    <div className="flex flex-col gap-1.5 h-full pt-2">
      <div className="h-1.5 w-4/5 rounded bg-gradient-to-r from-vare-purple/70 to-vare-pink/50" />
      <div className="grid grid-cols-2 gap-1.5 mt-1">
        <div className="h-9 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20" />
        <div className="h-9 rounded-lg bg-black/[0.04] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/[0.06]" />
        <div className="h-9 rounded-lg bg-black/[0.04] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/[0.06]" />
        <div className="h-9 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20" />
      </div>
      <div className="flex-1 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.06] mt-0.5 overflow-hidden flex items-end px-2 pb-2 gap-1">
        {[40,55,35,68,50,80,62,85].map((h, i) => (
          <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-vare-purple/60 to-vare-purple-light/40" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}
function PhoneRight() {
  return (
    <div className="flex flex-col gap-1.5 h-full pt-2">
      <div className="h-1.5 w-2/3 rounded bg-vare-purple/50" />
      <div className="h-6 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 mt-1" />
      <div className="h-1.5 w-full rounded bg-black/10 dark:bg-white/10" />
      <div className="h-1.5 w-4/5 rounded bg-black/10 dark:bg-white/10" />
      <div className="h-1.5 w-3/5 rounded bg-black/10 dark:bg-white/10" />
      <div className="flex-1 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.06] mt-1" />
      <div className="h-1.5 w-2/5 rounded bg-gradient-to-r from-vare-purple/60 to-vare-pink/40" />
    </div>
  );
}

/* ─── Main Component ───────────────────────────────────────────── */
export default function MobileAppLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activePhone, setActivePhone] = useState(1);
  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [q3, setQ3] = useState('');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.ma-fade').forEach((el) => {
        gsap.fromTo(el, { y: 28, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.65, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 87%' },
        });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  const recommendation = useMemo(() => {
    if (!q1 || !q2 || !q3) return null;
    return getRecommendation(q1, q2, q3);
  }, [q1, q2, q3]);

  const phones = [
    { label: 'Consumer App', Component: PhoneLeft },
    { label: 'Cross-Platform', Component: PhoneCenter },
    { label: 'Native iOS/Android', Component: PhoneRight },
  ];

  /* Phone transform by index and active state */
  const phoneStyle = (i: number): React.CSSProperties => {
    const isActive = i === activePhone;
    if (i === 0) return { transform: isActive ? 'rotate(-3deg) translateX(-6px) scale(1.06)' : 'rotate(-7deg) translateX(-14px)', zIndex: isActive ? 30 : 10 };
    if (i === 1) return { transform: isActive ? 'translateX(-50%) translateY(-28px) scale(1.06)' : 'translateX(-50%) translateY(-14px)', zIndex: isActive ? 30 : 20 };
    return { transform: isActive ? 'rotate(3deg) translateX(6px) scale(1.06)' : 'rotate(7deg) translateX(14px)', zIndex: isActive ? 30 : 10 };
  };

  const phoneWrapClass = (i: number) => {
    const base = 'absolute cursor-pointer transition-all duration-[400ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]';
    if (i === 0) return `${base} left-2 top-14`;
    if (i === 1) return `${base} left-1/2 top-0`;
    return `${base} right-2 top-14`;
  };

  return (
    <div ref={sectionRef} className="bg-white dark:bg-[#0a0612]">

      {/* ══════════ HERO ══════════ */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/80 to-white dark:from-[#0a0612] dark:via-[#0d0f1e] dark:to-[#0a0612]" />
        <div className="absolute top-1/3 left-1/4 w-[700px] h-[500px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.08] rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-vare-pink/[0.03] dark:bg-vare-pink/[0.05] rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left */}
            <div>
              <div className="ma-fade mb-8 text-xs text-black/80 dark:text-white/30">
                Services <span className="text-black dark:text-white/50">/ Mobile App Development</span>
              </div>
              <div className="ma-fade mb-8">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.12em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/55 dark:text-white/55">Mobile App Development · Dallas, TX · 2026</span>
                </span>
              </div>
              <h1 className="ma-fade text-[clamp(2.1rem,5.5vw,3.75rem)] font-black text-black dark:text-white leading-[1.08] text-wrap-balance mb-6">
                Mobile App Development{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">
                  That Ships and Scales
                </span>
              </h1>
              <p className="ma-fade text-black dark:text-white/55 text-[1.0625rem] leading-[1.8] max-w-[50ch] mb-10">
                Custom iOS and Android apps built for real user behavior - not stretched web pages. React Native, Flutter, and native builds delivered end-to-end, from product strategy through App Store launch and beyond.
              </p>
              <div className="ma-fade flex flex-wrap gap-3 mb-14">
                <Link href="/contact" className="px-8 py-3.5 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_12px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Start Your App Project
                </Link>
                <Link href="/portfolio" className="px-8 py-3.5 border border-gray-200 dark:border-white/[0.12] text-black/80 dark:text-white/80 font-bold text-sm rounded-full hover:border-vare-purple/40 dark:hover:border-vare-purple/40 hover:bg-gray-50 dark:hover:bg-white/[0.03] transition-all">
                  See Our Apps
                </Link>
              </div>
              <div className="ma-fade flex items-end gap-12">
                <div>
                  <div className="text-[1.75rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">60+</div>
                  <div className="text-black/45 dark:text-white/40 text-xs mt-1.5">Apps designed & shipped</div>
                </div>
                <div>
                  <div className="text-[1.75rem] font-black text-black dark:text-white leading-none">iOS + Android</div>
                  <div className="text-black/45 dark:text-white/40 text-xs mt-1.5">Full platform coverage</div>
                </div>
                <div>
                  <div className="text-[1.75rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">4–12wk</div>
                  <div className="text-black/45 dark:text-white/40 text-xs mt-1.5">Avg. delivery range</div>
                </div>
              </div>
            </div>

            {/* Right - 3-phone scene */}
            <div className="ma-fade hidden lg:flex justify-center">
              <div className="relative w-[380px] h-[420px]">
                {phones.map(({ label, Component }, i) => (
                  <div
                    key={i}
                    className={phoneWrapClass(i)}
                    style={phoneStyle(i)}
                    onClick={() => setActivePhone(i)}
                    aria-label={`View ${label} mockup`}
                  >
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-lg bg-white dark:bg-[#1a1028] border border-gray-200 dark:border-white/[0.1] text-[10.5px] font-bold text-vare-purple whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-sm" style={{ opacity: activePhone === i ? 1 : 0, transition: 'opacity 0.2s' }}>
                      {label}
                    </div>
                    {/* Phone frame */}
                    <div
                      className="w-[130px] h-[252px] rounded-[26px] border-[1.5px] bg-gray-50 dark:bg-[#12082a] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.13)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.65)] transition-all duration-300"
                      style={{
                        borderColor: activePhone === i ? 'rgba(124,77,187,0.55)' : 'rgba(0,0,0,0.1)',
                        boxShadow: activePhone === i ? '0 24px 64px rgba(0,0,0,0.15), 0 0 0 1px rgba(124,77,187,0.25)' : undefined,
                      }}
                    >
                      {/* Notch */}
                      <div className="flex items-center justify-center pt-2 pb-0.5">
                        <div className="w-10 h-[6px] rounded-full bg-gray-200 dark:bg-white/10" />
                      </div>
                      <div className="px-3 pb-2 h-[calc(100%-28px)]">
                        <Component />
                      </div>
                    </div>
                    {/* Home indicator */}
                    <div className="flex justify-center mt-1">
                      <div className="w-10 h-[3px] rounded-full bg-black/15 dark:bg-white/15" />
                    </div>
                  </div>
                ))}

                {/* Tech badges */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-2 flex-wrap justify-center w-80">
                  {['iOS', 'Android', 'React Native', 'Flutter'].map((t, i) => (
                    <span key={i} className={`text-[11px] font-bold border rounded-full px-3.5 py-1.5 whitespace-nowrap ${i % 2 === 0 ? 'border-vare-purple/35 text-vare-purple bg-vare-purple/[0.05] dark:bg-vare-purple/[0.08]' : 'border-vare-purple-light/35 text-vare-purple-light bg-vare-purple-light/[0.05] dark:bg-vare-purple-light/[0.08]'}`}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Built-with strip */}
      <div className="border-y border-gray-200 dark:border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center gap-10 overflow-x-auto">
          <span className="text-black/90 dark:text-white/40 text-[11px] font-black uppercase tracking-[0.14em] whitespace-nowrap flex-shrink-0">Built With</span>
          <div className="flex gap-8 sm:gap-12">
            {['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Node.js'].map((t) => (
              <span key={t} className="text-black/80 dark:text-white/35 text-[11px] font-black uppercase tracking-[0.12em] whitespace-nowrap">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════ SIX REASONS ══════════ */}
      <section className="py-24 sm:py-28 bg-gray-50/60 dark:bg-[#0d0f1e]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade mb-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.13em]">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Why Mobile App Projects Fail</span>
            </span>
          </div>
          <h2 className="ma-fade text-[clamp(1.9rem,4vw,2.9rem)] font-black text-black dark:text-white leading-[1.15] text-wrap-balance mb-6">
            The Six Reasons Mobile Apps{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Don&apos;t Deliver</span>
          </h2>
          <div className="ma-fade border-l-[3px] border-vare-purple/50 bg-vare-purple/[0.04] dark:bg-vare-purple/[0.07] rounded-r-xl px-5 py-4 mb-12 max-w-3xl">
            <p className="text-black/65 dark:text-white/60 text-[0.9375rem] leading-[1.78]">
              Most mobile apps don&apos;t fail because the idea was wrong - they fail because the development process had no product thinking,{' '}
              <strong className="text-black dark:text-white">the platform choice was made for the wrong reasons</strong>, or the team stopped after launch instead of treating release as the starting point.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PAIN_POINTS.map((pp, i) => (
              <div key={i} className="ma-fade p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/25 dark:hover:border-vare-purple/20 transition-colors">
                <span className="inline-block text-[10px] font-black uppercase tracking-[0.08em] text-rose-500 bg-rose-500/10 border border-rose-500/20 rounded-full px-3 py-1 mb-4">{pp.num}</span>
                <h3 className="text-black dark:text-white font-bold text-[1.0625rem] mb-3 leading-snug">{pp.title}</h3>
                <p className="text-black dark:text-white/55 text-[0.875rem] leading-[1.7] mb-4">{pp.desc}</p>
                <div className="flex items-start gap-3 bg-emerald-500/[0.05] dark:bg-emerald-500/[0.08] border border-emerald-500/20 rounded-xl p-3.5">
                  <span className="text-[9px] font-black uppercase tracking-[0.07em] text-emerald-600 dark:text-emerald-400 bg-emerald-500/15 rounded px-2 py-1 whitespace-nowrap flex-shrink-0 mt-0.5">Fix</span>
                  <p className="text-black dark:text-white/55 text-[0.8125rem] leading-[1.6]">
                    <strong className="text-black dark:text-white">{pp.fixBold}</strong>{pp.fixRest}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ OUR APPROACH ══════════ */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="ma-fade mb-3">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.13em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-vare-purple">Our Approach to Mobile App Development</span>
                </span>
              </div>
              <h2 className="ma-fade text-[clamp(1.9rem,4vw,2.9rem)] font-black text-black dark:text-white leading-[1.15] text-wrap-balance mb-6">
                An App Is a Product.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Treat It Like One.</span>
              </h2>
              <div className="ma-fade border-l-[3px] border-vare-purple/50 bg-vare-purple/[0.04] dark:bg-vare-purple/[0.07] rounded-r-xl px-5 py-4 mb-8">
                <p className="text-black/65 dark:text-white/60 text-[0.9375rem] leading-[1.78]">
                  The difference between a mobile app that gets used and one that gets deleted after three sessions usually has nothing to do with the code quality -{' '}
                  <strong className="text-black dark:text-white">it&apos;s whether the product thinking happened before or after development started.</strong>
                </p>
              </div>
              <div className="ma-fade space-y-4 text-black dark:text-white/55 text-[0.9375rem] leading-[1.8]">
                <p>Most mobile app development projects fail at the brief, not the build. The technology choices are made before the user flows are validated; the feature list is written by stakeholders instead of derived from user behavior; the backend is assembled as the frontend demands it rather than architected upfront.</p>
                <p>We treat custom mobile app development as a product engagement, not a build order. That means strategy and user flow validation before wireframes, platform recommendation based on your product&apos;s specific requirements rather than budget alone, and an explicit plan for what happens after App Store submission.</p>
              </div>
            </div>
            <div className="ma-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-3.5 bg-gray-50 dark:bg-white/[0.03] border-r border-b border-gray-200 dark:border-white/[0.07]">
                    <span className="text-black/90 dark:text-white/40 text-[10.5px] font-black uppercase tracking-[0.1em]">Development-First Approach</span>
                  </div>
                  <div className="px-5 py-3.5 bg-vare-purple/[0.07] dark:bg-vare-purple/[0.12] border-b border-gray-200 dark:border-white/[0.07]">
                    <span className="text-vare-purple text-[10.5px] font-black uppercase tracking-[0.1em]">Vareweb Product Approach</span>
                  </div>
                </div>
                {COMPARE_ROWS.map(([a, b], i) => (
                  <div key={i} className="grid grid-cols-2 border-b border-gray-200 dark:border-white/[0.06] last:border-0">
                    <div className="px-5 py-3.5 border-r border-gray-200 dark:border-white/[0.06]">
                      <span className="text-black/60 dark:text-white/35 text-sm leading-snug">{a}</span>
                    </div>
                    <div className="px-5 py-3.5">
                      <span className="text-black/70 dark:text-white/60 text-sm leading-snug">{b}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ PLATFORM RECOMMENDATION ══════════ */}
      <section className="py-24 sm:py-28 bg-gray-50/60 dark:bg-[#0d0f1e]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade mb-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.13em]">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Platform Recommendation</span>
            </span>
          </div>
          <h2 className="ma-fade text-[clamp(1.9rem,4vw,2.9rem)] font-black text-black dark:text-white leading-[1.15] text-wrap-balance mb-5">
            Native, React Native, or Flutter:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Which Technology Is Right for You?</span>
          </h2>
          <div className="ma-fade border-l-[3px] border-vare-purple/50 bg-vare-purple/[0.04] dark:bg-vare-purple/[0.07] rounded-r-xl px-5 py-4 mb-10 max-w-3xl">
            <p className="text-black/65 dark:text-white/60 text-[0.9375rem] leading-[1.78]">
              The right platform depends on how performance-critical the UI is, whether your audience splits evenly across iOS and Android, how much hardware access the app needs, and how fast you need to move - not on which technology is most popular right now.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PLATFORM_CARDS.map((card, i) => (
              <div key={i} className="ma-fade rounded-2xl bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.06] overflow-hidden hover:border-vare-purple/30 dark:hover:border-vare-purple/25 transition-colors">
                <div className="px-6 py-5 border-b border-gray-200 dark:border-white/[0.06]">
                  <div className="text-[10px] font-black uppercase tracking-[0.12em] text-black/80 dark:text-white/30 mb-2">{card.type}</div>
                  <h3 className="text-black dark:text-white font-black text-xl">{card.name}</h3>
                </div>
                <div>
                  {card.rows.map((row, j) => (
                    <div key={j} className="flex items-center justify-between px-6 py-3 border-b border-gray-100 dark:border-white/[0.04] last:border-0">
                      <span className="text-black/45 dark:text-white/35 text-[0.8125rem]">{row.k}</span>
                      <span className={`text-[0.8125rem] font-semibold text-right max-w-[55%] leading-snug ${row.hi ? 'text-vare-purple' : 'text-black/55 dark:text-white/45 font-normal'}`}>{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ WHAT'S INCLUDED ══════════ */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade mb-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.13em]">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">What&apos;s Included</span>
            </span>
          </div>
          <h2 className="ma-fade text-[clamp(1.9rem,4vw,2.9rem)] font-black text-black dark:text-white leading-[1.15] text-wrap-balance mb-4">
            End-to-End Mobile App Development,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Not Just the Build</span>
          </h2>
          <p className="ma-fade text-black/55 dark:text-white/50 text-[0.9375rem] max-w-2xl mb-12 leading-relaxed">
            From product strategy and UX wireframes through App Store launch and post-release maintenance - a complete mobile app development engagement.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INCLUDED_ITEMS.map((item, i) => (
              <div key={i} className="ma-fade group p-7 rounded-2xl bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/20 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-vare-purple/[0.09] dark:bg-vare-purple/[0.15] border border-vare-purple/20 flex items-center justify-center text-[10px] font-black text-vare-purple mb-5 group-hover:bg-vare-purple group-hover:text-white transition-all duration-200">
                  {item.tag}
                </div>
                <h3 className="text-black dark:text-white font-bold text-[1.0625rem] mb-2.5">{item.title}</h3>
                <p className="text-black dark:text-white/55 text-[0.875rem] leading-[1.7]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ ENGAGEMENT TYPES ══════════ */}
      <section className="py-24 sm:py-28 bg-gray-50/60 dark:bg-[#0d0f1e]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade mb-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.13em]">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">How Clients Come to Us</span>
            </span>
          </div>
          <h2 className="ma-fade text-[clamp(1.9rem,4vw,2.9rem)] font-black text-black dark:text-white leading-[1.15] text-wrap-balance mb-4">
            Mobile App Development Services{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Matched to Where You&apos;re Starting From</span>
          </h2>
          <p className="ma-fade text-black/55 dark:text-white/50 text-[0.9375rem] max-w-2xl mb-12 leading-relaxed">
            New product, rebuild, or an existing app that needs serious work - the engagement model depends on where you&apos;re starting, not a fixed package.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {SERVICE_TYPES.map((svc, i) => (
              <div key={i} className="ma-fade flex flex-col p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/20 transition-colors">
                <div className="text-vare-purple text-[10px] font-black uppercase tracking-[0.12em] mb-2">{svc.type}</div>
                <h3 className="text-black dark:text-white font-black text-lg mb-3 leading-snug">{svc.title}</h3>
                <p className="text-black/55 dark:text-white/50 text-[0.8125rem] leading-[1.65] mb-5">{svc.desc}</p>
                <ul className="space-y-2.5 mb-auto">
                  {svc.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-black dark:text-white/55 text-[0.8125rem]">
                      <span className="text-emerald-500 mt-0.5 flex-shrink-0">→</span><span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/[0.05] text-[0.8125rem] text-black/80 dark:text-white/30">
                  {svc.timeline}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ PROCESS ══════════ */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade mb-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.13em]">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Our Process</span>
            </span>
          </div>
          <h2 className="ma-fade text-[clamp(1.9rem,4vw,2.9rem)] font-black text-black dark:text-white leading-[1.15] mb-4">
            From Product Brief{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">to App Store</span>
          </h2>
          <p className="ma-fade text-black/55 dark:text-white/50 text-[0.9375rem] max-w-2xl mb-12 leading-relaxed">
            Five stages, in order - and only in this order. The reason most apps struggle is that stages get skipped or reordered when timelines get tight.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
            {PROCESS_STEPS.map((step, i) => (
              <div key={i} className="ma-fade p-5 rounded-2xl bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/25 transition-colors">
                <div className="text-vare-purple text-[10.5px] font-black uppercase tracking-[0.12em] mb-4">{step.num} / {step.phase}</div>
                <h3 className="text-black dark:text-white font-bold text-[0.9375rem] mb-2.5 leading-snug">{step.title}</h3>
                <p className="text-black/55 dark:text-white/45 text-[0.8125rem] leading-[1.65]">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="ma-fade border-t border-gray-200 dark:border-white/[0.06] pt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { v: '60+', l: 'Apps Shipped' },
              { v: 'iOS + Android', l: 'Full Coverage' },
              { v: '4–14wk', l: 'Delivery Range' },
              { v: '4.9/5', l: 'Average Client Rating' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div>
                <div className="text-black/35 dark:text-white/30 text-[11px] mt-2">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <ServiceCaseStudiesSection
        keywords={['mobile', 'app', 'ios', 'android', 'react native', 'flutter']}
        heading="App Development"
        accentText="Case Studies"
        fadeClass="ma-fade"
        className="bg-gray-50/60 dark:bg-[#0d0f1e]/60"
      />

      {/* ══════════ TECH STACK ══════════ */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="ma-fade mb-3">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.13em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-vare-purple">Built to Last and Scale</span>
                </span>
              </div>
              <h2 className="ma-fade text-[clamp(1.7rem,3.5vw,2.5rem)] font-black text-black dark:text-white leading-[1.15] text-wrap-balance mb-5">
                A Mobile App Tech Stack{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">That Doesn&apos;t Trap You</span>
              </h2>
              <div className="ma-fade space-y-4 text-black dark:text-white/55 text-[0.9375rem] leading-[1.8] mb-8">
                <p>An app built on a proprietary low-code platform or an obscure framework becomes a liability the moment the original developer leaves. We build on mainstream, well-documented, open technology - so the app can be maintained, extended, or handed to an in-house team without starting from scratch.</p>
              </div>
              <ul className="ma-fade space-y-4">
                {[
                  'React Native and Flutter - the two dominant cross-platform frameworks, not niche tools',
                  'Swift and Kotlin for native iOS and Android when the product demands it',
                  'Firebase, Supabase, or Node.js backends - not proprietary, not locked-in',
                  'Full source code ownership delivered at project close',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-black/65 dark:text-white/60 text-sm">
                    <CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0 mt-0.5" /><span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ma-fade rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
              {TECH_ROWS.map((row, i) => (
                <div key={i} className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-white/[0.05] last:border-0">
                  <span className="text-black/90 dark:text-white/40 text-sm">{row.k}</span>
                  <span className={`text-sm font-bold text-right ${(row as any).dim ? 'text-black dark:text-white/55 font-semibold' : 'text-vare-purple'}`}>{row.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ PLATFORM FINDER (Interactive) ══════════ */}
      <section className="py-24 sm:py-28 bg-gray-50/60 dark:bg-[#0d0f1e]/60">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade text-center mb-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.13em]">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Interactive Tool</span>
            </span>
          </div>
          <h2 className="ma-fade text-[clamp(1.7rem,3.5vw,2.5rem)] font-black text-black dark:text-white leading-[1.15] text-wrap-balance text-center mb-4">
            Which Mobile Stack{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Fits Your Project?</span>
          </h2>
          <p className="ma-fade text-black/55 dark:text-white/50 text-[0.9375rem] text-center mb-12 leading-relaxed">
            Answer three questions and get a platform recommendation based on your actual product requirements.
          </p>
          <div className="space-y-8">
            {/* Q1 */}
            <div className="ma-fade">
              <p className="text-black dark:text-white font-bold text-[0.9375rem] mb-4">1. How performance-critical is your app&apos;s UI?</p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { v: 'standard', label: 'Standard - forms, lists, navigation' },
                  { v: 'smooth', label: 'Smooth - animations, gestures, transitions' },
                  { v: 'extreme', label: 'Extreme - AR, gaming, real-time rendering' },
                ].map((opt) => (
                  <button key={opt.v} onClick={() => setQ1(opt.v)}
                    className={`px-4 py-2.5 rounded-xl border text-sm transition-all ${q1 === opt.v ? 'border-vare-purple bg-vare-purple/[0.09] dark:bg-vare-purple/[0.14] text-vare-purple font-semibold' : 'border-gray-200 dark:border-white/[0.1] text-black/65 dark:text-white/55 hover:border-vare-purple/40 dark:hover:border-vare-purple/40'}`}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            {/* Q2 */}
            <div className="ma-fade">
              <p className="text-black dark:text-white font-bold text-[0.9375rem] mb-4">2. How does your audience split across iOS and Android?</p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { v: 'both', label: 'Both platforms matter equally' },
                  { v: 'ios', label: 'Mostly iOS users' },
                  { v: 'android', label: 'Mostly Android users' },
                ].map((opt) => (
                  <button key={opt.v} onClick={() => setQ2(opt.v)}
                    className={`px-4 py-2.5 rounded-xl border text-sm transition-all ${q2 === opt.v ? 'border-vare-purple bg-vare-purple/[0.09] dark:bg-vare-purple/[0.14] text-vare-purple font-semibold' : 'border-gray-200 dark:border-white/[0.1] text-black/65 dark:text-white/55 hover:border-vare-purple/40 dark:hover:border-vare-purple/40'}`}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            {/* Q3 */}
            <div className="ma-fade">
              <p className="text-black dark:text-white font-bold text-[0.9375rem] mb-4">3. How fast do you need to get to market?</p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { v: 'fast', label: 'Fast - MVP in 4–8 weeks' },
                  { v: 'medium', label: 'Standard - 8–12 weeks is fine' },
                  { v: 'thorough', label: 'Quality first - timeline is flexible' },
                ].map((opt) => (
                  <button key={opt.v} onClick={() => setQ3(opt.v)}
                    className={`px-4 py-2.5 rounded-xl border text-sm transition-all ${q3 === opt.v ? 'border-vare-purple bg-vare-purple/[0.09] dark:bg-vare-purple/[0.14] text-vare-purple font-semibold' : 'border-gray-200 dark:border-white/[0.1] text-black/65 dark:text-white/55 hover:border-vare-purple/40 dark:hover:border-vare-purple/40'}`}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            {/* Result */}
            {recommendation && (
              <div className="rounded-2xl border border-vare-purple/30 dark:border-vare-purple/25 bg-gradient-to-br from-vare-purple/[0.07] via-vare-purple/[0.04] to-transparent dark:from-vare-purple/[0.12] dark:to-transparent p-7 animate-in fade-in slide-in-from-bottom-3 duration-300">
                <div className="text-[10.5px] font-black uppercase tracking-[0.12em] text-vare-purple mb-3">Our Recommendation</div>
                <h3 className="text-black dark:text-white font-black text-2xl mb-3">{recommendation.rec}</h3>
                <p className="text-black/65 dark:text-white/60 text-[0.9375rem] leading-[1.75] mb-5">{recommendation.why}</p>
                <div className="flex flex-wrap gap-2">
                  {recommendation.tags.map((tag) => (
                    <span key={tag} className="text-[0.8125rem] border border-gray-200 dark:border-white/[0.1] rounded-full px-3.5 py-1.5 text-black/55 dark:text-white/50">{tag}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Blog section */}
      <ServiceBlogSection
        keyword="mobile app development"
        heading="App Development"
        accentText="Insights"
        fadeClass="ma-fade"
        className="bg-white dark:bg-[#0a0612]"
      />

      {/* ══════════ FAQ ══════════ */}
      <section className="py-24 sm:py-28 bg-gray-50/60 dark:bg-[#0d0f1e]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.13em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Questions & Answers</span>
            </span>
            <h2 className="text-[clamp(1.9rem,4vw,2.9rem)] font-black text-black dark:text-white leading-[1.15]">
              Mobile App Development{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span>
            </h2>
            <p className="text-black/55 dark:text-white/50 mt-4 text-[0.9375rem]">Direct answers to the questions clients ask most before starting a mobile app development project.</p>
          </div>
          <div className="max-w-3xl mx-auto divide-y divide-gray-200 dark:divide-white/[0.06]">
            {FAQ_ITEMS.map((faq, i) => (
              <div key={i} className="ma-fade py-1">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-5 text-left group">
                  <h3 className={`font-bold text-[0.9375rem] leading-snug transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black/80 dark:text-white/80 group-hover:text-vare-purple'}`}>{faq.q}</h3>
                  <span className={`text-vare-purple text-xl leading-none flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-[500px] opacity-100 pb-5' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black dark:text-white/60 text-[0.9375rem] leading-[1.82]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section className="py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ma-fade rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d0f1e] dark:via-[#0a0612] dark:to-[#0a0612] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-vare-purple/[0.07] dark:bg-vare-purple/[0.12] rounded-full blur-[150px] pointer-events-none" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.13em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Start Your App Project</span>
              </span>
              <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-black text-black dark:text-white mb-5 leading-[1.15]">
                Your Mobile App Development{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Starts Here</span>
              </h2>
              <p className="text-black dark:text-white/60 max-w-xl mx-auto mb-10 text-[0.9375rem] leading-relaxed">
                Get a free product consultation - bring your idea, and we&apos;ll scope what it takes to build it the right way.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_12px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Consultation
                </Link>
                <Link href="/portfolio" className="px-10 py-4 bg-transparent text-black/75 dark:text-white/75 font-bold text-sm rounded-full border border-gray-300 dark:border-white/[0.14] hover:bg-gray-100 dark:hover:bg-white/[0.05] hover:border-vare-purple/30 dark:hover:border-vare-purple/30 transition-all">
                  See Our App Portfolio
                </Link>
              </div>
              <div className="flex items-center justify-center gap-6 sm:gap-10 text-black/45 dark:text-white/40 text-[0.8125rem]">
                <span>Free Strategy Session</span>
                <span>Full Source Code Ownership</span>
                <span>No Long-Term Lock-In</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
