'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { portfolioItems } from '@/app/portfolio/data';

const FILTERS = ['All', 'Websites', 'Logos', 'Automation', 'CRM', 'CMS', 'Branding', 'Mobile Apps'];

function matchesFilter(item: any, filter: string) {
  if (filter === 'All') return true;
  const f = filter.toLowerCase();
  const cats = (item.categories || []).join(' ').toLowerCase();
  const title = (item.title || '').toLowerCase();
  const desc = (item.description || '').toLowerCase();
  const tech = (item.techStack || []).join(' ').toLowerCase();

  if (f === 'websites') return cats.includes('web') || title.includes('web') || desc.includes('website');
  if (f === 'logos') return cats.includes('brand') || desc.includes('logo') || title.includes('brand');
  if (f === 'automation') return tech.includes('automation') || tech.includes('ai') || desc.includes('automation') || title.includes('automation');
  if (f === 'crm') return title.includes('crm') || desc.includes('crm') || tech.includes('crm');
  if (f === 'cms') return tech.includes('cms') || desc.includes('cms') || cats.includes('cms') || tech.includes('strapi') || tech.includes('contentful');
  if (f === 'branding') return cats.includes('brand') || cats.includes('branding') || desc.includes('brand');
  if (f === 'mobile apps') return cats.includes('mobile') || cats.includes('apps') || tech.includes('react native') || tech.includes('flutter');

  return false;
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = useMemo(() => {
    return portfolioItems.filter((p) => matchesFilter(p, activeFilter));
  }, [activeFilter]);

  return (
    <section className="py-24 sm:py-32 bg-white dark:bg-[#0a0612]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#EC008C] to-transparent mx-auto mb-6" />
          <h2 className="text-sm font-black text-gray-400 dark:text-white/40 uppercase tracking-[0.4em] mb-4">Our Projects</h2>
          <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white">
            Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">Work</span>
          </p>
        </div>

        <div className="flex items-center justify-center mb-6">
          <div className="flex gap-2 overflow-auto py-2 px-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition ${activeFilter === f ? 'bg-gradient-to-r from-[#EC008C] to-[#633585] text-white' : 'bg-gray-100 dark:bg-white/[0.08] text-gray-700 dark:text-white/80 hover:bg-gray-200 dark:hover:bg-white/[0.12]'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6 text-center text-sm text-gray-400 dark:text-white/40">Showing <span className="text-gray-900 dark:text-white font-semibold">{filtered.length}</span> projects — filter: <span className="text-gray-900 dark:text-white font-semibold">{activeFilter}</span></div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl p-8 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] text-center">
            <p className="text-gray-500 dark:text-white/50">No projects found for <span className="text-gray-900 dark:text-white font-semibold">{activeFilter}</span>.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((item) => {
              const img = item.gallery && item.gallery.length > 0 ? item.gallery[0] : undefined;
              return (
                <Link key={item.slug} href={`/portfolio/${item.slug}`} className="group block rounded-2xl overflow-hidden border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] hover:shadow-2xl transition-shadow">
                  <div
                    className="relative h-48 bg-cover bg-center"
                    style={{ backgroundImage: img ? `linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0.6)), url(${img})` : item.pattern }}
                  >
                    <div className="absolute inset-0 p-4 flex flex-col justify-between">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/70 text-gray-700">{item.categories[0]}</span>
                      </div>
                      <div className="text-white drop-shadow-md">
                        <h3 className="text-lg font-bold leading-tight group-hover:text-[#EC008C] dark:text-white">{item.title}</h3>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-gray-500 dark:text-white/50 mb-3">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400 dark:text-white/40">{item.client}</span>
                      <span className="text-xs text-gray-400 dark:text-white/40">{item.techStack?.slice(0,2).join(' • ')}</span>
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
