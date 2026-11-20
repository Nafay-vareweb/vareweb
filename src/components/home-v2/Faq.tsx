'use client';

import { Fragment, useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '@/components/homepage/FAQTestimonialsSection';
import { Reveal, SectionNode } from './primitives';

// One set of markup: on desktop the questions form an index on the left and
// the open answer sits in a sticky panel on the right (CSS grid placement);
// on phones the same elements read as an accordion.
export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (i: number) => {
    const desktop = window.matchMedia('(min-width: 1024px)').matches;
    // The desktop panel always shows one answer, so clicking the open one keeps it.
    setOpenIdx((cur) => (cur === i && !desktop ? null : i));
  };

  return (
    <section className="hv-section hv-alt">
      <div className="hv-container">
        <Reveal className="mb-12 lg:mb-16">
          <SectionNode index="11" label="FAQ" />
          <h2 className="hv-display hv-h2">
            Frequently Asked <span className="hv-serif hv-grad-text">Questions</span>
          </h2>
        </Reveal>

        <Reveal>
          <div className="border-t border-[var(--hv-line-strong)] lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-x-16">
            {faqs.map((faq, i) => {
              const open = openIdx === i;
              return (
                <Fragment key={faq.q}>
                  <h3 className="lg:col-start-1" style={{ gridRow: i + 1 }}>
                    <button
                      type="button"
                      id={`hv-faq-q-${i}`}
                      aria-expanded={open}
                      aria-controls={`hv-faq-a-${i}`}
                      onClick={() => toggle(i)}
                      className="hv-faq-q"
                    >
                      <span className="hv-mono hv-pink" aria-hidden>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{faq.q}</span>
                      <Plus className="hv-faq-plus h-5 w-5" aria-hidden />
                    </button>
                  </h3>
                  <div
                    id={`hv-faq-a-${i}`}
                    role="region"
                    aria-labelledby={`hv-faq-q-${i}`}
                    hidden={!open}
                    className="lg:col-start-2 lg:row-start-1 lg:row-span-10"
                  >
                    <div className="hv-faq-a pb-8 pl-[52px] pt-2 lg:sticky lg:top-32 lg:pl-0 lg:pt-10">
                      <span className="hv-display hv-grad-text hidden text-[110px] leading-[0.8] lg:block" aria-hidden>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p className="hv-ink-2 text-[16px] leading-[1.8] lg:mt-8 lg:text-[clamp(1.15rem,1.5vw,1.4rem)] lg:leading-[1.65] lg:text-[var(--hv-ink)]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </Fragment>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
