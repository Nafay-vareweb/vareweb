import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BlogImageFrame, featuredAlt } from '@/components/blog/BlogImage';
import type { BlogSummary } from '@/lib/blog';
import { Reveal, SectionNode } from './primitives';

function cleanExcerpt(text: string | undefined | null): string {
  if (!text) return '';
  return text.replace(/\s*\[[…\.]{1,3}\]\s*$/, '').replace(/\s*\.\.\.\s*$/, '').trim();
}

function formatDate(value: BlogSummary['publishedAt']) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}

function Thumb({ post, sizes, className }: { post: BlogSummary; sizes: string; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[20px] border border-[var(--hv-line)] ${className}`}>
      {post.featuredImage ? (
        <BlogImageFrame src={post.featuredImage} alt={featuredAlt(post)} sizes={sizes} className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
      ) : (
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,#1a0a2e,#633585)' }} />
      )}
      <span className="hv-mono absolute bottom-3 left-3 rounded-full bg-[#633585]/85 px-3 py-1.5 text-[10px] text-white backdrop-blur">Blog</span>
    </div>
  );
}

function Byline({ post }: { post: BlogSummary }) {
  return (
    <div className="hv-mono hv-ink-3 flex items-center justify-between gap-4 border-t border-[var(--hv-line)] pt-3 text-[10px]">
      <span className="truncate">{post.authorName || 'Vareweb'}</span>
      <span className="flex-none">{formatDate(post.publishedAt)}</span>
    </div>
  );
}

export default function Blog({ posts }: { posts: BlogSummary[] }) {
  const [lead, ...rest] = posts;
  return (
    <section className="hv-section">
      <div className="hv-container">
        <Reveal className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionNode index="12" label="From the Blog" as="h2" />
            <p className="hv-display hv-h2">
              Latest Insights &amp; <span className="hv-serif hv-grad-text">Stories</span>
            </p>
          </div>
          <Link href="/blogs" className="hv-btn-ghost self-start lg:self-auto">
            Visit our blog
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        {posts.length === 0 ? (
          <div className="hv-ink-2 rounded-[24px] border border-dashed border-[var(--hv-line-strong)] p-10 text-center">No recent posts.</div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <Link href={`/blogs/${lead.slug}`} className="group block">
                <Thumb post={lead} sizes="(max-width: 1024px) 100vw, 55vw" className="aspect-[16/10]" />
                <h3 className="hv-display mt-7 text-[clamp(1.7rem,2.8vw,2.6rem)] leading-[1.04] transition-colors group-hover:text-[var(--hv-pink)]">
                  {lead.title}
                </h3>
                <p className="hv-ink-2 mt-4 max-w-2xl text-[16px] leading-[1.75]">{cleanExcerpt(lead.excerpt)}</p>
                <span className="mb-5 mt-5 inline-flex items-center gap-2 text-[14px] font-bold text-[var(--hv-pink)] transition-all group-hover:gap-3">
                  Read Article <ArrowRight className="h-4 w-4" />
                </span>
                <Byline post={lead} />
              </Link>
            </Reveal>

            <div className="flex flex-col gap-10 lg:col-span-5">
              {rest.map((post, i) => (
                <Reveal key={post.id} delay={120 + i * 100}>
                  <Link href={`/blogs/${post.slug}`} className="group grid gap-5 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:grid-cols-1 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
                    <Thumb post={post} sizes="(max-width: 640px) 100vw, (max-width: 1280px) 40vw, 18vw" className="aspect-[16/11]" />
                    <div className="flex flex-col">
                      <h3 className="hv-display text-[21px] leading-[1.12] transition-colors group-hover:text-[var(--hv-pink)]">{post.title}</h3>
                      <p className="hv-ink-2 mt-3 line-clamp-3 text-[14px] leading-[1.7]">{cleanExcerpt(post.excerpt)}</p>
                      <span className="mb-4 mt-3 inline-flex items-center gap-2 text-[13px] font-bold text-[var(--hv-pink)] transition-all group-hover:gap-3">
                        Read Article <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                      <div className="mt-auto">
                        <Byline post={post} />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
