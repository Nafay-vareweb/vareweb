import Link from 'next/link';
import { BlogPost } from '@/lib/blog';

type BlogSectionProps = {
  posts: BlogPost[];
};

export default function BlogSection({ posts }: BlogSectionProps) {
  return (
    <section className="py-20 sm:py-24 bg-gray-50 dark:bg-[#0f0820]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#EC008C] to-transparent mx-auto mb-6" />
          <h2 className="text-sm font-black text-gray-400 dark:text-white/40 uppercase tracking-[0.4em] mb-4">From the Blog</h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 dark:text-white">Latest Insights & Stories</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.length === 0 && (
            <div className="col-span-3 rounded-2xl bg-gray-100 dark:bg-white/[0.08] p-8 text-center text-gray-500 dark:text-white/50">No recent posts.</div>
          )}

          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group block rounded-2xl overflow-hidden border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] hover:shadow-xl transition-shadow">
              <div className="relative h-44 bg-cover bg-center" style={{ backgroundImage: post.featuredImage ? `linear-gradient(180deg, rgba(0,0,0,0.1), rgba(0,0,0,0.3)), url(${post.featuredImage})` : undefined }}>
                <div className="absolute inset-0 p-4 flex items-end">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-vare-purple/80 text-white">Blog</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-[#EC008C]">{post.title}</h3>
                <p className="text-sm text-gray-500 dark:text-white/50 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-400 dark:text-white/40">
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
