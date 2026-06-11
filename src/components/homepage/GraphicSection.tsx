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
    id: 'flex',
    title: 'Cross‑device ready',
    heading: 'One design, all screens',
    desc: 'Responsive layouts and adaptive interactions built to work beautifully on phones, tablets, and desktops.',
    features: [
      'Mobile-first designs with graceful desktop scaling',
      'Touch-optimized controls and gesture support',
      'Performance tuned for all connection speeds',
    ],
  },
];

export default function GraphicSection(): JSX.Element {
  const [active, setActive] = useState(0);
  const [reveal, setReveal] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setReveal(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`w-full py-16 transition-all ${
        reveal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } bg-background`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 ">
          <div className="transition-all duration-300">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground leading-tight">
              {tabs[active].heading}
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-xl transition-all duration-300 leading-relaxed">
            {tabs[active].desc}
          </p>

          <ul className="mt-6 text-base text-muted-foreground space-y-3 transition-all duration-300">
            {tabs[active].features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="inline-block w-3 h-3 rounded-full bg-primary mt-1 flex-shrink-0" />
                <span className="leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="flex gap-3 flex-wrap">
            {tabs.map((t, i) => (
              <button
                key={t.id}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-selected={active === i}
                className={`px-3 py-1.5 rounded-md text-sm font-medium focus:outline-none transition-colors border ${
                  active === i
                    ? 'bg-primary text-primary-foreground border-transparent'
                    : 'bg-transparent text-foreground border-border hover:bg-popover/40'
                }`}
              >
                {t.title}
              </button>
            ))}
          </div>

          <div className="mt-4 text-foreground/80">
            <p className="max-w-xl">{tabs[active].desc}</p>
          </div>
        </div>

        <div className="relative flex items-center justify-center h-full">
          <div className="w-full max-w-lg h-96 rounded-lg overflow-hidden shadow-lg glass-card-accent p-8">
            <div className="w-full h-full relative flex items-center justify-center">
              {/* Speed Tab - Animated fast concept */}
              {active === 0 && (
                <svg viewBox="0 0 420 420" className="w-full h-full transition-all duration-500" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <defs>
                    <radialGradient id="speedGrad" cx="50%" cy="30%" r="80%">
                      <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.8" />
                    </radialGradient>
                    <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="18" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <rect x="0" y="0" width="420" height="420" rx="20" fill="transparent" />
                  <g transform="translate(210,210)">
                    <circle r="120" fill="url(#speedGrad)" opacity="0.12" filter="url(#softGlow)" />
                    <g stroke="var(--foreground)" strokeOpacity="0.06" strokeWidth="2">
                      <circle r="110" fill="none" />
                      <circle r="92" fill="none" />
                    </g>

                    {/* Marks */}
                    <g stroke="var(--foreground)" strokeOpacity="0.12" strokeWidth="2">
                      {Array.from({ length: 12 }).map((_, i) => {
                        const angle = (i / 12) * Math.PI * 1.5 + Math.PI * 0.75;
                        const x1 = Math.cos(angle) * 100;
                        const y1 = Math.sin(angle) * 100;
                        const x2 = Math.cos(angle) * 86;
                        const y2 = Math.sin(angle) * 86;
                        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
                      })}
                    </g>

                    {/* Needle (animated with small rotation) */}
                    <g transform="rotate(40)">
                      <rect x="-6" y="-6" width="12" height="120" rx="6" fill="var(--primary)" />
                      <circle r="12" fill="var(--primary)" />
                    </g>

                    {/* Speed lines */}
                    <g transform="translate(0,110)" opacity="0.9">
                      <path d="M -120 20 C -80 8 -40 4 0 4 C 40 4 80 8 120 20" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" fill="none" strokeOpacity="0.25" />
                      <path d="M -120 36 C -80 24 -40 20 0 20 C 40 20 80 24 120 36" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" fill="none" strokeOpacity="0.18" />
                    </g>

                    {/* Small check badge */}
                    <g transform="translate(130,-110)">
                      <circle r="22" fill="var(--chart-5)" opacity="0.95" />
                      <path d="M -6 0 L -1 6 L 8 -6" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  </g>
                </svg>
              )}

              {/* Clarity Tab - Focused hierarchy */}
              {active === 1 && (
                <svg viewBox="0 0 420 420" className="w-full h-full transition-all duration-500" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <defs>
                    <linearGradient id="clarityGrad" x1="0" x2="1">
                      <stop offset="0" stopColor="var(--accent)" />
                      <stop offset="1" stopColor="var(--primary)" />
                    </linearGradient>
                    <filter id="cardShadow" x="-50%" y="-50%" width="200%" height="200%">
                      <feDropShadow dx="0" dy="8" stdDeviation="18" floodColor="#000" floodOpacity="0.12" />
                    </filter>
                  </defs>

                  <g transform="translate(20,20)">
                    <rect x="60" y="40" width="300" height="320" rx="20" fill="url(#clarityGrad)" opacity="0.06" />
                    <g filter="url(#cardShadow)">
                      <rect x="80" y="70" width="260" height="260" rx="14" fill="var(--card)" />
                    </g>

                    {/* Title */}
                    <rect x="110" y="100" width="200" height="22" rx="6" fill="var(--primary)" opacity="0.95" />
                    {/* Sub */}
                    <rect x="110" y="136" width="160" height="14" rx="4" fill="var(--accent)" opacity="0.7" />

                    {/* Content lines */}
                    <g fill="var(--foreground)" opacity="0.08">
                      <rect x="110" y="168" width="220" height="12" rx="4" />
                      <rect x="110" y="188" width="180" height="12" rx="4" />
                      <rect x="110" y="208" width="200" height="12" rx="4" />
                    </g>

                    {/* CTA */}
                    <rect x="110" y="248" width="140" height="36" rx="8" fill="var(--chart-5)" />
                    <text x="180" y="274" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Try it</text>
                  </g>
                </svg>
              )}

              {/* Responsive Tab - Multi-device */}
              {active === 2 && (
                <svg viewBox="0 0 420 420" className="w-full h-full transition-all duration-500" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <defs>
                    <linearGradient id="responsiveGrad" x1="0" x2="1">
                      <stop offset="0" stopColor="var(--chart-5)" />
                      <stop offset="1" stopColor="var(--primary)" />
                    </linearGradient>
                    <filter id="deviceShadow" x="-50%" y="-50%" width="200%" height="200%">
                      <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#000" floodOpacity="0.12" />
                    </filter>
                  </defs>

                  <g transform="translate(20,20)">
                    {/* Desktop */}
                    <g filter="url(#deviceShadow)">
                      <rect x="40" y="40" width="200" height="120" rx="10" fill="var(--card)" />
                      <rect x="60" y="64" width="160" height="18" rx="4" fill="var(--primary)" opacity="0.9" />
                      <rect x="60" y="92" width="120" height="10" rx="3" fill="var(--foreground)" opacity="0.06" />
                    </g>

                    {/* Tablet */}
                    <g transform="translate(180,90)">
                      <rect x="0" y="0" width="90" height="130" rx="10" fill="var(--card)" />
                      <rect x="12" y="14" width="66" height="12" rx="3" fill="var(--accent)" opacity="0.8" />
                    </g>

                    {/* Phone */}
                    <g transform="translate(120,200)">
                      <rect x="0" y="0" width="48" height="84" rx="8" fill="var(--card)" />
                      <circle cx="24" cy="70" r="3" fill="var(--chart-5)" />
                    </g>

                    {/* Decorative highlight */}
                    <circle cx="320" cy="60" r="28" fill="url(#responsiveGrad)" opacity="0.12" />
                  </g>
                </svg>
              )}

              <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full opacity-60 blur-2xl gradient-purple" aria-hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
