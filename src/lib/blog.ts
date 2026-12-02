import { cache } from 'react';
import { prisma } from '@/lib/prisma';
import { withDbRetry } from '@/lib/server/dbRetry';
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
  /** Accessible description; also shown as the caption under the image. */
  featuredImageAlt: string;
  featuredImageDecorative: boolean;
  featuredImageWidth: number | null;
  featuredImageHeight: number | null;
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

/** What listings, cards and "recent posts" need — no article body. */
export type BlogSummary = Pick<
  BlogPost,
  | 'id'
  | 'title'
  | 'slug'
  | 'excerpt'
  | 'category'
  | 'featuredImage'
  | 'featuredImageAlt'
  | 'featuredImageDecorative'
  | 'featuredImageWidth'
  | 'featuredImageHeight'
  | 'authorName'
  | 'authorSlug'
  | 'authorAvatar'
  | 'publishedAt'
  | 'updatedAt'
>;

const SUMMARY_SELECT = {
  id: true,
  title: true,
  slug: true,
  excerpt: true,
  category: true,
  featuredImage: true,
  featuredImageAlt: true,
  featuredImageDecorative: true,
  featuredImageWidth: true,
  featuredImageHeight: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
  author: { select: { name: true, slug: true, avatarUrl: true } },
} satisfies Prisma.BlogPostSelect;

type SummaryRow = Prisma.BlogPostGetPayload<{ select: typeof SUMMARY_SELECT }>;

function mapSummary(post: SummaryRow): BlogSummary {
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt ?? '',
    category: post.category || 'Uncategorized',
    featuredImage: post.featuredImage ?? '',
    featuredImageAlt: post.featuredImageAlt?.trim() ?? '',
    featuredImageDecorative: post.featuredImageDecorative,
    featuredImageWidth: post.featuredImageWidth,
    featuredImageHeight: post.featuredImageHeight,
    authorName: post.author?.name || 'Vareweb Team',
    authorSlug: post.author?.slug ?? '',
    authorAvatar: post.author?.avatarUrl ?? '',
    publishedAt: (post.publishedAt ?? post.createdAt).toISOString(),
    updatedAt: post.updatedAt.toISOString(),
  };
}

/**
 * Published posts for listings (blog index, homepage, sitemap). Skips the
 * article body, which is most of each row — rendering 100 full posts made
 * the blog index ship megabytes of HTML it never showed.
 */
export async function getPublishedBlogSummaries(limit = 10): Promise<BlogSummary[]> {
  // Throws on DB failure (see dbRetry.ts), so a failed refresh keeps the last
  // good listing instead of caching an empty blog.
  const posts = await withDbRetry('getPublishedBlogSummaries', () =>
    prisma.blogPost.findMany({
      where: { status: PostStatus.PUBLISHED },
      orderBy: { publishedAt: 'desc' },
      take: limit,
      select: SUMMARY_SELECT,
    }),
    // Build without DATABASE_URL: build empty, refresh with real posts within a minute.
    { value: [], refreshSoon: true }
  );
  return posts.map(mapSummary);
}

type PostWithAuthor = Prisma.BlogPostGetPayload<{ include: { author: true } }>;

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
    featuredImageAlt: post.featuredImageAlt?.trim() ?? '',
    featuredImageDecorative: post.featuredImageDecorative,
    featuredImageWidth: post.featuredImageWidth,
    featuredImageHeight: post.featuredImageHeight,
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

// cache() lets generateMetadata and the page share one lookup per request.
// Throws on DB failure (see dbRetry.ts): `blog: null` only ever means the
// post genuinely doesn't exist, so a DB hiccup can't be cached as a 404.
export const getPublishedBlogBySlug = cache(
  async (slug: string): Promise<{ blog: BlogPost | null; recentBlogs: BlogSummary[] }> => {
    // One query at a time: a single connection per render instead of two.
    const post = await withDbRetry(`getPublishedBlogBySlug(${slug})`, () =>
      prisma.blogPost.findFirst({ where: { slug, status: PostStatus.PUBLISHED }, include: { author: true } })
    );
    if (!post) return { blog: null, recentBlogs: [] };

    const recent = await withDbRetry('recentBlogPosts', () =>
      prisma.blogPost.findMany({
        where: { status: PostStatus.PUBLISHED, slug: { not: slug } },
        orderBy: { publishedAt: 'desc' },
        take: 3,
        select: SUMMARY_SELECT,
      })
    );

    return { blog: mapPost(post), recentBlogs: recent.map(mapSummary) };
  }
);

// Pre-renders every post at build time. Throws on DB failure so a deploy
// built while the database is unreachable fails (the previous deployment
// stays live) instead of going out without its blog posts.
export async function getAllPostSlugs(): Promise<string[]> {
  const posts = await withDbRetry('getAllPostSlugs', () =>
    prisma.blogPost.findMany({
      where: { status: PostStatus.PUBLISHED },
      select: { slug: true },
    }),
    // Build without DATABASE_URL: no posts pre-rendered; each renders on its first visit.
    { value: [], refreshSoon: false }
  );
  return posts.map((p) => p.slug);
}
