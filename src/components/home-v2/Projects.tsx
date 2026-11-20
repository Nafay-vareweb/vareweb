'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { portfolioItems } from '@/app/portfolio/data';
import { FILTERS } from '@/components/homepage/ProjectsSection';
import { Reveal, SectionNode } from './primitives';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  // Same selection rules as the current section.
  const filtered = useMemo(() => {
    if (activeFilter === 'All') return portfolioItems.filter((p) => p.featured);
    return portfolioItems.filter((p) => (p.categories || []).includes(activeFilter));
  }, [activeFilter]);

  return (
    <section className="hv-section">
      <div className="hv-container">
        <Reveal className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionNode index="07" label="Our Projects" />
            <h2 className="hv-display hv-h2">
              Projects <span className="hv-serif hv-grad-text">That Pay For Themselves</span>
            </h2>
          </div>
          <div className="hv-seg self-start lg:flex-none lg:self-auto" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button key={f} type="button" className="hv-seg-btn" aria-pressed={activeFilter === f} onClick={() => setActiveFilter(f)}>
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        {filtered.length === 0 ? (
          <div className="hv-swap rounded-[28px] border border-dashed border-[var(--hv-line-strong)] px-6 py-16 text-center">
            <h3 className="hv-display mb-4 text-[clamp(1.8rem,3vw,2.6rem)]">Your Next Success Story Starts Here.</h3>
            <p className="hv-ink-2 mx-auto max-w-2xl leading-relaxed">
              No featured <span className="font-semibold">{activeFilter}</span> projects yet - because we&apos;re saving
              this spot for yours. Let&apos;s build something exceptional that delivers real results and deserves to be
              showcased.
            </p>
          </div>
        ) : (
          <div key={activeFilter} className="hv-proj-grid">
            {filtered.map((item, i) => {
              const img = item.coverImage || (item.gallery && item.gallery.length > 0 ? item.gallery[0] : undefined);
              return (
                <Link
                  key={item.slug}
                  href={`/portfolio/${item.slug}`}
                  className="hv-proj group"
                  style={{ '--hv-delay': `${Math.min(i, 8) * 70}ms` } as CSSProperties}
                >
                  <div className={`hv-proj-media ${!img ? `bg-gradient-to-br ${item.gradient}` : ''}`}>
                    {img ? (
                      <Image
                        src={img}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0" style={{ background: item.pattern }} />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
                    <span className="hv-mono absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1.5 text-[10px] text-black backdrop-blur">
                      {item.categories[0]}
                    </span>
                    <span className="hv-proj-go" aria-hidden>
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="px-1 pt-5">
                    <h3 className="hv-display hv-proj-title mb-2 text-[23px] leading-[1.1]">{item.title}</h3>
                    <p className="hv-ink-2 mb-4 text-[15px] leading-[1.65]">{item.description}</p>
                    <div className="flex items-center justify-between gap-4 border-t border-[var(--hv-line)] pt-3">
                      <span className="hv-mono hv-ink-3 truncate text-[10px]">{item.client}</span>
                      <span className="hv-mono hv-ink-3 flex-none text-[10px]">{item.techStack?.slice(0, 2).join(' • ')}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        <div className="mt-12 flex justify-center lg:mt-6">
          <Link href="/portfolio" className="hv-btn">
            See all projects
            <span className="hv-btn-orb">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
