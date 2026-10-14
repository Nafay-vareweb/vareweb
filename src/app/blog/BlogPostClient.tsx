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
// 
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
//       <main className="bg-white dark:bg-[#0a0612] min-h-screen">
//         {/* Hero */}
//         <div className="relative pt-28 pb-16 bg-gray-50 dark:bg-[#0f0820] border-b border-gray-200 dark:border-white/[0.06]">
//           <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//             <Link href="/blogs" className="blog-animate inline-flex items-center text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white text-sm mb-6 transition-colors opacity-0">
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
//                     <h3 className="text-lg font-bold text-black dark:text-white">{blog.authorName || 'Vareweb Team'}</h3>
//                     <p className="text-black/70 dark:text-white/65 text-sm leading-relaxed mt-1 mb-4">
//                       Expert contributor at Vareweb with deep knowledge in web design, SEO, and digital strategy. Helping brands grow through technology and creative solutions.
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
//                       <Link href={`/blogs/${post.slug}`} key={post.id} className="group flex gap-3">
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
//                   <Link href="/blogs" className="mt-5 flex items-center justify-center w-full py-2.5 rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black/70 dark:text-white/65 hover:text-black dark:hover:text-white text-xs font-medium transition-colors">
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

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import {
  ArrowLeft,
  Calendar,
  Tag,
  ChevronRight,
  ChevronDown,
  Linkedin,
  Twitter,
  Globe,
  Github,
  GraduationCap,
  Clock,
  ListTree,
  type LucideIcon,
} from 'lucide-react';
import type { BlogPost, BlogSummary } from '@/lib/blog';
import { BlogFeaturedFigure, featuredAlt } from '@/components/blog/BlogImage';


type BlogPostClientProps = {
  blog: BlogPost;
  recentBlogs: BlogSummary[];
};

type Heading = { id: string; text: string; level: number };

// Headings arrive as escaped HTML; the table of contents shows plain text.
function decodeBasicEntities(value: string): string {
  return value
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&amp;/g, '&');
}

/** Author name/avatar wrapper: links to their profile when we have a slug, plain text otherwise (e.g. the "Vareweb Team" fallback has no author record). */
function AuthorByline({ slug, className, children }: { slug?: string; className?: string; children: ReactNode }) {
  if (!slug) return <span className={className}>{children}</span>;
  return (
    <Link href={`/authors/${slug}`} className={className}>
      {children}
    </Link>
  );
}

export default function BlogPostClient({ blog, recentBlogs }: BlogPostClientProps) {
  const [activeId, setActiveId] = useState<string>('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const headings = useMemo<Heading[]>(() => {
    if (!blog?.content) return [];
    // [\s\S]*? instead of .*? so multi-line headings are matched
    const headingRegex = /<h([2-3])[^>]*>([\s\S]*?)<\/h[2-3]>/gi;
    const extracted: Heading[] = [];
    let match;
    while ((match = headingRegex.exec(blog.content)) !== null) {
      const level = parseInt(match[1], 10);
      const text = decodeBasicEntities(match[2].replace(/<[^>]*>/g, '')).trim();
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

  // Inject id attributes into h2/h3 tags so TOC anchor links actually scroll
  const contentWithIds = useMemo(() => {
    if (!blog?.content) return '';
    // [\s\S]*? matches multi-line heading content (WordPress often formats them that way)
    return blog.content.replace(
      /<h([2-3])([^>]*)>([\s\S]*?)<\/h[2-3]>/gi,
      (_match, level, attrs, inner) => {
        if (/\bid=/.test(attrs)) return _match;
        // Same text → id rule as the table of contents above, so links match.
        const text = decodeBasicEntities(inner.replace(/<[^>]*>/g, '')).trim();
        const id = text
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/[\s_-]+/g, '-')
          .replace(/^-+|-+$/g, '');
        return `<h${level}${attrs} id="${id}">${inner}</h${level}>`;
      }
    );
  }, [blog]);

  // The header and article animate in with CSS (.vw-rise) from the first
  // paint — the featured image is the page's Largest Contentful Paint, so it
  // must not wait for JavaScript.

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
    // timeZone must be pinned — see BlogListingClient's formatDate for why
    // (otherwise server vs. browser timezone can disagree on the calendar
    // day and trigger a hydration mismatch, React error #418).
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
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

  const socialLinks = useMemo(() => {
    const links: { href: string; label: string; icon: LucideIcon; colorClass: string }[] = [];
    const s = blog.authorSocials;
    if (s?.linkedin) {
      links.push({
        href: s.linkedin,
        label: 'LinkedIn',
        icon: Linkedin,
        colorClass: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400',
      });
    }
    if (s?.twitter) {
      links.push({
        href: s.twitter,
        label: 'X / Twitter',
        icon: Twitter,
        colorClass: 'bg-sky-50 dark:bg-sky-500/10 border-sky-200 dark:border-sky-500/20 text-sky-600 dark:text-sky-400',
      });
    }
    if (s?.website) {
      links.push({
        href: s.website,
        label: 'Website',
        icon: Globe,
        colorClass: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400',
      });
    }
    if (s?.github) {
      links.push({
        href: s.github,
        label: 'GitHub',
        icon: Github,
        colorClass: 'bg-gray-100 dark:bg-white/10 border-gray-200 dark:border-white/20 text-gray-700 dark:text-gray-300',
      });
    }
    if (s?.googleScholarUrl) {
      links.push({
        href: s.googleScholarUrl,
        label: 'Google Scholar',
        icon: GraduationCap,
        colorClass: 'bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400',
      });
    }
    return links;
  }, [blog.authorSocials]);

  const h2Headings = headings.filter((x) => x.level === 2);

  // Plain JSX (not a component defined during render), so the list isn't
  // torn down and rebuilt every time the active heading changes.
  const tocList = (
    <ol className="space-y-0.5">
      {headings.map((h, i) => {
        const isActive = activeId === h.id;
        const h2Index = h.level === 2 ? h2Headings.indexOf(h) + 1 : null;
        return (
          <li key={i} className={h.level === 3 ? 'ml-5' : ''}>
            <a
              href={`#${h.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToHeading(h.id);
              }}
              className={`group flex items-start gap-2 rounded-lg px-2.5 py-2 text-[13px] leading-snug transition-all w-full min-w-0 ${
                isActive
                  ? 'bg-vare-purple/10 text-vare-purple font-semibold'
                  : 'text-black/70 dark:text-white/65 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] hover:text-black dark:hover:text-white'
              }`}
            >
              {h2Index !== null && (
                <span
                  className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                    isActive
                      ? 'bg-vare-purple text-white'
                      : 'bg-black/[0.06] text-black/40 dark:bg-white/10 dark:text-white/40 group-hover:bg-vare-purple/20 group-hover:text-vare-purple'
                  }`}
                >
                  {h2Index}
                </span>
              )}
              <span className={`min-w-0 break-words ${h.level === 3 ? 'text-black/55 dark:text-white/55' : ''}`}>
                {h.text}
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <Navigation />
      <main className="bg-white dark:bg-[#0a0612] min-h-screen">
        {/* Hero */}
        <div className="relative pt-28 pb-14 bg-gray-50 dark:bg-[#0f0820] border-b border-gray-200 dark:border-white/[0.06] overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-vare-purple/10 blur-3xl" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/blogs"
              className="vw-rise inline-flex items-center text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white text-sm mb-6 transition-colors"
            >
              <ArrowLeft className="mr-1.5 w-4 h-4" /> Back to Blog
            </Link>

            {blog.category && (
              <div className="vw-rise mb-4" style={{ '--vw-rise-delay': '60ms' } as React.CSSProperties}>
                <span className="px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider">
                  {blog.category}
                </span>
              </div>
            )}

            <h1 className="vw-rise text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] tracking-tight mb-3" style={{ '--vw-rise-delay': '120ms' } as React.CSSProperties}>
              {blog.title}
            </h1>

            <div className="vw-rise h-1 w-16 rounded-full bg-gradient-to-r from-vare-purple to-vare-purple-light mb-6" style={{ '--vw-rise-delay': '180ms' } as React.CSSProperties} />

            <div className="vw-rise flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-black/60 dark:text-white/60" style={{ '--vw-rise-delay': '240ms' } as React.CSSProperties}>
              {blog.authorName && (
                <AuthorByline
                  slug={blog.authorSlug}
                  className="flex items-center gap-2 font-medium text-black/70 dark:text-white/70 hover:text-vare-purple dark:hover:text-vare-purple transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-xs font-bold">
                    {blog.authorName.charAt(0).toUpperCase()}
                  </div>
                  {blog.authorName}
                </AuthorByline>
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
          <div className="lg:hidden w-full px-4 sm:px-6 pt-6">
            <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
              <button
                onClick={() => setMobileTocOpen((v) => !v)}
                className="flex w-full items-center justify-between px-4 py-3.5"
                aria-expanded={mobileTocOpen}
              >
                <span className="flex items-center gap-2 text-xs font-bold text-black/70 dark:text-white/60 uppercase tracking-widest">
                  <ListTree className="w-3.5 h-3.5 flex-shrink-0" /> In This Guide
                </span>
                <ChevronDown
                  className={`w-4 h-4 flex-shrink-0 text-black/50 dark:text-white/50 transition-transform duration-200 ${
                    mobileTocOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileTocOpen && (
                <div
                  className="px-3 pb-4 max-h-[60vh] overflow-y-auto"
                  style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(99,53,133,0.35) transparent', scrollbarGutter: 'stable' }}
                >
                  {tocList}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Content + Sidebar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 lg:gap-14 items-start">
            {/* Main Content */}
            <article className="vw-rise min-w-0" style={{ '--vw-rise-delay': '300ms' } as React.CSSProperties}>
              {/* Featured Image */}
              {blog.featuredImage && (
                <BlogFeaturedFigure
                  className="mb-10"
                  src={blog.featuredImage}
                  alt={featuredAlt(blog)}
                  caption={blog.featuredImageDecorative ? null : blog.featuredImageAlt || null}
                  width={blog.featuredImageWidth}
                  height={blog.featuredImageHeight}
                  sizes="(min-width: 1024px) 800px, 100vw"
                  priority
                />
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
                dangerouslySetInnerHTML={{ __html: contentWithIds }}
              />

              {/* Author Box */}
              <div className="mt-16 pt-8 border-t border-gray-200 dark:border-white/[0.06]">
                <div className="flex items-start gap-5 p-6 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06]">
                  {blog.authorAvatar ? (
                    <img
                      src={blog.authorAvatar}
                      alt={blog.authorName || 'Author'}
                      className="w-16 h-16 rounded-full object-cover flex-shrink-0 border border-gray-200 dark:border-white/[0.08]"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                      {blog.authorName ? blog.authorName.charAt(0).toUpperCase() : 'V'}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-black/35 dark:text-white/35 mb-1">
                      Written by
                    </p>
                    <h3 className="text-lg font-bold text-black dark:text-white">
                      <AuthorByline slug={blog.authorSlug} className="hover:text-vare-purple dark:hover:text-vare-purple transition-colors">
                        {blog.authorName || 'Vareweb Team'}
                      </AuthorByline>
                    </h3>
                    <p className="text-black/75 dark:text-white/70 text-base leading-relaxed mt-1 mb-4">
                      {blog.authorBio ||
                        `${blog.authorName || 'The Vareweb team'} contributes articles on web design, SEO, and digital strategy for Vareweb.`}
                    </p>
                    {socialLinks.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {socialLinks.map(({ href, label, icon: Icon, colorClass }) => (
                          <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-opacity hover:opacity-80 ${colorClass}`}
                          >
                            <Icon className="w-3 h-3" /> {label}
                          </a>
                        ))}
                      </div>
                    )}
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
                  {/* scrollbar-gutter:stable reserves space so text never goes under the scrollbar */}
                  <nav
                    className="max-h-[calc(100vh-260px)] overflow-y-auto"
                    style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(99,53,133,0.35) transparent', scrollbarGutter: 'stable' }}
                  >
                    {tocList}
                  </nav>
                </div>
              )}

              {/* CTA Card */}
              <div className="rounded-xl overflow-hidden border border-vare-purple/20 bg-gradient-to-br from-vare-purple to-vare-purple-light p-6 text-white shadow-lg shadow-vare-purple/20">
                <h4 className="text-lg font-black text-white leading-tight mb-1.5">Get Your Website Built Right</h4>
                <p className="text-white/90 text-base leading-relaxed mb-5">
                  Vareweb designs and builds sites that are fast, findable, and built to convert.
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
                <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-[#12081f]">
                  <div className="px-4 pt-4 pb-2 flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-[0.18em] text-black/40 dark:text-white/35">
                      Recent Posts
                    </span>
                    <Link
                      href="/blogs"
                      className="text-[10px] font-bold text-vare-purple hover:text-vare-purple-light transition-colors uppercase tracking-wider"
                    >
                      View All →
                    </Link>
                  </div>

                  <div className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                    {recentBlogs.map((post, idx) => (
                      <Link
                        href={`/blogs/${post.slug}`}
                        key={post.id}
                        className="group relative flex gap-0 overflow-hidden transition-all duration-300 hover:bg-vare-purple/[0.03] dark:hover:bg-vare-purple/[0.06]"
                      >
                        {/* Thumbnail */}
                        <div className="relative w-[88px] h-[72px] flex-shrink-0 overflow-hidden bg-gray-100 dark:bg-white/[0.04]">
                          {post.featuredImage ? (
                            <img
                              src={post.featuredImage}
                              alt={featuredAlt(post)}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          ) : (
                            <div
                              className="w-full h-full"
                              style={{
                                background: `linear-gradient(135deg, hsl(${(idx * 47 + 270) % 360},60%,35%), hsl(${(idx * 47 + 310) % 360},70%,45%))`,
                              }}
                            />
                          )}
                          {/* Gradient overlay on hover */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-vare-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>

                        {/* Text */}
                        <div className="flex-1 min-w-0 px-3 py-2.5 flex flex-col justify-between">
                          <h5 className="text-[12.5px] font-semibold text-black dark:text-white leading-snug line-clamp-2 group-hover:text-vare-purple transition-colors duration-200">
                            {post.title}
                          </h5>
                          <div className="flex items-center justify-between mt-1.5">
                            <p className="text-[10px] text-black/35 dark:text-white/30 font-medium">
                              {formatDate(post.publishedAt)}
                            </p>
                            <ChevronRight className="w-3 h-3 text-vare-purple/0 group-hover:text-vare-purple transition-all duration-200 translate-x-0 group-hover:translate-x-0.5 flex-shrink-0" />
                          </div>
                        </div>

                        {/* Left accent bar */}
                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-vare-purple to-vare-purple-light scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300" />
                      </Link>
                    ))}
                  </div>

                  {/* Footer CTA */}
                  <div className="p-3">
                    <Link
                      href="/blogs"
                      className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg text-[11px] font-bold text-white uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:shadow-vare-purple/25 hover:opacity-90"
                      style={{ background: 'linear-gradient(135deg, #633585, #EC008C)' }}
                    >
                      Browse All Articles <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}