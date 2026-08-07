'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const IMG = '/portfolio/wix-ghl-spoken-med-spa';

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
    title: 'Four service lines, one website that needed to explain all of them',
    desc: 'Face, Body, Wellness, and the STAAMPS training academy are four different buying decisions. The site had to make each one easy to find without turning the homepage into a wall of treatment names.',
    wide: false,
  },
  {
    label: 'CHALLENGE 02',
    title: 'Bookings and follow-up were running on manual effort',
    desc: 'The Wix site could take an inquiry, but nothing happened automatically after that. Intake, reminders, and re-engagement all depended on someone remembering to do them by hand.',
    wide: false,
  },
  {
    label: 'CHALLENGE 03',
    title: 'The brand needed to read as medical and luxury at the same time',
    desc: 'Spoken Med Spa positions itself as safety-and-science-led but also premium and personal. The design had to hold both without tipping into a clinical, sterile feel.',
    wide: false,
  },
  {
    label: 'CHALLENGE 04',
    title: 'The website and the CRM had to work as one system, not two',
    desc: 'A Wix site and a GoHighLevel automation layer are built on completely different platforms. The brief was to make a lead moving from the website into GHL feel invisible to the client - a single system, not a website plus a separate tool bolted on.',
    wide: true,
  },
];

const changeItems = [
  { n: '01', title: 'Service-first navigation', desc: 'Face, Body, Wellness, and STAAMPS training were each given a clear, dedicated path instead of one long combined services page.' },
  { n: '02', title: 'CRM behind every inquiry', desc: 'Every contact form and booking action on the Wix site now feeds directly into GoHighLevel instead of sitting in a Wix inbox.' },
  { n: '03', title: 'Automated intake and reminders', desc: 'New leads and booked patients move through built GHL workflows automatically - intake follow-up and appointment reminders no longer depend on staff bandwidth.' },
  { n: '04', title: 'Brand consistency across every page', desc: "Spoken's teal identity and \"Revitalized. Authentic. More You.\" positioning were carried through every service page, not just the homepage." },
];

const solutionCards = [
  { tag: 'WIX', title: 'Wix Website Rebuild', desc: 'Rebuilt the site on Wix around the full service catalog rather than a generic med spa template.', bullets: ['Dedicated Face, Body, Wellness sections', 'STAAMPS training academy page', 'Mobile-first service navigation'] },
  { tag: 'GHL', title: 'GoHighLevel Connection', desc: 'Connected the live Wix site to GoHighLevel so every inquiry lands in one CRM instead of a Wix-only inbox.', bullets: ['Website lead capture wired to GHL', 'Centralized contact and pipeline view', 'Single system of record for patients'] },
  { tag: 'FLOW', title: 'Intake Automation', desc: 'Built the workflows that pick up the moment someone submits an inquiry or books a service.', bullets: ['Automated intake follow-up sequence', 'New-lead routing by service interest', 'No manual re-entry between systems'] },
  { tag: 'RMD', title: 'Appointment Reminders', desc: 'Automated reminder workflows built to reduce the manual reminder-call workload on staff.', bullets: ['Automated pre-appointment reminders', 'Reduces reliance on manual phone follow-up', 'Runs the same way every time'] },
  { tag: 'BRD', title: 'Brand System', desc: "Carried Spoken's teal, science-meets-luxury identity across every page and service line.", bullets: ['Consistent teal brand palette', '"Revitalized. Authentic. More You." positioning', 'Photography from the real Snellville location'] },
  { tag: 'EDU', title: 'STAAMPS Academy Page', desc: "Gave Spoken's aesthetics training academy its own structured presence rather than folding it into the spa services.", bullets: ['Botox / filler injection training', 'Dermaplaning & chemical peel training', 'Aesthetic shadowing & business consulting'] },
];

const perfRows = [
  { area: 'Service clarity', issue: 'Four distinct service lines competing for space on one page', approach: 'Dedicated Face, Body, Wellness, and STAAMPS navigation paths' },
  { area: 'Lead handling', issue: 'Inquiries landing in a Wix-only inbox with no CRM behind them', approach: 'Wix site connected directly into GoHighLevel for every inquiry' },
  { area: 'Follow-up consistency', issue: 'Intake and reminders dependent on staff remembering to act', approach: 'Automated intake and appointment reminder workflows built in GHL' },
  { area: 'Brand feel', issue: 'Needed to read as both clinical and premium at once', approach: 'Teal identity and "safety & science" positioning carried through every page' },
];

const processSteps = [
  { n: '01 / DISCOVERY', title: 'Brand & Service Mapping', desc: 'Audited the existing teal brand identity and mapped Face, Body, Wellness, and STAAMPS into a full sitemap.', bullets: ['Service catalog audit', 'Brand asset review', 'Sitemap planning'] },
  { n: '02 / DESIGN', title: 'Wix Website Build', desc: 'Designed and built a responsive Wix site matching the "Revitalized. Authentic. More You." positioning.', bullets: ['Service page templates', 'Mobile-first layout', 'STAAMPS academy page'] },
  { n: '03 / AUTOMATION', title: 'GoHighLevel Workflow Build', desc: 'Connected the site to GoHighLevel and built the intake and reminder automations behind every booking.', bullets: ['Lead capture wiring', 'Intake follow-up workflow', 'Appointment reminder workflow'] },
  { n: '04 / LAUNCH', title: 'QA & Go-Live', desc: 'Tested every service page and the full booking-to-reminder automation chain before launch.', bullets: ['Cross-device testing', 'Workflow test runs', 'Go-live handoff'] },
];

const trustItems = [
  { badge: '4', title: 'Service lines, one system', desc: 'Face, Body, Wellness, and STAAMPS training all run through the same Wix + GHL setup instead of separate tools.' },
  { badge: 'GA', title: 'Snellville, Georgia', desc: 'Serving Snellville, Atlanta, Loganville, Lawrenceville, Lilburn, and Grayson from a single location.' },
  { badge: 'S&S', title: 'Safety & science positioning', desc: 'The brand leads with an "award-winning," safety-and-science-first identity - the site had to carry that tone, not just the treatments.' },
  { badge: 'GHL', title: 'Built for follow-up', desc: 'The GoHighLevel layer means every new inquiry has an automated next step instead of waiting on staff availability.' },
];

export default function SpokenMedSpaCaseStudy() {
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
            <span className="text-black dark:text-white">Spoken Med Spa</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <div className="hero-anim mb-8 opacity-0 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-vare-purple">Case Study</span>
                </span>
                {['Wix', 'Med Spa', 'GoHighLevel Automation'].map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 text-black/45 dark:text-white/45 text-[11px] font-bold">{t}</span>
                ))}
              </div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0">
                We Rebuilt Spoken Med Spa&apos;s Website{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">and Connected It to GoHighLevel</span>
              </h1>
              <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-8 opacity-0">
                Spoken Med Spa needed a Wix website that could carry its full menu of injectables, body contouring, and wellness services under one brand - and the follow-up behind every booking still needed to happen automatically instead of by hand. We built the site and the GoHighLevel workflows that run behind it.
              </p>
              <div className="hero-anim opacity-0 flex flex-wrap gap-3 mb-10">
                <a href="https://www.spokenmedspa.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white text-[13px] font-bold hover:shadow-[0_10px_30px_rgba(99,53,133,0.3)] transition-all">
                  View Live Site <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a href="#impact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white text-[13px] font-bold hover:border-vare-purple hover:text-vare-purple transition-colors">
                  See What We Built
                </a>
              </div>
            </div>

            <div className="hero-anim opacity-0">
              <div className="rounded-[2rem] p-3 bg-white/60 dark:bg-white/[0.04] border border-white dark:border-white/10 shadow-2xl rotate-1">
                <div className="rounded-[1.5rem] overflow-hidden relative bg-[#0b3b3a]">
                  <img src={`${IMG}/hero-treatment-room.jpg`} alt="Treatment room inside the Spoken Med Spa location" loading="eager" className="w-full h-[320px] sm:h-[420px] object-cover" />
                  <div className="absolute left-3 right-3 bottom-3 p-4 rounded-2xl bg-black/75 backdrop-blur-md border border-white/10 text-white">
                    <p className="font-bold text-[13px] mb-1">Spoken Med Spa, Snellville GA</p>
                    <p className="text-white/70 text-[11px] leading-[1.5]">Face, Body, and Wellness treatments, plus the STAAMPS aesthetics training academy - photographed at the real location.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-anim opacity-0 mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
            {[
              { l: 'Client', v: 'Spoken Med Spa' },
              { l: 'Industry', v: 'Medical Spa & Aesthetics' },
              { l: 'Platform', v: 'Wix + GoHighLevel' },
              { l: 'Scope', v: 'Web Design, CRM, Automation' },
              { l: 'Primary Goal', v: 'Automate the booking-to-follow-up chain' },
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
            A website and a CRM working as one system
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            The project covered two layers: a Wix rebuild that gives every service line room to be found, and a GoHighLevel automation layer that picks up the moment a visitor becomes a lead.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { v: '4', unit: '', l: 'Service Lines Rebuilt', d: 'Face, Body, Wellness, and the STAAMPS training academy each given a dedicated, structured section on the new Wix site.' },
              { v: '2', unit: '', l: 'Platforms Connected', d: 'Wix and GoHighLevel wired together so every website inquiry lands directly in the CRM.' },
              { v: '2', unit: '', l: 'Core Workflows Built', d: 'Automated intake follow-up and appointment reminder workflows built inside GoHighLevel.' },
              { v: '6', unit: '', l: 'Service Areas Covered', d: 'Snellville, Atlanta, Loganville, Lawrenceville, Lilburn, and Grayson positioned across the site.' },
            ].map((m, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6">
                <div className="text-3xl sm:text-4xl font-black text-black dark:text-white leading-none mb-3">{m.v}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">{m.unit}</span></div>
                <p className="text-black dark:text-white text-[13px] font-bold mb-2">{m.l}</p>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{m.d}</p>
              </div>
            ))}
          </div>
          <p className="text-black/35 dark:text-white/30 text-[12px] mt-6 leading-[1.6]">Note: these figures describe the scope of what was built and connected during the project, based on the live spokenmedspa.com site and the GoHighLevel workflows delivered - not measured traffic or booking outcomes.</p>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Problem</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            A luxury med spa brand needed a website that could carry the operation behind it
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            A med spa with four service lines is not one business, it is closer to four. Each one needed to be findable, and every booking needed a follow-up system behind it instead of a hope that someone remembers to call.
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
                From a Wix site alone to a Wix + GoHighLevel system
              </h2>
              <p className="relative text-white/75 text-[14px] leading-[1.75]">
                The work focused on connecting the two halves of the business that matter most: the site visitors see, and the follow-up system that keeps a lead from going cold.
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
            A Wix website built for four service lines, backed by GoHighLevel
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            The site had to stay premium and on-brand. The automation behind it had to stay invisible to the patient and dependable for the staff.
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
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">The Live Location &amp; Brand</h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            Real photography from the Snellville location and Spoken&apos;s own brand assets, used across the new Wix site.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5">
            <BrowserFrame
              url="spokenmedspa.com — Treatment Room"
              label="Facility Photography"
              caption="A treatment room at the Snellville location, used on the site to ground the &quot;safety &amp; science&quot; positioning in the real space."
            >
              <img src={`${IMG}/hero-treatment-room.jpg`} alt="Treatment room inside the Spoken Med Spa location" loading="lazy" className="w-full h-[280px] sm:h-[340px] object-cover block" />
            </BrowserFrame>
            <div className="grid grid-rows-2 gap-5">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-6 flex items-center gap-5">
                <img src={`${IMG}/brand-logo.jpg`} alt="Spoken Med Spa logo" loading="lazy" className="w-20 h-20 object-cover rounded-xl flex-shrink-0" />
                <div>
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Brand Mark</p>
                  <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">The teal Spoken Med Spa logo, carried across the Wix site and used as the site favicon.</p>
                </div>
              </div>
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-6 flex items-center gap-5">
                <img src={`${IMG}/award-best-of-gwinnett-2025.jpeg`} alt="Voted Best of Gwinnett 2025 award graphic" loading="lazy" className="w-20 h-20 object-cover rounded-xl flex-shrink-0" />
                <div>
                  <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Trust Signal</p>
                  <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">Spoken&apos;s &quot;Voted Best of Gwinnett 2025&quot; recognition, referenced on the live site as a trust signal.</p>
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
            What the rebuild was structured to fix
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-10">
            A med spa website has to sell a feeling as much as a treatment. We built around the operational gaps that were costing staff time, not just the visual refresh.
          </p>

          <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
            <div className="hidden lg:grid grid-cols-[1fr_1.6fr_1.6fr] bg-gray-100 dark:bg-white/[0.04]">
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black/40 dark:text-white/35">Area</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black/40 dark:text-white/35 border-l border-gray-200 dark:border-white/[0.06]">Before</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10 border-l border-gray-200 dark:border-white/[0.06]">Vareweb Build Approach</div>
            </div>
            {perfRows.map((row, i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr_1.6fr] border-t border-gray-200 dark:border-white/[0.06] bg-white dark:bg-transparent">
                <div className="px-5 py-4 lg:py-3.5 flex items-center">
                  <span className="text-vare-purple font-bold text-[13px]">{row.area}</span>
                </div>
                <div className="px-5 py-3 lg:py-3.5 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/[0.04]">
                  <p className="text-[11px] font-bold text-black/35 dark:text-white/30 mb-1 lg:hidden">Before</p>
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
            Brand and service mapping first, then the Wix build, then the GoHighLevel automation layer, then a full QA pass before go-live.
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
                A med spa website has to do two jobs the visitor never sees separately: sell the treatment, and make sure the follow-up actually happens. Getting the CRM right behind the scenes matters as much as the design in front of it.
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
            <Link href="/portfolio/ghl-heard-recovery-nonprofit" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">GHL Automation</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">HEARD / Still Standing RCO</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A donation-first GoHighLevel website for a Southwest Arkansas recovery nonprofit.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/portfolio/ghl-automation-yola-fawaz-chiropractic" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">GHL Automation</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Dr. Yola Fawaz Chiropractic</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">From voicemail and no-shows to a chiropractic practice running on autopilot.</p>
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
                Need a Website and CRM That Actually{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Work as One System?</span>
              </h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Vareweb builds websites and connects them to GoHighLevel so every inquiry gets a real follow-up system behind it - not just a contact form.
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
