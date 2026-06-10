'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  featuredImage?: string;
  authorName?: string;
  publishedAt?: string;
};

export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetch('/api/blogs?status=PUBLISHED&limit=3')
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return;
        setPosts(data?.data || []);
      })
      .catch(() => {
        if (!mounted) return;
        setPosts([]);
      })
      .finally(() => mounted && setLoading(false));

    return () => { mounted = false };
  }, []);

  return (
    <section className="py-20 sm:py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#EC008C] to-transparent mx-auto mb-6" />
          <h2 className="text-sm font-black text-white/40 uppercase tracking-[0.4em] mb-4">From the Blog</h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-black text-white">Latest Insights & Stories</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {loading && Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="animate-pulse rounded-2xl bg-white/[0.02] p-6 h-56" />
          ))}

          {!loading && posts && posts.length === 0 && (
            <div className="col-span-3 rounded-2xl bg-white/[0.02] p-8 text-center">No recent posts.</div>
          )}

          {!loading && posts && posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group block rounded-2xl overflow-hidden border border-white/6 bg-[#0b0710] hover:shadow-2xl transition-shadow">
              <div className="relative h-44 bg-cover bg-center" style={{ backgroundImage: post.featuredImage ? `linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.6)), url(${post.featuredImage})` : undefined }}>
                <div className="absolute inset-0 p-4 flex items-end">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-white/80">Blog</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#EC008C]">{post.title}</h3>
                <p className="text-sm text-white/60 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-white/40">
                  <span>{post.authorName || 'VareWeb'}</span>
                  <span>{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : ''}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link href="/blog" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#EC008C] to-[#633585] text-white font-semibold">Visit our blog</Link>
        </div>
      </div>
    </section>
  );
}
