'use client';

import { useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/Navigation';
import { ArrowLeft, Calendar, Tag, ChevronRight, Linkedin, ExternalLink } from 'lucide-react';
import { BlogPost } from '@/lib/blog';

gsap.registerPlugin(ScrollTrigger);

type BlogPostClientProps = {
  blog: BlogPost;
  recentBlogs: BlogPost[];
};

export default function BlogPostClient({ blog, recentBlogs }: BlogPostClientProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  const headings = useMemo(() => {
    if (!blog?.content) return [] as { id: string; text: string; level: number }[];
    const headingRegex = /<h([2-3])[^>]*>(.*?)<\/h[2-3]>/gi;
    const extracted: { id: string; text: string; level: number }[] = [];
    let match;
    while ((match = headingRegex.exec(blog.content)) !== null) {
      const level = parseInt(match[1], 10);
      const text = match[2].replace(/<[^>]*>/g, '').trim();
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
      extracted.push({ id, text, level });
    }
    return extracted;
  }, [blog]);

  useEffect(() => {
    if (!contentRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current!.querySelectorAll('.blog-animate'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out' });
    });
    return () => ctx.revert();
  }, [blog]);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <>
      <Navigation />
      <main ref={contentRef} className="bg-white dark:bg-[#0a0612] min-h-screen">
        {/* Hero */}
        <div className="relative pt-28 pb-16 bg-gray-50 dark:bg-[#0f0820] border-b border-gray-200 dark:border-white/[0.06]">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/blog" className="blog-animate inline-flex items-center text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white text-sm mb-6 transition-colors opacity-0">
              <ArrowLeft className="mr-1.5 w-4 h-4" /> Back to Blog
            </Link>
            {blog.category && (
              <div className="blog-animate mb-4 opacity-0">
                <span className="px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider">{blog.category}</span>
              </div>
            )}
            <h1 className="blog-animate text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-tight mb-6 opacity-0">
              {blog.title}
            </h1>
            <div className="blog-animate flex flex-wrap items-center gap-4 text-sm text-black/40 dark:text-white/40 opacity-0">
              {blog.authorName && (
                <span className="flex items-center gap-2 font-medium">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-xs font-bold">
                    {blog.authorName.charAt(0).toUpperCase()}
                  </div>
                  {blog.authorName}
                </span>
              )}
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{formatDate(blog.publishedAt)}</span>
              {blog.tags && <span className="flex items-center gap-1.5"><Tag className="w-3.5 h-3.5" />{blog.tags}</span>}
            </div>
          </div>
        </div>

        {/* Content + Sidebar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12 items-start">

            {/* Main Content */}
            <article className="blog-animate opacity-0 min-w-0">
              {/* Featured Image */}
              {blog.featuredImage && (
                <div className="mb-10 rounded-xl overflow-hidden border border-gray-200 dark:border-white/[0.06]">
                  <img src={blog.featuredImage} alt={blog.title} className="w-full h-auto" />
                </div>
              )}

              {/* WordPress HTML Content */}
              <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: blog.content || '' }} />

              {/* Author Box (matching WordPress style) */}
              <div className="mt-16 pt-8 border-t border-gray-200 dark:border-white/[0.06]">
                <div className="flex items-start gap-5 p-6 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06]">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                    {blog.authorName ? blog.authorName.charAt(0).toUpperCase() : 'V'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-black dark:text-white">{blog.authorName || 'VareWeb Team'}</h3>
                    <p className="text-black/50 dark:text-white/50 text-sm leading-relaxed mt-1 mb-4">
                      Expert contributor at VareWeb with deep knowledge in web design, SEO, and digital strategy. Helping brands grow through technology and creative solutions.
                    </p>
                    <div className="flex gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-medium">
                        <Linkedin className="w-3 h-3" /> LinkedIn
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 text-green-600 dark:text-green-400 text-xs font-medium">
                        <ExternalLink className="w-3 h-3" /> Google Scholar
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="hidden lg:block sticky top-24 space-y-6">
              {/* Table of Contents */}
              {headings.length > 0 && (
                <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-5">
                  <h4 className="text-xs font-bold text-black/40 dark:text-white/40 uppercase tracking-widest mb-4">On this page</h4>
                  <nav className="space-y-2">
                    {headings.map((h, i) => (
                      <a
                        key={i}
                        href={`#${h.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          const el = document.getElementById(h.id);
                          if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' });
                        }}
                        className={`block text-[13px] leading-snug transition-colors hover:text-vare-purple ${
                          h.level === 3
                            ? 'pl-4 text-black/35 dark:text-white/35'
                            : 'text-black/60 dark:text-white/60 font-medium'
                        }`}
                      >
                        {h.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* Recent Posts */}
              {recentBlogs.length > 0 && (
                <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-5">
                  <h4 className="text-xs font-bold text-black/40 dark:text-white/40 uppercase tracking-widest mb-4">Recent Posts</h4>
                  <div className="space-y-4">
                    {recentBlogs.map((post) => (
                      <Link href={`/blog/${post.slug}`} key={post.id} className="group flex gap-3">
                        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200 dark:border-white/[0.06]">
                          {post.featuredImage ? (
                            <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-vare-purple/10 to-vare-purple-light/5" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="text-[13px] font-semibold text-black dark:text-white leading-snug line-clamp-2 group-hover:text-vare-purple transition-colors">{post.title}</h5>
                          <p className="text-[11px] text-black/30 dark:text-white/30 mt-1">{formatDate(post.publishedAt)}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Link href="/blog" className="mt-5 flex items-center justify-center w-full py-2.5 rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white text-xs font-medium transition-colors">
                    View All Posts <ChevronRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}
