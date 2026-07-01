// 'use client';

// import { useEffect, useMemo, useRef } from 'react';
// import Link from 'next/link';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import Navigation from '@/components/Navigation';
// import { ArrowLeft, Calendar, Tag, ChevronRight, Linkedin, ExternalLink } from 'lucide-react';
// import { BlogPost } from '@/lib/blog';

// gsap.registerPlugin(ScrollTrigger);

// type BlogPostClientProps = {
//   blog: BlogPost;
//   recentBlogs: BlogPost[];
// };

// export default function BlogPostClient({ blog, recentBlogs }: BlogPostClientProps) {
//   const contentRef = useRef<HTMLDivElement>(null);

//   const headings = useMemo(() => {
//     if (!blog?.content) return [] as { id: string; text: string; level: number }[];
//     const headingRegex = /<h([2-3])[^>]*>(.*?)<\/h[2-3]>/gi;
//     const extracted: { id: string; text: string; level: number }[] = [];
//     let match;
//     while ((match = headingRegex.exec(blog.content)) !== null) {
//       const level = parseInt(match[1], 10);
//       const text = match[2].replace(/<[^>]*>/g, '').trim();
//       const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
//       extracted.push({ id, text, level });
//     }
//     return extracted;
//   }, [blog]);

//   useEffect(() => {
//     if (!contentRef.current) return;
//     const ctx = gsap.context(() => {
//       gsap.fromTo(contentRef.current!.querySelectorAll('.blog-animate'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out' });
//     });
//     return () => ctx.revert();
//   }, [blog]);

//   const formatDate = (dateStr?: string) => {
//     if (!dateStr) return '';
//     return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
//   };

//   return (
//     <>
//       <Navigation />
//       <main ref={contentRef} className="bg-white dark:bg-[#0a0612] min-h-screen">
//         {/* Hero */}
//         <div className="relative pt-28 pb-16 bg-gray-50 dark:bg-[#0f0820] border-b border-gray-200 dark:border-white/[0.06]">
//           <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//             <Link href="/blog" className="blog-animate inline-flex items-center text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white text-sm mb-6 transition-colors opacity-0">
//               <ArrowLeft className="mr-1.5 w-4 h-4" /> Back to Blog
//             </Link>
//             {blog.category && (
//               <div className="blog-animate mb-4 opacity-0">
//                 <span className="px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider">{blog.category}</span>
//               </div>
//             )}
//             <h1 className="blog-animate text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-tight mb-6 opacity-0">
//               {blog.title}
//             </h1>
//             <div className="blog-animate flex flex-wrap items-center gap-4 text-sm text-black/60 dark:text-white/60 opacity-0">
//               {blog.authorName && (
//                 <span className="flex items-center gap-2 font-medium">
//                   <div className="w-7 h-7 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-xs font-bold">
//                     {blog.authorName.charAt(0).toUpperCase()}
//                   </div>
//                   {blog.authorName}
//                 </span>
//               )}
//               <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{formatDate(blog.publishedAt)}</span>
//               {blog.tags && <span className="flex items-center gap-1.5"><Tag className="w-3.5 h-3.5" />{blog.tags}</span>}
//             </div>
//           </div>
//         </div>

//         {/* Content + Sidebar */}
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//           <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12 items-start">

//             {/* Main Content */}
//             <article className="blog-animate opacity-0 min-w-0">
//               {/* Featured Image */}
//               {blog.featuredImage && (
//                 <div className="mb-10 rounded-xl overflow-hidden border border-gray-200 dark:border-white/[0.06]">
//                   <img src={blog.featuredImage} alt={blog.title} className="w-full h-auto" />
//                 </div>
//               )}

//               {/* WordPress HTML Content */}
//               <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: blog.content || '' }} />

//               {/* Author Box (matching WordPress style) */}
//               <div className="mt-16 pt-8 border-t border-gray-200 dark:border-white/[0.06]">
//                 <div className="flex items-start gap-5 p-6 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06]">
//                   <div className="w-16 h-16 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
//                     {blog.authorName ? blog.authorName.charAt(0).toUpperCase() : 'V'}
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <h3 className="text-lg font-bold text-black dark:text-white">{blog.authorName || 'VareWeb Team'}</h3>
//                     <p className="text-black/70 dark:text-white/65 text-sm leading-relaxed mt-1 mb-4">
//                       Expert contributor at VareWeb with deep knowledge in web design, SEO, and digital strategy. Helping brands grow through technology and creative solutions.
//                     </p>
//                     <div className="flex gap-2">
//                       <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-medium">
//                         <Linkedin className="w-3 h-3" /> LinkedIn
//                       </span>
//                       <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 text-green-600 dark:text-green-400 text-xs font-medium">
//                         <ExternalLink className="w-3 h-3" /> Google Scholar
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </article>

//             {/* Sidebar */}
//             <aside className="hidden lg:block sticky top-24 space-y-6">
//               {/* Table of Contents */}
//               {headings.length > 0 && (
//                 <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-5">
//                   <h4 className="text-xs font-bold text-black/60 dark:text-white/60 uppercase tracking-widest mb-4">On this page</h4>
//                   <nav className="space-y-2">
//                     {headings.map((h, i) => (
//                       <a
//                         key={i}
//                         href={`#${h.id}`}
//                         onClick={(e) => {
//                           e.preventDefault();
//                           const el = document.getElementById(h.id);
//                           if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' });
//                         }}
//                         className={`block text-[13px] leading-snug transition-colors hover:text-vare-purple ${
//                           h.level === 3
//                             ? 'pl-4 text-black/35 dark:text-white/35'
//                             : 'text-black/60 dark:text-white/60 font-medium'
//                         }`}
//                       >
//                         {h.text}
//                       </a>
//                     ))}
//                   </nav>
//                 </div>
//               )}

//               {/* Recent Posts */}
//               {recentBlogs.length > 0 && (
//                 <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-5">
//                   <h4 className="text-xs font-bold text-black/60 dark:text-white/60 uppercase tracking-widest mb-4">Recent Posts</h4>
//                   <div className="space-y-4">
//                     {recentBlogs.map((post) => (
//                       <Link href={`/blog/${post.slug}`} key={post.id} className="group flex gap-3">
//                         <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200 dark:border-white/[0.06]">
//                           {post.featuredImage ? (
//                             <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
//                           ) : (
//                             <div className="w-full h-full bg-gradient-to-br from-vare-purple/10 to-vare-purple-light/5" />
//                           )}
//                         </div>
//                         <div className="flex-1 min-w-0">
//                           <h5 className="text-[13px] font-semibold text-black dark:text-white leading-snug line-clamp-2 group-hover:text-vare-purple transition-colors">{post.title}</h5>
//                           <p className="text-[11px] text-black/30 dark:text-white/30 mt-1">{formatDate(post.publishedAt)}</p>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                   <Link href="/blog" className="mt-5 flex items-center justify-center w-full py-2.5 rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black/70 dark:text-white/65 hover:text-black dark:hover:text-white text-xs font-medium transition-colors">
//                     View All Posts <ChevronRight className="w-3 h-3 ml-1" />
//                   </Link>
//                 </div>
//               )}
//             </aside>
//           </div>
//         </div>
//       </main>
//     </>
//   );
// }


'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/Navigation';
import {
  ArrowLeft,
  Calendar,
  Tag,
  ChevronRight,
  ChevronDown,
  Linkedin,
  ExternalLink,
  Clock,
  ListTree,
} from 'lucide-react';
import { BlogPost } from '@/lib/blog';

gsap.registerPlugin(ScrollTrigger);

type BlogPostClientProps = {
  blog: BlogPost;
  recentBlogs: BlogPost[];
};

type Heading = { id: string; text: string; level: number };

export default function BlogPostClient({ blog, recentBlogs }: BlogPostClientProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const headings = useMemo<Heading[]>(() => {
    if (!blog?.content) return [];
    const headingRegex = /<h([2-3])[^>]*>(.*?)<\/h[2-3]>/gi;
    const extracted: Heading[] = [];
    let match;
    while ((match = headingRegex.exec(blog.content)) !== null) {
      const level = parseInt(match[1], 10);
      const text = match[2].replace(/<[^>]*>/g, '').trim();
      const id = text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
      extracted.push({ id, text, level });
    }
    return extracted;
  }, [blog]);

  const readingTime = useMemo(() => {
    if (!blog?.content) return 1;
    const text = blog.content.replace(/<[^>]*>/g, ' ');
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  }, [blog]);

  useEffect(() => {
    if (!contentRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current!.querySelectorAll('.blog-animate'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out' }
      );
    });
    return () => ctx.revert();
  }, [blog]);

  // Scroll spy for active heading
  useEffect(() => {
    if (headings.length === 0) return;
    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          const topMost = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          );
          setActiveId(topMost.target.id);
        }
      },
      { rootMargin: '-100px 0px -70% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 100,
        behavior: 'smooth',
      });
    }
    setMobileTocOpen(false);
  };

  const TocList = () => (
    <ol className="space-y-1">
      {headings.map((h, i) => {
        const isActive = activeId === h.id;
        return (
          <li key={i}>
            <a
              href={`#${h.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToHeading(h.id);
              }}
              className={`group flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-[13px] leading-snug transition-all ${
                h.level === 3 ? 'ml-4' : ''
              } ${
                isActive
                  ? 'bg-vare-purple/10 text-vare-purple font-semibold'
                  : 'text-black/70 dark:text-white/65 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] hover:text-black dark:hover:text-white'
              }`}
            >
              {h.level === 2 && (
                <span
                  className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                    isActive
                      ? 'bg-vare-purple text-white'
                      : 'bg-black/[0.06] text-black/40 dark:bg-white/10 dark:text-white/40 group-hover:bg-vare-purple/20 group-hover:text-vare-purple'
                  }`}
                >
                  {headings.filter((x) => x.level === 2).indexOf(h) + 1}
                </span>
              )}
              <span className={h.level === 3 ? 'text-black/60 dark:text-white/60' : ''}>{h.text}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <Navigation />
      <main ref={contentRef} className="bg-white dark:bg-[#0a0612] min-h-screen">
        {/* Hero */}
        <div className="relative pt-28 pb-14 bg-gray-50 dark:bg-[#0f0820] border-b border-gray-200 dark:border-white/[0.06] overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-vare-purple/10 blur-3xl" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/blog"
              className="blog-animate inline-flex items-center text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white text-sm mb-6 transition-colors opacity-0"
            >
              <ArrowLeft className="mr-1.5 w-4 h-4" /> Back to Blog
            </Link>

            {blog.category && (
              <div className="blog-animate mb-4 opacity-0">
                <span className="px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider">
                  {blog.category}
                </span>
              </div>
            )}

            <h1 className="blog-animate text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] tracking-tight mb-3 opacity-0">
              {blog.title}
            </h1>

            <div className="blog-animate h-1 w-16 rounded-full bg-gradient-to-r from-vare-purple to-vare-purple-light mb-6 opacity-0" />

            <div className="blog-animate flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-black/60 dark:text-white/60 opacity-0">
              {blog.authorName && (
                <span className="flex items-center gap-2 font-medium text-black/70 dark:text-white/70">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-xs font-bold">
                    {blog.authorName.charAt(0).toUpperCase()}
                  </div>
                  {blog.authorName}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(blog.publishedAt)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {readingTime} min read
              </span>
              {blog.tags && (
                <span className="flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  {blog.tags}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Mobile TOC (visible below lg only) */}
        {headings.length > 0 && (
          <div className="lg:hidden max-w-4xl mx-auto px-4 sm:px-6 pt-6">
            <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
              <button
                onClick={() => setMobileTocOpen((v) => !v)}
                className="flex w-full items-center justify-between px-4 py-3.5"
              >
                <span className="flex items-center gap-2 text-xs font-bold text-black/60 dark:text-white/60 uppercase tracking-widest">
                  <ListTree className="w-3.5 h-3.5" /> In This Guide
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-black/60 dark:text-white/60 transition-transform ${
                    mobileTocOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileTocOpen && (
                <div className="px-3 pb-4">
                  <TocList />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Content + Sidebar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 lg:gap-14 items-start">
            {/* Main Content */}
            <article className="blog-animate opacity-0 min-w-0">
              {/* Featured Image */}
              {blog.featuredImage && (
                <div className="mb-10 rounded-xl overflow-hidden border border-gray-200 dark:border-white/[0.06]">
                  <img src={blog.featuredImage} alt={blog.title} className="w-full h-auto" />
                </div>
              )}

              {/* WordPress HTML Content */}
              <div
                className="prose prose-lg max-w-none
                  prose-headings:font-black prose-headings:tracking-tight prose-headings:text-black dark:prose-headings:text-white prose-headings:scroll-mt-28
                  prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:mt-14 prose-h2:mb-5 prose-h2:pb-3 prose-h2:border-b prose-h2:border-gray-200 dark:prose-h2:border-white/[0.08]
                  prose-h3:text-xl prose-h3:mt-10 prose-h3:mb-3
                  prose-p:text-black/70 dark:prose-p:text-white/65 prose-p:leading-[1.85]
                  prose-li:text-black/70 dark:prose-li:text-white/65 prose-li:leading-relaxed
                  prose-a:text-vare-purple prose-a:font-semibold prose-a:no-underline hover:prose-a:underline
                  prose-strong:text-black dark:prose-strong:text-white prose-strong:font-bold
                  prose-blockquote:border-l-4 prose-blockquote:border-vare-purple prose-blockquote:bg-vare-purple/5 prose-blockquote:not-italic prose-blockquote:rounded-r-lg prose-blockquote:py-3 prose-blockquote:px-5 prose-blockquote:font-medium
                  prose-img:rounded-xl prose-img:border prose-img:border-gray-200 dark:prose-img:border-white/[0.06]
                  prose-code:text-vare-purple prose-code:bg-vare-purple/10 prose-code:rounded prose-code:px-1.5 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none
                  prose-pre:bg-[#120b1f] prose-pre:rounded-xl
                  prose-hr:border-gray-200 dark:prose-hr:border-white/[0.08]
                  prose-table:text-sm"
                dangerouslySetInnerHTML={{ __html: blog.content || '' }}
              />

              {/* Author Box (matching WordPress style) */}
              <div className="mt-16 pt-8 border-t border-gray-200 dark:border-white/[0.06]">
                <div className="flex items-start gap-5 p-6 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06]">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                    {blog.authorName ? blog.authorName.charAt(0).toUpperCase() : 'V'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-black/35 dark:text-white/35 mb-1">
                      Written by
                    </p>
                    <h3 className="text-lg font-bold text-black dark:text-white">
                      {blog.authorName || 'VareWeb Team'}
                    </h3>
                    <p className="text-black/75 dark:text-white/70 text-base leading-relaxed mt-1 mb-4">
                      Expert contributor at VareWeb with deep knowledge in web design, SEO, and digital strategy.
                      Helping brands grow through technology and creative solutions.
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
            <aside className="hidden lg:block sticky top-24 space-y-5">
              {/* Table of Contents */}
              {headings.length > 0 && (
                <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-5">
                  <h4 className="flex items-center gap-2 text-xs font-bold text-black/60 dark:text-white/60 uppercase tracking-widest mb-4">
                    <ListTree className="w-3.5 h-3.5" /> In This Guide
                  </h4>
                  <nav className="max-h-[50vh] overflow-y-auto pr-1">
                    <TocList />
                  </nav>
                </div>
              )}

              {/* CTA Card */}
              <div className="rounded-xl overflow-hidden border border-vare-purple/20 bg-gradient-to-br from-vare-purple to-vare-purple-light p-6 text-white shadow-lg shadow-vare-purple/20">
                <h4 className="text-lg font-black leading-tight mb-1.5">Get Your Website Built Right</h4>
                <p className="text-white/90 text-base leading-relaxed mb-5">
                  VareWeb designs and builds sites that are fast, findable, and built to convert.
                </p>
                <div className="grid grid-cols-3 gap-2 mb-5 text-center">
                  <div>
                    <p className="text-lg font-black">150+</p>
                    <p className="text-[10px] text-white/70 uppercase tracking-wide">Projects</p>
                  </div>
                  <div className="border-x border-white/20">
                    <p className="text-lg font-black">4.9</p>
                    <p className="text-[10px] text-white/70 uppercase tracking-wide">Rating</p>
                  </div>
                  <div>
                    <p className="text-lg font-black">8yr</p>
                    <p className="text-[10px] text-white/70 uppercase tracking-wide">Experience</p>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="block w-full text-center py-2.5 rounded-lg bg-white text-vare-purple text-sm font-bold hover:bg-white/90 transition-colors"
                >
                  Start Your Project
                </Link>
              </div>

              {/* Recent Posts */}
              {recentBlogs.length > 0 && (
                <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-5">
                  <h4 className="text-xs font-bold text-black/60 dark:text-white/60 uppercase tracking-widest mb-4">
                    Recent Posts
                  </h4>
                  <div className="space-y-4">
                    {recentBlogs.map((post) => (
                      <Link href={`/blog/${post.slug}`} key={post.id} className="group flex gap-3">
                        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200 dark:border-white/[0.06]">
                          {post.featuredImage ? (
                            <img
                              src={post.featuredImage}
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-vare-purple/10 to-vare-purple-light/5" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="text-[13px] font-semibold text-black dark:text-white leading-snug line-clamp-2 group-hover:text-vare-purple transition-colors">
                            {post.title}
                          </h5>
                          <p className="text-[11px] text-black/30 dark:text-white/30 mt-1">
                            {formatDate(post.publishedAt)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/blog"
                    className="mt-5 flex items-center justify-center w-full py-2.5 rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black/70 dark:text-white/65 hover:text-black dark:hover:text-white text-xs font-medium transition-colors"
                  >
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