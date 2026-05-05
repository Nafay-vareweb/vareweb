'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ReactMarkdown from 'react-markdown';
import Navigation from '@/components/Navigation';
import ParticleBackground from '@/components/ParticleBackground';
import { ArrowLeft, Calendar, User, Tag, Share2, Facebook, Twitter, Linkedin, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string;
  featuredImage: string;
  authorName: string;
  publishedAt: string;
  createdAt: string;
  status: string;
}

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [recentBlogs, setRecentBlogs] = useState<BlogPost[]>([]);
  const [headings, setHeadings] = useState<{ id: string, text: string, level: number }[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fetch the specific blog post
    fetch(`/api/blogs?slug=${slug}&status=PUBLISHED`)
      .then((r) => r.json())
      .then((data) => {
        const posts = data.data || [];
        if (posts.length > 0) {
          setBlog(posts[0]);
          
          // Fetch other recent blogs for the sidebar
          fetch('/api/blogs?status=PUBLISHED&limit=4')
            .then(r => r.json())
            .then(recentData => {
              const recentPosts = recentData.data || [];
              setRecentBlogs(recentPosts.filter((p: BlogPost) => p.slug !== slug).slice(0, 3));
            });
        } else {
          setNotFound(true);
        }
      })
      .catch(() => {
        setNotFound(true);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    if (blog?.content) {
      // Extract H2 and H3 headings
      const headingRegex = /^(#{2,3})\s+(.+)$/gm;
      let match;
      const extractedHeadings = [];
      while ((match = headingRegex.exec(blog.content)) !== null) {
        const level = match[1].length;
        // Strip out bold/italic markers from TOC text
        const text = match[2].replace(/(\*\*|__|\*|_)/g, '').trim();
        const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
        extractedHeadings.push({ id, text, level });
      }
      setHeadings(extractedHeadings);
    }
  }, [blog]);

  useEffect(() => {
    if (contentRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          contentRef.current!.querySelectorAll('.blog-animate'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
        );
      });
      return () => ctx.revert();
    }
  }, [!loading]);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (loading) {
    return (
      <>
        <Navigation />
        <main className="pt-32 pb-24 bg-[#1b052f]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 animate-pulse">
            <div className="h-8 bg-white/[0.06] rounded w-48 mb-6" />
            <div className="h-10 bg-white/[0.06] rounded w-full mb-4" />
            <div className="h-10 bg-white/[0.06] rounded w-3/4 mb-8" />
            <div className="space-y-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-4 bg-white/[0.06] rounded" style={{ width: `${90 - i * 5}%` }} />
              ))}
            </div>
          </div>
        </main>
      </>
    );
  }

  if (notFound || !blog) {
    return (
      <>
        <Navigation />
        <main className="pt-32 pb-24 text-center bg-[#1b052f]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold text-[#f6eefc] mb-4">Post Not Found</h1>
            <p className="text-white/70 text-lg mb-8">The blog post you are looking for does not exist or may have been removed.</p>
            <Link
              href="/blog"
              className="inline-flex items-center text-[#a78bfa] font-medium hover:underline"
            >
              <ArrowLeft className="mr-1.5 w-4 h-4" /> Back to Blog
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <main ref={contentRef} className="bg-[#0f0418] min-h-screen pb-10">

        {/* Hero Banner */}
        <div className="relative min-h-[60vh] flex items-center justify-center pt-32 pb-24 overflow-hidden">
          {blog.featuredImage ? (
            <>
              <div className="absolute inset-0">
                <img
                  src={blog.featuredImage}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#0f0418]/80 backdrop-blur-sm" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0418] via-[#0f0418]/80 to-transparent" />
              </div>
            </>
          ) : (
             <div className="absolute inset-0 mesh-gradient-dark opacity-50" />
          )}
          <ParticleBackground count={40} interactive={true} zIndex={1} />
          
          <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center mt-10">
            {/* Category */}
            {blog.category && (
              <span className="blog-animate inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-xs sm:text-sm font-semibold tracking-wider uppercase mb-6 opacity-0 border border-white/20 backdrop-blur-md shadow-lg">
                {blog.category}
              </span>
            )}

            {/* Title */}
            <h1 className="blog-animate text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/70 mb-8 leading-tight opacity-0 drop-shadow-sm px-4">
              {blog.title}
            </h1>

            {/* Meta */}
            <div className="blog-animate flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-white/80 text-sm md:text-base font-medium opacity-0">
              {blog.authorName && (
                <span className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#a16cf0] to-[#dcb7ff] flex items-center justify-center text-white text-xs font-bold">
                    {blog.authorName.charAt(0).toUpperCase()}
                  </div>
                  {blog.authorName}
                </span>
              )}
              <span className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
                <Calendar className="w-4 h-4 text-[#a16cf0]" />
                {formatDate(blog.publishedAt || blog.createdAt)}
              </span>
              {blog.tags && (
                <span className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
                  <Tag className="w-4 h-4 text-[#a16cf0]" />
                  {blog.tags}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Main Grid Content */}
        <article className="relative z-20 -mt-16 mb-24">
          <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
              
              {/* Left Column: Page Navigation / Sharing */}
              <div className="hidden lg:block lg:col-span-2 sticky top-32 blog-animate opacity-0">
                <div className="bg-[#150727]/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col gap-6 max-h-[calc(100vh-8rem)] overflow-hidden">
                  <Link
                    href="/blog"
                    className="inline-flex items-center text-white/50 hover:text-white text-sm font-medium transition-all group"
                  >
                    <ArrowLeft className="mr-2 w-4 h-4 transition-transform group-hover:-translate-x-1" /> Back
                  </Link>
                  <hr className="border-white/10" />
                  
                  {/* Table of Contents */}
                  <div className="flex-1 overflow-hidden flex flex-col">
                    <h4 className="text-white/80 font-semibold mb-4 text-sm uppercase tracking-wider">Quick Nav</h4>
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
                            className={`text-sm transition-colors block leading-snug ${h.level === 3 ? 'ml-3 text-white/50 hover:text-[#dcb7ff]' : 'text-white/80 hover:text-white font-medium'}`}
                          >
                            {h.text}
                          </a>
                        ))
                      ) : (
                        <p className="text-white/40 text-sm italic">No sections found.</p>
                      )}
                    </div>
                  </div>

                  <hr className="border-white/10" />
                  
                  {/* Share */}
                  <div>
                    <h4 className="text-white/80 font-semibold mb-4 text-sm uppercase tracking-wider">Share</h4>
                    <div className="flex items-center gap-3">
                      <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-[#dcb7ff]/50 hover:text-[#dcb7ff] text-white/50 transition-all group">
                        <Twitter className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-[#dcb7ff]/50 hover:text-[#dcb7ff] text-white/50 transition-all group">
                        <Linkedin className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-[#dcb7ff]/50 hover:text-[#dcb7ff] text-white/50 transition-all group">
                        <Facebook className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-[#dcb7ff]/50 hover:text-[#dcb7ff] text-white/50 transition-all group">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Column: Main Content */}
              <div className="lg:col-span-7 bg-[#150727]/90 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-6 sm:p-10 md:p-14 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                
                {/* Mobile Back link */}
                <Link
                  href="/blog"
                  className="lg:hidden blog-animate inline-flex items-center text-white/50 hover:text-white text-sm font-medium mb-10 opacity-0 transition-all duration-300 hover:bg-white/5 px-4 py-2 rounded-full -ml-4"
                >
                  <ArrowLeft className="mr-2 w-4 h-4 transition-transform group-hover:-translate-x-1" /> Back to Blog
                </Link>

                {/* Excerpt */}
                {blog.excerpt && (
                  <div className="blog-animate mb-12 opacity-0">
                     <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-medium border-l-4 border-[#a16cf0] pl-6 md:pl-8 italic py-2">
                       "{blog.excerpt}"
                     </p>
                  </div>
                )}

                {/* Markdown Content */}
                <div className="blog-animate w-full opacity-0 font-sans">
                  <ReactMarkdown
                    components={{
                      h2: ({node, ...props}: any) => {
                        const text = String(node?.children?.[0]?.value || props.children?.toString() || '');
                        const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
                        return <h2 id={id} className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/60 mt-20 mb-8 pb-4 border-b border-white/10 scroll-mt-32" {...props} />;
                      },
                      h3: ({node, ...props}: any) => {
                        const text = String(node?.children?.[0]?.value || props.children?.toString() || '');
                        const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
                        return (
                          <h3 id={id} className="text-2xl md:text-3xl font-bold text-white mt-16 mb-6 flex items-center gap-4 scroll-mt-32">
                            <span className="w-8 h-1 bg-gradient-to-r from-[#a16cf0] to-[#dcb7ff] rounded-full"></span>
                            {props.children}
                          </h3>
                        );
                      },
                      p: ({node, ...props}) => (
                        <p className="text-white/80 text-lg md:text-xl leading-[1.9] mb-8 font-light tracking-wide" {...props} />
                      ),
                      blockquote: ({node, ...props}) => (
                        <div className="relative my-16 py-10 px-8 md:px-14 bg-gradient-to-br from-[#a16cf0]/10 to-transparent border border-[#a16cf0]/20 rounded-3xl overflow-hidden group">
                          <div className="absolute top-0 left-4 text-8xl text-[#a16cf0] opacity-20 font-serif leading-none transform translate-y-4 group-hover:scale-110 transition-transform duration-500">"</div>
                          <blockquote className="text-xl md:text-3xl text-white/90 italic font-medium leading-relaxed relative z-10" {...props} />
                        </div>
                      ),
                      ul: ({node, ...props}) => (
                        <ul className="space-y-4 my-10 ml-2 list-none [&>li]:relative [&>li]:pl-8 before:[&>li]:absolute before:[&>li]:left-0 before:[&>li]:top-3 before:[&>li]:w-2.5 before:[&>li]:h-2.5 before:[&>li]:rounded-full before:[&>li]:bg-gradient-to-br before:[&>li]:from-[#a16cf0] before:[&>li]:to-[#dcb7ff] before:[&>li]:shadow-[0_0_12px_rgba(161,108,240,0.6)]" {...props} />
                      ),
                      ol: ({node, ...props}) => (
                        <ol className="list-decimal space-y-4 my-10 ml-8 text-white/80 text-xl font-light marker:text-[#a16cf0] marker:font-bold" {...props} />
                      ),
                      li: ({node, ...props}) => (
                        <li className="text-white/80 text-lg md:text-xl leading-[1.8]" {...props} />
                      ),
                      strong: ({node, ...props}) => (
                        <strong className="font-bold text-white bg-white/5 px-1.5 py-0.5 rounded" {...props} />
                      ),
                      a: ({node, ...props}) => (
                        <a className="text-[#dcb7ff] font-medium hover:text-white border-b border-[#a16cf0]/50 hover:border-[#dcb7ff] transition-all pb-0.5" {...props} />
                      ),
                      img: ({node, ...props}) => (
                        <figure className="my-16 relative rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] group">
                          <div className="absolute inset-0 bg-gradient-to-tr from-[#a16cf0]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none"></div>
                          <img className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-[1.03]" {...props} />
                        </figure>
                      ),
                      code: ({node, inline, ...props}: any) => {
                        if (inline) {
                          return <code className="text-[#dcb7ff] bg-[#a16cf0]/10 px-2 py-1 rounded-lg text-sm font-mono border border-[#a16cf0]/20" {...props} />
                        }
                        return <code className="block text-sm font-mono text-white/90" {...props} />
                      },
                      pre: ({node, ...props}) => (
                        <div className="relative my-12 group">
                          <div className="absolute -inset-1 bg-gradient-to-r from-[#a16cf0] to-[#dcb7ff] rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                          <pre className="relative bg-[#08020d] text-white/90 rounded-2xl p-6 md:p-8 border border-white/10 shadow-2xl overflow-x-auto" {...props} />
                        </div>
                      ),
                      hr: ({node, ...props}) => <hr className="my-16 border-white/10" {...props} />,
                    }}
                  >
                    {blog.content}
                  </ReactMarkdown>
                </div>

                {/* Author Card */}
                <div className="blog-animate mt-20 pt-10 border-t border-white/10 opacity-0">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 bg-gradient-to-br from-white/[0.08] to-transparent border border-white/10 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#a16cf0] to-[#dcb7ff] flex items-center justify-center text-white font-bold text-3xl flex-shrink-0 shadow-[0_0_20px_rgba(161,108,240,0.3)]">
                      {blog.authorName ? blog.authorName.charAt(0).toUpperCase() : 'V'}
                    </div>
                    <div className="text-center sm:text-left flex-1">
                      <h3 className="text-2xl font-bold text-white mb-2">{blog.authorName || 'VareWeb Team'}</h3>
                      <p className="text-white/60 text-base leading-relaxed mb-4">
                        Contributing Author at VareWeb. Sharing insights on web development, digital innovation, and creating exceptional user experiences.
                      </p>
                      <div className="flex justify-center sm:justify-start gap-3 flex-wrap">
                        <span className="inline-flex items-center text-xs font-medium bg-white/5 border border-white/10 px-3 py-1 rounded-full text-white/70">
                          Content Creator
                        </span>
                        <span className="inline-flex items-center text-xs font-medium bg-white/5 border border-white/10 px-3 py-1 rounded-full text-white/70">
                          Tech Enthusiast
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Recommended Blogs */}
              <div className="hidden lg:block lg:col-span-3 sticky top-32 blog-animate opacity-0">
                <div className="bg-[#150727]/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-2xl">
                  <h4 className="text-white font-bold mb-6 text-lg flex items-center gap-2">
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
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0418]/90 to-transparent"></div>
                            {recentBlog.category && (
                              <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-white/10 text-white text-[10px] uppercase font-bold backdrop-blur-md">
                                {recentBlog.category}
                              </span>
                            )}
                          </div>
                          <h5 className="text-white/90 font-semibold text-sm group-hover:text-[#dcb7ff] transition-colors line-clamp-2 leading-snug">
                            {recentBlog.title}
                          </h5>
                          <p className="text-white/50 text-xs mt-2 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(recentBlog.publishedAt || recentBlog.createdAt)}
                          </p>
                        </Link>
                      ))
                    ) : (
                      <p className="text-white/50 text-sm">No recent articles found.</p>
                    )}
                  </div>
                  
                  <Link href="/blog" className="mt-8 flex items-center justify-center w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-white/10 transition-colors text-sm font-medium group">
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
