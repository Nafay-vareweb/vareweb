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
  try {
    const posts = await prisma.blogPost.findMany({
      where: { status: PostStatus.PUBLISHED },
      orderBy: { publishedAt: 'desc' },
      take: limit,
      select: SUMMARY_SELECT,
    });
    return posts.map(mapSummary);
  } catch (error) {
    console.error('Failed to fetch blog posts:', error);
    return [];
  }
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

export async function getPublishedBlogPosts(limit = 10): Promise<BlogPost[]> {
  try {
    const posts = await prisma.blogPost.findMany({
      where: { status: PostStatus.PUBLISHED },
      orderBy: { publishedAt: 'desc' },
      take: limit,
      include: { author: true },
    });
    return posts.map(mapPost);
  } catch (error) {
    console.error('Failed to fetch blog posts:', error);
    return [];
  }
}

export async function getPublishedBlogBySlug(
  slug: string
): Promise<{ blog: BlogPost | null; recentBlogs: BlogSummary[] }> {
  try {
    const [post, recent] = await Promise.all([
      prisma.blogPost.findFirst({ where: { slug, status: PostStatus.PUBLISHED }, include: { author: true } }),
      prisma.blogPost.findMany({
        where: { status: PostStatus.PUBLISHED, slug: { not: slug } },
        orderBy: { publishedAt: 'desc' },
        take: 3,
        select: SUMMARY_SELECT,
      }),
    ]);

    return {
      blog: post ? mapPost(post) : null,
      recentBlogs: recent.map(mapSummary),
    };
  } catch (error) {
    console.error('Failed to fetch blog post by slug:', error);
    return { blog: null, recentBlogs: [] };
  }
}

export async function getAllPostSlugs(): Promise<string[]> {
  try {
    const posts = await prisma.blogPost.findMany({
      where: { status: PostStatus.PUBLISHED },
      select: { slug: true },
    });
    return posts.map((p) => p.slug);
  } catch {
    return [];
  }
}
