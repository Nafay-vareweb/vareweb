'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/Navigation';
import { ArrowRight, FileText, Calendar, User, Mail, Send, Star, ChevronDown } from 'lucide-react';
import { BlogPost } from '@/lib/blog';
import { Sparkles } from 'lucide-react';
import Magnetic from '@/components/homepage/Magnetic';

gsap.registerPlugin(ScrollTrigger);

const POSTS_PER_SECTION = 3;

interface BlogListingClientProps {
  blogs: BlogPost[];
}

export default function BlogListingClient({ blogs }: BlogListingClientProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [visibleCounts, setVisibleCounts] = useState<Record<string, number>>({});

  const categories = useMemo(() => {
    const cats = new Set<string>();
    blogs.forEach((b) => {
      (b.category || 'Uncategorized').split(',').forEach((c) => cats.add(c.trim()));
    });
    return ['All', ...Array.from(cats).sort()];
  }, [blogs]);

  const groupedByCategory = useMemo(() => {
    const groups: Record<string, BlogPost[]> = {};
    blogs.forEach((b) => {
      const cat = (b.category || 'Uncategorized').split(',')[0].trim();
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(b);
    });
    return groups;
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    if (activeFilter === 'All') return blogs;
    return blogs.filter((b) => (b.category || '').includes(activeFilter));
  }, [blogs, activeFilter]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(heroRef.current.querySelectorAll('.hero-anim'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out' });
      }
    });
    return () => ctx.revert();
  }, []);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    // timeZone must be pinned — without it this formats in whatever zone the
    // code happens to run in, which differs between the server (SSR/SSG) and
    // the visitor's browser and can flip the calendar day, producing a
    // hydration text mismatch (React error #418) for dates near midnight UTC.
    return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
  };

  const loadMore = (cat: string) => {
    setVisibleCounts((prev) => ({ ...prev, [cat]: (prev[cat] || POSTS_PER_SECTION) + POSTS_PER_SECTION }));
  };

  const featured = blogs[0];
  const categoryKeys = Object.keys(groupedByCategory).sort();

  return (
    <>
      <Navigation />
      <main>
        {/* Hero */}
        <section ref={heroRef} className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]">
          <div className="absolute top-20 right-20 w-[500px] h-[500px] rounded-full bg-vare-purple/[0.04] dark:bg-vare-purple/[0.08] blur-[150px]" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="hero-anim inline-flex items-center px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6 opacity-0">
              <span className="w-2 h-2 rounded-full bg-vare-purple mr-2" />
              <span className="text-vare-purple">Blog</span>
            </div>
            <h1 className="hero-anim text-4xl sm:text-5xl md:text-6xl font-black text-black dark:text-white leading-tight mb-6 opacity-0">
              Insights &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Resources</span>
            </h1>
            <p className="hero-anim text-black/70 dark:text-white/65 text-lg max-w-xl mx-auto opacity-0">
              Expert articles on web design, SEO, digital marketing, and technology.
            </p>
          </div>
        </section>

        {/* Featured Post */}
        {featured && (
          <section className="py-12 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Link href={`/blogs/${featured.slug}`} className="group block rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden hover:border-vare-purple/20 transition-all">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="aspect-[16/10] lg:aspect-auto relative overflow-hidden">
                    {featured.featuredImage ? (
                      <Image
                        src={featured.featuredImage}
                        alt={featured.title}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        priority
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full min-h-[250px] bg-gradient-to-br from-vare-purple/10 to-vare-purple-light/5 flex items-center justify-center">
                        <FileText className="w-16 h-16 text-vare-purple/20" />
                      </div>
                    )}
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider">{featured.category?.split(',')[0] || 'Blog'}</span>
                      <span className="text-black/30 dark:text-white/30 text-xs">{formatDate(featured.publishedAt)}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white mb-4 group-hover:text-vare-purple transition-colors leading-tight">{featured.title}</h2>
                    <p className="text-black/75 dark:text-white/70 text-base leading-relaxed mb-6 line-clamp-3">{featured.excerpt}</p>
                    <span className="inline-flex items-center text-vare-purple text-sm font-bold group-hover:gap-3 gap-2 transition-all">
                      Read Article <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </section>
        )}

        {/* Filter Tabs */}
        <section className="bg-white/90 dark:bg-[#0a0e1a]/90 backdrop-blur-xl border-b border-gray-200 dark:border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 py-3 overflow-x-auto hide-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                    activeFilter === cat
                      ? 'bg-vare-purple text-white'
                      : 'bg-gray-100 dark:bg-white/[0.04] text-black/70 dark:text-white/65 border border-gray-200 dark:border-white/[0.06] hover:bg-gray-200 dark:hover:bg-white/[0.08]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Content: "All" shows category sections, filter shows flat grid */}
        <section className="py-16 bg-white dark:bg-[#0a0e1a]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {activeFilter === 'All' ? (
              /* Category sections */
              <div className="space-y-20">
                {categoryKeys.map((cat) => {
                  const posts = groupedByCategory[cat];
                  const visible = visibleCounts[cat] || POSTS_PER_SECTION;
                  const visiblePosts = posts.slice(0, visible);
                  const hasMore = posts.length > visible;

                  return (
                    <div key={cat}>
                      {/* Section header */}
                      <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                          <div className="w-1 h-8 rounded-full bg-vare-purple" />
                          <div>
                            <h2 className="text-2xl font-black text-black dark:text-white">{cat}</h2>
                            <p className="text-black/60 dark:text-white/60 text-xs mt-0.5">{posts.length} article{posts.length !== 1 ? 's' : ''}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setActiveFilter(cat)}
                          className="text-vare-purple text-xs font-bold uppercase tracking-wider hover:text-vare-purple-light transition-colors flex items-center gap-1"
                        >
                          View all <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Posts grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {visiblePosts.map((blog) => (
                          <BlogCard key={blog.id} blog={blog} formatDate={formatDate} />
                        ))}
                      </div>

                      {/* Load more */}
                      {hasMore && (
                        <div className="text-center mt-8">
                          <button
                            onClick={() => loadMore(cat)}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 dark:border-white/[0.08] text-black/60 dark:text-white/60 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all"
                          >
                            Load More {cat} <ChevronDown className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Filtered flat grid */
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-1 h-8 rounded-full bg-vare-purple" />
                  <div>
                    <h2 className="text-2xl font-black text-black dark:text-white">{activeFilter}</h2>
                    <p className="text-black/60 dark:text-white/60 text-xs mt-0.5">{filteredBlogs.length} article{filteredBlogs.length !== 1 ? 's' : ''}</p>
                  </div>
                </div>

                {filteredBlogs.length === 0 ? (
                  <div className="text-center py-20 rounded-2xl border-2 border-dashed border-gray-200 dark:border-white/[0.08]">
                    <FileText className="w-12 h-12 text-black/10 dark:text-white/10 mx-auto mb-4" />
                    <p className="text-black/60 dark:text-white/60 text-sm">No articles in this category yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredBlogs.map((blog) => (
                      <BlogCard key={blog.id} blog={blog} formatDate={formatDate} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Newsletter */}
          <section className="py-24 sm:py-32 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a0a2e 0%, #633585 50%, #EC008C 100%)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-white/[0.03] pointer-events-none" style={{ animation: 'spin 30s linear infinite' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-white/[0.04] pointer-events-none" style={{ animation: 'spin 20s linear infinite reverse' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-white/[0.05] pointer-events-none" style={{ animation: 'spin 15s linear infinite' }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white/90 text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4 text-yellow-300" />
          Start Your Journey
        </div>
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Ready to Build Something
          <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] via-pink-300 to-[#FF48A5] bg-[length:200%_auto]" style={{ animation: 'shimmer 3s linear infinite' }}>
            Extraordinary?
          </span>
        </h2>
        <p className="text-lg sm:text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">
          Join hundreds of businesses that have transformed their digital presence with us. Your success story is just one conversation away.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Magnetic strength={0.3}>
            <Link href="/contact" className="group relative inline-flex items-center px-8 py-4 text-base font-semibold text-[#633585] bg-white rounded-xl hover:shadow-2xl hover:shadow-white/30 transform hover:-translate-y-1.5 transition-all duration-300">
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </Magnetic>
          <Magnetic strength={0.3}>
            <Link href="/portfolio" className="inline-flex items-center px-8 py-4 text-base font-medium text-white border-2 border-white/20 rounded-xl hover:bg-white/10 hover:border-white/40 transition-all duration-300">
              View Our Work <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
      </main>
    </>
  );
}

function BlogCard({ blog, formatDate }: { blog: BlogPost; formatDate: (d?: string) => string }) {
  return (
    <Link
      href={`/blogs/${blog.slug}`}
      className="group block rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden hover:border-vare-purple/20 hover:shadow-lg dark:hover:shadow-none transition-all"
    >
      <div className="aspect-[16/10] overflow-hidden relative">
        {blog.featuredImage ? (
          <Image
            src={blog.featuredImage}
            alt={blog.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-vare-purple/10 to-vare-purple-light/5 flex items-center justify-center">
            <FileText className="w-10 h-10 text-vare-purple/20" />
          </div>
        )}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-black/60 backdrop-blur-sm text-vare-purple text-[9px] font-bold uppercase tracking-wider">
            {blog.category?.split(',')[0] || 'Blog'}
          </span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-3 mb-3 text-black/30 dark:text-white/30 text-[10px] font-bold uppercase tracking-wider">
          {blog.authorName && (
            <span className="flex items-center gap-1.5">
              <User className="w-3 h-3" /> {blog.authorName}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3 h-3" /> {formatDate(blog.publishedAt)}
          </span>
        </div>
        <h3 className="text-base font-bold text-black dark:text-white mb-2 group-hover:text-vare-purple transition-colors line-clamp-2 leading-snug">{blog.title}</h3>
        <p className="text-black/60 dark:text-white/60 text-xs leading-relaxed line-clamp-2">{blog.excerpt}</p>
      </div>
    </Link>
  );
}
