import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, FileText, Github, Globe, GraduationCap, Linkedin, Twitter, User } from 'lucide-react';
import { getAuthorBySlug, getAllAuthorSlugs } from '@/lib/authors';
import { BlogImageFrame, featuredAlt } from '@/components/blog/BlogImage';
import { jsonLdScript } from '@/lib/jsonLd';

// Safety-net refresh once a day. Publishing, editing or deleting a post (or
// author) refreshes affected pages immediately (see blogRevalidate.ts), and a
// failed refresh keeps the last good page.
export const revalidate = 86400;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllAuthorSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);

  if (!author) {
    return { title: 'Author Not Found | Vareweb', description: 'The requested author profile could not be found.' };
  }

  const description =
    author.bio || `Articles written by ${author.name} for the Vareweb blog.`;

  return {
    title: { absolute: `${author.name} | Vareweb Author` },
    description,
    alternates: {
      canonical: `https://vareweb.com/authors/${slug}`,
    },
    openGraph: {
      title: `${author.name} | Vareweb Author`,
      description,
      url: `https://vareweb.com/authors/${slug}`,
      type: 'profile',
      locale: 'en_US',
      siteName: 'Vareweb',
      ...(author.avatarUrl && { images: [{ url: author.avatarUrl, width: 400, height: 400, alt: author.name }] }),
    },
    twitter: {
      card: 'summary',
      title: `${author.name} | Vareweb Author`,
      description,
    },
  };
}

function formatDate(dateStr?: string) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);
  if (!author) notFound();

  const socialLinks = [
    author.socials.linkedin && { href: author.socials.linkedin, label: 'LinkedIn', icon: Linkedin },
    author.socials.twitter && { href: author.socials.twitter, label: 'X / Twitter', icon: Twitter },
    author.socials.website && { href: author.socials.website, label: 'Website', icon: Globe },
    author.socials.github && { href: author.socials.github, label: 'GitHub', icon: Github },
    author.socials.googleScholarUrl && { href: author.socials.googleScholarUrl, label: 'Google Scholar', icon: GraduationCap },
  ].filter(Boolean) as { href: string; label: string; icon: typeof Linkedin }[];

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: author.name,
    description: author.bio || undefined,
    url: `https://vareweb.com/authors/${slug}`,
    ...(author.avatarUrl && { image: author.avatarUrl }),
    sameAs: socialLinks.map((s) => s.href),
    worksFor: { '@type': 'Organization', name: 'Vareweb', url: 'https://vareweb.com' },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://vareweb.com/blogs' },
      { '@type': 'ListItem', position: 3, name: author.name, item: `https://vareweb.com/authors/${slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(personSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbSchema) }} />

      <main className="bg-white dark:bg-[#0a0612] min-h-screen">
        {/* Header */}
        <div className="border-b border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-sm text-black/50 dark:text-white/50 hover:text-vare-purple transition-colors mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
            </Link>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
              {author.avatarUrl ? (
                <img
                  src={author.avatarUrl}
                  alt={author.name}
                  className="w-28 h-28 rounded-full object-cover border-4 border-white dark:border-white/[0.08] shadow-lg flex-shrink-0"
                />
              ) : (
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-4xl font-black flex-shrink-0 border-4 border-white dark:border-white/[0.08] shadow-lg">
                  {author.name.charAt(0).toUpperCase()}
                </div>
              )}

              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-widest text-vare-purple mb-1.5">Author</p>
                <h1 className="text-3xl sm:text-4xl font-black text-black dark:text-white leading-tight mb-3">
                  {author.name}
                </h1>
                {author.bio && (
                  <p className="text-black/70 dark:text-white/65 text-base leading-relaxed max-w-2xl mb-4">
                    {author.bio}
                  </p>
                )}
                {socialLinks.length > 0 && (
                  <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                    {socialLinks.map(({ href, label, icon: Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.03] text-black/70 dark:text-white/70 text-xs font-medium hover:border-vare-purple/40 hover:text-vare-purple transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5" /> {label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Posts by this author */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-xl font-black text-black dark:text-white mb-6">
            {author.posts.length > 0 ? `Articles by ${author.name}` : 'No articles yet'}
          </h2>

          {author.posts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {author.posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blogs/${post.slug}`}
                  className="group block rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden hover:border-vare-purple/20 hover:shadow-lg dark:hover:shadow-none transition-all"
                >
                  <div className="aspect-video overflow-hidden relative">
                    {post.featuredImage ? (
                      <BlogImageFrame
                        src={post.featuredImage}
                        alt={featuredAlt(post)}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        hoverEffect
                        className="absolute inset-0"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-vare-purple/10 to-vare-purple-light/5 flex items-center justify-center">
                        <FileText className="w-10 h-10 text-vare-purple/20" />
                      </div>
                    )}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-black/60 backdrop-blur-sm text-vare-purple text-[9px] font-bold uppercase tracking-wider">
                        {post.category?.split(',')[0] || 'Blog'}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-1.5 mb-3 text-black/30 dark:text-white/30 text-[10px] font-bold uppercase tracking-wider">
                      <Calendar className="w-3 h-3" /> {formatDate(post.publishedAt)}
                    </div>
                    <h3 className="text-base font-bold text-black dark:text-white mb-2 group-hover:text-vare-purple transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-black/60 dark:text-white/60 text-xs leading-relaxed line-clamp-2">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-200 dark:border-white/[0.08] py-16 flex flex-col items-center text-center">
              <User className="w-8 h-8 text-black/20 dark:text-white/20 mb-3" />
              <p className="text-black/50 dark:text-white/50 text-sm">
                {author.name} hasn&apos;t published any articles yet.
              </p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
