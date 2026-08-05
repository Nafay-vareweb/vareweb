'use client';

import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { portfolioItems, type PortfolioItem } from '@/app/portfolio/data';

interface Props {
  keywords?: string[];
  heading?: string;
  accentText?: string;
  fadeClass?: string;
  className?: string;
  limit?: number;
}

function matchesKeywords(item: PortfolioItem, keywords: string[]) {
  const haystack = [item.title, item.description, item.client, ...item.categories, ...item.techStack]
    .join(' ')
    .toLowerCase();
  return keywords.some((k) => haystack.includes(k.toLowerCase()));
}

export default function ServiceCaseStudiesSection({
  keywords = [],
  heading = 'Real Results,',
  accentText = 'Real Clients',
  fadeClass = '',
  className,
  limit = 3,
}: Props) {
  const matched = keywords.length > 0 ? portfolioItems.filter((item) => matchesKeywords(item, keywords)) : [];
  const filler = portfolioItems.filter((item) => !matched.includes(item));
  const items = [...matched, ...filler].slice(0, limit);

  if (items.length === 0) return null;

  return (
    <section className={`py-24 sm:py-28 ${className ?? 'bg-white dark:bg-[#0a0e1a]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`${fadeClass} flex items-center justify-between mb-12`}>
          <div>
            <span className="text-vare-purple text-[10px] font-bold uppercase tracking-widest mb-4 block">
              &bull; Case Studies
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-tight">
              {heading}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">
                {accentText}
              </span>
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="hidden sm:inline-flex items-center gap-2 text-vare-purple text-sm font-bold hover:text-vare-purple-light transition-colors"
          >
            View All Case Studies <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <Link
              key={item.slug}
              href={`/portfolio/${item.slug}`}
              className={`${fadeClass} group p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.08] hover:border-vare-purple/20 hover:shadow-xl transition-all flex flex-col`}
            >
              <span className="inline-flex w-fit px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[9px] font-bold uppercase tracking-widest mb-5">
                {item.categories[0]}
              </span>
              <h3 className="text-black dark:text-white font-bold leading-snug mb-2 group-hover:text-vare-purple transition-colors">
                {item.title}
              </h3>
              <p className="text-black/70 dark:text-white/60 text-xs leading-relaxed mb-5 line-clamp-2">
                {item.description}
              </p>
              <ul className="mt-auto space-y-2 pt-5 border-t border-gray-100 dark:border-white/[0.06]">
                {item.results.slice(0, 2).map((result, i) => (
                  <li key={i} className="flex items-start gap-2 text-black/70 dark:text-white/65 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="leading-snug">{result}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-vare-purple/70 text-[10px] font-bold uppercase tracking-widest">{item.client}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
