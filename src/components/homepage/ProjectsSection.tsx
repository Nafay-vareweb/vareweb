'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { portfolioItems } from '@/app/portfolio/data';

export const FILTERS = ['All', 'Web Design', 'eCommerce', 'Mobile Apps', 'GHL Automation'];

function matchesFilter(item: any, filter: string) {
  if (filter === 'All') return true;
  return (item.categories || []).includes(filter);
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return portfolioItems.filter((p) => p.featured);
    return portfolioItems.filter((p) => matchesFilter(p, activeFilter));
  }, [activeFilter]);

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

        <div className="flex items-center justify-center mb-6">
          <div className="flex gap-2 overflow-auto py-2 px-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition ${activeFilter === f ? 'bg-gradient-to-r from-[#EC008C] to-[#633585] text-white' : 'bg-gray-100 dark:bg-white/[0.08] text-black dark:text-white/80 hover:bg-gray-200 dark:hover:bg-white/[0.12]'}`}
              >
                {f}
              </button>
            ))}
          </div>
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
          <Link href="/portfolio" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#EC008C] to-[#633585] text-white font-semibold">See all projects</Link>
        </div>
      </div>
    </section>
  );
}
