'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ClarityMockup, GHLMockup, SpeedMockup, tabs } from '@/components/homepage/GraphicSection';
import { Reveal, SectionNode, useInView } from './primitives';

const TAB_MS = 7000;
const mockups = [SpeedMockup, ClarityMockup, GHLMockup];

export default function Showcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>('0px 0px -15% 0px');
  const Mockup = mockups[active];
  const tab = tabs[active];

  // Advance like stories. Pausing (hover) keeps the time left, so the timer
  // and the CSS progress bar stay in step.
  const remaining = useRef(TAB_MS);
  const startedAt = useRef(0);
  useEffect(() => {
    remaining.current = TAB_MS;
  }, [active]);
  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    startedAt.current = performance.now();
    const id = setTimeout(() => setActive((a) => (a + 1) % tabs.length), remaining.current);
    return () => {
      clearTimeout(id);
      remaining.current = Math.max(0, remaining.current - (performance.now() - startedAt.current));
    };
  }, [active, inView, paused]);

  return (
    <section className="hv-section">
      <div ref={ref} className="hv-container" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <SectionNode index="09" />

        <div role="tablist" aria-label={tabs.map((t) => t.title).join(', ')} className="hv-tabbar mb-14 lg:mb-20">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`hv-tab-${t.id}`}
              aria-controls="hv-tabpanel"
              aria-selected={i === active}
              className={`hv-tab ${paused || !inView ? 'is-paused' : ''}`}
              style={{ '--hv-tab-ms': `${TAB_MS}ms` } as CSSProperties}
              onClick={() => setActive(i)}
            >
              <span className="hv-tab-progress" key={i === active ? `on-${active}` : 'off'} aria-hidden />
              <span className="hv-mono hv-pink mr-3" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="hv-display text-[clamp(1.25rem,1.8vw,1.6rem)]">{t.title}</span>
            </button>
          ))}
        </div>

        <div id="hv-tabpanel" role="tabpanel" aria-labelledby={`hv-tab-${tab.id}`} className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div key={tab.id} className="hv-swap">
            <h2 className="hv-display hv-h2">{tab.heading}</h2>
            <p className="hv-lead hv-ink-2 mt-7 max-w-xl">{tab.desc}</p>
            <ul className="mt-8 space-y-4">
              {tab.features.map((feature) => (
                <li key={feature} className="flex items-start gap-4 text-[16px]">
                  <span className="mt-1 grid h-6 w-6 flex-none place-items-center rounded-full bg-gradient-to-br from-[#EC008C] to-[#633585]" aria-hidden>
                    <svg width="10" height="8" viewBox="0 0 8 7" fill="none">
                      <path d="M1 3.5L3 5.5L7 1" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="hv-ink-2 leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <Reveal delay={120}>
            <div className="hv-monitor">
              <div className="absolute -inset-10 rounded-[40px] bg-gradient-to-br from-[#EC008C]/20 via-[#633585]/15 to-transparent blur-3xl" aria-hidden />
              <div className="hv-monitor-inner relative">
                <div key={tab.id} className="hv-swap">
                  <Mockup />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
