'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { industries } from '@/components/homepage/WhoWeWorkWithSection';
import { Reveal, SectionNode, useInView } from './primitives';

const STEP_MS = 3600;

const COUNT = industries.length;

export default function Industries() {
  // A step counter that only ever grows, so the hand always sweeps clockwise.
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>('0px 0px -10% 0px');
  const active = step % COUNT;

  const select = (i: number) => setStep((s) => s + ((i - (s % COUNT) + COUNT) % COUNT));

  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setStep((s) => s + 1), STEP_MS);
    return () => clearInterval(id);
  }, [inView, paused]);

  const angle = step * (360 / COUNT);

  return (
    <section className="hv-section hv-alt overflow-hidden">
      <div className="hv-container grid items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
        <Reveal>
          <SectionNode index="04" label="Who We Work With" />
          <h2 className="hv-display hv-h2">Built For Businesses That Rely On Their Website To Bring In Customers</h2>
          <p className="hv-lead hv-ink-2 mt-7 max-w-xl">
            Every industry converts differently. A med spa lead behaves nothing like a B2B software lead. We build the
            site, the content, and the automation around how your specific buyer actually decides.
          </p>
        </Reveal>

        {/* Desktop: radar dial */}
        <Reveal delay={150} className="hidden lg:block">
          <div
            ref={ref}
            className="hv-dial"
            style={{ '--hv-angle': `${angle}deg` } as CSSProperties}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="hv-dial-ring" style={{ inset: '9%' }} aria-hidden />
            <div className="hv-dial-ring" style={{ inset: '27%', borderStyle: 'dashed' }} aria-hidden />
            <div className="hv-dial-ring" style={{ inset: '0%', opacity: 0.6 }} aria-hidden />
            <div className="hv-dial-sweep" aria-hidden />
            <div className="hv-dial-hand" aria-hidden />

            <div className="hv-dial-center">
              {industries.map((ind, i) => (
                <div key={ind.title} className={`hv-dial-item ${i === active ? 'is-on' : ''}`} aria-hidden={i !== active}>
                  <p className="hv-mono hv-pink mb-3" aria-hidden>
                    {String(i + 1).padStart(2, '0')} / {String(industries.length).padStart(2, '0')}
                  </p>
                  <h3 className="hv-display mb-3 text-[26px] leading-[1.05]">{ind.title}</h3>
                  <p className="hv-ink-2 text-[14.5px] leading-[1.65]">{ind.desc}</p>
                </div>
              ))}
            </div>

            {industries.map((ind, i) => {
              const a = ((360 / industries.length) * i - 90) * (Math.PI / 180);
              return (
                <button
                  key={ind.title}
                  type="button"
                  className="hv-dial-node"
                  style={{ left: `${50 + Math.cos(a) * 41}%`, top: `${50 + Math.sin(a) * 41}%` }}
                  aria-label={ind.title}
                  aria-pressed={i === active}
                  onClick={() => select(i)}
                  onMouseEnter={() => select(i)}
                >
                  <span aria-hidden>{ind.icon}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Phones and tablets: a plain list */}
        <ul className="grid gap-x-8 sm:grid-cols-2 lg:hidden">
          {industries.map((ind, i) => (
            <li key={ind.title} className="flex gap-4 border-t border-[var(--hv-line-strong)] py-6">
              <span className="text-3xl leading-none" aria-hidden>
                {ind.icon}
              </span>
              <div>
                <p className="hv-mono hv-pink mb-1.5" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="hv-display mb-2 text-[22px] leading-tight">{ind.title}</h3>
                <p className="hv-ink-2 text-[15px] leading-[1.7]">{ind.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
