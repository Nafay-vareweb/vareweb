'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function GHLMeridianRoofingCaseStudy() {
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
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="hero-anim flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4 opacity-0">
                <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
                <span>GHL Automation</span><span>/</span>
                <span className="text-black dark:text-white">Meridian Roofing</span>
              </nav>
              <div className="hero-anim mb-8 opacity-0">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-vare-purple">GHL Automation Case Study</span>
                </span>
              </div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0 max-w-3xl">
                From Missed Calls to a{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Fully Automated Lead Machine</span>
              </h1>
              <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-12 opacity-0 max-w-2xl">
                Meridian Roofing was paying to generate leads and losing them before anyone picked up the phone. Here&apos;s how we built a GHL automation system that responds to every lead in under a minute - and what it did to their monthly close rate.
              </p>
              <div className="hero-anim flex flex-wrap gap-8 sm:gap-12 pt-8 border-t border-gray-200 dark:border-white/[0.06] opacity-0">
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Client</p><p className="text-black dark:text-white text-sm font-bold">Meridian Roofing</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Industry</p><p className="text-black dark:text-white text-sm font-bold">Home Services / Roofing</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Location</p><p className="text-black dark:text-white text-sm font-bold">Dallas–Fort Worth, TX</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Timeline</p><p className="text-black dark:text-white text-sm font-bold">6 Weeks to Go-Live</p></div>
                <div>
                  <p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Services</p>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {['GHL Setup','CRM Pipeline','Automation','Funnel Build','Reputation'].map(s=>(
                      <span key={s} className="px-2 py-0.5 rounded-full bg-vare-purple/8 dark:bg-vare-purple/15 text-vare-purple text-[10px] font-bold border border-vare-purple/15 dark:border-vare-purple/25">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Bar */}
          <section className="py-14 bg-white dark:bg-[#0a0e1a] border-b border-gray-100 dark:border-white/[0.04]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  {v:'312%',l:'More booked appointments',sub:'in 90 days'},
                  {v:'47s',l:'Average lead response time',sub:'vs. 4–6 hour industry avg'},
                  {v:'$284K',l:'Revenue tracked through',sub:'GHL pipelines'},
                  {v:'89',l:'New Google reviews',sub:'in 6 months'},
                ].map((s,i)=>(
                  <div key={i} className="text-center">
                    <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-1">{s.v}</div>
                    <div className="text-black dark:text-white text-[11px] font-bold mb-0.5">{s.l}</div>
                    <div className="text-black/35 dark:text-white/30 text-[10px]">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 01 The Problem */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered header */}
              <div className="text-center mb-14">
                <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-5">The Problem</p>
                <h2 className="text-3xl md:text-[2.6rem] font-black text-black dark:text-white leading-[1.15] mb-5">
                  Good Leads Were Dying Before<br />Anyone Called Them Back
                </h2>
                <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mx-auto">
                  Meridian had real inbound volume - Google Ads running, calls coming in, form fills happening. The problem was everything that happened after that.
                </p>
              </div>

              {/* Three cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    label: 'PROBLEM 01',
                    title: 'Leads Went Cold Before a Human Replied',
                    desc: 'The average response time to a new inbound lead was 4 hours and 20 minutes. By then, the homeowner had already called two other roofers. Speed-to-lead is everything in home services - and they were losing every race.',
                    quote: '"We\'d get 15 form fills on a Monday morning and by the time we called them back, half had already booked someone else."',
                    isQuote: true,
                  },
                  {
                    label: 'PROBLEM 02',
                    title: 'No Follow-Up System Beyond One Phone Call',
                    desc: 'If the first call went unanswered, the lead was essentially dead. No SMS follow-up, no email nurture, no reminder to the sales rep. The entire follow-up process relied on individual reps remembering to try again - which they didn\'t.',
                    quote: 'Data showed 68% of booked jobs required 3+ touchpoints before the customer committed. They were doing one.',
                    isQuote: false,
                  },
                  {
                    label: 'PROBLEM 03',
                    title: 'Zero Pipeline Visibility or Revenue Forecasting',
                    desc: 'There was no CRM. Leads lived in Gmail, sticky notes, and a shared spreadsheet that was 3 weeks out of date. The owner had no idea how many active leads were in play, where they were stuck, or what the next month\'s revenue looked like.',
                    quote: '12 Google reviews after 4 years in business - reputation was invisible to anyone searching online.',
                    isQuote: false,
                  },
                ].map((card, i) => (
                  <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                    <div className="h-[3px] w-full bg-gradient-to-r from-vare-purple to-vare-pink flex-shrink-0" />
                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-vare-purple mb-4">{card.label}</p>
                      <h3 className="text-black dark:text-white font-bold text-[15px] leading-[1.45] mb-4">{card.title}</h3>
                      <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.72] mb-5 flex-1">{card.desc}</p>
                      {/* Quote / stat box */}
                      <div className="rounded-xl bg-gray-100 dark:bg-black/20 border border-gray-200 dark:border-white/[0.06] px-4 py-3.5">
                        <p className={`text-[12px] leading-[1.65] text-black/55 dark:text-white/50 ${card.isQuote ? 'italic' : ''}`}>{card.quote}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* GHL Explainer */}
          <section className="py-16 bg-gradient-to-r from-vare-purple/5 via-vare-pink/3 to-vare-purple/5 dark:from-vare-purple/10 dark:via-vare-pink/5 dark:to-vare-purple/10 border-y border-vare-purple/10 dark:border-vare-purple/15">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center text-lg">⚡</div>
                <div>
                  <h3 className="text-black dark:text-white font-black text-[15px] mb-2">What is GoHighLevel Automation?</h3>
                  <p className="text-black/55 dark:text-white/50 text-[14px] leading-[1.75]">
                    GHL (GoHighLevel) is an all-in-one CRM and automation platform built for service businesses. It handles lead capture, follow-up sequences, appointment booking, pipeline management, reputation management, and client communication - all from one dashboard. For home service companies like Meridian, it replaces 5–7 separate tools with a single connected system.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 02 Five Systems */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-14">
                <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">THE GHL STACK WE BUILT</p>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">
                  Five Systems.{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">One Platform.</span>
                </h2>
                <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-xl mx-auto">
                  Every piece of the Meridian automation system was built inside GoHighLevel - no third-party patchwork, no Zapier duct tape. One login. One source of truth.
                </p>
              </div>

              {/* 3+2 grid */}
              <div className="grid grid-cols-6 gap-4">
                {/* Card 1 */}
                <div className="col-span-6 md:col-span-2 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 flex flex-col">
                  <div className="w-9 h-9 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center text-lg mb-5">📱</div>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">Missed Call Text-Back</h3>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-5">Any missed call triggers an instant personalized SMS within 60 seconds - keeping the conversation open before the lead ever considers calling a competitor.</p>
                  <div className="space-y-2 mb-6 flex-1">
                    {['Fires in under 60 seconds, 24/7','Personalized with caller\'s name via GHL dynamic values','Direct link to booking calendar embedded in SMS','Separate flows for first-time vs. returning callers'].map((b,i)=>(
                      <div key={i} className="flex gap-2 items-start">
                        <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                        <span className="text-black/45 dark:text-white/40 text-[12px] leading-[1.5]">{b}</span>
                      </div>
                    ))}
                  </div>
                  <span className="inline-block self-start px-3 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold">↑ 47s avg response time</span>
                </div>

                {/* Card 2 */}
                <div className="col-span-6 md:col-span-2 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 flex flex-col">
                  <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-white/[0.06] border border-gray-200 dark:border-white/[0.1] flex items-center justify-center text-lg mb-5">📋</div>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">6-Touch Lead Nurture Sequence</h3>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-5">If a lead doesn&apos;t book on first contact, they enter a 5-day sequence of SMS and email touchpoints - educational, non-salesy, timed to match typical decision windows for roofing jobs.</p>
                  <div className="space-y-2 mb-6 flex-1">
                    {['Day 0: Instant SMS + email with estimate link','Day 1: "How to spot storm damage" educational SMS','Day 2: Follow-up email with social proof','Day 3: Final offer SMS with urgency framing','Day 5: Manual task created for rep if still unbooked'].map((b,i)=>(
                      <div key={i} className="flex gap-2 items-start">
                        <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                        <span className="text-black/45 dark:text-white/40 text-[12px] leading-[1.5]">{b}</span>
                      </div>
                    ))}
                  </div>
                  <span className="inline-block self-start px-3 py-1.5 rounded-full bg-vare-purple/10 dark:bg-vare-purple/15 border border-vare-purple/20 dark:border-vare-purple/25 text-vare-purple text-[11px] font-bold">68% sequence open rate</span>
                </div>

                {/* Card 3 */}
                <div className="col-span-6 md:col-span-2 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 flex flex-col">
                  <div className="w-9 h-9 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center text-lg mb-5">📅</div>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">Appointment Booking Calendar</h3>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-5">Replaced Calendly. Native GHL calendar with round-robin assignment, buffer times, and automatic confirmation + reminder sequences - no manual scheduling required.</p>
                  <div className="space-y-2 mb-6 flex-1">
                    {['Embedded in landing page, SMS links, and email CTAs','Auto-confirmation SMS + email on booking','24hr and 2hr reminder sequences pre-appointment','No-show re-booking automation'].map((b,i)=>(
                      <div key={i} className="flex gap-2 items-start">
                        <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                        <span className="text-black/45 dark:text-white/40 text-[12px] leading-[1.5]">{b}</span>
                      </div>
                    ))}
                  </div>
                  <span className="inline-block self-start px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold">No-show rate dropped 41%</span>
                </div>

                {/* Card 4 */}
                <div className="col-span-6 md:col-span-3 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 flex flex-col">
                  <div className="w-9 h-9 rounded-lg bg-orange-500/10 dark:bg-orange-500/15 border border-orange-500/20 dark:border-orange-500/25 flex items-center justify-center text-lg mb-5">📊</div>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">3-Stage CRM Pipeline</h3>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-5">Built a clean visual pipeline with three core stages - New Lead, Estimate Booked, Job Closed - with opportunity values attached to every contact so the owner could see real revenue potential at a glance.</p>
                  <div className="space-y-2 mb-6 flex-1">
                    {['Automated stage movement on SMS reply or calendar booking','Opportunity values pulled through to revenue reporting','Stale lead alerts if a contact hasn\'t moved in 5 days','Rep assignment rules based on job type and zip code'].map((b,i)=>(
                      <div key={i} className="flex gap-2 items-start">
                        <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                        <span className="text-black/45 dark:text-white/40 text-[12px] leading-[1.5]">{b}</span>
                      </div>
                    ))}
                  </div>
                  <span className="inline-block self-start px-3 py-1.5 rounded-full border border-gray-300 dark:border-white/20 text-black/50 dark:text-white/60 text-[11px] font-bold">First real pipeline visibility ever</span>
                </div>

                {/* Card 5 */}
                <div className="col-span-6 md:col-span-3 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 flex flex-col">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/20 dark:border-amber-500/25 flex items-center justify-center text-lg mb-5">⭐</div>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">Post-Job Review Request Automation</h3>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-5">When a job is marked complete in the pipeline, a review request SMS fires 48 hours later - friendly, one-tap, with a direct Google review link. No manual asking. No forgetting.</p>
                  <div className="space-y-2 mb-6 flex-1">
                    {['Triggers automatically on pipeline stage change to "Job Closed"','SMS first, email follow-up 3 days later if no review','Personalised with client name + job address','Negative sentiment filter (rating question before review link)'].map((b,i)=>(
                      <div key={i} className="flex gap-2 items-start">
                        <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                        <span className="text-black/45 dark:text-white/40 text-[12px] leading-[1.5]">{b}</span>
                      </div>
                    ))}
                  </div>
                  <span className="inline-block self-start px-3 py-1.5 rounded-full bg-vare-purple/8 dark:bg-gradient-to-r dark:from-vare-purple/20 dark:to-vare-pink/15 border border-vare-purple/20 dark:border-vare-purple/25 text-vare-purple dark:text-vare-purple-light text-[11px] font-bold">12 → 89 Google reviews in 6 months</span>
                </div>
              </div>
            </div>
          </section>

          {/* 03 Lead Journey */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0c0f1e]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Header */}
              <div className="text-center mb-14">
                <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">HOW THE AUTOMATION WORKS</p>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">
                  The Full Lead Journey,{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Mapped</span>
                </h2>
                <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-xl mx-auto">
                  From the moment a lead comes in to the moment a Google review lands - every step is automated, tracked, and logged inside GHL.
                </p>
              </div>

              {/* Trigger source buttons */}
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {[
                  {icon:'📞', label:'Missed Call'},
                  {icon:'📋', label:'Form Submit'},
                  {icon:'💬', label:'Ad Lead Form'},
                ].map((s,i)=>(
                  <div key={i} className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.04] text-black dark:text-white shadow-sm dark:shadow-none text-sm font-bold">
                    <span className="text-base">{s.icon}</span>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>

              {/* Arrow down */}
              <div className="flex justify-center mb-8">
                <div className="flex flex-col items-center">
                  <div className="w-px h-8 bg-gradient-to-b from-vare-purple/60 to-vare-purple/20" />
                  <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-vare-purple" />
                </div>
              </div>

              {(() => {
                const steps = [
                  {n:'1',label:'INSTANT',icon:'⚡',title:'Instant SMS Response',desc:'Fires within 60 seconds. Personalized, with booking link.',pill:'< 60 seconds',pillLight:'bg-emerald-50 border-emerald-200 text-emerald-700',pillDark:'dark:bg-emerald-500/15 dark:border-emerald-500/25 dark:text-emerald-400',active:true},
                  {n:'2',label:'BOOK',icon:'📅',title:'Calendar Booking',desc:'Lead clicks link → selects time → auto-confirmed instantly.',pill:'Auto-assign rep',pillLight:'bg-purple-50 border-purple-200 text-vare-purple',pillDark:'dark:bg-vare-purple/15 dark:border-vare-purple/25 dark:text-vare-purple-light',active:false},
                  {n:'3',label:'NURTURE',icon:'🔄',title:'Nurture Sequence',desc:'If no book, 6-touch SMS + email sequence over 5 days.',pill:'5-day drip',pillLight:'bg-blue-50 border-blue-200 text-blue-700',pillDark:'dark:bg-blue-500/15 dark:border-blue-500/25 dark:text-blue-400',active:true},
                  {n:'4',label:'PIPELINE',icon:'📊',title:'Job Closed → Pipeline',desc:'Stage updates auto-trigger on booking confirmation or rep action.',pill:'Revenue tracked',pillLight:'bg-pink-50 border-pink-200 text-pink-700',pillDark:'dark:bg-vare-pink/15 dark:border-vare-pink/25 dark:text-vare-pink',active:false},
                  {n:'5',label:'REVIEW',icon:'⭐',title:'Review Request',desc:'48hr post-job SMS review request. One tap → Google review.',pill:'48hr delay',pillLight:'bg-amber-50 border-amber-200 text-amber-700',pillDark:'dark:bg-amber-500/15 dark:border-amber-500/25 dark:text-amber-400',active:false},
                ];
                return (<>
                  {/* Mobile - vertical stack (< sm) */}
                  <div className="flex flex-col sm:hidden">
                    {steps.map((step,i,arr)=>(
                      <div key={i} className="flex items-start gap-4">
                        {/* Left column: circle + connector line */}
                        <div className="flex flex-col items-center flex-shrink-0">
                          {/* Top padding so badge doesn't clip */}
                          <div className="pt-3 relative">
                            <div className={`relative w-16 h-16 rounded-full flex flex-col items-center justify-center ${step.active ? 'border-2 border-vare-purple bg-vare-purple/8 dark:bg-vare-purple/15 shadow-[0_0_18px_rgba(99,53,133,0.2)]' : 'border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04]'}`}>
                              {/* Badge number - top-right of circle */}
                              <span className="absolute -top-2.5 -right-2.5 z-10 w-6 h-6 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink text-white text-[10px] font-black flex items-center justify-center shadow-md border-2 border-white dark:border-[#0c0f1e]">{step.n}</span>
                              <span className="text-xl leading-none">{step.icon}</span>
                              <span className={`text-[7px] font-black uppercase tracking-wider mt-1 ${step.active ? 'text-vare-purple' : 'text-black/30 dark:text-white/30'}`}>{step.label}</span>
                            </div>
                          </div>
                          {/* Connector line - only between circles, not through text */}
                          {i < arr.length - 1 && (
                            <div className="w-px h-8 bg-gradient-to-b from-vare-purple/35 to-vare-purple/10 my-1 flex-shrink-0" />
                          )}
                        </div>
                        {/* Right column: text */}
                        <div className="pt-3 pb-6">
                          <h4 className="text-black dark:text-white font-bold text-[14px] leading-snug mb-1">{step.title}</h4>
                          <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.55] mb-2.5">{step.desc}</p>
                          <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold border ${step.pillLight} ${step.pillDark}`}>{step.pill}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tablet / Desktop - horizontal flow (sm+) */}
                  <div className="hidden sm:block relative pt-4 pb-2">
                    {/* Connector line behind all circles */}
                    <div className="absolute top-[calc(1rem+42px)] left-[10%] right-[10%] h-px bg-gradient-to-r from-vare-purple/20 via-vare-purple/40 to-vare-purple/20 dark:from-vare-purple/30 dark:via-vare-purple/50 dark:to-vare-purple/30 pointer-events-none" />
                    <div className="flex items-start">
                      {steps.map((step,i)=>(
                        <div key={i} className="flex-1 flex flex-col items-center relative z-10 px-2">
                          {/* Top padding so badge clears the line above */}
                          <div className="relative mt-2 mb-5">
                            <div className={`w-[5.5rem] h-[5.5rem] rounded-full flex flex-col items-center justify-center transition-all ${step.active ? 'border-2 border-vare-purple bg-vare-purple/8 dark:bg-vare-purple/15 shadow-[0_0_22px_rgba(99,53,133,0.22)] dark:shadow-[0_0_28px_rgba(99,53,133,0.38)]' : 'border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04]'}`}>
                              <span className="text-2xl leading-none">{step.icon}</span>
                              <span className={`text-[7px] font-black uppercase tracking-wider mt-1.5 ${step.active ? 'text-vare-purple' : 'text-black/30 dark:text-white/30'}`}>{step.label}</span>
                            </div>
                            {/* Badge positioned at top-right, fully outside overflow clip */}
                            <span className="absolute -top-3 -right-3 z-20 w-6 h-6 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink text-white text-[10px] font-black flex items-center justify-center shadow-md border-2 border-white dark:border-[#0c0f1e]">{step.n}</span>
                          </div>
                          <h4 className="text-black dark:text-white font-bold text-[13px] text-center leading-snug mb-2">{step.title}</h4>
                          <p className="text-black/45 dark:text-white/40 text-[11px] text-center leading-[1.55] mb-3">{step.desc}</p>
                          <span className={`inline-block px-3 py-1.5 rounded-full text-[10px] font-bold border ${step.pillLight} ${step.pillDark}`}>{step.pill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>);
              })()}

              {/* Fallback section */}
              <div className="mt-14 pt-10 border-t border-gray-200 dark:border-white/[0.06]">
                <p className="text-black/35 dark:text-white/35 text-[11px] font-bold uppercase tracking-[0.15em] text-center mb-8">IF THEY DON&apos;T BOOK ON STEP 1:</p>
                <div className="flex flex-col sm:flex-row items-stretch gap-0 max-w-3xl mx-auto">
                  {/* Card 1 */}
                  <div className="flex-1 rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6">
                    <p className="text-amber-600 dark:text-amber-400 text-[10px] font-bold uppercase tracking-[0.15em] mb-3">NO REPLY WITHIN 2 HOURS</p>
                    <h4 className="text-black dark:text-white font-bold text-[15px] mb-3">Follow-up Email + SMS Fires</h4>
                    <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.65]">Educational message - &ldquo;Here&apos;s how to know if your roof needs replacing&rdquo; - keeps Vareweb&apos;s client top of mind without being pushy. Soft CTA with booking link.</p>
                  </div>
                  {/* OR divider */}
                  <div className="flex sm:flex-col items-center justify-center px-4 py-3 sm:py-0">
                    <span className="text-black/25 dark:text-white/25 text-xs font-bold uppercase tracking-wider">OR</span>
                  </div>
                  {/* Card 2 */}
                  <div className="flex-1 rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6">
                    <p className="text-amber-600 dark:text-amber-400 text-[10px] font-bold uppercase tracking-[0.15em] mb-3">NO RESPONSE AFTER DAY 3</p>
                    <h4 className="text-black dark:text-white font-bold text-[15px] mb-3">Manual Task Created for Sales Rep</h4>
                    <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.65]">GHL creates a task in the pipeline: &ldquo;Call [Name] - day 3, no response.&rdquo; Rep sees it in their dashboard, makes a human call. Best of both worlds.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 04 Before / After */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-vare-purple text-sm font-black">04</span>
                <span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">Before vs. After</span>
              </div>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-12">
                The Same Business.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">A Completely Different Operation.</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Before */}
                <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 sm:p-8">
                  <p className="text-[10px] font-bold text-black/35 dark:text-white/30 uppercase tracking-[0.15em] mb-5">Before GHL</p>
                  <div className="space-y-4">
                    {[
                      {label:'Avg lead response time',val:'4–6 hours'},
                      {label:'Booked appointments / month',val:'~12'},
                      {label:'Google review count',val:'23'},
                      {label:'Pipeline visibility',val:'None'},
                      {label:'Follow-up consistency',val:'Manual, unreliable'},
                      {label:'Review request process',val:'Non-existent'},
                    ].map((row,i)=>(
                      <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-white/[0.04] last:border-0">
                        <span className="text-black/50 dark:text-white/45 text-[13px]">{row.label}</span>
                        <span className="text-black/35 dark:text-white/30 text-[13px] font-bold">{row.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* After */}
                <div className="rounded-2xl border-2 border-vare-purple/25 dark:border-vare-purple/30 bg-white dark:bg-white/[0.02] p-6 sm:p-8">
                  <p className="text-[10px] font-bold text-vare-purple uppercase tracking-[0.15em] mb-5">After GHL - Vareweb Build</p>
                  <div className="space-y-4">
                    {[
                      {label:'Avg lead response time',val:'47 seconds'},
                      {label:'Booked appointments / month',val:'49'},
                      {label:'Google review count',val:'112'},
                      {label:'Pipeline visibility',val:'Full (7-stage)'},
                      {label:'Follow-up consistency',val:'100% automated'},
                      {label:'Review request process',val:'Automated 3-touch'},
                    ].map((row,i)=>(
                      <div key={i} className="flex items-center justify-between py-2 border-b border-vare-purple/8 dark:border-vare-purple/12 last:border-0">
                        <span className="text-black/60 dark:text-white/55 text-[13px]">{row.label}</span>
                        <span className="text-vare-purple text-[13px] font-black">{row.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 05 Build Timeline */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered header */}
              <div className="text-center mb-16">
                <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-5">The Build Timeline</p>
                <h2 className="text-3xl md:text-[2.6rem] font-black text-black dark:text-white leading-[1.15] mb-5">
                  6 Weeks.{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Zero Downtime.</span>
                </h2>
                <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-xl mx-auto">
                  The entire GHL system was built, tested, and launched in parallel with Meridian&apos;s existing operations - no disruption, no migration headaches.
                </p>
              </div>

              {/* Vertical timeline */}
              <div className="relative">
                {/* Connecting line - centered in the circle column */}
                <div className="absolute left-[6.25rem] sm:left-[7.75rem] top-[18px] bottom-[18px] w-px bg-gradient-to-b from-vare-purple/20 via-vare-purple/45 to-vare-purple/20 dark:from-vare-purple/25 dark:via-vare-purple/55 dark:to-vare-purple/25" />

                <div className="space-y-5">
                  {[
                    {
                      w:'Week 1',
                      t:'Account Setup & Sub-Account Configuration',
                      d:"GHL sub-account provisioned with Meridian's branding. Custom values set up (business name, phone, address, review link). Phone number acquired and verified. Email sending domain authenticated (SPF, DKIM, DMARC). Twilio integration for SMS delivery.",
                      tags:['Sub-Account','Custom Values','Twilio SMS','Email Auth'],
                    },
                    {
                      w:'Week 2',
                      t:'CRM Pipeline + Lead Source Setup',
                      d:"Three-stage pipeline built: New Lead → Estimate Booked → Job Closed. Opportunity templates created with average job value pre-filled. Lead sources connected - Google Ads form, website contact form, and manual input. Round-robin rep assignment rules configured.",
                      tags:['Pipeline Build','Opportunity Values','Lead Sources','Rep Assignment'],
                    },
                    {
                      w:'Week 3',
                      t:'Automation Sequences Built & Tested',
                      d:"Missed call text-back workflow built and tested across 20+ scenarios. 6-touch lead nurture sequence written, scheduled, and tested in GHL's workflow builder. Confirmation and reminder sequences for booked appointments. All SMS copy reviewed for spam compliance.",
                      tags:['Missed Call Text-Back','Lead Nurture','Confirmation Sequence','Compliance Review'],
                    },
                    {
                      w:'Week 4',
                      t:'Booking Calendar + Funnel Pages Live',
                      d:"Native GHL calendar configured with availability windows, buffer times, and 3 rep calendars in round-robin mode. Landing page built in GHL Funnels (opt-in → thank you) with the calendar embed. Old Calendly subscription cancelled - one less tool to pay for.",
                      tags:['GHL Calendar','Round-Robin','Funnel Pages','Calendly Replaced'],
                    },
                    {
                      w:'Week 5',
                      t:'Review Automation + Reputation Workflow',
                      d:"Post-job review request workflow built: triggers on pipeline stage change to 'Job Closed.' Fires 48hr delay SMS, then email follow-up 3 days later. Negative sentiment filter built - clients who rate under 4 stars get a private feedback form instead of a public review link.",
                      tags:['Review Request','48hr Delay','Sentiment Filter','Google Review Link'],
                    },
                    {
                      w:'Week 6',
                      t:'Full QA, Go-Live & Team Training',
                      d:"End-to-end QA across all 5 automation workflows - real test leads put through every path. Two training sessions with Meridian's 3 sales reps (mobile GHL app walkthrough, pipeline management, how to action tasks). Owner trained on dashboard reporting and revenue view. Live with monitoring for 7 days post-launch.",
                      tags:['End-to-End QA','Team Training','Mobile App','Go-Live'],
                    },
                  ].map((week, i) => (
                    <div key={i} className="grid grid-cols-[5rem_2.5rem_1fr] sm:grid-cols-[6.5rem_2.5rem_1fr] items-start">
                      {/* Week label - right-aligned */}
                      <div className="text-right pr-3 pt-2">
                        <span className="text-black/35 dark:text-white/30 text-[10px] font-bold uppercase tracking-[0.15em] leading-tight whitespace-nowrap">{week.w}</span>
                      </div>
                      {/* Numbered circle - sits on the line */}
                      <div className="flex justify-center relative z-10 pt-0.5">
                        <div className="w-9 h-9 rounded-full border-2 border-vare-purple/50 dark:border-vare-purple/65 bg-white dark:bg-[#0a0e1a] flex items-center justify-center shadow-[0_0_14px_rgba(99,53,133,0.18)] dark:shadow-[0_0_16px_rgba(99,53,133,0.28)]">
                          <span className="text-vare-purple text-[12px] font-black leading-none">{i + 1}</span>
                        </div>
                      </div>
                      {/* Card */}
                      <div className="pl-4 pb-5">
                        <div className="rounded-xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.03] p-5">
                          <h3 className="text-black dark:text-white font-bold text-[15px] leading-snug mb-3">{week.t}</h3>
                          <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.72] mb-4">{week.d}</p>
                          <div className="flex flex-wrap gap-2">
                            {week.tags.map((tag, j) => (
                              <span key={j} className="px-2.5 py-1 rounded-md border border-vare-purple/30 dark:border-vare-purple/40 text-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10 text-[10px] font-bold">{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 47-second Highlight */}
          <section className="py-24 sm:py-28 bg-gradient-to-br from-vare-purple via-purple-700 to-vare-pink relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{backgroundImage:'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 50%)'}} />
            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <p className="text-white/60 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The number that changed everything</p>
              <div className="text-7xl sm:text-8xl md:text-9xl font-black text-white leading-none mb-6">47s</div>
              <h2 className="text-xl sm:text-2xl font-black text-white mb-4">The new average time for a Meridian lead to get a response.</h2>
              <p className="text-white/65 text-[15px] leading-[1.75] max-w-xl mx-auto">
                The national average lead response time for home service companies is 47 minutes. Meridian now responds in 47 seconds. That gap is the difference between winning the job and losing it to whoever answered first.
              </p>
            </div>
          </section>

          {/* 06 Results */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-16">
                <span className="text-vare-purple text-sm font-black">06</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">
                  Numbers That{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Speak for Themselves</span>
                </h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                {[
                  {v:'312%',l:'More Booked Appointments',sub:'90-day comparison'},
                  {v:'47s',l:'Avg Lead Response Time',sub:'Down from 4–6 hours'},
                  {v:'$284K',l:'Revenue Tracked via GHL',sub:'Single pipeline view'},
                  {v:'89',l:'New Google Reviews',sub:'In first 6 months'},
                ].map((s,i)=>(
                  <div key={i} className="text-center">
                    <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">{s.v}</div>
                    <div className="text-black dark:text-white text-[12px] font-bold mt-2 mb-0.5">{s.l}</div>
                    <div className="text-black/35 dark:text-white/30 text-[10px]">{s.sub}</div>
                  </div>
                ))}
              </div>

              {/* Additional metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-10 border-t border-gray-100 dark:border-white/[0.05]">
                {[
                  {label:'Appointment show rate',before:'~60%',after:'88%'},
                  {label:'Lead-to-appointment conversion',before:'14%',after:'41%'},
                  {label:'Avg response time',before:'4–6 hrs',after:'47 sec'},
                ].map((m,i)=>(
                  <div key={i} className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-5">
                    <p className="text-black/40 dark:text-white/35 text-[11px] font-bold uppercase tracking-[0.12em] mb-3">{m.label}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-black/30 dark:text-white/25 text-sm line-through">{m.before}</span>
                      <span className="text-black/20 dark:text-white/15 text-xs">→</span>
                      <span className="text-vare-purple text-xl font-black">{m.after}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonial */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="text-vare-purple text-4xl mb-8">&ldquo;&rdquo;</div>
              <p className="text-black/80 dark:text-white/80 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium mb-10">
                Before Vareweb set up our GHL system, we were losing jobs we didn&apos;t even know we&apos;d lost. Now every lead gets a response in under a minute, our team knows exactly what stage every deal is in, and the reviews just come in automatically. It&apos;s a completely different business.
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink flex items-center justify-center text-white text-sm font-bold">M</div>
                <div className="text-left">
                  <p className="text-black dark:text-white font-bold text-sm">Marcus Reid</p>
                  <p className="text-black/40 dark:text-white/40 text-xs">Owner, Meridian Roofing</p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-12">
                <span className="text-vare-purple text-sm font-black">07</span>
                <h2 className="text-2xl font-black text-black dark:text-white">Common Questions</h2>
              </div>
              <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.05]">
                {[
                  {
                    q:'Do we need to cancel our existing CRM?',
                    a:'Probably. GHL replaces most CRM tools, email marketing platforms, and review request tools in one subscription. We audit what you\'re currently paying for and identify exactly what can be consolidated - typically clients save $300–800/month on tool costs alone.'
                  },
                  {
                    q:'How long does it take to see results?',
                    a:'Meridian saw an increase in booked appointments within the first 2 weeks of the system going live. The review count took about 6 weeks to compound meaningfully. Lead response time improvement is immediate - from day one.'
                  },
                  {
                    q:'Does GHL work for businesses outside of home services?',
                    a:'Yes - we\'ve implemented GHL for real estate teams, dental practices, law firms, and service franchises. The automation logic is the same; the pipeline stage names and message sequences change to match your sales cycle.'
                  },
                  {
                    q:'Will our team need training?',
                    a:'Yes, and we include it. Week 6 of our build process is dedicated to team onboarding and training. We also record walkthroughs your team can reference later, so new hires get up to speed without a separate call.'
                  },
                  {
                    q:'What does GHL cost after Vareweb sets it up?',
                    a:'GHL is approximately $97–$297/month depending on the plan, billed directly to you. Our setup fee is a one-time project cost. Most clients cover the GHL subscription cost within days from the leads they would have otherwise lost.'
                  },
                ].map((item,i)=>(
                  <details key={i} className="group py-6 cursor-pointer list-none">
                    <summary className="flex items-center justify-between gap-4 list-none [&::-webkit-details-marker]:hidden">
                      <span className="text-black dark:text-white font-bold text-[15px] leading-snug">{item.q}</span>
                      <span className="flex-shrink-0 w-5 h-5 rounded-full border border-gray-300 dark:border-white/20 flex items-center justify-center text-black/40 dark:text-white/35 text-xs transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="text-black/50 dark:text-white/45 text-[14px] leading-[1.75] mt-4">{item.a}</p>
                  </details>
                ))}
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
                <Link href="/portfolio/solstice-dental" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
                  <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
                  <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">SEO</span>
                  <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Solstice Dental</h3>
                  <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-4">+312% Traffic</div>
                  <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">From page 3 to #1 in eight months. 312% organic traffic growth and 185% more new patient inquiries.</p>
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                    View Case Study <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link href="/portfolio/aurelio-home" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
                  <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
                  <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">Web Design</span>
                  <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Aurelio Home</h3>
                  <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-pink to-vare-purple-light leading-none mb-4">+178% Conversions</div>
                  <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A dated storefront became Aurelio&apos;s best salesperson. 178% increase in conversion rate.</p>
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
                    <span className="text-vare-purple">Start Your GHL Build</span>
                  </span>
                  <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                    Want a Lead System That{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Never Sleeps?</span>
                  </h2>
                  <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                    Get a free GHL audit and see exactly which leads your current setup is losing - and what a properly configured automation system would do for your monthly close rate.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                      Get a Free GHL Audit
                    </Link>
                    <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                      View More Case Studies
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
    </>
  );
}
