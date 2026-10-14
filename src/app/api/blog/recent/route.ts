import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { PostStatus } from '@/generated/prisma/enums';

// Public, read-only — powers ServiceBlogSection.tsx's "Latest Insights" strip
// on every /services/[slug] page. Replaces a client-side fetch straight to
// an external WordPress instance (which had a URL bug and no shared error
// handling with the rest of the blog).

const SELECT = { slug: true, title: true, excerpt: true, category: true, tags: true, featuredImage: true, featuredImageAlt: true, featuredImageDecorative: true } as const;

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const limit = Math.min(Number(searchParams.get('limit')) || 3, 12);
  const search = searchParams.get('search')?.trim().toLowerCase();

  try {
    // Filtered in JS rather than via Prisma's `contains` — these columns mix
    // utf8mb4_unicode_ci/utf8mb4_bin collations, which MySQL rejects for LIKE
    // comparisons ("Illegal mix of collations"), so every keyword-scoped
    // request silently errored and fell back to an empty result.
    const allPosts = await prisma.blogPost.findMany({
      where: { status: PostStatus.PUBLISHED },
      orderBy: { publishedAt: 'desc' },
      select: SELECT,
    });

    let posts = allPosts;
    if (search) {
      const matches = allPosts.filter((p) =>
        p.category?.toLowerCase().includes(search) ||
        p.title.toLowerCase().includes(search) ||
        p.excerpt?.toLowerCase().includes(search) ||
        p.tags?.toLowerCase().includes(search)
      );
      // No matches for the keyword — fall back to the latest posts instead of an empty strip.
      posts = matches.length > 0 ? matches : allPosts;
    }

    posts = posts.slice(0, limit);

    return NextResponse.json({
      ok: true,
      posts: posts.map((p) => ({
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt ?? '',
        category: (p.category || 'Article').split(',')[0].trim(),
        imageUrl: p.featuredImage || null,
        imageAlt: p.featuredImageDecorative ? '' : p.featuredImageAlt?.trim() || p.title,
      })),
    });
  } catch (error) {
    console.error('Failed to fetch recent blog posts:', error);
    return NextResponse.json({ ok: true, posts: [] });
  }
}
