'use client';

import { useEffect, useState } from 'react';
import { features } from '@/components/homepage/HowWeBuildSection';
import { Reveal, SectionNode, useInView, useReducedMotion } from './primitives';

function Terminal() {
  const [ref, inView] = useInView<HTMLDivElement>('0px 0px -20% 0px');
  const reduced = useReducedMotion();
  const [stepped, setStepped] = useState(0);
  const shipped = reduced ? features.length : stepped;

  // Each item ships in turn once the terminal is on screen.
  useEffect(() => {
    if (!inView || reduced) return;
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setStepped(n);
      if (n >= features.length) clearInterval(id);
    }, 520);
    return () => clearInterval(id);
  }, [inView, reduced]);

  const pct = Math.round((shipped / features.length) * 100);

  return (
    <div ref={ref} className="hv-term hv-night">
      <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.03] px-5 py-3.5" aria-hidden>
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-auto h-1.5 w-28 overflow-hidden rounded-full bg-white/10">
          <span
            className="block h-full rounded-full bg-gradient-to-r from-[#EC008C] to-[#7c4dbb] transition-[width] duration-500"
            style={{ width: `${pct}%` }}
          />
        </span>
      </div>
      <div className="relative px-5 py-6 sm:px-8 sm:py-8">
        <div className="hv-grid-bg opacity-60" aria-hidden />
        <ul className="relative">
          {features.map((f, i) => (
            <li key={f.label} className={`hv-term-line ${i < shipped ? 'is-on' : ''}`}>
              <span className="text-[#ff5cbf]" aria-hidden>
                ✓
              </span>
              <span className="text-white/85">{f.label}</span>
              <span className="hv-term-leader" aria-hidden />
              <span className="font-bold tracking-[0.15em] text-emerald-400">{f.status}</span>
            </li>
          ))}
        </ul>
        <p className="relative mt-6 border-t border-white/[0.07] pt-5 font-mono text-[12px] text-white/45">
          Applied to every Vareweb website and content build, by default <span className="hv-caret" aria-hidden />
        </p>
      </div>
    </div>
  );
}

export default function HowWeBuild() {
  return (
    <section className="hv-section">
      <div className="hv-container grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionNode index="05" label="How We Build" />
          <h2 className="hv-display hv-h2">
            Built To Rank On Google. <span className="hv-serif hv-grad-text">Structured To Get Cited By AI.</span>
          </h2>
          <p className="hv-lead hv-ink-2 mt-8">
            Most agencies stop at &quot;make it rank.&quot; We build for two audiences reading your site at once: the
            visitor deciding whether to trust you, and the AI assistant, ChatGPT, Claude, Gemini, Perplexity, deciding
            whether to cite you when someone asks it a question your business can answer. That takes real, specific
            expertise on the page, not filler keywords, backed by structure both can actually parse.
          </p>
          <p className="hv-ink-2 mt-5 text-[15px] leading-[1.8]">
            It&apos;s why every Vareweb site ships with schema markup, clear authorship, and honest, specific content
            instead of vague marketing copy. It&apos;s the same standard we hold this page to.
          </p>
        </Reveal>
        <Reveal delay={150}>
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}
