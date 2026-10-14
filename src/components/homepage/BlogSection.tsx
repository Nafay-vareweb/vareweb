import Link from 'next/link';
import { BlogImageFrame, featuredAlt } from '@/components/blog/BlogImage';
import { ArrowRight } from 'lucide-react';
import type { BlogSummary as BlogPost } from '@/lib/blog';

type BlogSectionProps = {
  posts: BlogPost[];
};

function cleanExcerpt(text: string | undefined | null): string {
  if (!text) return '';
  return text.replace(/\s*\[[…\.]{1,3}\]\s*$/, '').replace(/\s*\.\.\.\s*$/, '').trim();
}

export default function BlogSection({ posts }: BlogSectionProps) {
  return (
    <section className="py-18 sm:py-20 bg-gray-50 dark:bg-[#0f0820]">
      <div className="max-w-7xl mx-auto px-1 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#EC008C] to-transparent mx-auto mb-6" />
          <h2 className="text-sm font-black text-black dark:text-white/50 uppercase tracking-[0.4em] mb-4">From the Blog</h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-black text-black dark:text-white">Latest Insights &amp; Stories</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.length === 0 && (
            <div className="col-span-3 rounded-2xl bg-gray-100 dark:bg-white/[0.08] p-8 text-center text-black/80 dark:text-white/50">No recent posts.</div>
          )}

          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blogs/${post.slug}`}
              className="group flex flex-col shadow-xl rounded-2xl overflow-hidden border border-gray-300 dark:border-white/[0.1] bg-white dark:bg-white/[0.04] hover:border-[#EC008C]/30 hover:shadow-xl transition-all duration-300"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video flex-shrink-0 overflow-hidden">
                {post.featuredImage ? (
                  <>
                    <BlogImageFrame
                      src={post.featuredImage}
                      alt={featuredAlt(post)}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="absolute inset-0"
                    />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.08), rgba(0,0,0,0.35))' }} />
                  </>
                ) : (
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,#1a0a2e,#633585)' }} />
                )}
                <div className="absolute inset-0 p-4 flex items-end">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-vare-purple/80 text-white">Blog</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-[16px] font-bold text-black dark:text-white mb-2 group-hover:text-[#EC008C] transition-colors leading-snug">{post.title}</h3>
                <p className="text-[13px] text-black dark:text-white/55 leading-[1.7] mb-4 flex-1">{cleanExcerpt(post.excerpt)}</p>

                {/* Read Article link */}
                <span className="inline-flex items-center gap-1.5 text-[#EC008C] text-[13px] font-bold group-hover:gap-2.5 transition-all duration-200 mb-4">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </span>

                <div className="flex items-center justify-between text-[11px] text-black/80 dark:text-white/35 pt-3 border-t border-gray-100 dark:border-white/[0.06]">
                  <span>{post.authorName || 'Vareweb'}</span>
                  <span>
                    {post.publishedAt
                      ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          timeZone: 'UTC',
                        })
                      : ''}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/blogs" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#EC008C] to-[#633585] text-white font-semibold hover:opacity-90 transition-opacity">
            Visit our blog
          </Link>
        </div>
      </div>
    </section>
  );
}
