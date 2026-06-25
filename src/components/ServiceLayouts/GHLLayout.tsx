'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import {
  Zap, BarChart3, Globe, CheckCircle, ArrowRight, ChevronDown,
  ArrowUpRight, MessageSquare, Phone, Calendar, Users, Mail,
  Target, Settings, Layers, Shield, FileText, Bot,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type StageKey = 'new' | 'nurture' | 'booked' | 'showed' | 'closed';

const STAGES: { key: StageKey; title: string; sub: string; count: number; label: string; Icon: any }[] = [
  { key: 'new', title: 'New Lead', sub: 'Captured & tagged in pipeline', count: 248, label: 'LEADS / MO', Icon: Target },
  { key: 'nurture', title: 'Nurture', sub: 'Sequence triggered', count: 186, label: 'ACTIVE', Icon: Zap },
  { key: 'booked', title: 'Booked', sub: 'Appointment confirmed', count: 94, label: 'BOOKED', Icon: Calendar },
  { key: 'showed', title: 'Showed', sub: 'Call completed', count: 71, label: 'SHOWED', Icon: Phone },
  { key: 'closed', title: 'Closed', sub: 'Deal won', count: 42, label: 'WON', Icon: CheckCircle },
];

const AUTOMATIONS: Record<StageKey, { title: string; sub: string; Icon: any }[]> = {
  new: [
    { title: 'Welcome email — New Lead', sub: 'New Lead', Icon: Mail },
    { title: 'SMS confirmation — New Lead', sub: 'New Lead', Icon: MessageSquare },
    { title: 'Tag added — New Lead', sub: 'New Lead', Icon: Target },
  ],
  nurture: [
    { title: 'Drip sequence started', sub: 'Nurture', Icon: Mail },
    { title: 'Voicemail drop triggered', sub: 'Nurture', Icon: Phone },
    { title: 'Lead score updated', sub: 'Nurture', Icon: BarChart3 },
  ],
  booked: [
    { title: 'Calendar invite sent', sub: 'Booked', Icon: Calendar },
    { title: 'Reminder SMS — 24h before', sub: 'Booked', Icon: MessageSquare },
    { title: 'Pre-call prep email', sub: 'Booked', Icon: Mail },
  ],
  showed: [
    { title: 'Post-call follow-up email', sub: 'Showed', Icon: Mail },
    { title: 'Proposal link sent', sub: 'Showed', Icon: FileText },
    { title: 'Pipeline stage updated', sub: 'Showed', Icon: Layers },
  ],
  closed: [
    { title: 'Welcome onboarding email', sub: 'Closed', Icon: Mail },
    { title: 'Review request triggered', sub: 'Closed', Icon: MessageSquare },
    { title: 'Referral sequence started', sub: 'Closed', Icon: Users },
  ],
};

export default function GHLLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeStage, setActiveStage] = useState<StageKey>('new');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.ghl-fade').forEach((el) => {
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
            {/* Left */}
            <div>
              <div className="ghl-fade mb-10">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">GoHighLevel Automation</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/40 dark:text-white/40">2026</span>
                </span>
              </div>
              <h1 className="ghl-fade text-[clamp(2.5rem,5vw,4.5rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Your Leads, Followed Up<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500">Automatically. Every Time.</span>
              </h1>
              <p className="ghl-fade text-black/60 dark:text-white/45 text-[17px] leading-[1.75] mb-10 max-w-[540px]">
                We build and manage GoHighLevel systems that capture leads, follow up instantly, and move them toward a sale — so nothing falls through the cracks while your team focuses on closing, not chasing.
              </p>
              <div className="ghl-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Automation Audit
                </Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                  See How It Works
                </Link>
              </div>
              {/* Stats */}
              <div className="ghl-fade flex items-end gap-12">
                <div>
                  <div className="text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">180+</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">GHL systems built</div>
                </div>
                <div>
                  <div className="text-[2rem] font-black text-black dark:text-white leading-none">65%</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">Avg. lead response time cut</div>
                </div>
                <div>
                  <div className="text-[2rem] font-black text-black dark:text-white leading-none">24/7</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">Automated follow-up coverage</div>
                </div>
              </div>
            </div>

            {/* Right — GHL Workflow mockup */}
            <div className="ghl-fade lg:flex justify-end">
              <div className="w-full max-w-[440px] rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225]/80 overflow-hidden shadow-xl dark:shadow-none">
                {/* Browser bar */}
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="flex-1 mx-2 px-3 py-1 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/[0.06] rounded-md text-[9px] text-black/35 dark:text-white/25 font-mono">
                    app.gohighlevel.com/workflows
                  </div>
                </div>

                {/* Workflow steps */}
                <div className="p-5 space-y-1">
                  {[
                    { tag: 'IN', tagColor: 'bg-vare-purple', title: 'New Lead Submitted', sub: 'Trigger · Website form' },
                    { tag: 'SMS', tagColor: 'bg-vare-pink', title: 'Instant SMS Sent', sub: 'Action · Under 60 seconds' },
                    { tag: 'AI', tagColor: 'bg-vare-purple-light', title: 'AI Booking Reply', sub: 'Action · Calendar link sent' },
                    { tag: 'CRM', tagColor: 'bg-vare-purple', title: 'Pipeline Updated', sub: 'Action · Stage: Booked' },
                  ].map((step, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && (
                        <div className="flex items-center pl-7">
                          <div className="w-px h-5 bg-vare-purple/30 dark:bg-vare-purple/20" />
                          <div className="w-2 h-2 rounded-full bg-vare-purple ml-[-4.5px] shadow-[0_0_6px_rgba(99,53,133,0.5)]" />
                        </div>
                      )}
                      <div className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06]">
                        <div className={`w-9 h-9 rounded-lg ${step.tagColor} flex items-center justify-center`}>
                          <span className="text-white text-[9px] font-black">{step.tag}</span>
                        </div>
                        <div>
                          <p className="text-black dark:text-white text-sm font-bold">{step.title}</p>
                          <p className="text-black/40 dark:text-white/35 text-[11px]">{step.sub}</p>
                        </div>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Tracking Bar ─── */}
      <section className="py-5 border-y border-gray-200 dark:border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <span className="text-black/20 dark:text-white/20 text-[11px] font-bold uppercase tracking-[0.2em]">Certified Partner</span>
            <div className="hidden sm:flex items-center gap-8">
              {['GoHighLevel', 'Zapier', 'Make', 'Twilio', 'Stripe', 'Calendly'].map((name, i) => (
                <span key={i} className="text-black/40 dark:text-white/40 text-[11px] font-bold uppercase tracking-[0.15em]">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Interactive Pipeline Stages ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade text-center mb-14">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="text-black/50 dark:text-white/50">Pipeline Stages</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15]">
              Every Lead. Tracked &amp; Nurtured.
            </h2>
          </div>

          {/* Stage Cards Row */}
          <div className="ghl-fade grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
            {STAGES.map((stage) => {
              const isActive = activeStage === stage.key;
              return (
                <button
                  key={stage.key}
                  onClick={() => setActiveStage(stage.key)}
                  className={`text-left p-5 rounded-2xl border-2 transition-all duration-300 ${
                    isActive
                      ? 'border-vare-purple bg-white dark:bg-white/[0.04] shadow-lg dark:shadow-none'
                      : 'border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] hover:border-gray-300 dark:hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isActive
                        ? 'bg-vare-purple text-white'
                        : 'bg-gray-100 dark:bg-white/[0.06] text-black/40 dark:text-white/40'
                    }`}>
                      <stage.Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className={`font-bold text-sm ${isActive ? 'text-black dark:text-white' : 'text-black/70 dark:text-white/70'}`}>{stage.title}</p>
                      <p className="text-[10px] text-black/35 dark:text-white/35 leading-tight">{stage.sub}</p>
                    </div>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className={`text-3xl font-black ${isActive ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{stage.count}</span>
                    <span className="text-[9px] font-bold text-black/30 dark:text-white/30 uppercase tracking-wider">{stage.label}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Automation Fires Row */}
          <div className="ghl-fade rounded-2xl bg-gray-50 dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.06] p-6">
            <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-6 items-start">
              {/* Left label */}
              <div>
                <p className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-1">Automation Fires</p>
                <p className="text-black dark:text-white font-black text-lg">{STAGES.find(s => s.key === activeStage)?.title} Stage</p>
              </div>
              {/* Right cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {AUTOMATIONS[activeStage].map((auto, i) => (
                  <div key={`${activeStage}-${i}`} className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06]">
                    <div className="w-9 h-9 rounded-lg bg-vare-purple/10 flex items-center justify-center flex-shrink-0">
                      <auto.Icon className="w-4 h-4 text-vare-purple" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-black dark:text-white text-[13px] font-bold leading-snug">{auto.title}</p>
                      <p className="text-black/30 dark:text-white/30 text-[10px]">{auto.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Our Approach ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left: text */}
            <div className="lg:col-span-7 ghl-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-8">
                Most Leads Die in the{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500 ">First 5 Minutes</span>
              </h2>
              <div className="space-y-6 text-[15px] leading-[1.85]">
                <p className="text-black/50 dark:text-white/50">
                  Studies on lead response time agree on one thing: the businesses that respond fastest win the most deals, regardless of price or quality. Most businesses don&apos;t lose leads because their offer is weak — they lose them because nobody followed up before the prospect moved on to a competitor.
                </p>
                <p className="text-black/40 dark:text-white/40">
                  GoHighLevel gives you the infrastructure to fix that permanently. One platform handles your CRM, SMS and email follow-up, appointment booking, pipeline tracking, and reputation management — replacing five or six disconnected tools with a single system that never forgets to follow up.
                </p>
                <p className="text-black/40 dark:text-white/40">
                  Our job is to set that system up correctly the first time: the right triggers, the right sequences, the right pipeline stages for how your business actually sells — not a generic template copy-pasted from another industry.
                </p>
              </div>
            </div>

            {/* Right: comparison table */}
            <div className="lg:col-span-5 ghl-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06]">
                  <div className="px-6 py-4">
                    <span className="text-black/70 dark:text-white/70 text-xs font-black uppercase tracking-[0.15em]">Manual Follow-Up</span>
                  </div>
                  <div className="px-6 py-4">
                    <span className="text-vare-purple text-xs font-black uppercase tracking-[0.15em]">GHL Automation</span>
                  </div>
                </div>
                {[
                  ['Leads contacted hours or days later', 'Leads contacted within 60 seconds'],
                  ['Follow-up depends on someone remembering', 'Follow-up sequences run automatically'],
                  ['No-shows with no automatic recovery', 'Automatic no-show & reminder workflows'],
                  ['Leads tracked across scattered spreadsheets', 'Every lead tracked in one visual pipeline'],
                ].map(([manual, auto], i) => (
                  <div key={i} className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06] border-t border-gray-200 dark:border-white/[0.06]">
                    <div className="px-6 py-4">
                      <span className="text-black/35 dark:text-white/35 text-[13px] leading-snug">{manual}</span>
                    </div>
                    <div className="px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-[13px] leading-snug">{auto}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── What Is GoHighLevel ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left */}
            <div className="lg:col-span-6 ghl-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">What Is GoHighLevel?</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-8">
                One Platform,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500 ">Replacing Your Entire Stack</span>
              </h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.8] mb-10 max-w-[520px]">
                GoHighLevel (GHL) is an all-in-one sales and marketing platform built for small businesses and agencies. Instead of paying for — and manually connecting — a CRM, an email tool, an SMS tool, a booking calendar, and a funnel builder, GHL combines them into one connected system.
              </p>

              <div className="space-y-6">
                {[
                  { tag: 'CRM', title: 'CRM & Pipeline Management', desc: 'Every lead and customer tracked in one place, automatically.' },
                  { tag: 'SMS', title: 'SMS, Email & Call Automation', desc: 'Two-way messaging and automated sequences from a single inbox.' },
                  { tag: 'CAL', title: 'Appointment Booking', desc: 'Calendars that sync, confirm, and follow up without staff involvement.' },
                  { tag: '★', title: 'Reputation Management', desc: 'Automated review requests sent right after a job or sale closes.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-vare-purple/10 dark:bg-vare-purple/15 border border-vare-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-vare-purple text-[9px] font-black">{item.tag}</span>
                    </div>
                    <div>
                      <h3 className="text-black dark:text-white font-bold text-[15px]">{item.title}</h3>
                      <p className="text-black/40 dark:text-white/40 text-[13px] mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Replaces table */}
            <div className="lg:col-span-6 ghl-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { feature: 'CRM', replaces: 'HubSpot' },
                    { feature: 'Email Marketing', replaces: 'Mailchimp' },
                    { feature: 'SMS Marketing', replaces: 'Twilio setup' },
                    { feature: 'Appointment Booking', replaces: 'Calendly' },
                    { feature: 'Funnels & Landing Pages', replaces: 'ClickFunnels' },
                    { feature: 'Review Management', replaces: 'Podium' },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm">{row.feature}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-vare-purple text-sm font-bold">Included</span>
                        <span className="text-black/25 dark:text-white/25 text-xs line-through">replaces {row.replaces}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── What We Automate ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">What We Build</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              Full-Stack GHL Automation,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Not Just Workflows</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px]">
              Every engagement covers lead capture, nurturing, booking, pipeline management, and reporting — the complete revenue engine.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.features.map((f, i) => (
              <div key={i} className="ghl-fade group p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#1a1f35] border border-gray-200 dark:border-white/[0.08] flex items-center justify-center mb-5 group-hover:bg-vare-purple group-hover:border-vare-purple transition-colors">
                  <f.icon className="w-5 h-5 text-vare-purple group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2.5">{f.title}</h3>
                <p className="text-black/40 dark:text-white/40 text-[13px] leading-[1.7]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              Built, Launched,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">and Booking</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 max-w-2xl text-[15px] leading-relaxed">
              A sample of GHL automation builds across home services, real estate, and healthcare clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {[
              {
                trigger: { tag: 'IN', tagColor: 'bg-vare-purple', title: 'Missed Call', sub: 'Auto text-back triggered' },
                cat: 'HOME SERVICES · HVAC',
                name: 'Apex Home Services',
                stats: [{ value: '+45%', label: 'Booked Jobs' }, { value: '<1min', label: 'Response Time' }],
                quote: 'We stopped losing after-hours calls to competitors the week this went live.',
                author: 'Apex Home Services',
              },
              {
                trigger: { tag: 'CAL', tagColor: 'bg-vare-pink', title: 'Open House Lead', sub: 'Nurture sequence started' },
                cat: 'REAL ESTATE · BROKERAGE',
                name: 'Vanguard Realty Group',
                stats: [{ value: '3x', label: 'Faster Response' }, { value: '+70', label: 'Leads Nurtured / Mo.' }],
                quote: 'Leads from open houses actually get followed up now instead of going cold.',
                author: 'Vanguard Realty Group',
              },
              {
                trigger: { tag: 'RMD', tagColor: 'bg-vare-purple-light', title: 'Appointment Reminder', sub: 'SMS + email sent' },
                cat: 'HEALTHCARE · DENTAL',
                name: 'Bright Smile Dental Group',
                stats: [{ value: '-38%', label: 'No-Show Rate' }, { value: '+22%', label: 'Recall Bookings' }],
                quote: 'Our front desk got hours back every week once reminders ran themselves.',
                author: 'Bright Smile Dental Group',
              },
            ].map((cs, i) => (
              <div key={i} className="ghl-fade flex flex-col rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] overflow-hidden">
                {/* Trigger card */}
                <div className="p-5 bg-gray-50 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/[0.06]">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg ${cs.trigger.tagColor} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-[8px] font-black">{cs.trigger.tag}</span>
                    </div>
                    <div>
                      <p className="text-black dark:text-white text-sm font-bold">{cs.trigger.title}</p>
                      <p className="text-black/35 dark:text-white/35 text-[11px]">{cs.trigger.sub}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-[10px] text-vare-purple uppercase tracking-[0.15em] font-bold mb-2">{cs.cat}</div>
                  <h3 className="text-black dark:text-white font-bold text-[17px] mb-6">{cs.name}</h3>

                  <div className="flex items-end gap-6 mb-6">
                    {cs.stats.map((s, j) => (
                      <div key={j}>
                        <div className="text-2xl font-black text-vare-purple leading-none">{s.value}</div>
                        <div className="text-black/25 dark:text-white/25 text-[10px] mt-1">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                    <p className="text-black/40 dark:text-white/40 text-[12px] leading-[1.7]  mb-2">&ldquo;{cs.quote}&rdquo;</p>
                    <p className="text-black/25 dark:text-white/25 text-[11px]">— {cs.author}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="ghl-fade text-center">
            <Link href="/portfolio" className="inline-flex items-center px-8 py-3.5 rounded-full border border-gray-200 dark:border-white/[0.1] text-black/70 dark:text-white/70 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all">
              View All Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15]">
              From Audit to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Autopilot</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {service.process.map((step, i) => (
              <div key={i} className="ghl-fade p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.12em] mb-5">
                  {step.num} / {step.title.split(' ')[0].toUpperCase()}
                </div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3 leading-snug">{step.title}</h3>
                <p className="text-black/35 dark:text-white/35 text-[13px] leading-[1.7]">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="ghl-fade border-t border-gray-200 dark:border-white/[0.06] pt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '180+', label: 'GHL Systems Built' },
                { value: '65%', label: 'Response Time Reduction' },
                { value: '10-15h', label: 'Weekly Hours Saved' },
                { value: '40%', label: 'Avg. Close Rate Lift' },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.value}</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Use Cases ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Use Cases</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              Built For{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Your Business Model</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { tag: 'AGENCIES', title: 'Marketing Agencies', desc: 'White-label sub-accounts, client onboarding automations, and snapshot templates for rapid deployment.', bullets: ['Multi-client management', 'Branded dashboards', 'Automated reporting'], stat: '60+', statLabel: 'agencies served' },
              { tag: 'LOCAL BIZ', title: 'Local Businesses', desc: 'Appointment booking, review requests, and missed-call text-back to capture every opportunity.', bullets: ['Google review automation', 'Missed-call text-back', 'Appointment reminders'], stat: '3x', statLabel: 'more reviews' },
              { tag: 'ECOMMERCE', title: 'eCommerce Brands', desc: 'Abandoned cart recovery, post-purchase sequences, and loyalty automations that drive repeat revenue.', bullets: ['Cart abandonment flows', 'Win-back campaigns', 'VIP segmentation'], stat: '+25%', statLabel: 'repeat purchases' },
              { tag: 'SAAS', title: 'SaaS Companies', desc: 'Trial-to-paid conversion flows, onboarding sequences, and churn prevention automations.', bullets: ['Onboarding drip campaigns', 'Usage-based triggers', 'Expansion revenue flows'], stat: '+40%', statLabel: 'trial conversions' },
            ].map((item, i) => (
              <div key={i} className="ghl-fade group flex flex-col p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
                <div className="text-[10px] text-vare-purple uppercase tracking-[0.15em] font-bold mb-2">{item.tag}</div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">{item.title}</h3>
                <p className="text-black/35 dark:text-white/35 text-[13px] leading-[1.7] mb-5">{item.desc}</p>
                <ul className="space-y-2 mb-auto">
                  {item.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-black/40 dark:text-white/40 text-[12px]">
                      <span className="text-vare-purple/60 mt-px">→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                  <span className="text-vare-purple text-lg font-black">{item.stat}</span>
                  <span className="text-black/30 dark:text-white/30 text-[11px] ml-1.5">{item.statLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Tech Stack ───
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade text-center mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Integrations</span>
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15]">
              Connected To{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Everything</span>
            </h2>
          </div>
          <div className="ghl-fade flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {service.technologies.map((tech, i) => (
              <span key={i} className="px-5 py-2.5 rounded-full bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] text-black/50 dark:text-white/50 text-xs font-bold uppercase tracking-wider hover:border-vare-purple/30 dark:hover:border-vare-purple/20 hover:text-vare-purple transition-all cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section> */}

      {/* ─── Connected To Growth ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 ghl-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Connected To Growth</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15] mb-6">
                Automation That Works{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500 ">With Your Marketing</span>
              </h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.8] mb-10 max-w-[520px]">
                GHL automation is most powerful when it&apos;s connected to the channels actually generating your leads — your website, your ads, your SEO. We build workflows that plug directly into the rest of your marketing stack, so every lead source feeds the same system instead of living in its own silo.
              </p>
              <ul className="space-y-4">
                {[
                  'Website & landing page form integration',
                  'Paid ad lead-source tracking by campaign',
                  'Call tracking & recording built in',
                  'Works alongside our SEO & web design teams',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-black/45 dark:text-white/45 text-[13px]">
                    <CheckCircle className="w-4 h-4 text-vare-purple-light flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 ghl-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { label: 'Avg. lead response time', value: '< 60 sec', color: 'text-vare-purple-light' },
                    { label: 'Missed-call recovery', value: 'Automated', color: 'text-vare-purple-light', dot: true },
                    { label: 'Pipeline visibility', value: 'Real-time ✓', color: 'text-vare-purple-light' },
                    { label: 'Review request automation', value: 'Active ✓', color: 'text-vare-purple-light' },
                    { label: 'Reporting cadence', value: 'Monthly', color: 'text-vare-purple-light' },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm">{row.label}</span>
                      <span className={`${row.color} text-sm font-bold flex items-center gap-1.5`}>
                        {row.value}
                        {row.dot && <span className="w-2 h-2 rounded-full bg-vare-purple animate-pulse" />}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── GHL Blog Insights ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade flex items-center justify-between mb-12">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">From The Blog</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white leading-[1.15]">
                GHL &amp; Automation{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Insights</span>
              </h2>
            </div>
            <Link href="/blog" className="hidden sm:inline-flex items-center px-6 py-2.5 rounded-full border border-gray-200 dark:border-white/[0.1] text-black/60 dark:text-white/60 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all">
              View All Articles
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                tag: 'LEAD RESPONSE',
                tagColor: 'from-vare-purple/20 to-vare-purple-light/10',
                category: 'STRATEGY',
                title: 'Why Speed-to-Lead Matters More Than Your Marketing Budget',
                desc: 'The data behind why businesses that respond in under a minute close significantly more deals than those that wait hours.',
                time: '7 min read',
              },
              {
                tag: 'GHL SETUP',
                tagColor: 'from-vare-purple/20 to-vare-pink/10',
                category: 'GOHIGHLEVEL',
                title: 'GoHighLevel vs. HubSpot vs. ClickFunnels: What Actually Replaces What',
                desc: 'A practical breakdown of which tools GHL can genuinely replace — and where a dedicated tool might still make sense.',
                time: '9 min read',
              },
              {
                tag: 'WORKFLOWS',
                tagColor: 'from-vare-pink/20 to-vare-purple/10',
                category: 'AUTOMATION',
                title: '5 GoHighLevel Workflows Every Service Business Should Have',
                desc: 'The automations with the highest impact for the lowest setup effort — starting with missed-call text-back.',
                time: '6 min read',
              },
            ].map((post, i) => (
              <Link key={i} href="/blog" className="ghl-fade group rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] overflow-hidden hover:border-vare-purple/20 transition-all">
                <div className={`w-full h-36 bg-gradient-to-br ${post.tagColor} dark:${post.tagColor} flex items-center justify-center`}>
                  <span className="text-vare-purple dark:text-vare-purple-light text-[10px] font-black uppercase tracking-widest">{post.tag}</span>
                </div>
                <div className="p-5">
                  <span className="text-[9px] font-bold text-black/30 dark:text-white/30 uppercase tracking-widest">{post.category}</span>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mt-1.5 mb-3 leading-snug group-hover:text-vare-purple transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-black/40 dark:text-white/40 text-[12px] leading-[1.7] line-clamp-3 mb-4">{post.desc}</p>
                  <div className="flex items-center gap-3 text-[10px] text-black/25 dark:text-white/25">
                    <span>{post.time}</span>
                    <span>Automation Team</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Questions &amp; Answers</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-tight">
              GHL Automation{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span>
            </h2>
            <p className="text-black/40 dark:text-white/40 mt-4 text-[15px]">Straight answers to the questions we hear most often from new clients.</p>
          </div>
          <div className="space-y-0 divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {
                q: 'Do I need to already have a GoHighLevel account?',
                a: 'No. We can set up a new GHL account and subaccount for your business, or work inside an existing account if you already have one through an agency or directly with GoHighLevel.',
              },
              {
                q: 'How long does a typical automation build take?',
                a: 'Most core builds — CRM pipeline, lead capture, and core follow-up sequences — take 2 to 3 weeks. More complex builds involving multiple funnels or integrations can take 4 to 6 weeks. You\'ll get a specific timeline after we map your sales process.',
              },
              {
                q: 'Will this replace tools we\'re already paying for?',
                a: 'Often, yes. GHL natively covers CRM, email, SMS, booking, and funnels — many clients consolidate four or five subscriptions into one GHL account. We\'ll map your current stack and tell you honestly what can be replaced versus what should stay.',
              },
              {
                q: 'Can you migrate our existing leads and contacts into GHL?',
                a: 'Yes. We handle data migration from most common CRMs and spreadsheets, including mapping custom fields and tagging history so nothing gets lost in the move.',
              },
              {
                q: 'Do you offer ongoing management, or just the initial setup?',
                a: 'Both. Some clients want a one-time build they manage themselves afterward; others prefer ongoing management where we monitor performance and refine workflows monthly. We\'ll scope whichever fits how your team operates.',
              },
              {
                q: 'Will the automations sound robotic to my leads?',
                a: 'No — every sequence is written in your business\'s voice, not a generic template tone. Most leads can\'t tell the first response was automated, because it sounds like a person who responded fast, not a bot.',
              },
              {
                q: 'What if our sales process changes after launch?',
                a: 'Workflows are built to be adjusted, not locked in. As your offers, pricing, or sales process evolve, we update the relevant automations — that\'s part of why a managed engagement tends to outperform a one-time setup over time.',
              },
            ].map((faq, i) => (
              <div key={i} className="ghl-fade py-2">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-5 text-left group">
                  <h3 className={`font-bold text-[14px] transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black/80 dark:text-white/80 group-hover:text-vare-purple'}`}>{faq.q}</h3>
                  <span className={`text-vare-purple text-xl leading-none flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-[400px] opacity-100 pb-5' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black/40 dark:text-white/40 text-[13px] leading-[1.8]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Start Automating</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Stop Losing Leads{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">to Slow Follow-Up</span>
              </h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Get a free automation audit and see exactly where leads are falling through the cracks in your current process — and what fixing it could be worth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Automation Audit
                </Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                  Talk to Our Team
                </Link>
              </div>
              <div className="flex items-center justify-center gap-6 sm:gap-10 text-black/30 dark:text-white/25 text-[12px]">
                <span>Free Strategy Session</span>
                <span>Custom Workflow Map</span>
                <span>No Long-Term Lock-In</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
