'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const IMG = '/portfolio/ghl-heard-recovery-nonprofit';

function BrowserFrame({
  url,
  label,
  caption,
  children,
}: {
  url: string;
  label: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
      <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
          <span className="font-mono text-[9px] sm:text-[10px] text-black/35 dark:text-white/30 truncate block">{url}</span>
        </div>
      </div>
      {children}
      <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
        <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">{label}</p>
        <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{caption}</p>
      </div>
    </div>
  );
}

const challengeCards = [
  {
    label: 'CHALLENGE 01',
    title: 'Five programs, one visitor who might be in crisis',
    desc: 'Peer recovery coaching, housing assistance, employment readiness, documentation help, and family reunification are five different doors into the same organization. Someone arriving in crisis needs to find the right one fast.',
    wide: false,
  },
  {
    label: 'CHALLENGE 02',
    title: 'The site had to serve two very different visitors at once',
    desc: 'A person looking for help and a potential donor are reading the same homepage with completely different intentions. Neither path could bury the other.',
    wide: false,
  },
  {
    label: 'CHALLENGE 03',
    title: 'Nonprofit budgets do not have room for a fragmented tech stack',
    desc: 'A separate website tool, a separate donation processor, and a separate CRM would have meant more monthly cost and more things that could break for a small nonprofit team.',
    wide: false,
  },
  {
    label: 'CHALLENGE 04',
    title: 'The mission had to stay visible on every page, not just the homepage',
    desc: 'HEARD exists to help people recovering from substance use, mental health challenges, and homelessness rebuild - "no matter where their journey begins." That has to come through on a housing page or a donation page just as much as the homepage.',
    wide: true,
  },
];

const changeItems = [
  { n: '01', title: 'Program pages built for clarity under stress', desc: 'Recovery coaching, housing, employment, documentation help, and family reunification each got a clear, dedicated section.' },
  { n: '02', title: 'Donation path kept visible everywhere', desc: '"Donate Now" stays accessible from every program page instead of being confined to a single donation tab.' },
  { n: '03', title: 'One platform for the whole site', desc: 'Built entirely on GoHighLevel - website, contact intake, and outreach all run from a single system instead of stitched-together tools.' },
  { n: '04', title: 'Mission stats given a real presence', desc: 'The "300+ Lives Touched" and "40+ Families Reunited" numbers HEARD already tracks were built into the page structure as proof points, not buried in a paragraph.' },
];

const solutionCards = [
  { tag: 'GHL', title: 'GoHighLevel Website Build', desc: 'Built the entire site natively on GoHighLevel for owner Shae, keeping the whole stack in one platform.', bullets: ['Single-platform website + CRM', 'No separate donation processor to manage', 'One login for the whole system'] },
  { tag: 'PRG', title: 'Five Program Pages', desc: 'Structured a clear section for each Still Standing RCO program area.', bullets: ['Peer recovery coaching & group support', 'Housing assistance & stability planning', 'Employment readiness & job placement'] },
  { tag: 'DOC', title: 'Documentation & Reunification', desc: 'Gave the more procedural support services - IDs, insurance, vital records, family reunification - their own clear space.', bullets: ['ID / insurance / vital records help', 'Family reunification advocacy', 'Clear next-step messaging'] },
  { tag: 'DON', title: 'Donation-First Layout', desc: 'Structured the page hierarchy so donors and people seeking help both find their path quickly.', bullets: ['"Donate Now" visible across the site', 'Mission stats used as trust proof', 'Southwest Arkansas service area highlighted'] },
  { tag: 'CRM', title: 'Contact & Outreach System', desc: 'Set up GoHighLevel to handle inbound contact from both people seeking services and prospective donors.', bullets: ['Centralized contact intake', 'One system for outreach follow-up', 'Built for a small nonprofit team to run'] },
  { tag: 'BRD', title: 'Still Standing Brand Identity', desc: "Carried Still Standing RCO's identity as \"a division of HEARD\" consistently across the site.", bullets: ['Consistent purple brand system', '501(c)(3) status represented clearly', 'Texarkana, AR location & hours listed'] },
];

const perfRows = [
  { area: 'Program clarity', issue: 'Five distinct support programs risk blurring into one generic "services" page', approach: 'Dedicated section for each of the five Still Standing program areas' },
  { area: 'Dual-audience design', issue: 'Visitors in crisis and prospective donors need different, non-competing paths', approach: 'Donation CTAs kept visible without burying the "get help" program pages' },
  { area: 'Tech stack simplicity', issue: 'Separate website, CRM, and donation tools add cost and failure points for a small team', approach: 'Entire site and contact system built natively on GoHighLevel' },
  { area: 'Mission visibility', issue: 'Impact numbers easy to bury in body copy', approach: '"300+ Lives Touched" and "40+ Families Reunited" built in as structural proof points' },
];

const processSteps = [
  { n: '01 / DISCOVERY', title: 'Mission & Program Discovery', desc: "Mapped all five Still Standing program areas and the organization's Southwest Arkansas service area before any design work began.", bullets: ['Program area audit', 'Service area mapping', 'Mission language review'] },
  { n: '02 / ARCHITECTURE', title: 'GHL Site Architecture', desc: 'Structured the site to balance "get help" and "give help" paths, so both a visitor in crisis and a donor land on the right page.', bullets: ['Dual-path navigation planning', 'Donation flow placement', 'Program page hierarchy'] },
  { n: '03 / BUILD', title: 'GoHighLevel Build & Donation Integration', desc: 'Built the site natively in GoHighLevel with a dedicated donation flow alongside every program page.', bullets: ['Native GHL page build', 'Donation flow integration', 'Contact intake setup'] },
  { n: '04 / LAUNCH', title: 'QA & Launch', desc: 'Tested every program page, donation path, and contact flow before handing the live site to Shae and the HEARD team.', bullets: ['Cross-device testing', 'Donation path testing', 'Handoff to HEARD team'] },
];

const trustItems = [
  { badge: '5', title: 'Programs, one clear structure', desc: 'Recovery coaching, housing, employment, documentation help, and family reunification each given their own dedicated section.' },
  { badge: '501', title: '501(c)(3) nonprofit', desc: 'Still Standing RCO operates as the core program of HEARD Inc., a registered 501(c)(3) serving Southwest Arkansas.' },
  { badge: 'AR', title: 'Texarkana, Arkansas', desc: 'Based at 1501 Grand Ave., serving individuals and families across Southwest Arkansas.' },
  { badge: 'GHL', title: 'Built for a small team', desc: 'A single-platform GoHighLevel setup means Shae and the HEARD team run the site, donations, and outreach without juggling separate tools.' },
];

export default function HeardCaseStudy() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.querySelectorAll('.hero-anim'),
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative pt-36 pb-16 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]">
        <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-vare-purple/[0.05] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="hero-anim flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4 opacity-0 flex-wrap">
            <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
            <span>GHL Automation</span><span>/</span>
            <span className="text-black dark:text-white">HEARD / Still Standing RCO</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <div className="hero-anim mb-8 opacity-0 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-vare-purple">Case Study</span>
                </span>
                {['GoHighLevel', 'Nonprofit', 'Donation Funnel'].map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 text-black/45 dark:text-white/45 text-[11px] font-bold">{t}</span>
                ))}
              </div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0">
                We Built HEARD&apos;s Website{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Entirely on GoHighLevel</span>
              </h1>
              <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-8 opacity-0">
                HEARD (Helping Everyone Achieve Recovery) needed a site that could explain five distinct recovery, housing, and reentry programs clearly enough for someone in crisis to find help fast - while still driving donations for Still Standing RCO, its Recovery Community Organization serving Southwest Arkansas.
              </p>
              <div className="hero-anim opacity-0 flex flex-wrap gap-3 mb-10">
                <a href="https://heardinc.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white text-[13px] font-bold hover:shadow-[0_10px_30px_rgba(99,53,133,0.3)] transition-all">
                  View Live Site <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a href="#impact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white text-[13px] font-bold hover:border-vare-purple hover:text-vare-purple transition-colors">
                  See What We Built
                </a>
              </div>
            </div>

            <div className="hero-anim opacity-0">
              <div className="rounded-[2rem] p-3 bg-white/60 dark:bg-white/[0.04] border border-white dark:border-white/10 shadow-2xl rotate-1">
                <div className="rounded-[1.5rem] overflow-hidden relative bg-[#241238]">
                  <img src={`${IMG}/hero-community-support.jpg`} alt="Community members joining hands, representing HEARD's recovery community mission" loading="eager" className="w-full h-[320px] sm:h-[420px] object-cover" />
                  <div className="absolute left-3 right-3 bottom-3 p-4 rounded-2xl bg-black/75 backdrop-blur-md border border-white/10 text-white">
                    <p className="font-bold text-[13px] mb-1">HEARD / Still Standing RCO</p>
                    <p className="text-white/70 text-[11px] leading-[1.5]">&ldquo;Every person deserves the chance to rebuild, no matter where their journey begins.&rdquo;</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-anim opacity-0 mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
            {[
              { l: 'Client', v: 'HEARD Inc. (Still Standing RCO)' },
              { l: 'Industry', v: 'Nonprofit / Recovery Community' },
              { l: 'Platform', v: 'GoHighLevel' },
              { l: 'Scope', v: 'Web Design, Donation Flow, CRM' },
              { l: 'Primary Goal', v: 'Route visitors to help or to donate' },
            ].map((f, i) => (
              <div key={i} className="p-4 lg:border-r border-gray-200 dark:border-white/10 last:border-r-0">
                <p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1.5">{f.l}</p>
                <p className="text-black dark:text-white text-[13px] font-bold leading-snug">{f.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Built */}
      <section id="impact" className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a] scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">What We Built</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-xl">
            A single GoHighLevel system for the whole mission
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            The site had to hold two jobs at once: help someone find the right support program fast, and give donors a clear, visible way to give. Both run through one GoHighLevel build.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { v: '5', unit: '', l: 'Program Areas Structured', d: 'Peer recovery coaching, housing, employment readiness, documentation help, and family reunification each given a dedicated section.' },
              { v: '300', unit: '+', l: 'Lives Touched', d: 'Public mission stat from the live HEARD site, built into the page as a trust and impact signal.' },
              { v: '40', unit: '+', l: 'Families Reunited', d: 'Public mission stat from the live HEARD site, surfaced alongside the family reunification program.' },
              { v: '1', unit: '', l: 'Platform for Everything', d: 'Website, donation flow, and contact intake all run on GoHighLevel instead of separate tools.' },
            ].map((m, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6">
                <div className="text-3xl sm:text-4xl font-black text-black dark:text-white leading-none mb-3">{m.v}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">{m.unit}</span></div>
                <p className="text-black dark:text-white text-[13px] font-bold mb-2">{m.l}</p>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{m.d}</p>
              </div>
            ))}
          </div>
          <p className="text-black/35 dark:text-white/30 text-[12px] mt-6 leading-[1.6]">Note: "300+ Lives Touched" and "40+ Families Reunited" are public-facing impact stats published on the live heardinc.org site, not figures measured by Vareweb. The other figures describe the scope of the build.</p>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Problem</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            A nonprofit website that has to serve people in crisis and donors, on the same pages
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            Most nonprofit templates optimize for one audience. HEARD needed both: a person searching for housing help at 2am, and a donor deciding whether to give. Neither could feel like an afterthought.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {challengeCards.map((card, i) => (
              <div
                key={i}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col ${
                  card.wide ? 'lg:col-span-2 bg-gradient-to-br from-vare-purple via-purple-800 to-vare-pink' : 'bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.08]'
                }`}
              >
                <p className={`text-[10px] font-black uppercase tracking-[0.18em] mb-4 ${card.wide ? 'text-white/70' : 'text-vare-purple'}`}>{card.label}</p>
                <h3 className={`font-bold text-[16px] leading-[1.45] mb-3 ${card.wide ? 'text-white' : 'text-black dark:text-white'}`}>{card.title}</h3>
                <p className={`text-[13px] leading-[1.72] ${card.wide ? 'text-white/75' : 'text-black/50 dark:text-white/45'}`}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Improved */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-[1.75rem] bg-gradient-to-br from-vare-purple via-purple-800 to-vare-pink p-8 sm:p-10 relative overflow-hidden flex flex-col justify-center">
              <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
              <p className="relative text-white/70 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">What We Improved</p>
              <h2 className="relative text-2xl sm:text-3xl font-black text-white leading-[1.2] mb-4">
                From a mission statement to a structured, navigable system
              </h2>
              <p className="relative text-white/75 text-[14px] leading-[1.75]">
                The work focused on making the mission actionable: clear program paths for people who need help, and a donation path that never gets lost.
              </p>
            </div>
            <div className="grid gap-4">
              {changeItems.map((item, i) => (
                <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-5 flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center font-mono text-[11px] font-black text-vare-purple flex-shrink-0">{item.n}</div>
                  <div>
                    <h3 className="text-black dark:text-white font-bold text-[14px] mb-1.5">{item.title}</h3>
                    <p className="text-black/50 dark:text-white/45 text-[12.5px] leading-[1.65]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Solution</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            One GoHighLevel build, structured around the whole mission
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            Every program, every donation path, and every contact form runs through the same system - built to be manageable by a small nonprofit team.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {solutionCards.map((card, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 flex flex-col">
                <div className="w-9 h-9 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center font-mono text-[10px] font-black text-vare-purple mb-5">{card.tag}</div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">{card.title}</h3>
                <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-5">{card.desc}</p>
                <div className="space-y-2 flex-1">
                  {card.bullets.map((b, j) => (
                    <div key={j} className="flex gap-2 items-start">
                      <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                      <span className="text-black/45 dark:text-white/40 text-[12px] leading-[1.5]">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Image Gallery</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">The Live Site &amp; Brand</h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            The Still Standing RCO brand mark and the same imagery HEARD uses on heardinc.org to represent its community and recovery mission.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5">
            <BrowserFrame
              url="heardinc.org — Community &amp; Support"
              label="Homepage Imagery"
              caption="The community-support photography used on the live HEARD site to represent the &quot;rebuild together, no matter where the journey begins&quot; mission."
            >
              <img src={`${IMG}/hero-community-support.jpg`} alt="Community members joining hands, representing HEARD's recovery community mission" loading="lazy" className="w-full h-[280px] sm:h-[340px] object-cover block" />
            </BrowserFrame>
            <div className="grid grid-rows-2 gap-5">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-6 flex items-center gap-5">
                <img src={`${IMG}/brand-logo.png`} alt="Still Standing RCO, a division of HEARD, logo" loading="lazy" className="w-20 h-20 object-contain rounded-xl flex-shrink-0 bg-white" />
                <div>
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Brand Mark</p>
                  <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">The Still Standing RCO logo, used as the site&apos;s icon and brand mark on heardinc.org.</p>
                </div>
              </div>
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] overflow-hidden">
                <img src={`${IMG}/gallery-donation-drive.jpg`} alt="Volunteers loading donation boxes, representing HEARD's community outreach" loading="lazy" className="w-full h-[120px] object-cover block" />
                <div className="p-4">
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Outreach Imagery</p>
                  <p className="text-black/45 dark:text-white/40 text-[11.5px] leading-[1.5]">Community outreach photography used alongside the donation and program pages.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Build Benchmarks */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Build Benchmarks</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            What the build was structured to solve
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-10">
            A recovery nonprofit's website is a front door for people in crisis first, and a fundraising tool second. The structure had to respect that order without shortchanging either.
          </p>

          <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
            <div className="hidden lg:grid grid-cols-[1fr_1.6fr_1.6fr] bg-gray-100 dark:bg-white/[0.04]">
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black/40 dark:text-white/35">Area</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black/40 dark:text-white/35 border-l border-gray-200 dark:border-white/[0.06]">The Challenge</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10 border-l border-gray-200 dark:border-white/[0.06]">Vareweb Build Approach</div>
            </div>
            {perfRows.map((row, i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr_1.6fr] border-t border-gray-200 dark:border-white/[0.06] bg-white dark:bg-transparent">
                <div className="px-5 py-4 lg:py-3.5 flex items-center">
                  <span className="text-vare-purple font-bold text-[13px]">{row.area}</span>
                </div>
                <div className="px-5 py-3 lg:py-3.5 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/[0.04]">
                  <p className="text-[11px] font-bold text-black/35 dark:text-white/30 mb-1 lg:hidden">Challenge</p>
                  <p className="text-[12.5px] text-black/50 dark:text-white/40 leading-[1.6]">{row.issue}</p>
                </div>
                <div className="px-5 py-3 lg:py-3.5 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/[0.04] bg-vare-purple/[0.03] dark:bg-vare-purple/[0.06]">
                  <p className="text-[11px] font-bold text-vare-purple mb-1 lg:hidden">Vareweb Approach</p>
                  <p className="text-[12.5px] text-black dark:text-white leading-[1.6] flex items-start gap-1.5">
                    <span>{row.approach}</span>
                    <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Process</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            How we built the project
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            Mission and program discovery first, then site architecture built around two audiences, then the GoHighLevel build, then a full QA pass before handoff to Shae.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6">
                <p className="font-mono text-[10px] font-bold text-vare-purple tracking-[0.1em] mb-4">{step.n}</p>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3 leading-snug">{step.title}</h3>
                <p className="text-black/50 dark:text-white/45 text-[12.5px] leading-[1.65] mb-4">{step.desc}</p>
                <div className="space-y-1.5">
                  {step.bullets.map((b, j) => (
                    <div key={j} className="flex gap-1.5 items-start">
                      <span className="text-vare-purple text-[10px] mt-1 flex-shrink-0">·</span>
                      <span className="text-black/45 dark:text-white/40 text-[11.5px] leading-[1.5]">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="rounded-[1.75rem] bg-gradient-to-br from-vare-purple via-purple-800 to-vare-pink p-8 sm:p-10 relative overflow-hidden flex flex-col justify-center">
              <div className="text-white/25 text-6xl font-serif leading-none mb-4">&ldquo;</div>
              <p className="relative text-white/85 text-[17px] sm:text-[19px] leading-[1.75] italic mb-6">
                A recovery nonprofit's website has one job that matters more than any other: make sure someone in crisis can find the right door in seconds. Everything else, including the donation flow, gets built around that.
              </p>
              <span className="text-white font-bold text-[14px]">Vareweb Project Note</span>
            </div>
            <div className="grid gap-4">
              {trustItems.map((item, i) => (
                <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-5 flex gap-4 items-start">
                  <div className="w-11 h-11 rounded-xl bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center font-black text-[13px] text-vare-purple flex-shrink-0">{item.badge}</div>
                  <div>
                    <h3 className="text-black dark:text-white font-bold text-[14px] mb-1.5">{item.title}</h3>
                    <p className="text-black/50 dark:text-white/45 text-[12.5px] leading-[1.65]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* More Case Studies */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/40 border-t border-gray-200 dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
            <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.25em]">More Case Studies</span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link href="/portfolio/web-design-agl-drone-imagery" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">Web Design</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">AGL Drone Imagery</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A credibility-first website for a veteran-owned, FAA-certified drone imagery company.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/portfolio/wix-ghl-spoken-med-spa" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">Web Design</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Spoken Med Spa</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A full Wix rebuild paired with GoHighLevel workflows behind every booking.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-pink to-vare-purple-light text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-pink/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Start Your Build</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Running a Nonprofit That Needs a Website{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Built Around Your Whole Mission?</span>
              </h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Vareweb builds nonprofit and small-business websites on GoHighLevel that keep the mission visible while making it easy for people to get help - or give.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Start a Project
                </Link>
                <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                  View More Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
