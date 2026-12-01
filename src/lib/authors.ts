import { cache } from 'react';
import { prisma } from '@/lib/prisma';
import { PostStatus } from '@/generated/prisma/enums';
import type { Prisma } from '@/generated/prisma/client';
import type { Block } from '@/lib/blocks/types';
import { blocksToHtml } from '@/lib/blocks/renderHtml';
import { withDbRetry, type BlogPost } from '@/lib/blog';

export type AuthorProfile = {
  id: string;
  name: string;
  slug: string;
  avatarUrl: string;
  bio: string;
  socials: { linkedin?: string; twitter?: string; website?: string; github?: string; googleScholarUrl?: string };
  posts: BlogPost[];
};

type PostRow = Prisma.BlogPostGetPayload<{ include: { author: true } }>;

function mapPost(post: PostRow): BlogPost {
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
    faqs: [],
    publishedAt: (post.publishedAt ?? post.createdAt).toISOString(),
    updatedAt: post.updatedAt.toISOString(),
    createdAt: post.createdAt.toISOString(),
    status: post.status,
  };
}

// Same rule as the blog helpers: throw on DB failure (after retries) so a
// transient error can't be cached as a 404 author page. cache() dedupes the
// generateMetadata + page calls within one request.
export const getAuthorBySlug = cache(async (slug: string): Promise<AuthorProfile | null> => {
    const author = await withDbRetry(`getAuthorBySlug(${slug})`, () => prisma.author.findUnique({
      where: { slug },
      include: {
        posts: {
          where: { status: PostStatus.PUBLISHED },
          orderBy: { publishedAt: 'desc' },
          include: { author: true },
        },
      },
    }));
    if (!author) return null;

    return {
      id: author.id,
      name: author.name,
      slug: author.slug,
      avatarUrl: author.avatarUrl ?? '',
      bio: author.bio ?? '',
      socials: {
        linkedin: author.linkedin ?? undefined,
        twitter: author.twitter ?? undefined,
        website: author.website ?? undefined,
        github: author.github ?? undefined,
        googleScholarUrl: author.googleScholarUrl ?? undefined,
      },
      posts: author.posts.map(mapPost),
    };
});

export async function getAllAuthorSlugs(): Promise<string[]> {
  try {
    const authors = await prisma.author.findMany({
      where: { posts: { some: { status: PostStatus.PUBLISHED } } },
      select: { slug: true },
    });
    return authors.map((a) => a.slug);
  } catch {
    return [];
  }
}
