import { cache } from 'react';
import { prisma } from '@/lib/prisma';
import { withDbRetry } from '@/lib/server/dbRetry';
import { PostStatus } from '@/generated/prisma/enums';
import type { Prisma } from '@/generated/prisma/client';
import type { Block } from '@/lib/blocks/types';
import { blocksToHtml } from '@/lib/blocks/renderHtml';
import type { BlogPost } from '@/lib/blog';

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
    faqs: [],
    publishedAt: (post.publishedAt ?? post.createdAt).toISOString(),
    updatedAt: post.updatedAt.toISOString(),
    createdAt: post.createdAt.toISOString(),
    status: post.status,
  };
}

// Throws on DB failure (see dbRetry.ts) so it can't be cached as a 404.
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
  const authors = await withDbRetry('getAllAuthorSlugs', () =>
    prisma.author.findMany({
      where: { posts: { some: { status: PostStatus.PUBLISHED } } },
      select: { slug: true },
    }),
    // Build without DATABASE_URL: author pages render on their first visit.
    { value: [], refreshSoon: false }
  );
  return authors.map((a) => a.slug);
}
