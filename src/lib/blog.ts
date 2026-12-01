import { cache } from 'react';
import { prisma } from '@/lib/prisma';
import { PostStatus } from '@/generated/prisma/enums';
import type { Prisma } from '@/generated/prisma/client';
import type { Block } from '@/lib/blocks/types';
import { blocksToHtml, blocksToFaqPairs } from '@/lib/blocks/renderHtml';

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string;
  featuredImage: string;
  authorName: string;
  authorSlug: string;
  authorAvatar: string;
  authorBio: string;
  authorSocials: { linkedin?: string; twitter?: string; website?: string; github?: string; googleScholarUrl?: string };
  faqs: { question: string; answer: string }[];
  publishedAt: string;
  updatedAt: string;
  createdAt: string;
  status: string;
};

type PostWithAuthor = Prisma.BlogPostGetPayload<{ include: { author: true } }>;

// IMPORTANT — why these helpers throw instead of returning null/[]:
// Blog pages are ISR-cached. If a DB call fails (connect timeout, too many
// connections on the shared MySQL host, cold start) and we return
// `null`, the page calls notFound() and Next/Vercel caches that 404 as if
// the post didn't exist. Visitors and Googlebot then get a 404 until the
// next successful regeneration. Throwing instead makes Next keep serving the
// last good cached version (or a 500 on a cold miss, which Google treats
// as temporary), so a DB hiccup can never turn into a cached 404.
const RETRY_DELAYS_MS = [250, 750];

export async function withDbRetry<T>(label: string, fn: () => Promise<T>): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      console.error(`[db] ${label} failed (attempt ${attempt + 1}):`, error);
      if (attempt < RETRY_DELAYS_MS.length) {
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));
      }
    }
  }
  throw lastError;
}

function mapPost(post: PostWithAuthor): BlogPost {
  const blocks = (Array.isArray(post.content) ? post.content : []) as unknown as Block[];

  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt ?? '',
    content: blocksToHtml(blocks),
    category: post.category || 'Uncategorized',
    tags: post.tags ?? '',
    featuredImage: post.featuredImage ?? '',
    authorName: post.author?.name || 'Vareweb Team',
    authorSlug: post.author?.slug ?? '',
    authorAvatar: post.author?.avatarUrl ?? '',
    authorBio: post.author?.bio ?? '',
    authorSocials: {
      linkedin: post.author?.linkedin ?? undefined,
      twitter: post.author?.twitter ?? undefined,
      website: post.author?.website ?? undefined,
      github: post.author?.github ?? undefined,
      googleScholarUrl: post.author?.googleScholarUrl ?? undefined,
    },
    faqs: blocksToFaqPairs(blocks),
    publishedAt: (post.publishedAt ?? post.createdAt).toISOString(),
    updatedAt: post.updatedAt.toISOString(),
    createdAt: post.createdAt.toISOString(),
    status: post.status,
  };
}

// Throws on DB failure (see note above). Callers that must never error
// (e.g. the homepage strip) should catch and fall back themselves.
export async function getPublishedBlogPosts(limit = 10): Promise<BlogPost[]> {
  const posts = await withDbRetry('getPublishedBlogPosts', () =>
    prisma.blogPost.findMany({
      where: { status: PostStatus.PUBLISHED },
      orderBy: { publishedAt: 'desc' },
      take: limit,
      include: { author: true },
    })
  );
  return posts.map(mapPost);
}

// Wrapped in React cache() so generateMetadata and the page component share
// one set of queries per request instead of hitting the DB twice.
export const getPublishedBlogBySlug = cache(
  async (slug: string): Promise<{ blog: BlogPost | null; recentBlogs: BlogPost[] }> => {
    const [post, recent] = await Promise.all([
      // The post itself: retry, then THROW on failure. `null` is only
      // returned when the DB genuinely has no published post with this slug.
      withDbRetry(`getPublishedBlogBySlug(${slug})`, () =>
        prisma.blogPost.findFirst({
          where: { slug, status: PostStatus.PUBLISHED },
          include: { author: true },
        })
      ),
      // "Recent posts" sidebar is non-critical — never fail the page over it.
      prisma.blogPost
        .findMany({
          where: { status: PostStatus.PUBLISHED, slug: { not: slug } },
          orderBy: { publishedAt: 'desc' },
          take: 3,
          include: { author: true },
        })
        .catch((error) => {
          console.error('Failed to fetch recent blog posts:', error);
          return [] as PostWithAuthor[];
        }),
    ]);

    return {
      blog: post ? mapPost(post) : null,
      recentBlogs: recent.map(mapPost),
    };
  }
);

export async function getAllPostSlugs(): Promise<string[]> {
  try {
    const posts = await prisma.blogPost.findMany({
      where: { status: PostStatus.PUBLISHED },
      select: { slug: true },
    });
    return posts.map((p) => p.slug);
  } catch (error) {
    // Only used to pre-render posts at build time. Falling back to [] just
    // means posts render on first request instead — safe now that a failed
    // render throws rather than caching a 404.
    console.error('getAllPostSlugs failed; posts will render on demand:', error);
    return [];
  }
}

// Sitemap entries for published posts. Uses updatedAt so lastmod reflects
// real edits. Throws on failure so ISR keeps the last good sitemap instead of
// publishing one with every blog post missing.
export async function getBlogSitemapEntries(): Promise<{ slug: string; updatedAt: Date }[]> {
  return withDbRetry('getBlogSitemapEntries', () =>
    prisma.blogPost.findMany({
      where: { status: PostStatus.PUBLISHED },
      orderBy: { publishedAt: 'desc' },
      select: { slug: true, updatedAt: true },
    })
  );
}
