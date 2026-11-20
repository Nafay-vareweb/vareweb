'use client';

import type { CSSProperties } from 'react';
import { companies } from '@/components/homepage/TrustedBySection';
import { Reveal, SectionNode } from './primitives';

// Inner ring 4 platforms, outer ring 6, each ring turning its own way.
const rings = [
  { items: companies.slice(0, 4), radius: 26, duration: 70, reverse: false, offset: 45 },
  { items: companies.slice(4), radius: 46, duration: 95, reverse: true, offset: 0 },
];

function point(index: number, count: number, radius: number, offset: number) {
  const angle = ((360 / count) * index + offset - 90) * (Math.PI / 180);
  return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
}

export default function Platforms() {
  return (
    <section className="hv-section overflow-hidden">
      <div className="hv-container grid items-center gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
        <Reveal>
          <SectionNode index="01" label="Platforms We Build With" as="h2" />
          <p className="hv-display hv-h2">
            Connected Technology for Modern Business <span className="hv-serif hv-grad-text">Growth</span>
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="hv-orbit">
            <div className="hv-orbit-ring r-in" aria-hidden />
            <div className="hv-orbit-ring r-out" aria-hidden />
            <div className="hv-orbit-core" aria-hidden />
            <ul className="contents">
              {rings.map((ring, r) => (
                <li
                  key={r}
                  className={`hv-orbit-spin ${ring.reverse ? 'is-rev' : ''}`}
                  style={{ '--hv-dur': `${ring.duration}s` } as CSSProperties}
                >
                  <svg className="hv-orbit-lines" viewBox="-50 -50 100 100" aria-hidden>
                    {ring.items.map((co, i) => {
                      const p = point(i, ring.items.length, ring.radius, ring.offset);
                      return (
                        <line
                          key={co.name}
                          className="hv-orbit-line"
                          x1={0}
                          y1={0}
                          x2={p.x}
                          y2={p.y}
                          style={{ animationDelay: `${-i * 0.4}s` }}
                        />
                      );
                    })}
                  </svg>
                  <ul>
                    {ring.items.map((co, i) => {
                      const p = point(i, ring.items.length, ring.radius, ring.offset);
                      const Icon = co.icon;
                      return (
                        <li key={co.name} className="hv-orbit-node" style={{ left: `${50 + p.x}%`, top: `${50 + p.y}%` }}>
                          <span className="hv-orbit-chip">
                            <span className="hv-orbit-icon">
                              <Icon className={`h-3.5 w-3.5 ${co.color} ${co.color === 'text-black' ? 'dark:text-white' : ''}`} />
                            </span>
                            {co.name}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
