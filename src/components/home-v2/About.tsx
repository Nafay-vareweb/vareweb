'use client';

import { stats, skills } from '@/components/homepage/AboutSection';
import { CountUp, Reveal, SectionNode } from './primitives';

const milestones = [
  '2022 • Founded in Dallas, TX',
  '2023 • 100+ Projects Shipped',
  '2024 • Global Client Base, 15+ Countries',
  '2025 • Web, Marketing & GHL Under One Roof',
];

function TapeTrack({ hidden }: { hidden?: boolean }) {
  return (
    <div className="hv-tape-track" aria-hidden={hidden || undefined}>
      {skills.map((skill) => (
        <span key={skill} className="hv-tape-item">
          {skill}
          <span className="hv-tape-sep" aria-hidden>
            ●
          </span>
        </span>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="hv-section hv-alt overflow-hidden pb-0 lg:pb-0">
      <div className="hv-container">
        <Reveal>
          <SectionNode index="02" label="About Vareweb" />
          <h2 className="hv-display hv-h2 max-w-[15ch]">
            A Growth Partner, Not Just Another <span className="hv-serif hv-grad-text">Web Shop</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="hv-dropcap text-[1.2rem] leading-[1.75] sm:text-[1.3rem]">
              Vareweb started in Dallas in 2022 with a problem we kept seeing: businesses would pay for a beautiful
              website, launch it, and then watch the leads it generated sit unanswered in an inbox for days. A website
              that doesn&apos;t convert, and a lead that doesn&apos;t get followed up on, are the same lost sale. So
              instead of building just websites, we built the system around them.
            </p>
          </Reveal>
          <Reveal className="space-y-6 lg:col-span-6 lg:col-start-7" delay={120}>
            <p className="hv-lead hv-ink-2">
              That means one team designs the site, writes the copy, handles the SEO, runs the campaigns, and wires up
              the GoHighLevel automation underneath it, so a new lead gets an instant reply, a nurture sequence, and a
              spot on your calendar without anyone on your staff lifting a finger.
            </p>
            <p className="hv-lead hv-ink-2">
              Since then, we&apos;ve worked with 200+ businesses across 15+ countries, from med spas and dental clinics
              to restaurants, real estate teams, travel agencies, nonprofits, and eCommerce brands, and generated $12M+
              in tracked client revenue along the way. We measure our own performance the same way we measure yours:
              by what actually gets booked.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-16 lg:mt-24">
          <div className="grid grid-cols-2 border-y border-[var(--hv-line-strong)] lg:grid-cols-4">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="hv-stat">
                  <Icon className="mb-6 h-5 w-5 hv-pink" aria-hidden />
                  <CountUp
                    target={s.num}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    className="hv-display hv-stat-num hv-grad-text block"
                  />
                  <p className="hv-mono hv-ink-3 mt-4">{s.label}</p>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal className="mt-20 lg:mt-28">
          <ol className="hv-timeline">
            {milestones.map((m) => {
              const [year, label] = m.split(' • ');
              return (
                <li key={m} className="relative pr-6" aria-label={m}>
                  <span className="hv-display block text-[44px] leading-none tracking-tight" aria-hidden>
                    {year}
                  </span>
                  <span className="mt-4 mb-4 flex h-[13px] items-center md:mt-[13px]" aria-hidden>
                    <span className="hv-tl-dot" />
                  </span>
                  <span className="hv-ink-2 block max-w-[24ch] text-[15px] leading-snug" aria-hidden>
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>

      <div className="hv-tapes">
        <div className="hv-tape t2" aria-hidden>
          <TapeTrack hidden />
          <TapeTrack hidden />
        </div>
        <div className="hv-tape t1">
          <TapeTrack />
          <TapeTrack hidden />
        </div>
      </div>

      <div className="pb-20 pt-6 text-center lg:pb-28">
        <p className="hv-mono hv-ink-2">Continuously evolving. Always improving.</p>
      </div>
    </section>
  );
}
