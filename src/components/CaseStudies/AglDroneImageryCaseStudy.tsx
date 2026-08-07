'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const IMG = '/portfolio/web-design-agl-drone-imagery';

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
    title: 'Ten-plus services, and no single obvious "main" one',
    desc: 'Thermal imaging, aerial photo/video, 2D/3D mapping, roofing documentation, stockpile assessment, insurance claims support, and public safety work all needed a clear home instead of one long list.',
    wide: false,
  },
  {
    label: 'CHALLENGE 02',
    title: 'Serious credentials needed to read as trust, not jargon',
    desc: 'FAA Part 107, an A&P license, FCC licensing, and UAS thermography certification mean a lot to an insurance adjuster or a construction manager - but only if the site presents them clearly instead of listing acronyms.',
    wide: false,
  },
  {
    label: 'CHALLENGE 03',
    title: 'The founder\'s background is the actual differentiator',
    desc: 'Dominick Schilleci is a retired U.S. Coast Guard Senior Chief and former FAA Aviation Safety Inspector. That is not a bio footnote - for safety-critical aerial work, it is the reason a client should choose AGL over a hobbyist with a drone.',
    wide: false,
  },
  {
    label: 'CHALLENGE 04',
    title: 'Different industries needed to see themselves on the site immediately',
    desc: 'A roofing contractor, an insurance adjuster, a real estate agent, and an emergency response coordinator all need drone services for different reasons. The site had to speak to each of them without becoming five separate websites.',
    wide: true,
  },
];

const changeItems = [
  { n: '01', title: 'Certifications moved to the front', desc: 'FAA Part 107, A&P license, FCC license, and UAS Thermography certification presented as primary trust signals, not an About-page afterthought.' },
  { n: '02', title: 'Services grouped by industry', desc: 'Real estate, construction, insurance, public safety, and agriculture each given a clear path instead of one long undifferentiated service list.' },
  { n: '03', title: 'Veteran-owned identity built into the core message', desc: "Dominick's Coast Guard and FAA Aviation Safety Inspector background is positioned as the reason for AGL's safety-first approach, not a separate bio section." },
  { n: '04', title: 'A single, clear path to contact', desc: 'Every service page leads back to the same straightforward next step: get in touch for a quote.' },
];

const solutionCards = [
  { tag: 'WEB', title: 'Website Design & Build', desc: "Designed and built the site structure around AGL's actual service categories rather than a generic drone-company template.", bullets: ['Service-first homepage structure', 'Industry-specific service pages', 'Mobile-first layout for on-site clients'] },
  { tag: 'CRD', title: 'Credentials as Trust Signals', desc: "Gave Dominick's certifications a dedicated, prominent presence instead of burying them in a bio paragraph.", bullets: ['FAA Part 107 Certified UAS Pilot', 'A&P License & FCC License', 'UAS Thermography Certification'] },
  { tag: 'IMG', title: 'Aerial & Thermal Services', desc: 'Structured the core imaging services so each one is easy to find on its own.', bullets: ['Aerial photography & videography', 'Thermal / infrared imaging', '2D orthomosaic & 3D site models'] },
  { tag: 'IND', title: 'Industry-Specific Pages', desc: 'Organized services by the industries that actually hire AGL, instead of one generic capabilities list.', bullets: ['Real estate & property marketing', 'Roofing, construction & insurance claims', 'Public safety & emergency response'] },
  { tag: 'VET', title: 'Veteran-Owned Positioning', desc: "Built Dominick's Coast Guard and FAA background into the site's core trust narrative.", bullets: ['Retired U.S. Coast Guard Senior Chief', 'Former FAA Aviation Safety Inspector', 'Veteran-owned business designation'] },
  { tag: 'GHL', title: 'GoHighLevel Platform', desc: 'Built the site on GoHighLevel to keep the website and contact intake on a single platform.', bullets: ['Single-platform website build', 'Contact & quote request intake', 'Straightforward path to updates'] },
];

const perfRows = [
  { area: 'Service clarity', issue: 'Ten-plus services risk turning into one undifferentiated list', approach: 'Services grouped by industry: real estate, construction, insurance, public safety, agriculture' },
  { area: 'Credential visibility', issue: 'FAA Part 107, A&P, and thermography certifications easy to bury in an About page', approach: 'Certifications surfaced as primary trust signals across the site' },
  { area: 'Founder credibility', issue: "Dominick's Coast Guard / FAA Aviation Safety Inspector background is a real differentiator, not just a bio line", approach: 'Safety-first, veteran-owned positioning built into the core messaging' },
  { area: 'Contact clarity', issue: 'Multiple industries need a fast, obvious way to request a quote', approach: 'One consistent contact / quote path repeated across every service page' },
];

const processSteps = [
  { n: '01 / AUDIT', title: 'Credentials & Service Audit', desc: 'Catalogued every certification - FAA Part 107, A&P, FCC, UAS Thermography - and every service line before structuring the site.', bullets: ['Certification inventory', 'Full service-line audit', 'Industry use-case mapping'] },
  { n: '02 / DESIGN', title: 'Trust-First Layout Design', desc: "Designed a homepage and service structure that leads with Dominick's aviation safety background instead of generic drone marketing.", bullets: ['Trust-signal placement', 'Service-by-industry structure', 'Mobile-first layout'] },
  { n: '03 / BUILD', title: 'Build & Service Page Development', desc: 'Built dedicated sections for real estate, construction, insurance, and public safety use cases.', bullets: ['GoHighLevel site build', 'Industry service pages', 'Contact / quote intake setup'] },
  { n: '04 / LAUNCH', title: 'QA & Launch', desc: 'Tested every service section and contact path before taking the site live.', bullets: ['Cross-device testing', 'Contact path testing', 'Go-live handoff'] },
];

const trustItems = [
  { badge: 'USCG', title: 'Retired Coast Guard Senior Chief', desc: "Dominick Schilleci's military aviation safety background sits at the center of AGL's positioning, not on a separate About page." },
  { badge: 'FAA', title: 'Former FAA Safety Inspector', desc: "AGL's safety-first approach is backed by Dominick's prior role as an FAA Aviation Safety Inspector." },
  { badge: '6', title: 'Certifications surfaced', desc: 'FAA Part 107, A&P license, FCC license, UAS Thermography, USCG Auxiliary RPIC, and OSHA certification all given visibility.' },
  { badge: 'NC', title: 'Elizabeth City, NC', desc: 'Based in Elizabeth City, North Carolina, serving real estate, construction, insurance, agriculture, and public safety clients.' },
];

export default function AglDroneImageryCaseStudy() {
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
            <span className="text-black dark:text-white">AGL Drone Imagery</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <div className="hero-anim mb-8 opacity-0 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-vare-purple">Case Study</span>
                </span>
                {['Web Design', 'GoHighLevel', 'Drone Services'].map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 text-black/45 dark:text-white/45 text-[11px] font-bold">{t}</span>
                ))}
              </div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0">
                We Built a Credibility-First Website{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">for AGL Drone Imagery</span>
              </h1>
              <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-8 opacity-0">
                AGL Drone Imagery is run by Dominick Schilleci, a retired U.S. Coast Guard Senior Chief and former FAA Aviation Safety Inspector, offering thermal imaging, aerial photography, and site inspection services. The site needed to put his safety credentials front and center while making a wide service range easy to navigate.
              </p>
              <div className="hero-anim opacity-0 flex flex-wrap gap-3 mb-10">
                <a href="https://agldroneimagery.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white text-[13px] font-bold hover:shadow-[0_10px_30px_rgba(99,53,133,0.3)] transition-all">
                  View Live Site <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a href="#impact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white text-[13px] font-bold hover:border-vare-purple hover:text-vare-purple transition-colors">
                  See What We Built
                </a>
              </div>
            </div>

            <div className="hero-anim opacity-0">
              <div className="rounded-[2rem] p-3 bg-white/60 dark:bg-white/[0.04] border border-white dark:border-white/10 shadow-2xl rotate-1">
                <div className="rounded-[1.5rem] overflow-hidden relative bg-[#12203a]">
                  <img src={`${IMG}/hero-drone-operator.jpg`} alt="Dominick Schilleci operating a drone in the field for AGL Drone Imagery" loading="eager" className="w-full h-[320px] sm:h-[420px] object-cover object-top" />
                  <div className="absolute left-3 right-3 bottom-3 p-4 rounded-2xl bg-black/75 backdrop-blur-md border border-white/10 text-white">
                    <p className="font-bold text-[13px] mb-1">AGL Drone Imagery, Elizabeth City NC</p>
                    <p className="text-white/70 text-[11px] leading-[1.5]">Founder Dominick Schilleci, FAA Part 107 Certified UAS Pilot, on a live inspection flight.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-anim opacity-0 mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
            {[
              { l: 'Client', v: 'AGL Drone Imagery LLC' },
              { l: 'Industry', v: 'Aerial Imaging / UAS Services' },
              { l: 'Platform', v: 'GoHighLevel' },
              { l: 'Scope', v: 'Web Design, Site Structure' },
              { l: 'Primary Goal', v: 'Turn certifications into contact requests' },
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
            A service catalog and a credentials page, working together
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            The build had to do two things equally well: make a wide range of aerial services easy to browse, and make Dominick's safety credentials impossible to miss.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { v: '10', unit: '+', l: 'Service Lines Structured', d: 'From thermal imaging and 3D site models to roofing documentation and public safety support, each given a clear place on the site.' },
              { v: '6', unit: '', l: 'Certifications Surfaced', d: 'FAA Part 107, A&P, FCC, UAS Thermography, USCG Auxiliary RPIC, and OSHA certification presented as trust signals.' },
              { v: '5', unit: '', l: 'Industries Served', d: 'Real estate, construction, insurance, public safety, and agriculture each given service framing suited to that audience.' },
              { v: '1', unit: '', l: 'Founder Story, Built In', d: "Dominick's Coast Guard and FAA Aviation Safety Inspector background positioned as the site's core trust signal." },
            ].map((m, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6">
                <div className="text-3xl sm:text-4xl font-black text-black dark:text-white leading-none mb-3">{m.v}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">{m.unit}</span></div>
                <p className="text-black dark:text-white text-[13px] font-bold mb-2">{m.l}</p>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{m.d}</p>
              </div>
            ))}
          </div>
          <p className="text-black/35 dark:text-white/30 text-[12px] mt-6 leading-[1.6]">Note: these figures describe the service lines and certifications organized during the build, based on the live agldroneimagery.com site - not measured traffic or lead outcomes.</p>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Problem</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            A technical, safety-critical business that needed to look like one
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            Drone services live or die on trust. An insurance adjuster or a construction manager hiring a UAS operator wants to see licensing and discipline, not just aerial photos.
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
                From a generic drone site to a safety-first, industry-organized one
              </h2>
              <p className="relative text-white/75 text-[14px] leading-[1.75]">
                The work focused on making Dominick's aviation safety background impossible to miss, and making every service easy to find by the industry that actually needs it.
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
            A website structured around trust, then services
          </h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            Credentials first, then a service catalog organized the way clients actually think about the work - by industry, not by drone jargon.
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
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">The Founder &amp; The Credentials</h2>
          <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mb-12">
            Real photography of Dominick Schilleci in the field, pulled directly from agldroneimagery.com - the same imagery used to build trust before a visitor ever picks up the phone.
          </p>

          <div className="flex flex-col gap-5">
            <BrowserFrame
              url="agldroneimagery.com — Field Operations"
              label="Live Site Photography"
              caption="Dominick operating a drone on-site, with the marked landing pad and service vehicle visible - the primary trust image used on the live site."
            >
              <img src={`${IMG}/hero-drone-operator.jpg`} alt="Dominick Schilleci operating a drone in the field for AGL Drone Imagery" loading="lazy" className="w-full h-[300px] sm:h-[380px] object-cover object-top block" />
            </BrowserFrame>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <BrowserFrame
                url="agldroneimagery.com — Founder"
                label="Founder Portrait"
                caption="Dominick Schilleci on-site, wearing AGL safety gear over an active job."
              >
                <img src={`${IMG}/owner-portrait.webp`} alt="Portrait of Dominick Schilleci, founder of AGL Drone Imagery, in safety gear" loading="lazy" className="w-full h-[200px] object-cover block" />
              </BrowserFrame>
              <BrowserFrame
                url="agldroneimagery.com — Certification"
                label="FAA Credential"
                caption="The FAA Certified Remote Pilot seal, one of the credentials surfaced as a trust signal on the site."
              >
                <img src={`${IMG}/faa-certification.webp`} alt="FAA Certified Remote Pilot badge" loading="lazy" className="w-full h-[200px] object-contain bg-white block" />
              </BrowserFrame>
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-6 flex flex-col items-center justify-center text-center">
                <img src={`${IMG}/brand-logo.png`} alt="AGL Drone Imagery LLC logo" loading="lazy" className="w-20 h-20 object-contain mb-3" />
                <p className="font-mono text-[9px] font-bold text-vare-purple uppercase tracking-[0.1em] mb-1">Brand Mark</p>
                <p className="text-black/45 dark:text-white/40 text-[11.5px] leading-[1.5]">The AGL Drone Imagery logo used site-wide.</p>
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
            A UAS services company sells trust as much as imagery. We built around the specific gaps that keep a technical, safety-first business from converting visitors into quote requests.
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
            Credentials and service audit first, then a trust-first layout, then the build, then a full QA pass before launch.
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
                When the work itself is safety-critical, the website's job is to prove that before anyone picks up the phone. Certifications, licensing, and a real aviation background do more for conversion than any drone footage reel.
              </p>
              <span className="text-white font-bold text-[14px]">Vareweb Project Note</span>
            </div>
            <div className="grid gap-4">
              {trustItems.map((item, i) => (
                <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-5 flex gap-4 items-start">
                  <div className="w-11 h-11 rounded-xl bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center font-black text-[12px] text-vare-purple flex-shrink-0">{item.badge}</div>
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
            <Link href="/portfolio/wix-ghl-spoken-med-spa" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">Web Design</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Spoken Med Spa</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A full Wix rebuild paired with GoHighLevel workflows behind every booking.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/portfolio/ghl-heard-recovery-nonprofit" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">GHL Automation</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">HEARD / Still Standing RCO</h3>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A donation-first GoHighLevel website for a Southwest Arkansas recovery nonprofit.</p>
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
                Run a Technical or Safety-Critical Business That Needs a Website{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">People Actually Trust?</span>
              </h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Vareweb builds websites that put your real credentials and experience to work - turning licensing and expertise into contact requests, not just a bio page.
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
