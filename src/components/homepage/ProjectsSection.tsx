'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useMemo, useState, type ReactNode } from 'react';
import { ArrowRight, Globe, Search, ShoppingCart, Smartphone, Zap } from 'lucide-react';
import { portfolioItems, PORTFOLIO_FILTERS, type PortfolioItem } from '@/app/portfolio/data';

// Same filters as the portfolio page (shared from data.ts).
export const FILTERS = PORTFOLIO_FILTERS;

/** Most projects shown on the homepage for any filter; the rest are on /portfolio. */
const MAX_PROJECTS = 6;

const FILTER_ICONS: Record<string, ReactNode> = {
  'Web Design': <Globe aria-hidden className="w-3.5 h-3.5" />,
  'SEO': <Search aria-hidden className="w-3.5 h-3.5" />,
  'eCommerce': <ShoppingCart aria-hidden className="w-3.5 h-3.5" />,
  'Mobile Apps': <Smartphone aria-hidden className="w-3.5 h-3.5" />,
  'GHL Automation': <Zap aria-hidden className="w-3.5 h-3.5" />,
};

function matchesFilter(item: PortfolioItem, filter: string) {
  if (filter === 'All') return true;
  return (item.categories || []).includes(filter);
}

/**
 * Projects to show for a filter, at most MAX_PROJECTS.
 * New case studies are added toward the end of data.ts, so later entries count as newer.
 * - A category: its newest projects first (featured before non-featured).
 * - "All": a mix, taking the newest remaining project from each category in turn,
 *   so the homepage shows the range of services rather than one category.
 */
function pickProjects(filter: string): PortfolioItem[] {
  const newestFirst = [...portfolioItems].reverse();
  const ranked = [...newestFirst.filter((p) => p.featured), ...newestFirst.filter((p) => !p.featured)];
  if (filter !== 'All') return ranked.filter((p) => matchesFilter(p, filter)).slice(0, MAX_PROJECTS);

  const queues = FILTERS.filter((f) => f !== 'All').map((f) => ranked.filter((p) => matchesFilter(p, f)));
  const picked: PortfolioItem[] = [];
  const seen = new Set<string>();
  while (picked.length < MAX_PROJECTS && queues.some((q) => q.length)) {
    for (const q of queues) {
      while (q.length && seen.has(q[0].slug)) q.shift();
      const next = q.shift();
      if (!next) continue;
      seen.add(next.slug);
      picked.push(next);
      if (picked.length === MAX_PROJECTS) break;
    }
  }
  return picked;
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = useMemo(() => pickProjects(activeFilter), [activeFilter]);

  const viewAllHref = activeFilter === 'All' ? '/portfolio' : `/portfolio?filter=${encodeURIComponent(activeFilter)}`;

  return (
    <section className="py-18 sm:py-20 bg-white dark:bg-[#0a0612]">
      <div className="max-w-7xl mx-auto px-1 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
           <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-8 bg-vare-purple/60 dark:bg-[#C8278B]" />
            <span className="text-vare-purple dark:text-[#C8278B] text-[12px] font-bold uppercase tracking-[0.25em]">Our Projects</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black dark:text-white">
            Projects <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#EC008C] to-[#853585]">That Pay For Themselves</span>
          </h2>
        </div>

        <div role="group" aria-label="Filter projects" className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-3 sm:px-0 mb-10">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={activeFilter === f}
              onClick={() => setActiveFilter(f)}
              className={`inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${activeFilter === f
                  ? 'gradient-purple text-white shadow-lg shadow-purple-500/25 scale-105'
                  : 'bg-gray-50 dark:bg-white/5 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-white/[0.08] hover:shadow-md border border-gray-200 dark:border-white/[0.08] hover:border-purple-500/30'
                }`}
            >
              {f !== 'All' && FILTER_ICONS[f]}
              {f}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl p-8 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] text-center">
  <h3 className="text-2xl font-bold text-black dark:text-white mb-3">
      Your Next Success Story Starts Here.
  </h3>

  <p className="text-black/70 dark:text-white/60 max-w-2xl mx-auto leading-relaxed">
    No featured <span className="font-semibold">{activeFilter}</span> projects yet -
    because we're saving this spot for yours. Let's build something exceptional
    that delivers real results and deserves to be showcased.
  </p>
</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
            {filtered.map((item) => {
              const img = item.coverImage || (item.gallery && item.gallery.length > 0 ? item.gallery[0] : undefined);
              return (
                <Link key={item.slug} href={`/portfolio/${item.slug}`} className="group block rounded-2xl overflow-hidden border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] hover:shadow-2xl transition-shadow">
                  <div className={`relative h-48 overflow-hidden ${!img ? `bg-gradient-to-br ${item.gradient}` : ''}`}>
                    {img ? (
                      <>
                        <Image
                          src={img}
                          alt={item.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/25" />
                      </>
                    ) : (
                      <>
                        <div className="absolute inset-0" style={{ background: item.pattern }} />
                        <div className="absolute top-5 left-5 right-5">
                          <div className="w-7 h-1.5 rounded-full bg-white/20 mb-1.5" />
                          <div className="w-2/3 h-1 rounded-full bg-white/10" />
                        </div>
                      </>
                    )}
                    <div className="absolute inset-0 p-4 flex flex-col justify-between">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/70 text-black">{item.categories[0]}</span>
                      </div>
                      <div className="text-white drop-shadow-md">
                        <h3 className="text-lg font-bold text-white leading-tight group-hover:text-pink-400 dark:text-white">{item.title}</h3>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-black/80 dark:text-white/80 mb-3">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-black dark:text-white/80">{item.client}</span>
                      <span className="text-xs text-black dark:text-white/80">{item.techStack?.slice(0,2).join(' • ')}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        <div className="mt-8 text-center">
          <Link href={viewAllHref} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#EC008C] to-[#633585] text-white font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)]">
            View All Projects <ArrowRight aria-hidden className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
