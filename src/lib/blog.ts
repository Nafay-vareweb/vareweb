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
): Promise<{ blog: BlogPost | null; recentBlogs: BlogPost[] }> {
  try {
    const [post, recent] = await Promise.all([
      prisma.blogPost.findFirst({ where: { slug, status: PostStatus.PUBLISHED }, include: { author: true } }),
      prisma.blogPost.findMany({
        where: { status: PostStatus.PUBLISHED, slug: { not: slug } },
        orderBy: { publishedAt: 'desc' },
        take: 3,
        include: { author: true },
      }),
    ]);

    return {
      blog: post ? mapPost(post) : null,
      recentBlogs: recent.map(mapPost),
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
