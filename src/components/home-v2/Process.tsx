'use client';

import type { CSSProperties } from 'react';
import { steps } from '@/components/homepage/HowItWorksSection';
import { Reveal, SectionNode, useInView } from './primitives';

// Each step stands taller than the last: the process drawn as a growth chart.
const BAR_HEIGHTS = [110, 180, 250, 320];

export default function Process() {
  const [ref, inView] = useInView<HTMLDivElement>('0px 0px -18% 0px');

  return (
    <section className="hv-section hv-alt">
      <div className="hv-container">
        <Reveal className="mb-16 grid gap-6 lg:mb-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
          <div>
            <SectionNode index="06" label="How We Work" />
            <h2 className="hv-display hv-h2">
              A Proven Process, From First Call to <span className="hv-serif hv-grad-text">Live Growth</span>
            </h2>
          </div>
          <p className="hv-lead hv-ink-2 max-w-md lg:justify-self-end">
            No mystery, no black box. You always know exactly where your project stands and what happens next.
          </p>
        </Reveal>

        {/* Desktop: the staircase */}
        <div ref={ref} className={`hv-stairs ${inView ? 'is-in' : ''}`}>
          {steps.map((step, i) => (
            <div key={step.num} className="flex flex-col justify-end" style={{ '--hv-delay': `${i * 160}ms` } as CSSProperties}>
              <div className="hv-stair-card">
                <p className="hv-mono hv-pink mb-3">{step.num}</p>
                <h3 className="hv-display mb-3 text-[30px] leading-none">{step.title}</h3>
                <p className="hv-ink-2 text-[15px] leading-[1.7]">{step.desc}</p>
              </div>
              <div
                className="hv-stair-bar"
                style={{ '--hv-h': `${BAR_HEIGHTS[i]}px`, '--hv-k': i / (steps.length - 1) } as CSSProperties}
                aria-hidden
              >
                <span className="hv-display hv-stair-num">{String(i + 1).padStart(2, '0')}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Phones and tablets: a vertical path */}
        <ol className="relative space-y-10 border-l border-[var(--hv-line-strong)] pl-8 lg:hidden">
          {steps.map((step, i) => (
            <li key={step.num} className="relative">
              <span
                className="absolute -left-[41px] top-0 grid h-[18px] w-[18px] place-items-center rounded-full border-2 border-[var(--hv-pink)] bg-[var(--hv-bg-alt)]"
                aria-hidden
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--hv-pink)]" style={{ opacity: 0.4 + i * 0.2 }} />
              </span>
              <p className="hv-mono hv-pink mb-2">{step.num}</p>
              <h3 className="hv-display mb-2 text-[28px] leading-none">{step.title}</h3>
              <p className="hv-ink-2 text-[15px] leading-[1.7]">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
