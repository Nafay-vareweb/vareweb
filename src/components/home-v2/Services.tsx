'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { automationSteps, ghlBullets, services } from '@/components/homepage/ServicesSection';
import { Reveal, SectionNode, useInView, useReducedMotion } from './primitives';

// Same figures as the current Services section.
const performance = [
  { value: '<3m', label: 'Response', color: 'text-emerald-400' },
  { value: '84%', label: 'Lead Rate', color: 'text-[#a97cf0]' },
  { value: '2×', label: 'Close Rate', color: 'text-amber-400' },
];
const funnel = [
  { label: 'Leads Captured', pct: 100, cls: 'from-vare-purple to-vare-purple-light' },
  { label: 'Auto-Responded', pct: 97, cls: 'from-emerald-500 to-teal-400' },
  { label: 'Appointments Booked', pct: 68, cls: 'from-amber-500 to-yellow-400' },
  { label: 'Deals Closed', pct: 42, cls: 'from-vare-pink to-rose-400' },
];

function Console() {
  const [ref, inView] = useInView<HTMLDivElement>('0px 0px -20% 0px');
  const reduced = useReducedMotion();
  const [stepped, setStepped] = useState(0);
  const shown = reduced ? automationSteps.length : stepped;

  // Workflow steps fire one after another once the console is on screen.
  useEffect(() => {
    if (!inView || reduced) return;
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setStepped(n);
      if (n >= automationSteps.length) clearInterval(id);
    }, 420);
    return () => clearInterval(id);
  }, [inView, reduced]);

  return (
    <div ref={ref} className="hv-console hv-night">
      <div className="hv-grid-bg" aria-hidden />
      <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-14 lg:p-14">
        <div className="flex flex-col">
          <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-2xl" aria-hidden>
            ⚡
          </div>
          <h3 className="hv-display hv-h3 mb-5">GoHighLevel CRM &amp; Automation</h3>
          <p className="hv-ink-2 mb-8 max-w-xl text-[16px] leading-[1.8]">
            Our flagship service. GoHighLevel is the CRM we run every automation build on. We configure it to auto
            reply to new leads within minutes, nurture them by email and SMS, and get them onto your calendar without
            anyone on your team lifting a finger. Speed to lead wins deals, and automation is how you win every time.
          </p>
          <ul className="mb-10 space-y-3">
            {ghlBullets.map((b) => (
              <li key={b} className="hv-ink-2 flex items-start gap-3 text-[15px]">
                <span className="mt-[3px] grid h-[18px] w-[18px] flex-none place-items-center rounded-full bg-[#EC008C]/20 text-[10px] text-[#ff5cbf]">
                  ✓
                </span>
                {b}
              </li>
            ))}
          </ul>
          <Link href="/services/gohighlevel-automation" className="hv-btn mt-auto self-start">
            Automate My Follow Up
            <span className="hv-btn-orb">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        <div className="relative rounded-2xl border border-white/10 bg-black/30 p-5 backdrop-blur-sm sm:p-7">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="hv-mono text-[10px] text-white/50">Live Workflow</span>
          </div>

          <div>
            {automationSteps.map((step, i) => (
              <div key={step.label} className={`hv-log-line ${i < shown ? 'is-on' : ''}`}>
                <span className="text-[13px] leading-snug text-white/80">{step.label}</span>
                <span className={`hv-mono flex-none text-[10px] ${step.color}`}>{step.status}</span>
              </div>
            ))}
          </div>

          <p className="hv-mono mb-3 mt-7 text-[10px] text-white/50">Pipeline Performance</p>
          <div className="mb-7 grid grid-cols-3 gap-2">
            {performance.map((s) => (
              <div key={s.label} className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 text-center">
                <p className={`hv-display text-[26px] leading-none ${s.color}`}>{s.value}</p>
                <p className="mt-1.5 text-[9px] uppercase tracking-wide text-white/40">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            {funnel.map((item, i) => (
              <div key={item.label}>
                <div className="mb-1.5 flex justify-between">
                  <span className="text-[11px] text-white/50">{item.label}</span>
                  <span className="text-[11px] font-bold text-white/70">{item.pct}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                  <div
                    className={`hv-bar-fill bg-gradient-to-r ${item.cls}`}
                    style={{ width: inView ? `${item.pct}%` : 0, transitionDelay: `${600 + i * 160}ms` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="hv-section">
      <div className="hv-container">
        <Reveal className="mb-14 flex flex-col gap-8 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionNode index="03" label="What We Do" />
            <h2 className="hv-display hv-h2">
              Three Pillars.{' '}
              <span className="hv-serif hv-grad-text">One Growth System.</span>
            </h2>
            <p className="hv-lead hv-ink-2 mt-6 max-w-xl">
              Vareweb&apos;s work sits on three pillars: web design, digital marketing, and GoHighLevel automation.
              Every service below feeds one goal, more qualified leads, converted faster, at a lower cost per sale.
            </p>
          </div>
          <Link href="/services" className="hv-btn-ghost flex-none self-start lg:self-auto">
            Explore the Full Suite
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal>
          <Console />
        </Reveal>

        <ol className="hv-index mt-16 lg:mt-24">
          {services.map((svc, i) => (
            <li key={svc.slug}>
              <Link href={`/services/${svc.slug}`} className="hv-index-row group">
                <span className="hv-mono hv-index-num hv-ink-3 pt-2 transition-colors lg:pt-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="hv-index-icon" aria-hidden>
                  {svc.icon}
                </span>
                <h3 className="hv-display hv-index-title">{svc.title}</h3>
                <span className="col-start-2 lg:col-start-auto">
                  <span className="hv-index-desc block">{svc.desc}</span>
                  <span className="mt-4 flex flex-wrap gap-2">
                    {svc.tags.map((tag) => (
                      <span key={tag} className="hv-mono hv-index-tag">
                        {tag}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="hv-index-arrow col-start-3 row-start-1 self-start lg:col-start-auto lg:row-start-auto lg:self-center">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
