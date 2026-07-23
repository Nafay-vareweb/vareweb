import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { PostStatus } from '@/generated/prisma/enums';
import type { Prisma } from '@/generated/prisma/client';

// Public, read-only — powers ServiceBlogSection.tsx's "Latest Insights" strip
// on every /services/[slug] page. Replaces a client-side fetch straight to
// an external WordPress instance (which had a URL bug and no shared error
// handling with the rest of the blog).

const SELECT = { slug: true, title: true, excerpt: true, category: true, featuredImage: true } as const;

async function fetchPosts(where: Prisma.BlogPostWhereInput, limit: number) {
  return prisma.blogPost.findMany({ where, orderBy: { publishedAt: 'desc' }, take: limit, select: SELECT });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const limit = Math.min(Number(searchParams.get('limit')) || 3, 12);
  const search = searchParams.get('search')?.trim();

  try {
    let posts = await fetchPosts(
      {
        status: PostStatus.PUBLISHED,
        ...(search
          ? {
              OR: [
                { category: { contains: search } },
                { title: { contains: search } },
                { excerpt: { contains: search } },
                { tags: { contains: search } },
              ],
            }
          : {}),
      },
      limit
    );

    // No matches for the keyword — fall back to the latest posts instead of an empty strip.
    if (search && posts.length === 0) {
      posts = await fetchPosts({ status: PostStatus.PUBLISHED }, limit);
    }

    return NextResponse.json({
      ok: true,
      posts: posts.map((p) => ({
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt ?? '',
        category: (p.category || 'Article').split(',')[0].trim(),
        imageUrl: p.featuredImage || null,
      })),
    });
  } catch (error) {
    console.error('Failed to fetch recent blog posts:', error);
    return NextResponse.json({ ok: true, posts: [] });
  }
}
