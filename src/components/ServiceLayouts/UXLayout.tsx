'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, Users, MousePointerClick, LayoutGrid, Activity, SplitSquareHorizontal } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceBlogSection from '../ServiceBlogSection';

gsap.registerPlugin(ScrollTrigger);

function HeroWireframeSlider() {
  const [reveal, setReveal] = useState(50);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setReveal(pct);
  };

  useEffect(() => {
    const onMove = (e: MouseEvent) => { if (dragging.current) updateFromClientX(e.clientX); };
    const onUp = () => { dragging.current = false; };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
  }, []);

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
      <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
        <span className="text-xs text-black/55 dark:text-white/50 ml-2">Wireframe → Final UI</span>
      </div>
      <div
        ref={trackRef}
        className="relative h-[260px] select-none cursor-ew-resize"
        onMouseDown={(e) => { dragging.current = true; updateFromClientX(e.clientX); }}
        onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
      >
        {/* Final UI layer (base) */}
        <div className="absolute inset-0 p-5">
          <span className="text-[9px] font-bold text-vare-purple uppercase tracking-widest mb-3 block">UI - Final Design</span>
          <div className="space-y-2.5">
            <div className="h-2.5 w-1/3 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink" />
            <div className="h-2 w-1/4 rounded bg-black/10 dark:bg-white/10" />
            <div className="h-16 rounded-xl bg-gradient-to-br from-vare-purple/15 to-vare-pink/10 border border-vare-purple/20 mt-3" />
            <div className="h-2 w-2/3 rounded bg-black/10 dark:bg-white/10 mt-3" />
            <div className="h-2 w-1/2 rounded bg-black/8 dark:bg-white/8" />
          </div>
        </div>
        {/* Wireframe layer - full size, clipped visually with clip-path so inner % widths stay correct */}
        <div
          className="absolute inset-0 p-5 bg-gray-100 dark:bg-[#0d1225]"
          style={{ clipPath: `inset(0 ${100 - reveal}% 0 0)` }}
        >
          <span className="text-[9px] font-bold text-black/60 dark:text-white/55 uppercase tracking-widest mb-3 block whitespace-nowrap">UX - Wireframe</span>
          <div className="space-y-2.5">
            <div className="h-2.5 w-1/3 rounded-full border border-dashed border-black/25 dark:border-white/25" />
            <div className="h-2 w-1/4 rounded border border-dashed border-black/15 dark:border-white/15" />
            <div className="h-16 rounded-xl border border-dashed border-black/20 dark:border-white/20 mt-3" />
            <div className="h-2 w-2/3 rounded border border-dashed border-black/15 dark:border-white/15 mt-3" />
            <div className="h-2 w-1/2 rounded border border-dashed border-black/10 dark:border-white/10" />
          </div>
        </div>
        {/* Border line on the clip edge */}
        <div className="absolute top-0 bottom-0 w-0.5 bg-vare-purple/60 pointer-events-none" style={{ left: `calc(${reveal}% - 1px)` }} />
        {/* Drag handle circle */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-vare-purple flex items-center justify-center shadow-lg pointer-events-none z-10" style={{ left: `${reveal}%` }}>
          <SplitSquareHorizontal className="w-4 h-4 text-white" />
        </div>
      </div>
      <div className="px-5 py-3 border-t border-gray-200 dark:border-white/[0.06] text-center">
        <p className="text-xs text-black/55 dark:text-white/50">Drag the divider to compare wireframe vs. final UI</p>
      </div>
    </div>
  );
}

const researchMethods = [
  { id: 'interviews', label: 'User Interviews', icon: Users, finding: '"I never know if I\'m on the right page - I always second-guess whether I clicked the right thing."', insight: 'Navigation labels don\'t match the user\'s mental model of the product - a structural IA problem no amount of visual polish fixes.' },
  { id: 'usability', label: 'Usability Testing', icon: MousePointerClick, finding: '4 out of 5 users missed the primary checkout CTA entirely on the first pass.', insight: 'Visual weight and Fitts\'s Law are both working against the most important action on the page - something a static screenshot never reveals.' },
  { id: 'cardsort', label: 'Card Sorting', icon: LayoutGrid, finding: 'Users consistently grouped "Pricing" under "Support," not "Products."', insight: 'The site\'s information architecture reflects the internal org chart, not how users think. Pricing is a pre-purchase question, not a support resource.' },
  { id: 'heatmap', label: 'Heatmap Analysis', icon: Activity, finding: '0% of clicks were on the hero CTA. 38% were on a secondary element nobody intended to be a focal point.', insight: 'Visual hierarchy is pulling users to the wrong element. A finding impossible to make without behavior data - unverifiable from intuition alone.' },
];

function ResearchMethodExplorer() {
  const [revealed, setRevealed] = useState<string[]>([]);
  const [active, setActive] = useState<string | null>(null);

  const reveal = (id: string) => {
    if (revealed.includes(id) || active) return;
    setActive(id);
    setTimeout(() => { setRevealed(prev => [...prev, id]); setActive(null); }, 800);
  };
  const resetAll = () => { setRevealed([]); setActive(null); };
  const allRevealed = revealed.length === researchMethods.length;

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="flex items-center gap-3"><Activity className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">UX Research Method Explorer</span></div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-black/55 dark:text-white/50">{revealed.length}/{researchMethods.length} explored</span>
          {revealed.length > 0 && <button onClick={resetAll} className="text-[10px] text-vare-purple font-bold hover:underline">Reset</button>}
        </div>
      </div>
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {researchMethods.map((m) => {
          const Icon = m.icon;
          const isRevealed = revealed.includes(m.id);
          const isActive = active === m.id;
          return (
            <div key={m.id} onClick={() => reveal(m.id)} className={`rounded-xl border p-4 transition-all duration-500 ${isRevealed ? 'border-vare-purple/20 bg-vare-purple/5 dark:bg-vare-purple/10' : 'border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] cursor-pointer hover:border-vare-purple/20'}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${isRevealed ? 'bg-vare-purple text-white' : 'bg-gray-100 dark:bg-white/[0.06] text-black/30 dark:text-white/20'}`}>
                    {isActive ? <div className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <span className="text-black dark:text-white text-sm font-bold">{m.label}</span>
                </div>
                {!isRevealed && !isActive && <span className="text-[9px] text-vare-purple font-bold">Click</span>}
              </div>
              <div className={`overflow-hidden transition-all duration-500 ${isRevealed ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="text-black/60 dark:text-white/50 text-[13px] italic leading-[1.6] mb-2">{m.finding}</p>
                <p className="text-vare-purple text-[11px] font-bold leading-[1.5]">→ {m.insight}</p>
              </div>
            </div>
          );
        })}
      </div>
      {allRevealed && (
        <div className="px-6 pb-6">
          <div className="p-5 rounded-xl bg-gradient-to-r from-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/10 dark:to-vare-pink/10 border border-vare-purple/15 text-center">
            <p className="text-black dark:text-white font-bold text-sm mb-1">4 research methods, 4 real findings</p>
            <p className="text-black/60 dark:text-white/55 text-xs mb-4">This is what gets discovered before a single pixel of final UI gets designed</p>
            <Link href="/contact" className="inline-flex px-6 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-xs font-bold rounded-full hover:shadow-lg transition-all">Get a Free UX Audit</Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function UXLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.ux-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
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
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <nav className="ux-fade flex items-center gap-2 text-[13px] text-black/60 dark:text-white/60 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span><span>Web Design</span><span>/</span>
                <span className="text-black dark:text-white">UI/UX Design</span>
              </nav>
              <div className="ux-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">UI/UX Design Services</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">Dallas, TX</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">2026</span>
                </span>
              </div>
              <h1 className="ux-fade text-[clamp(2rem,4vw,3rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                UI/UX Design Services Built to Be Used <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">- Not Just Looked At</span>
              </h1>
              <p className="ux-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[520px]">
                Vareweb delivers ui ux design services grounded in real user research, validated information architecture, and tested flows - for businesses in Texas and across the USA. A site that looks great in a portfolio screenshot and a site users can actually navigate without friction are not automatically the same thing.
              </p>
              <div className="ux-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free UX Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">See Our Process</Link>
              </div>
              <div className="ux-fade flex flex-wrap items-end gap-8 sm:gap-12">
                {[{v:'120+',l:'UX engagements delivered'},{v:'+68%',l:'Avg. task completion lift'},{v:'5+',l:'Usability tests per project'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            {/* Interactive Wireframe → UI Slider */}
            <div className="ux-fade hidden lg:block">
              <HeroWireframeSlider />
            </div>
          </div>
        </div>
      </section>

      {/* Platform bar */}
      <section className="py-5 sm:py-6 border-y border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 sm:justify-between">
          <span className="text-xs font-bold text-black/75 dark:text-white/75 uppercase tracking-[0.15em] flex-shrink-0">UX Research Methods We Use</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['User Interviews','Usability Testing','Card Sorting','Heatmap Analysis','A/B Testing'].map(p => (
              <span key={p} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: UX Research Method Explorer ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ux-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">
              See What Each Research Method <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Actually Uncovers</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 mt-4 max-w-xl mx-auto">Click each method to reveal the type of finding it typically surfaces. This is the research layer that most ui ux web design services skip entirely - and the layer where the most impactful design improvements actually come from.</p>
          </div>
          <div className="ux-fade"><ResearchMethodExplorer /></div>
        </div>
      </section>

      {/* ─── Six Ways ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ux-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Good-Looking Sites Still Frustrate Users</span></h2>
          </div>
          <div className="ux-fade rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-10 max-w-2xl">
            <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">A site can be visually polished and still fail at its actual job - because visual design and usability are distinct disciplines. One determines how a screen looks. The other determines whether someone can accomplish what they came to do.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'Pretty in a Screenshot, Frustrating in Practice',d:'A design that photographs beautifully for a portfolio, but that real users struggle to actually navigate. The problem is that Jakob\'s Law - users spend most of their time on other sites - means expectations are shaped by patterns elsewhere, not by the designer\'s intentions, and beautiful doesn\'t automatically mean intuitive.',fix:'Design for task completion first, then apply visual polish - never in reverse.',fixd:' Usability problems are invisible in static screenshots but immediately visible the first time a real user tries to complete a task under observation.'},
              {n:'Pain Point 02',t:'Design Decisions Made From Opinion, Not Behavior',d:'"I think users would prefer this layout" as a substitute for evidence about how people actually behave - because no one conducted a user interview or ran a usability test before the wireframes were finalized. The result is design that reflects the team\'s mental model rather than the user\'s.',fix:'Ground every significant design decision in real user research',fixd:' - interviews, behavior data, and card sorting - rather than stakeholder intuition alone. Research is what converts assumption into evidence, and evidence is what makes ui/ux design services actually improve outcomes.'},
              {n:'Pain Point 03',t:'Users Can\'t Find What They Came For',d:'Not a visual design problem - a structural one. Navigation labels that make internal sense but not to a first-time visitor, and content organized around the company org chart instead of user intent. This is an information architecture problem, and it won\'t be solved by a visual refresh.',fix:'Build information architecture around user intent',fixd:', validated with real card sorting and tree testing before any wireframe is locked. The difference between navigation that makes sense to users and navigation that makes sense to the team is almost always measurable in task completion rate.'},
              {n:'Pain Point 04',t:'Friction in the Flows That Actually Cost Money',d:'The homepage gets intensive design attention, while checkout, signup, or demo booking - the flows where revenue actually happens - receive whatever design effort is left. Yet a 1% improvement in checkout completion rate is almost always worth more than a perfect homepage hero animation.',fix:'Prioritize critical conversion flows in the UX design process.',fixd:' Every point of friction in checkout or signup has a direct, calculable cost. Every point of friction on the homepage usually does not. Our ui/ux design services scope around where the business outcome actually lives.'},
              {n:'Pain Point 05',t:'Every Page Feels Like a Different Product',d:'Buttons, spacing, and interactive components styled inconsistently across pages - some styled by one designer, others by another, others by a developer improvising - with no design system holding the experience together. The result is a product that feels assembled, not designed.',fix:'Build a real design system with documented components, spacing tokens, and interaction patterns',fixd:' - so the product feels like one coherent experience as it grows, and so developers implement consistently without improvising per-component decisions.'},
              {n:'Pain Point 06',t:'Assumptions Never Tested Until After Launch',d:'Every design decision is implicitly a hypothesis about how users will behave. Most products ship with those hypotheses entirely untested - which means the feedback arrives in the form of post-launch analytics, support tickets, and a frustrated product team wondering why conversion is lower than expected.',fix:'Run usability testing at prototype stage, before development investment is locked in.',fixd:' Catching a confusing checkout step during testing costs an hour of design revision. Catching it after launch costs weeks of development work, plus the conversions lost in between.'},
            ].map((p,i) => (
              <div key={i} className="ux-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="inline-flex px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider mb-4">{p.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{p.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7] mb-5">{p.d}</p>
                <div className="flex items-start gap-2.5 pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                  <div className="w-6 h-6 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0 mt-0.5"><span className="text-[8px] font-black text-vare-purple">FIX</span></div>
                  <p className="text-black/65 dark:text-white/55 text-[13px] leading-[1.6]"><strong className="text-vare-purple">{p.fix}</strong>{p.fixd}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Approach (text only) ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ux-fade">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Good Design Is a Hypothesis <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Until It&apos;s Actually Tested</span></h2>
            <div className="rounded-xl border-l-2 border-vare-purple/30 bg-gray-100 dark:bg-white/[0.03] p-5 mb-6">
              <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">Every design decision is implicitly a bet about how users will behave. The difference between effective ux/ui design services and the alternative is mostly about how many of those bets get validated with real users before launch, versus discovered to be wrong after. A lot of &ldquo;UX design&rdquo; in practice is really just visual design with a different label - wireframes that go straight from a single designer&apos;s intuition to final mockups, with no research in between and no testing afterward. That&apos;s not a failure of visual quality; it&apos;s a failure of process. It means nobody checked whether real users can actually understand and navigate what got built.</p>
            </div>
            <p className="text-black/65 dark:text-white/60 text-base leading-[1.75]">As a ui ux design services company that has run 120+ UX engagements across retail, SaaS, healthcare, and service businesses, we treat research and usability testing as core to the work - not optional extras cut when timelines get tight. Our ui ux design agency process is built around at least five usability tests per project, card sorting and tree testing to validate information architecture before wireframes are finalized, and System Usability Scale scoring to measure what actually changed. The result is design grounded in evidence, not designer preference - and outcomes that show up in conversion data, not just in how the new site photographs.</p>
          </div>
        </div>
      </section>

      {/* ─── UX and UI Are Related ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ux-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Clearing Up the Confusion</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">UX and UI Are Related. <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">They&apos;re Not the Same Thing.</span></h2>
          </div>
          <div className="ux-fade rounded-xl border-l-2 border-vare-purple/30 bg-white dark:bg-white/[0.03] p-5 mb-10 max-w-3xl">
            <p className="text-black/75 dark:text-white/65 text-base leading-[1.7]">UX (user experience) is the structure, flow, and logic of a product - how someone moves through it and accomplishes a task. UI (user interface) is the visual layer built on top of that structure. Good ui/ux design services require both. Good UI on a bad UX foundation is still a frustrating product.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {name:'UX - User Experience',sub:'The structure underneath everything visible',items:['User research and interviews - understanding what people actually need, not what stakeholders assume they need','Information architecture - organizing content and navigation around user intent, validated with card sorting and tree testing','User flows and journey mapping - mapping the complete path from entry point to task completion','Wireframing and prototyping - testable structure before visual design is locked in','Usability testing - real users on real flows, with SUS scoring and task completion rate measurement']},
              {name:'UI - User Interface',sub:'The visual layer built on top of validated UX structure',items:['Visual design and branding - a distinct, ownable aesthetic system that reflects the brand without undermining usability','Typography and color systems - type scales, color tokens, and contrast ratios that hold together at scale and meet WCAG accessibility standards','Component and design systems - a documented component library that lets the product grow consistently without ad hoc styling decisions','Micro-interactions and animation - motion that communicates state changes and guides attention without adding cognitive load','Responsive visual layouts - ui ux web design services delivered pixel-perfect across every screen size, not just the design file breakpoints']},
            ].map((c,i) => (
              <div key={i} className="ux-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-r from-gray-100/50 to-transparent dark:from-white/[0.02]">
                  <h3 className="text-black dark:text-white font-black text-lg">{c.name}</h3>
                  <p className="text-black/60 dark:text-white/55 text-[13px] mt-1">{c.sub}</p>
                </div>
                <div className="p-6">
                  <ul className="space-y-2">{c.items.map((it,j) => <li key={j} className="flex items-start gap-2 text-sm text-black/65 dark:text-white/55"><span className="mt-1 text-vare-purple">→</span>{it}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── What's Included ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ux-fade mb-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">UI/UX Design Services Engagement</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Research, structure, visual design, and validation - the full discipline in one engagement, not just the visual layer handed off after a brief discovery call.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'RES',t:'User Research',d:'User interviews, behavior analysis, heatmap review, and competitive research that ground design decisions in real evidence - not assumptions about how the team thinks users behave. Research is the difference between design that fixes the real problem and design that fixes the assumed one.'},
              {code:'IA',t:'Information Architecture',d:'Navigation and content structure built around how users actually think and search for information - validated with card sorting and tree testing before wireframes are written. IA built around internal logic rather than user mental models is the most common invisible cause of low task completion rates.'},
              {code:'WFP',t:'Wireframing and Prototyping',d:'Low-fidelity wireframes that establish structure and content hierarchy, evolved into clickable prototypes that can be tested with real users before final visual design is committed to. Testing a prototype costs a fraction of testing a launched feature.'},
              {code:'UI',t:'Visual UI Design',d:'A polished, original visual system applied on top of validated structure - not the starting point of the process. When visual design comes after the structure is tested, it enhances an experience that already works. When it comes first, it polishes something that may not.'},
              {code:'DS',t:'Design System Documentation',d:'A documented component library, design token set, and interaction pattern guide, so the product stays visually and functionally consistent as it grows - and developers implement consistently without per-component improvisation. Delivered in Figma with handoff notes for every component.'},
              {code:'TST',t:'Usability Testing',d:'Five or more real users testing real flows on prototypes before launch, with SUS scoring and task completion rates as primary metrics. Findings feed directly back into design revisions. This is the component that converts design assumptions into verified outcomes - and the component most ui ux design services skip.'},
            ].map((c,i) => (
              <div key={i} className="ux-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Process + Stats ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ux-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Research <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">to a Tested Experience</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Research',t:'Discovery and User Research',d:'User interviews, behavior data review, heatmap analysis, and competitive research build a real understanding of users and their mental models before any screens get designed. For Texas clients competing in specific local markets, this step also includes regional market behavior analysis - since user behavior in Dallas or Houston can differ meaningfully from national averages.'},
              {n:'02 / Structure',t:'IA and Wireframing',d:'Information architecture validated with card sorting and tree testing, then translated into wireframes that establish content hierarchy and user flow logic. Structure is tested with real users before visual design begins, so feedback at this stage costs design revisions rather than development rework.'},
              {n:'03 / Design',t:'Visual UI Design',d:'The visual system gets built on top of validated structure, with a documented design system establishing component patterns, spacing tokens, and color systems that hold together as the product scales. Design tokens and Figma component libraries delivered alongside final screens.'},
              {n:'04 / Test',t:'Usability Testing and Refinement',d:'Real users test real flows on high-fidelity prototypes before any development work is committed, with task completion rates and SUS scores documenting what changed. Findings feed back into design refinements, so the final handoff is a tested experience - not an untested hypothesis dressed in finished visual design.'},
            ].map((s,i) => (
              <div key={i} className="ux-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{s.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'120+',l:'UX Engagements Delivered'},{v:'+68%',l:'Avg. Task Completion Lift'},{v:'5+',l:'Usability Tests Per Project'},{v:'4.9/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="ux-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/55 dark:text-white/50 text-xs mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ux-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Research, <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Real Usability Gains</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">A sample of UI/UX design services engagements across retail, healthcare, and SaaS clients. All numbers are post-launch, measured against verified baselines before the redesign shipped.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {tag:'Furniture and Interior · Redesign',client:'Aurelio Home',s1:'+178%',s1l:'Conversion Rate',s2:'-41%',s2l:'Cart Abandonment',q:'"Usability testing caught checkout friction we never would have found on our own - because we all knew how the checkout worked."',qa:'Aurelio Home'},
              {tag:'Healthcare · Patient Portal',client:'CareSync Medical',s1:'+72%',s1l:'Task Completion Rate',s2:'-55%',s2l:'Support Tickets',q:'"Patients stopped calling to ask how to book an appointment. They just could."',qa:'CareSync Medical'},
              {tag:'SaaS · Dashboard',client:'InsightFlow Analytics',s1:'+90%',s1l:'Trial Signups',s2:'4.8/5',s2l:'SUS Usability Rating',q:'"New users finally understand the product in their first session - instead of needing three support calls to get started."',qa:'InsightFlow Analytics'},
            ].map((cs,i) => (
              <div key={i} className="ux-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-br from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent">
                  <div className="flex gap-2">
                    <div className="flex-1 rounded-md bg-gray-200 dark:bg-white/[0.04] border border-gray-300 dark:border-white/[0.06] h-12 p-1.5 space-y-1"><div className="h-1 w-2/3 rounded bg-black/10 dark:bg-white/15" /><div className="h-1 w-1/2 rounded bg-black/10 dark:bg-white/15" /></div>
                    <div className="flex-1 rounded-md bg-gradient-to-br from-vare-purple/15 to-vare-pink/10 border border-vare-purple/20 h-12 p-1.5 space-y-1"><div className="h-1 w-2/3 rounded bg-gradient-to-r from-vare-purple to-vare-pink" /><div className="h-1 w-1/2 rounded bg-black/10 dark:bg-white/15" /></div>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em]">{cs.tag}</span>
                  <h3 className="text-black dark:text-white font-bold text-base mt-1 mb-4">{cs.client}</h3>
                  <div className="flex gap-6 mb-4">
                    <div><span className="text-vare-purple text-xl font-black">{cs.s1}</span><p className="text-black/55 dark:text-white/50 text-xs mt-0.5">{cs.s1l}</p></div>
                    <div><span className="text-vare-purple text-xl font-black">{cs.s2}</span><p className="text-black/55 dark:text-white/50 text-xs mt-0.5">{cs.s2l}</p></div>
                  </div>
                  <div className="pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                    <p className="text-black/60 dark:text-white/55 text-[13px] italic leading-[1.6]">{cs.q}</p>
                    <p className="text-black/55 dark:text-white/45 text-xs mt-2">- {cs.qa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center"><Link href="/portfolio" className="inline-flex px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">View All Case Studies</Link></div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ux-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">UI/UX Design <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-3 text-sm">Straight answers to the questions we hear most often from new clients.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'Our site already looks good - why would we need UX work?',a:'Visual quality and usability are genuinely different disciplines. A site can look polished and still confuse users, bury key actions, or lose people at checkout - problems that never show up in a screenshot but show up directly in your conversion data. UI/UX design services address both layers: the visual quality, and the structural usability that determines whether someone can accomplish what they came to do.'},
              {q:'Do we really need user research, or can we just go with best practices?',a:'Best practices are a reasonable baseline but generic by definition - they can\'t account for your specific users, your product\'s quirks, or your industry\'s particular mental models. Jakob\'s Law tells you that users spend most of their time on other sites, so they arrive with expectations shaped by those experiences. Research tells you where your product\'s specific user experience actually diverges from those expectations, which is where the most valuable UX improvements almost always live.'},
              {q:'How does usability testing actually work?',a:'Real users - ideally people who match your actual target audience - attempt specific tasks on a prototype or live site while we observe where they hesitate, get confused, or fail to complete the task. We measure task completion rate and System Usability Scale (SUS) score as primary metrics, then translate observed friction into specific, prioritized design fixes before launch. Catching a confusing checkout step at the prototype stage costs an hour of design revision. Catching it post-launch costs development time, plus every conversion lost in between.'},
              {q:'Can you improve UX on our existing site without a full redesign?',a:'Often, yes. A UX audit and targeted usability testing frequently identify specific high-impact friction points - a confusing checkout step, navigation labels that don\'t match user mental models, a primary CTA with insufficient visual hierarchy - that get fixed without touching the rest of the site. The audit tells us where the leverage is. We fix what\'s actually costing conversions, not rebuild what\'s already working.'},
              {q:'How long does a full UI/UX design services engagement take?',a:'Research and information architecture typically take 2 to 3 weeks, with card sorting and tree testing running in parallel. Wireframing and prototyping takes another 2 to 3 weeks. Visual UI design takes 3 to 4 weeks, with usability testing woven throughout rather than only at the end. Total timeline varies based on product complexity and the number of testing cycles required before structure is locked.'},
              {q:'Do you design the UI too, or just the UX strategy?',a:'Both - we never hand off a wireframe and walk away. The same team carries the validated structure through to final visual design, so nothing gets lost in translation between UX strategy and UI execution. Our ux/ui design services cover the full discipline, from initial research to a documented design system the development team can build from without ambiguity.'},
              {q:'Do you provide ui ux design services in Texas?',a:'Yes. Vareweb provides ui ux design services in Texas for businesses in Dallas-Fort Worth, Houston, Austin, San Antonio, Plano, and across the state, as well as clients throughout the USA. Our ui ux design services in Texas engagements follow the same research-first process, validated IA, and usability testing standard as our national work. Every engagement gets the same research depth and testing rigor regardless of location.'},
              {q:'Are you a ui ux design agency based in Texas?',a:'Yes. Vareweb is a ui ux design agency headquartered in Dallas, Texas, delivering ui/ux design services to businesses across Texas and throughout the USA. As a Texas-based ui ux design services company, we have completed 120+ UX engagements across retail, SaaS, healthcare, and service-based businesses. If you\'re looking for a ui ux design agency with verifiable usability testing results and a genuine research-first process, reach out for a free UX audit.'},
              {q:'What makes your ui ux design services company different from other agencies?',a:'Most agencies offering ui ux design services treat UX as a label applied to wireframing, not a research discipline. The difference in our process is specific: we run at least five usability tests per project, use card sorting and tree testing to validate information architecture before wireframes are locked, and report outcomes in task completion rate and System Usability Scale scores rather than showing before-and-after screenshots. Design decisions are grounded in evidence, not designer preference.'},
              {q:'Do you offer ui ux design services usa-wide?',a:'Yes. While Vareweb is headquartered in Dallas, Texas, we deliver ui ux design services usa-wide, with clients throughout the USA working with our team remotely. Our ui ux web design services are fully distributed-delivery capable: user interviews, card sorting, and usability testing all run remotely with genuine participants, and design reviews happen in Figma with real-time collaboration. Location doesn\'t affect process quality or testing rigor.'},
            ].map((faq,i) => (
              <div key={i} className="ux-fade">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-6 text-left">
                  <span className={`text-base font-bold transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{faq.q}</span>
                  <span className={`text-vare-purple transition-transform duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openFaq === i ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceBlogSection
        keyword="UX design user experience"
        heading="UX Design"
        accentText="Insights"
        fadeClass="ux-fade"
        className="bg-gray-50 dark:bg-[#0d1225]/50"
      />

      {/* ─── CTA ─── */}
      <section className="py-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Your Project</span></span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out Where Users Are <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Actually Getting Stuck</span></h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">Get a free UX audit and see exactly where real users hesitate, get confused, or give up on your site - from a Dallas-based ui ux design agency that grounds every recommendation in research, not opinion.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free UX Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free UX Audit','Real User Testing','No Long-Term Lock-In'].map((t,i) => (
                  <span key={i} className="text-black/50 dark:text-white/45 text-xs">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
