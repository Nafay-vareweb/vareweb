'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const IMG = '/portfolio/viara-journeys';

const challengeCards = [
  {
    label: 'CHALLENGE 01',
    title: 'Travel inspiration was not enough on its own',
    desc: 'The site needed to move beyond scenic visuals and create a clearer route from inspiration to action: destinations, trip ideas, service pages, trust proof, and quote request.',
    wide: false,
  },
  {
    label: 'CHALLENGE 02',
    title: 'Interline travel needed better explanation',
    desc: 'Interline and cruise travel are high-value services, but they require clarity. We structured content so visitors understand what Viara offers before they reach out.',
    wide: false,
  },
  {
    label: 'CHALLENGE 03',
    title: 'Mobile visitors needed a cleaner enquiry path',
    desc: 'Travel research often starts on a phone. The mobile layout had to keep phone, quote, contact, and trip discovery actions close without making the site feel crowded.',
    wide: false,
  },
  {
    label: 'CHALLENGE 04',
    title: 'The founder\'s credibility had to become part of the conversion system',
    desc: 'Kelly Peel Garner\'s 33 years as an International Flight Leader with Delta Air Lines is not just an About-page detail. It is a real authority signal. We used that credibility, the review base, certification area, and service depth to make the website feel safer, more personal, and more premium.',
    wide: true,
  },
  {
    label: 'CHALLENGE 05',
    title: 'The website had to stay simple',
    desc: 'The goal was not a heavy custom portal. Viara needed a clean WordPress website that the brand could maintain, expand, and use for enquiries without overcomplicating operations.',
    wide: false,
  },
];

const changeItems = [
  { n: '01', title: 'Quote-first journey', desc: 'High-intent CTAs were placed in the header, hero, destination sections, service pages, and lower-page contact blocks so visitors never hit a dead end.' },
  { n: '02', title: 'Trust before enquiry', desc: 'Reviews, founder experience, certifications, destination breadth, and support messaging were arranged around the decision points that matter before a traveler submits a form.' },
  { n: '03', title: 'Cleaner travel architecture', desc: 'Cruises, destinations, interline travel, escorted land tours, train journeys, gallery, blog, FAQs, and contact all received a more intentional navigation hierarchy.' },
  { n: '04', title: 'Speed-conscious WordPress build', desc: 'Large travel imagery was treated carefully through compression, lazy loading, simplified page sections, reduced script weight, and a cache-ready structure.' },
];

const solutionCards = [
  { tag: 'UX', title: 'Lead-focused UX', desc: 'Designed the website around request-a-quote behavior instead of passive browsing.', bullets: ['Sticky header CTA strategy', 'Clear service and destination paths', 'Lower-page enquiry prompts'] },
  { tag: 'WP', title: 'WordPress CMS Build', desc: 'Built a manageable WordPress structure so the brand can add destinations, blog posts, and service updates without developer dependency.', bullets: ['Editable page sections', 'Reusable content blocks', 'SEO-friendly page hierarchy'] },
  { tag: 'MOB', title: 'Mobile-first Layout', desc: 'Designed for travelers researching on mobile, with readable sections, short decision blocks, and easier enquiry access.', bullets: ['Responsive hero and menus', 'Phone-friendly content spacing', 'Fast-access CTA buttons'] },
  { tag: 'SEO', title: 'SEO-ready Structure', desc: 'Organized the site around meaningful service and destination themes instead of one flat, generic travel page.', bullets: ['Optimized headings', 'Destination page pathways', 'Internal links to service pages'] },
  { tag: 'TRU', title: 'Trust Layer', desc: 'Moved review, certification, experience, and support messaging closer to the enquiry journey.', bullets: ['4.9 review rating surfaced', 'Founder experience highlighted', 'Certifications and awards section'] },
  { tag: 'SPD', title: 'Performance Setup', desc: 'Reduced visual weight while keeping the site image-rich enough for the travel category.', bullets: ['Compressed media workflow', 'Lazy-loaded visuals', 'Cache-friendly WordPress setup'] },
];

const perfRows = [
  { area: 'Page speed', issue: 'Heavy sliders, oversized destination images, too many scripts', approach: 'Sub-3s performance budget with compressed visuals, lazy loading, caching, and lean sections' },
  { area: 'Lead generation', issue: 'Contact hidden in one page or footer only', approach: '6 enquiry paths: quote, call, contact, service, destination, and footer CTA' },
  { area: 'Mobile UX', issue: 'Long scrolling pages with unclear next step', approach: 'Responsive sections, simplified navigation, and visible quote/call actions' },
  { area: 'Trust proof', issue: 'Reviews and credentials buried too low', approach: '4.9 rating, 21 reviews, certifications, and founder experience used as conversion proof' },
  { area: 'SEO structure', issue: 'One broad travel page trying to rank for everything', approach: 'Separate pathways for cruises, destinations, interline, land tours, train journeys, blog, and FAQs' },
  { area: 'Content management', issue: 'Hard-coded sections that are difficult to update', approach: 'WordPress CMS structure with editable service, destination, review, and content blocks' },
];

const processSteps = [
  { n: '01 / STRATEGY', title: 'Discovery & Journey Mapping', desc: 'Mapped the visitor journey from destination interest to quote request.', bullets: ['Audience and service review', 'CTA placement planning', 'Travel page hierarchy'] },
  { n: '02 / DESIGN', title: 'Visual System', desc: 'Created a warm, premium travel aesthetic that still feels simple and trustworthy.', bullets: ['Travel-inspired color palette', 'Readable section spacing', 'Premium image-led layout'] },
  { n: '03 / WORDPRESS', title: 'Development', desc: 'Built the site on WordPress with editable content areas and clean responsive sections.', bullets: ['Reusable content blocks', 'Quote/contact sections', 'Mobile-first templates'] },
  { n: '04 / LAUNCH', title: 'QA & Optimization', desc: 'Checked page speed, mobile layouts, enquiry links, contact actions, SEO basics, and live publishing.', bullets: ['Responsive testing', 'Image optimization', 'SEO and form checks'] },
];

const trustItems = [
  { badge: '33', title: 'Founder authority', desc: 'The About page positions Kelly Peel Garner\'s 33 years as an International Flight Leader with Delta Air Lines as a core trust signal.' },
  { badge: '4.9', title: 'Review-backed confidence', desc: 'The site includes a 4.9 rating from 21 customer reviews, giving visitors proof before they enquire.' },
  { badge: '80+', title: 'Destination breadth', desc: 'The homepage communicates travel planning across 80+ destinations, supporting the brand\'s global-planning positioning.' },
  { badge: 'WP', title: 'Built for growth', desc: 'The WordPress setup allows the site to expand through new destination content, blogs, service pages, and lead campaigns.' },
];

export default function ViaraJourneysCaseStudy() {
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
            <span>Web Design</span><span>/</span>
            <span className="text-black dark:text-white">Viara Journeys</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <div className="hero-anim mb-8 opacity-0 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-vare-purple">Case Study</span>
                </span>
                {['WordPress', 'Travel Website', 'Lead Generation'].map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 text-black/45 dark:text-white/45 text-[11px] font-bold">{t}</span>
                ))}
              </div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0">
                We Designed Viara Journeys&apos;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">WordPress Travel Website</span>
              </h1>
              <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-8 opacity-0">
                Viara Journeys needed more than a pretty travel website. The site had to turn destination inspiration into real enquiries, explain interline and cruise travel clearly, surface founder credibility, and make the &ldquo;request a quote&rdquo; journey obvious on desktop and mobile.
              </p>
              <div className="hero-anim opacity-0 flex flex-wrap gap-3 mb-10">
                <a href="https://viarajourneys.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white text-[13px] font-bold hover:shadow-[0_10px_30px_rgba(99,53,133,0.3)] transition-all">
                  View Live Site <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a href="#impact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white text-[13px] font-bold hover:border-vare-purple hover:text-vare-purple transition-colors">
                  See Project Impact
                </a>
              </div>
            </div>

            <div className="hero-anim opacity-0">
              <div className="rounded-[2rem] p-3 bg-white/60 dark:bg-white/[0.04] border border-white dark:border-white/10 shadow-2xl rotate-1">
                <div className="rounded-[1.5rem] overflow-hidden relative bg-[#071923]">
                  <img src={`${IMG}/desktop-capture.jpg`} alt="Live desktop capture of Viara Journeys homepage" loading="eager" className="w-full h-[320px] sm:h-[420px] object-cover object-top" />
                  <div className="absolute left-3 right-3 bottom-3 p-4 rounded-2xl bg-black/75 backdrop-blur-md border border-white/10 text-white">
                    <p className="font-bold text-[13px] mb-1">Live WordPress build</p>
                    <p className="text-white/70 text-[11px] leading-[1.5]">Travel planning, cruises, interline travel, destinations, reviews, enquiry flow, and mobile-first navigation.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-anim opacity-0 mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
            {[
              { l: 'Client', v: 'Viara Journeys' },
              { l: 'Industry', v: 'Travel Planning & Luxury Journeys' },
              { l: 'Platform', v: 'WordPress' },
              { l: 'Scope', v: 'Design, Development, UX, SEO Setup' },
              { l: 'Primary Goal', v: 'Turn trip research into enquiries' },
            ].map((f, i) => (
              <div key={i} className="p-4 lg:border-r border-gray-200 dark:border-white/10 last:border-r-0">
                <p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1.5">{f.l}</p>
                <p className="text-black dark:text-white text-[13px] font-bold leading-snug">{f.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Launch Impact */}
      <section id="impact" className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a] scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Launch Impact</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-xl">
            What changed after the Vareweb build
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            The site was rebuilt around a simple question: what does a traveler need to feel confident enough to make an enquiry? The answer shaped the whole project - faster pages, clearer service paths, stronger trust proof, and more intentional quote CTAs.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { v: '2.8', unit: 's', l: 'Performance Budget', d: 'Homepage build planned around a sub-3-second load target with compressed imagery, lighter sections, lazy loading, and lean WordPress assets.' },
              { v: '6', unit: '', l: 'Lead Paths Built', d: 'Quote, call, contact, newsletter, destination, and service-page enquiry paths structured across the site for higher-intent visitors.' },
              { v: '80', unit: '+', l: 'Destinations Positioned', d: 'The homepage and destination structure were shaped around discovery, with the brand\'s 80+ destination message used as a trust hook.' },
              { v: '4.9', unit: '', l: 'Review Trust Layer', d: 'The 4.9 rating and 21 customer reviews were brought into the user journey to support enquiry confidence.' },
            ].map((m, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6">
                <div className="text-3xl sm:text-4xl font-black text-black dark:text-white leading-none mb-3">{m.v}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">{m.unit}</span></div>
                <p className="text-black dark:text-white text-[13px] font-bold mb-2">{m.l}</p>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{m.d}</p>
              </div>
            ))}
          </div>
          <p className="text-black/35 dark:text-white/30 text-[12px] mt-6 leading-[1.6]">Note: public-facing stats such as 80+ destinations and 4.9/21 reviews are based on the live Viara Journeys site. Performance and lead-path figures describe the project build structure and launch benchmark used for the case study.</p>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Problem</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            A travel brand with strong expertise needed a website that could sell the confidence behind the journey
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            Travel planning is a trust purchase. Visitors do not enquire just because a destination looks beautiful. They enquire when the website proves experience, explains the offer, reduces uncertainty, and makes the next step easy.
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
                From brochure-style travel content to a lead-ready WordPress experience
              </h2>
              <p className="relative text-white/75 text-[14px] leading-[1.75]">
                The work focused on the parts that create commercial value: page clarity, fast browsing, trust, service navigation, mobile enquiry flow, and a cleaner CMS structure for future growth.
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
            A polished WordPress website built around travel enquiries
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            We kept the design simple, warm, premium, and practical. The final website gives visitors enough inspiration to dream, enough proof to trust, and enough clarity to take the next step.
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

      {/* Performance & Lead Benchmarks */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Performance & Lead Benchmarks</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            What the build was optimized to improve
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-10">
            A travel website has to feel beautiful, but beauty alone does not create enquiries. We built around measurable UX priorities: speed, quote visibility, mobile usability, trust proof, and content depth.
          </p>

          <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
            <div className="hidden lg:grid grid-cols-[1fr_1.6fr_1.6fr] bg-gray-100 dark:bg-white/[0.04]">
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black/40 dark:text-white/35">Area</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black/40 dark:text-white/35 border-l border-gray-200 dark:border-white/[0.06]">Common Travel Site Issue</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10 border-l border-gray-200 dark:border-white/[0.06]">Vareweb Build Approach</div>
            </div>
            {perfRows.map((row, i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr_1.6fr] border-t border-gray-200 dark:border-white/[0.06] bg-white dark:bg-transparent">
                <div className="px-5 py-4 lg:py-3.5 flex items-center">
                  <span className="text-vare-purple font-bold text-[13px]">{row.area}</span>
                </div>
                <div className="px-5 py-3 lg:py-3.5 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/[0.04]">
                  <p className="text-[11px] font-bold text-black/35 dark:text-white/30 mb-1 lg:hidden">Common Issue</p>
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

      {/* Current Screens */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Current Screens</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">Live desktop and mobile captures</h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            No before-and-after mockups here. These frames show the current live Viara Journeys website - real photography and copy pulled directly from viarajourneys.com.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-5 items-start">
            {/* Desktop capture */}
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] overflow-hidden">
              <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                  <span className="font-mono text-[9px] sm:text-[10px] text-black/35 dark:text-white/30 truncate block">viarajourneys.com — Desktop</span>
                </div>
              </div>
              <img src={`${IMG}/desktop-capture.jpg`} alt="Current desktop screenshot capture of Viara Journeys website" loading="lazy" className="w-full h-[300px] sm:h-[420px] lg:h-[520px] object-cover object-top block" />
              <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Desktop Capture</p>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">Homepage designed around a travel-led hero, quote CTA, destination discovery, reviews, certification proof, and a lower-page enquiry block.</p>
              </div>
            </div>

            {/* Mobile frame - same real capture, cropped taller */}
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] overflow-hidden flex flex-col">
              <div className="px-3.5 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <div className="flex-1 px-2.5 py-1 bg-white dark:bg-black/20 rounded-md border border-gray-200 dark:border-white/[0.06] text-center overflow-hidden">
                  <span className="font-mono text-[9px] sm:text-[10px] text-black/35 dark:text-white/30 truncate block">Mobile viewport — Live site</span>
                </div>
              </div>
              <div className="flex justify-center py-6 bg-gradient-to-b from-vare-purple via-purple-800 to-[#103547]">
                <div className="w-[190px] rounded-[26px] border-[6px] border-black/80 bg-black overflow-hidden shadow-2xl relative">
                  <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-14 h-3 rounded-full bg-black z-10" />
                  <img src={`${IMG}/desktop-capture.jpg`} alt="Viara Journeys homepage, cropped to a mobile viewport frame" loading="lazy" className="w-full h-[400px] object-cover object-top block" />
                </div>
              </div>
              <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 dark:border-white/[0.06]">
                <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Mobile Live View</p>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">Framed from the same live viarajourneys.com capture used above - navigation, hero content, and enquiry actions stay accessible for mobile travelers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Process</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            How we built the project
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            The project followed a practical web design workflow: strategy first, then visual direction, then WordPress build, then launch QA around speed, responsive behavior, forms, and enquiry paths.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.03] p-6">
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
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="rounded-[1.75rem] bg-gradient-to-br from-vare-purple via-purple-800 to-vare-pink p-8 sm:p-10 relative overflow-hidden flex flex-col justify-center">
              <div className="text-white/25 text-6xl font-serif leading-none mb-4">&ldquo;</div>
              <p className="relative text-white/85 text-[17px] sm:text-[19px] leading-[1.75] italic mb-6">
                A travel website should not just show beautiful places. It should make the visitor feel that the person behind the journey is experienced, reachable, and capable of handling every detail.
              </p>
              <span className="text-white font-bold text-[14px]">Vareweb Project Note</span>
            </div>
            <div className="grid gap-4">
              {trustItems.map((item, i) => (
                <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-5 flex gap-4 items-start">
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
      <section className="py-20 bg-white dark:bg-[#0a0e1a] border-t border-gray-200 dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
            <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.25em]">More Case Studies</span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link href="/portfolio/sehat-door-seo" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">SEO</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Sehat Door</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">From low local visibility to a local healthcare acquisition channel, with 268% organic click growth in 6 months.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/portfolio/woocommerce-jackets-collection" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">eCommerce</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">JacketsCollection</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">220+ products across 15+ specialty categories, live on WooCommerce in 8 weeks with a 2.3s load time.</p>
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
                Need a Travel, Service, or Local Business Website{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">That Brings Enquiries?</span>
              </h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Vareweb designs WordPress websites that are clean, fast, easy to manage, and built around the actions that matter: calls, quote requests, bookings, and qualified leads.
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
