'use client';

import React, { JSX, useEffect, useRef, useState } from 'react';

const tabs = [
  {
    id: 'speed',
    title: 'Fast results',
    heading: 'Speed up your approval cycle',
    desc: 'Prototype-to-demo speed: realistic mockups and working frontends delivered quickly to accelerate decision-making.',
    features: [
      'High-fidelity mockups ready in days, not weeks',
      'Working frontends to validate user flows immediately',
      'Fast iteration loops from feedback to refined design',
    ],
  },
  {
    id: 'clarity',
    title: 'Clear messaging',
    heading: 'Messaging that drives action',
    desc: 'Designs and microcopy crafted to emphasize your value and guide users toward conversion.',
    features: [
      'Visual hierarchy that highlights your core value',
      'CTA placement and copy optimized for engagement',
      'Brand voice consistently applied across all touchpoints',
    ],
  },
  {
    id: 'ghl',
    title: 'GHL Automation',
    heading: 'CRM that closes deals while you sleep',
    desc: 'GoHighLevel configured to capture every lead, respond in minutes, nurture via SMS and email, and move contacts through your pipeline — fully on autopilot.',
    features: [
      'New lead → auto-SMS reply fired in under 3 minutes',
      'Multi-step sequences: email, SMS, and voicemail drops',
      'Pipeline stages update automatically on every action',
    ],
  },
];

/* ─── Mockup 1: Sprint Timeline ───────────────────────────────────────── */
function SpeedMockup() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
    const t = setInterval(() => setStep(s => (s >= 4 ? 0 : s + 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const stages = [
    { label: 'Brief received',     icon: '📋' },
    { label: 'Wireframes drafted', icon: '✏️' },
    { label: 'Prototype ready',    icon: '🖥️' },
    { label: 'Client approved ✓',  icon: '🚀' },
  ];

  return (
    <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-white/[0.08] shadow-2xl bg-white dark:bg-[#0d0f1a]">
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06]">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
        <div className="flex-1 ml-3 h-5 rounded-md bg-gray-200 dark:bg-white/[0.06] flex items-center px-3">
          <span className="text-[9px] text-gray-400 dark:text-white/30">app.vareweb.com / sprint-04</span>
        </div>
      </div>

      <div className="p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-vare-purple mb-0.5">Sprint 04</p>
            <p className="text-[16px] font-black text-gray-900 dark:text-white">Landing Page Redesign</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] text-gray-400 dark:text-white/30 uppercase tracking-wide mb-0.5">Ships in</p>
            <p className="text-[26px] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none">4d</p>
          </div>
        </div>

        {/* Stage list */}
        <div className="space-y-2.5">
          {stages.map((stage, i) => {
            const done = step > i;
            const active = step === i;
            return (
              <div
                key={i}
                className={`flex items-center gap-3 px-3.5 py-3 rounded-xl border transition-all duration-500 ${
                  done
                    ? 'bg-vare-purple/5 dark:bg-vare-purple/10 border-vare-purple/25 dark:border-vare-purple/30'
                    : active
                    ? 'bg-gray-50 dark:bg-white/[0.04] border-vare-purple/15 shadow-sm'
                    : 'bg-transparent border-gray-100 dark:border-white/[0.05]'
                }`}
              >
                {/* Circle */}
                <div
                  className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-500 ${
                    done
                      ? 'bg-vare-purple'
                      : active
                      ? 'border-2 border-vare-purple bg-vare-purple/10'
                      : 'border-2 border-gray-200 dark:border-white/10 bg-transparent'
                  }`}
                >
                  {done && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {active && <div className="w-2 h-2 rounded-full bg-vare-purple animate-pulse" />}
                </div>

                <span
                  className={`text-[13px] font-semibold flex-1 transition-all duration-300 ${
                    done ? 'text-gray-900 dark:text-white' : active ? 'text-gray-700 dark:text-white/70' : 'text-gray-300 dark:text-white/20'
                  }`}
                >
                  {stage.label}
                </span>

                {done && (
                  <span className="text-[10px] font-black text-vare-purple uppercase tracking-wide">Done</span>
                )}
                {active && (
                  <span className="text-[10px] font-black text-amber-500 uppercase tracking-wide animate-pulse">Live</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom badge */}
        <div className="mt-4 p-3 rounded-xl bg-gradient-to-r from-vare-purple/8 to-vare-pink/8 border border-vare-purple/15 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-vare-purple to-vare-pink flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1L8.6 4.8L12.6 5.2L9.8 7.8L10.6 11.8L7 9.8L3.4 11.8L4.2 7.8L1.4 5.2L5.4 4.8Z" fill="white" />
            </svg>
          </div>
          <div>
            <p className="text-[12px] font-bold text-gray-900 dark:text-white">3× faster than traditional agencies</p>
            <p className="text-[10px] text-gray-400 dark:text-white/35">Prototype to approval in days, not weeks</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Mockup 2: Landing Page Annotation Spotlight ─────────────────────── */
function ClarityMockup() {
  const [spot, setSpot] = useState(0);

  useEffect(() => {
    setSpot(0);
    const t = setInterval(() => setSpot(s => (s + 1) % 3), 1800);
    return () => clearInterval(t);
  }, []);

  const annotations = [
    { label: 'Headline', color: 'bg-vare-purple', ring: 'ring-vare-purple/40' },
    { label: 'Value Prop', color: 'bg-vare-pink', ring: 'ring-vare-pink/40' },
    { label: 'Primary CTA ✓', color: 'bg-emerald-500', ring: 'ring-emerald-400/40' },
  ];

  return (
    <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-white/[0.08] shadow-2xl bg-white dark:bg-[#0d0f1a]">
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06]">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
        <div className="flex-1 ml-3 h-5 rounded-md bg-gray-200 dark:bg-white/[0.06] flex items-center px-3">
          <span className="text-[9px] text-gray-400 dark:text-white/30">yoursite.com / home</span>
        </div>
      </div>

      <div className="p-5">
        {/* Fake navbar */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-100 dark:border-white/[0.06]">
          <div className="w-14 h-2.5 rounded bg-vare-purple/50" />
          <div className="flex items-center gap-2">
            {[48, 40, 44].map((w, i) => (
              <div key={i} className="h-2 rounded bg-gray-200 dark:bg-white/10" style={{ width: w }} />
            ))}
            <div className="h-6 w-14 rounded-lg bg-gradient-to-r from-vare-purple to-vare-pink" />
          </div>
        </div>

        {/* Hero content */}
        <div className="space-y-3.5">
          {/* Headline block */}
          <div
            className={`relative p-3 rounded-xl transition-all duration-500 ${
              spot === 0 ? 'ring-2 ring-vare-purple/40 bg-vare-purple/5 dark:bg-vare-purple/10' : ''
            }`}
          >
            <div className="h-5 w-3/4 rounded-md bg-gray-800 dark:bg-white/75 mb-2" />
            <div className="h-5 w-1/2 rounded-md bg-gray-800 dark:bg-white/75" />
            {spot === 0 && (
              <div className="absolute -top-3 right-3 px-2 py-0.5 rounded-full bg-vare-purple text-white text-[9px] font-black shadow-lg shadow-vare-purple/30 whitespace-nowrap">
                Headline
              </div>
            )}
          </div>

          {/* Sub / value prop */}
          <div
            className={`relative p-3 rounded-xl transition-all duration-500 ${
              spot === 1 ? 'ring-2 ring-vare-pink/40 bg-vare-pink/5 dark:bg-vare-pink/10' : ''
            }`}
          >
            <div className="space-y-1.5">
              <div className="h-2 w-full rounded bg-gray-200 dark:bg-white/15" />
              <div className="h-2 w-5/6 rounded bg-gray-200 dark:bg-white/15" />
              <div className="h-2 w-2/3 rounded bg-gray-200 dark:bg-white/15" />
            </div>
            {spot === 1 && (
              <div className="absolute -top-3 right-3 px-2 py-0.5 rounded-full bg-vare-pink text-white text-[9px] font-black shadow-lg shadow-vare-pink/30 whitespace-nowrap">
                Value Prop
              </div>
            )}
          </div>

          {/* CTA row */}
          <div
            className={`relative p-3 rounded-xl transition-all duration-500 ${
              spot === 2 ? 'ring-2 ring-emerald-400/40 bg-emerald-50 dark:bg-emerald-500/8' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`px-5 py-2.5 rounded-lg bg-gradient-to-r from-vare-purple to-vare-pink transition-all duration-300 ${
                  spot === 2 ? 'scale-105 shadow-lg shadow-vare-purple/30' : ''
                }`}
              >
                <div className="h-3 w-20 rounded bg-white/70" />
              </div>
              <div className="px-4 py-2.5 rounded-lg border border-gray-200 dark:border-white/10">
                <div className="h-3 w-12 rounded bg-gray-300 dark:bg-white/20" />
              </div>
            </div>
            {spot === 2 && (
              <div className="absolute -top-3 right-3 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-black shadow-lg shadow-emerald-400/30 whitespace-nowrap">
                Primary CTA ✓
              </div>
            )}
          </div>
        </div>

        {/* Trust bar */}
        <div className="flex gap-2 mt-4 flex-wrap">
          {['⭐ 4.9 / 5', '200+ clients', 'No contracts'].map((t, i) => (
            <div key={i} className="px-2.5 py-1 rounded-lg bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06]">
              <span className="text-[9px] font-medium text-gray-500 dark:text-white/40">{t}</span>
            </div>
          ))}
        </div>

        {/* Legend dots */}
        <div className="flex gap-3 mt-4 pt-3 border-t border-gray-100 dark:border-white/[0.06]">
          {annotations.map((a, i) => (
            <button
              key={i}
              onClick={() => setSpot(i)}
              className={`flex items-center gap-1.5 transition-opacity ${spot === i ? 'opacity-100' : 'opacity-40'}`}
            >
              <div className={`w-2 h-2 rounded-full ${a.color}`} />
              <span className="text-[10px] font-bold text-gray-600 dark:text-white/50">{a.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}


/* ─── Mockup 4: GoHighLevel CRM Dashboard ─────────────────────────────── */
function GHLMockup() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    setPhase(0);
    const t = setInterval(() => setPhase(p => (p >= 3 ? 0 : p + 1)), 1600);
    return () => clearInterval(t);
  }, []);

  const pipelineStages = [
    { label: 'New Lead', count: 12, color: 'bg-blue-500' },
    { label: 'Contacted', count: 8,  color: 'bg-amber-500' },
    { label: 'Booked',    count: 5,  color: 'bg-vare-purple' },
    { label: 'Closed',    count: 3,  color: 'bg-emerald-500' },
  ];

  const automations = [
    { icon: '💬', label: 'SMS sent',   detail: '"Hey James! Thanks for reaching out…"', color: 'text-emerald-400', delay: 0 },
    { icon: '📧', label: 'Email sent', detail: 'Welcome + booking link dispatched',      color: 'text-blue-400',    delay: 1 },
    { icon: '🤖', label: 'AI task',    detail: 'Follow-up call queued for 24h',          color: 'text-vare-purple-light', delay: 2 },
  ];

  return (
    <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-white/[0.08] shadow-2xl bg-white dark:bg-[#0d0f1a]">
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-gray-100 dark:bg-white/[0.04] border-b border-gray-200 dark:border-white/[0.06]">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
        <div className="flex-1 ml-3 h-5 rounded-md bg-gray-200 dark:bg-white/[0.06] flex items-center px-3">
          <span className="text-[9px] text-gray-400 dark:text-white/30">app.gohighlevel.com / dashboard</span>
        </div>
      </div>

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <p className="text-[11px] font-black uppercase tracking-[0.15em] text-gray-500 dark:text-white/40">Live CRM</p>
          </div>
          <div className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-vare-purple/15 to-vare-pink/15 border border-vare-purple/20">
            <span className="text-[10px] font-black text-vare-purple dark:text-vare-purple-light">⚡ VareWeb Build</span>
          </div>
        </div>

        {/* Stat chips */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          {[
            { val: '247',  sub: 'Total Leads', cls: 'text-blue-500' },
            { val: '<3m',  sub: 'Avg Response', cls: 'text-emerald-500' },
            { val: '84%',  sub: 'Book Rate', cls: 'text-vare-purple' },
            { val: '$48k', sub: 'Pipeline', cls: 'text-vare-pink' },
          ].map((s, i) => (
            <div key={i} className="text-center py-2.5 px-1 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/[0.05]">
              <p className={`text-[14px] font-black leading-none ${s.cls}`}>{s.val}</p>
              <p className="text-[8px] text-gray-400 dark:text-white/25 uppercase tracking-wide mt-1 leading-tight">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Pipeline strip */}
        <div className="flex gap-1.5 mb-4">
          {pipelineStages.map((st, i) => (
            <div key={i} className="flex-1 relative">
              <div className={`h-1.5 rounded-full w-full ${st.color} opacity-${phase === 3 && i === 2 ? '100' : '40'} transition-all duration-500`} />
              <p className="text-[8px] text-gray-400 dark:text-white/30 mt-1 text-center font-bold truncate">{st.label}</p>
              <p className="text-[10px] font-black text-gray-700 dark:text-white/60 text-center">{st.count}{phase === 3 && i === 2 ? '+1' : ''}</p>
              {/* Booked flash on phase 3 */}
              {phase === 3 && i === 2 && (
                <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-vare-purple flex items-center justify-center">
                  <svg width="6" height="5" viewBox="0 0 6 5" fill="none">
                    <path d="M1 2.5L2.5 4L5 1" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* New lead toast — phase 1+ */}
        <div className={`rounded-xl border transition-all duration-500 overflow-hidden ${
          phase >= 1
            ? 'max-h-24 opacity-100 border-blue-200 dark:border-blue-500/20 bg-blue-50 dark:bg-blue-500/8 mb-3'
            : 'max-h-0 opacity-0 border-transparent mb-0'
        }`}>
          <div className="px-3.5 py-2.5 flex items-start gap-3">
            <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0 text-[13px]">📲</div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-[12px] font-black text-gray-900 dark:text-white">New lead: James Carter</p>
                <span className="text-[9px] text-blue-500 font-bold uppercase">Just now</span>
              </div>
              <p className="text-[10px] text-gray-500 dark:text-white/40">+1 (555) 482-9021 · Source: Facebook Ad — Free Quote</p>
            </div>
          </div>
        </div>

        {/* Automation sequence — phase 2+ */}
        <div className={`rounded-xl border transition-all duration-500 overflow-hidden ${
          phase >= 2
            ? 'max-h-48 opacity-100 border-gray-100 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]'
            : 'max-h-0 opacity-0 border-transparent'
        }`}>
          <div className="px-3.5 pt-2.5 pb-1 flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.06]">
            <span className="text-[9px] font-black uppercase tracking-[0.15em] text-gray-400 dark:text-white/30">⚡ Automation fired — 47s</span>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {automations.map((a, i) => (
              <div
                key={i}
                className={`flex items-center gap-2.5 px-3.5 py-2 transition-all duration-500 ${
                  phase >= 2 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                }`}
                style={{ transitionDelay: `${a.delay * 150}ms` }}
              >
                <span className="text-[14px]">{a.icon}</span>
                <div className="min-w-0">
                  <span className={`text-[10px] font-black uppercase tracking-wide ${a.color}`}>{a.label}</span>
                  <p className="text-[10px] text-gray-500 dark:text-white/35 truncate">{a.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pipeline moved badge — phase 3 */}
        <div className={`mt-3 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border transition-all duration-500 ${
          phase === 3
            ? 'opacity-100 border-vare-purple/25 bg-vare-purple/5 dark:bg-vare-purple/10'
            : 'opacity-0 border-transparent'
        }`}>
          <div className="w-6 h-6 rounded-lg bg-vare-purple flex items-center justify-center flex-shrink-0">
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <p className="text-[12px] font-black text-gray-900 dark:text-white">Pipeline updated → <span className="text-vare-purple">Booked</span></p>
            <p className="text-[9px] text-gray-400 dark:text-white/35">James Carter moved without anyone touching a keyboard</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Section ─────────────────────────────────────────────────────── */
const mockups = [<SpeedMockup key="speed" />, <ClarityMockup key="clarity" />, <GHLMockup key="ghl" />];

export default function GraphicSection(): JSX.Element {
  const [active, setActive] = useState(0);
  const [reveal, setReveal] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { setReveal(true); obs.disconnect(); }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`w-full py-20 transition-all duration-700 ${reveal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} bg-white dark:bg-[#0a0612]`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* ── Left: text ── */}
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl lg:text-5xl font-black text-gray-900 dark:text-white leading-tight transition-all duration-300">
              {tabs[active].heading}
            </h2>
          </div>
          <p className="text-[17px] text-gray-600 dark:text-white/55 leading-[1.8] max-w-xl transition-all duration-300">
            {tabs[active].desc}
          </p>

          <ul className="space-y-3">
            {tabs[active].features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-700 dark:text-white/65 text-[15px]">
                <span className="w-5 h-5 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="8" height="7" viewBox="0 0 8 7" fill="none">
                    <path d="M1 3.5L3 5.5L7 1" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>

          {/* Tab pills */}
          <div className="flex gap-2.5 flex-wrap pt-2">
            {tabs.map((t, i) => (
              <button
                key={t.id}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-selected={active === i}
                className={`px-4 py-2 rounded-lg text-[13px] font-bold transition-all duration-200 border focus:outline-none ${
                  active === i
                    ? 'bg-gradient-to-r from-vare-purple to-vare-pink text-white border-transparent shadow-md shadow-vare-purple/20'
                    : 'bg-transparent text-gray-600 dark:text-white/50 border-gray-200 dark:border-white/10 hover:border-vare-purple/30 hover:text-vare-purple dark:hover:text-vare-purple-light'
                }`}
              >
                {t.title}
              </button>
            ))}
          </div>
        </div>

        {/* ── Right: interactive mockup ── */}
        <div className="relative">
          {/* Ambient glow */}
          <div className="absolute -inset-8 bg-gradient-to-r from-vare-purple/10 to-vare-pink/10 blur-3xl rounded-3xl pointer-events-none" aria-hidden />
          <div className="relative transition-all duration-500">
            {mockups[active]}
          </div>
        </div>

      </div>
    </section>
  );
}
