'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/Navigation';
import ParticleBackground from '@/components/ParticleBackground';
import { ArrowLeft, ArrowRight, Calendar, Tag, Share2, Facebook, Twitter, Linkedin, ChevronRight } from 'lucide-react';
import { BlogPost } from '@/lib/blog';

gsap.registerPlugin(ScrollTrigger);

type BlogPostClientProps = {
  blog: BlogPost;
  recentBlogs: BlogPost[];
};

export default function BlogPostClient({ blog, recentBlogs }: BlogPostClientProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  const headings = useMemo(() => {
    if (!blog?.content) {
      return [] as { id: string; text: string; level: number }[];
    }

    const headingRegex = /^(#{2,3})\s+(.+)$/gm;
    const extractedHeadings: { id: string; text: string; level: number }[] = [];
    let match;

    while ((match = headingRegex.exec(blog.content)) !== null) {
      const level = match[1].length;
      const text = match[2].replace(/(\*\*|__|\*|_)/g, '').trim();
      const id = text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
      extractedHeadings.push({ id, text, level });
    }

    return extractedHeadings;
  }, [blog]);

  useEffect(() => {
    if (!contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current!.querySelectorAll('.blog-animate'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
      );
    });

    return () => ctx.revert();
  }, [blog]);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <>
      <Navigation />
      <main ref={contentRef} className="bg-white dark:bg-[#0a0612] min-h-screen pb-10">
        <div className="relative min-h-[60vh] flex items-center justify-center pt-32 pb-24 overflow-hidden">
          {blog.featuredImage ? (
            <>
              <div className="absolute inset-0">
                <img src={blog.featuredImage} alt={blog.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gray-50/80 dark:bg-[#0f0820]/80 backdrop-blur-sm" />
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0a0612] via-white/80 dark:via-[#0a0612]/80 to-transparent" />
              </div>
            </>
          ) : (
            <div className="absolute inset-0 mesh-gradient-dark opacity-50" />
          )}

          <ParticleBackground count={40} interactive={true} zIndex={1} />

          <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center mt-10">
            {blog.category && (
              <span className="blog-animate inline-block px-4 py-1.5 rounded-full bg-black/10 dark:bg-white/10 text-black dark:text-white text-xs sm:text-sm font-semibold tracking-wider uppercase mb-6 opacity-0 border border-black/20 dark:border-white/20 backdrop-blur-md shadow-lg">
                {blog.category}
              </span>
            )}
            <h1 className="blog-animate text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-black via-black to-black/70 dark:from-white dark:via-white dark:to-white/70 mb-8 leading-tight opacity-0 drop-shadow-sm px-4">
              {blog.title}
            </h1>
            <div className="blog-animate flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-black/80 dark:text-white/80 text-sm md:text-base font-medium opacity-0">
              {blog.authorName && (
                <span className="flex items-center gap-2 bg-black/5 dark:bg-white/5 px-4 py-2 rounded-full border border-black/10 dark:border-white/10 backdrop-blur-sm">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#a16cf0] to-[#dcb7ff] flex items-center justify-center text-white text-xs font-bold">
                    {blog.authorName.charAt(0).toUpperCase()}
                  </div>
                  {blog.authorName}
                </span>
              )}
              <span className="flex items-center gap-2 bg-black/5 dark:bg-white/5 px-4 py-2 rounded-full border border-black/10 dark:border-white/10 backdrop-blur-sm">
                <Calendar className="w-4 h-4 text-[#a16cf0]" />
                {formatDate(blog.publishedAt || blog.createdAt)}
              </span>
              {blog.tags && (
                <span className="flex items-center gap-2 bg-black/5 dark:bg-white/5 px-4 py-2 rounded-full border border-black/10 dark:border-white/10 backdrop-blur-sm">
                  <Tag className="w-4 h-4 text-[#a16cf0]" />
                  {blog.tags}
                </span>
              )}
            </div>
          </div>
        </div>

        <article className="relative z-20 -mt-16 mb-24">
          <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
              <div className="hidden lg:block lg:col-span-2 sticky top-32 blog-animate opacity-0">
                <div className="bg-white/95 dark:bg-[#12081f]/95 backdrop-blur-2xl border border-gray-200 dark:border-white/[0.08] rounded-3xl p-6 shadow-2xl dark:shadow-none flex flex-col gap-6 max-h-[calc(100vh-8rem)] overflow-hidden">
                  <Link href="/blog" className="inline-flex items-center text-gray-500 dark:text-white/50 hover:text-black dark:hover:text-white text-sm font-medium transition-all group">
                    <ArrowLeft className="mr-2 w-4 h-4 transition-transform group-hover:-translate-x-1" /> Back
                  </Link>
                  <hr className="border-gray-200 dark:border-white/[0.08]" />
                  <div className="flex-1 overflow-hidden flex flex-col">
                    <h4 className="text-gray-700 dark:text-white/80 font-semibold mb-4 text-sm uppercase tracking-wider">Quick Nav</h4>
                    <div className="flex flex-col gap-3 overflow-y-auto pr-2 pb-2 custom-scrollbar">
                      {headings.length > 0 ? (
                        headings.map((h, i) => (
                          <a
                            key={i}
                            href={`#${h.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              const el = document.getElementById(h.id);
                              if (el) {
                                const y = el.getBoundingClientRect().top + window.scrollY - 100;
                                window.scrollTo({ top: y, behavior: 'smooth' });
                              }
                            }}
                            className={`text-sm transition-colors block leading-snug ${h.level === 3 ? 'ml-3 text-gray-500 dark:text-white/50 hover:text-[#dcb7ff]' : 'text-gray-700 dark:text-white/80 hover:text-black dark:hover:text-white font-medium'}`}
                          >
                            {h.text}
                          </a>
                        ))
                      ) : (
                        <p className="text-gray-400 dark:text-white/40 text-sm italic">No sections found.</p>
                      )}
                    </div>
                  </div>
                  <hr className="border-gray-200 dark:border-white/[0.08]" />
                  <div>
                    <h4 className="text-gray-700 dark:text-white/80 font-semibold mb-4 text-sm uppercase tracking-wider">Share</h4>
                    <div className="flex items-center gap-3">
                      <button className="w-8 h-8 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center border border-gray-200 dark:border-white/[0.08] hover:border-[#dcb7ff]/50 hover:text-[#dcb7ff] text-gray-500 dark:text-white/50 transition-all group">
                        <Twitter className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center border border-gray-200 dark:border-white/[0.08] hover:border-[#dcb7ff]/50 hover:text-[#dcb7ff] text-gray-500 dark:text-white/50 transition-all group">
                        <Linkedin className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center border border-gray-200 dark:border-white/[0.08] hover:border-[#dcb7ff]/50 hover:text-[#dcb7ff] text-gray-500 dark:text-white/50 transition-all group">
                        <Facebook className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center border border-gray-200 dark:border-white/[0.08] hover:border-[#dcb7ff]/50 hover:text-[#dcb7ff] text-gray-500 dark:text-white/50 transition-all group">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white/95 dark:bg-[#12081f]/95 backdrop-blur-2xl border border-gray-200 dark:border-white/[0.08] rounded-[2rem] p-6 sm:p-10 md:p-14 shadow-xl dark:shadow-none">
                <Link href="/blog" className="lg:hidden blog-animate inline-flex items-center text-gray-500 dark:text-white/50 hover:text-black dark:hover:text-white text-sm font-medium mb-10 opacity-0 transition-all duration-300 hover:bg-gray-100 dark:hover:bg-white/[0.08] px-4 py-2 rounded-full -ml-4">
                  <ArrowLeft className="mr-2 w-4 h-4 transition-transform group-hover:-translate-x-1" /> Back to Blog
                </Link>
                {blog.excerpt && (
                  <div className="blog-animate mb-12 opacity-0">
                    <p className="text-xl md:text-2xl text-gray-700 dark:text-white/80 leading-relaxed font-medium border-l-4 border-[#a16cf0] pl-6 md:pl-8 italic py-2">
                      "{blog.excerpt}"
                    </p>
                  </div>
                )}
                <div className="blog-animate w-full opacity-0 font-sans">
                  <ReactMarkdown
                    components={{
                      h2: ({node, ...props}: any) => {
                        const text = String(node?.children?.[0]?.value || props.children?.toString() || '');
                        const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
                        return <h2 id={id} className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-900 to-gray-600 dark:from-white dark:via-white dark:to-white/60 mt-20 mb-8 pb-4 border-b border-gray-200 dark:border-white/[0.08] scroll-mt-32" {...props} />;
                      },
                      h3: ({node, ...props}: any) => {
                        const text = String(node?.children?.[0]?.value || props.children?.toString() || '');
                        const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
                        return (
                          <h3 id={id} className="text-2xl md:text-3xl font-bold text-black dark:text-white mt-16 mb-6 flex items-center gap-4 scroll-mt-32">
                            <span className="w-8 h-1 bg-gradient-to-r from-[#a16cf0] to-[#dcb7ff] rounded-full"></span>
                            {props.children}
                          </h3>
                        );
                      },
                      p: ({node, ...props}) => (
                        <p className="text-gray-700 dark:text-white/80 text-lg md:text-xl leading-[1.9] mb-8 font-light tracking-wide" {...props} />
                      ),
                      blockquote: ({node, ...props}) => (
                        <div className="relative my-16 py-10 px-8 md:px-14 bg-gradient-to-br from-[#a16cf0]/10 to-transparent border border-[#a16cf0]/20 rounded-3xl overflow-hidden group">
                          <div className="absolute top-0 left-4 text-8xl text-[#a16cf0] opacity-20 font-serif leading-none transform translate-y-4 group-hover:scale-110 transition-transform duration-500">"</div>
                          <blockquote className="text-xl md:text-3xl text-gray-800 dark:text-white/90 italic font-medium leading-relaxed relative z-10" {...props} />
                        </div>
                      ),
                      ul: ({node, ...props}) => (
                        <ul className="space-y-4 my-10 ml-2 list-none [&>li]:relative [&>li]:pl-8 before:[&>li]:absolute before:[&>li]:left-0 before:[&>li]:top-3 before:[&>li]:w-2.5 before:[&>li]:h-2.5 before:[&>li]:rounded-full before:[&>li]:bg-gradient-to-br before:[&>li]:from-[#a16cf0] before:[&>li]:to-[#dcb7ff] before:[&>li]:shadow-[0_0_12px_rgba(161,108,240,0.6)]" {...props} />
                      ),
                      ol: ({node, ...props}) => (
                        <ol className="list-decimal space-y-4 my-10 ml-8 text-gray-700 dark:text-white/80 text-xl font-light marker:text-[#a16cf0] marker:font-bold" {...props} />
                      ),
                      li: ({node, ...props}) => (
                        <li className="text-gray-700 dark:text-white/80 text-lg md:text-xl leading-[1.8]" {...props} />
                      ),
                      strong: ({node, ...props}) => (
                        <strong className="font-bold text-black dark:text-white bg-gray-100 dark:bg-white/[0.08] px-1.5 py-0.5 rounded" {...props} />
                      ),
                      a: ({node, ...props}) => (
                        <a className="text-[#dcb7ff] font-medium hover:text-black border-b border-[#a16cf0]/50 hover:border-[#dcb7ff] transition-all pb-0.5" {...props} />
                      ),
                      img: ({node, ...props}) => (
                        <figure className="my-16 relative rounded-[2rem] overflow-hidden border border-gray-200 dark:border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.4)] group">
                          <div className="absolute inset-0 bg-gradient-to-tr from-[#a16cf0]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none"></div>
                          <img alt={props.alt || ''} className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-[1.03]" {...props} />
                        </figure>
                      ),
                      code: ({node, inline, ...props}: any) => {
                        if (inline) {
                          return <code className="text-[#dcb7ff] bg-[#a16cf0]/10 px-2 py-1 rounded-lg text-sm font-mono border border-[#a16cf0]/20" {...props} />;
                        }
                        return <code className="block text-sm font-mono text-gray-800" {...props} />;
                      },
                      pre: ({node, ...props}) => (
                        <div className="relative my-12 group">
                          <div className="absolute -inset-1 bg-gradient-to-r from-[#a16cf0] to-[#dcb7ff] rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                          <pre className="relative bg-gray-100 dark:bg-white/[0.08] text-gray-800 dark:text-white/90 rounded-2xl p-6 md:p-8 border border-gray-200 dark:border-white/[0.08] shadow-2xl overflow-x-auto" {...props} />
                        </div>
                      ),
                      hr: ({node, ...props}) => <hr className="my-16 border-gray-200 dark:border-white/[0.08]" {...props} />,
                    }}
                  >
                    {blog.content}
                  </ReactMarkdown>
                </div>

                <div className="blog-animate mt-20 pt-10 border-t border-gray-200 dark:border-white/[0.08] opacity-0">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 bg-gradient-to-br from-gray-50 dark:from-white/5 to-transparent border border-gray-200 dark:border-white/[0.08] rounded-2xl p-8 shadow-lg dark:shadow-none hover:shadow-xl dark:hover:shadow-none transition-shadow duration-300">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#a16cf0] to-[#dcb7ff] flex items-center justify-center text-white font-bold text-3xl flex-shrink-0 shadow-[0_0_20px_rgba(161,108,240,0.3)]">
                      {blog.authorName ? blog.authorName.charAt(0).toUpperCase() : 'V'}
                    </div>
                    <div className="text-center sm:text-left flex-1">
                      <h3 className="text-2xl font-bold text-black dark:text-white mb-2">{blog.authorName || 'VareWeb Team'}</h3>
                      <p className="text-gray-500 text-base leading-relaxed mb-4">
                        Contributing Author at VareWeb. Sharing insights on web development, digital innovation, and creating exceptional user experiences.
                      </p>
                      <div className="flex justify-center sm:justify-start gap-3 flex-wrap">
                        <span className="inline-flex items-center text-xs font-medium bg-gray-50 border border-gray-200 px-3 py-1 rounded-full text-gray-600">
                          Content Creator
                        </span>
                        <span className="inline-flex items-center text-xs font-medium bg-gray-50 border border-gray-200 px-3 py-1 rounded-full text-gray-600">
                          Tech Enthusiast
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block lg:col-span-3 sticky top-32 blog-animate opacity-0">
                <div className="bg-white/95 dark:bg-[#12081f]/95 backdrop-blur-2xl border border-gray-200 dark:border-white/[0.08] rounded-3xl p-6 shadow-2xl dark:shadow-none">
                  <h4 className="text-black dark:text-white font-bold mb-6 text-lg flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#a16cf0]"></span>
                    Recent Articles
                  </h4>
                  <div className="space-y-6">
                    {recentBlogs.length > 0 ? (
                      recentBlogs.map((recentBlog) => (
                        <Link href={`/blog/${recentBlog.slug}`} key={recentBlog.id} className="block group">
                          <div className="relative h-32 rounded-xl overflow-hidden mb-3">
                            {recentBlog.featuredImage ? (
                              <img src={recentBlog.featuredImage} alt={recentBlog.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                            ) : (
                              <div className="w-full h-full mesh-gradient-dark"></div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-white/90 dark:from-[#12081f]/90 to-transparent"></div>
                            {recentBlog.category && (
                              <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-vare-purple/80 text-white text-[10px] uppercase font-bold backdrop-blur-md">
                                {recentBlog.category}
                              </span>
                            )}
                          </div>
                          <h5 className="text-gray-800 dark:text-white/80 font-semibold text-sm group-hover:text-[#dcb7ff] transition-colors line-clamp-2 leading-snug">
                            {recentBlog.title}
                          </h5>
                          <p className="text-gray-400 text-xs mt-2 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(recentBlog.publishedAt || recentBlog.createdAt)}
                          </p>
                        </Link>
                      ))
                    ) : (
                      <p className="text-gray-400 text-sm">No recent articles found.</p>
                    )}
                  </div>
                  <Link href="/blog" className="mt-8 flex items-center justify-center w-full py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-600 hover:text-black hover:bg-gray-100 transition-colors text-sm font-medium group">
                    View All Posts <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
