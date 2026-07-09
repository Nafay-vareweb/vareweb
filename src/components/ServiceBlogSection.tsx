'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, FileText } from 'lucide-react';

interface WPPost {
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url: string }>;
    'wp:term'?: Array<Array<{ name: string }>>;
  };
}

interface BlogCard {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  imageUrl: string | null;
}

interface Props {
  keyword?: string;
  heading?: string;
  accentText?: string;
  fadeClass?: string;
  className?: string;
}

const WP_API = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || 'https://vareweb.com/wp-json/wp/v2';

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/\[.*?\]/g, '')
    .replace(/&[a-zA-Z]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function mapPost(p: WPPost): BlogCard {
  const terms = p._embedded?.['wp:term'] ?? [];
  const category = terms[0]?.[0]?.name ?? 'Article';
  const imageUrl = p._embedded?.['wp:featuredmedia']?.[0]?.source_url ?? null;
  return {
    slug: p.slug,
    title: stripHtml(p.title?.rendered ?? ''),
    excerpt: stripHtml(p.excerpt?.rendered ?? '').slice(0, 150),
    category,
    imageUrl,
  };
}

async function fetchBlogPosts(keyword?: string): Promise<BlogCard[]> {
  const latest = `${WP_API}/posts?per_page=3&_embed=true&status=publish&orderby=date&order=desc`;
  const url = keyword
    ? `${WP_API}/posts?search=${encodeURIComponent(keyword)}&per_page=3&_embed=true&status=publish`
    : latest;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('fetch failed');
    const data = (await res.json()) as WPPost[];
    if (data.length > 0) return data.map(mapPost);
    if (keyword) {
      const fallbackRes = await fetch(latest);
      if (!fallbackRes.ok) return [];
      const fallbackData = (await fallbackRes.json()) as WPPost[];
      return fallbackData.map(mapPost);
    }
    return [];
  } catch {
    return [];
  }
}

export default function ServiceBlogSection({
  keyword,
  heading = 'Latest',
  accentText = 'Insights',
  fadeClass = '',
  className,
}: Props) {
  const [posts, setPosts] = useState<BlogCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogPosts(keyword).then((p) => {
      setPosts(p);
      setLoading(false);
    });
  }, [keyword]);

  return (
    <section className={`py-24 sm:py-28 ${className ?? 'bg-white dark:bg-[#0a0e1a]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`${fadeClass} flex items-center justify-between mb-12`}>
          <div>
            <span className="text-vare-purple text-[10px] font-bold uppercase tracking-widest mb-4 block">
              &bull; From Our Blog
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-tight">
              {heading}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">
                {accentText}
              </span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden sm:inline-flex items-center gap-2 text-vare-purple text-sm font-bold hover:text-vare-purple-light transition-colors"
          >
            View All Articles <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.06] animate-pulse"
              >
                <div className="w-full h-40 rounded-xl bg-gray-200 dark:bg-white/[0.05] mb-5" />
                <div className="h-3 bg-gray-200 dark:bg-white/[0.05] rounded w-1/4 mb-3" />
                <div className="h-4 bg-gray-200 dark:bg-white/[0.05] rounded w-full mb-2" />
                <div className="h-4 bg-gray-200 dark:bg-white/[0.05] rounded w-3/4" />
              </div>
            ))
          ) : posts.length > 0 ? (
            posts.map((post, i) => (
              <Link
                key={i}
                href={`/blog/${post.slug}`}
                className={`${fadeClass} group p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-300 dark:border-white/[1] shadow-2xl hover:border-vare-purple/20 transition-all`}
              >
                <div className="relative w-full h-40 rounded-xl overflow-hidden bg-gradient-to-br from-vare-purple/10 to-vare-pink/5 border border-gray-100 dark:border-white/[0.04] mb-5 flex items-center justify-center">
                  {post.imageUrl ? (
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : (
                    <FileText className="w-8 h-8 text-vare-purple/30" />
                  )}
                </div>
                <span className="text-vare-purple/60 text-[9px] font-bold uppercase tracking-widest">
                  {post.category}
                </span>
                <h3 className="text-black dark:text-white font-bold mt-2 leading-snug group-hover:text-vare-purple transition-colors">
                  {post.title}
                </h3>
                {post.excerpt && (
                  <p className="text-black/70 dark:text-white/70 text-xs mt-2 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                )}
                <p className="text-black/60 dark:text-white/60 text-xs mt-3 hover:underline hover:text-[#7748B0]">Read article &rarr;</p>
              </Link>
            ))
          ) : (
            Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className={`${fadeClass} p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.06]`}
              >
                <div className="w-full h-40 rounded-xl bg-gradient-to-br from-vare-purple/10 to-vare-pink/5 border border-gray-100 dark:border-white/[0.04] mb-5 flex items-center justify-center">
                  <FileText className="w-8 h-8 text-vare-purple/30" />
                </div>
                <p className="text-black/40 dark:text-white/30 text-xs">Coming soon&hellip;</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
