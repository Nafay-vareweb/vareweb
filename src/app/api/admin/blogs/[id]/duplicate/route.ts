import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import type { Prisma } from '@/generated/prisma/client';
import { slugify, uniqueSlug } from '@/lib/server/slug';
import { withErrorHandling } from '@/lib/server/apiHandler';

// Copies stay DRAFT/unpublished regardless of the original's status — a
// duplicate landing live with the same slug-derived content unreviewed
// would be a surprising way to end up with a second published post.
export const POST = withErrorHandling(async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const original = await prisma.blogPost.findUnique({ where: { id } });
  if (!original) return NextResponse.json({ ok: false, error: 'Post not found.' }, { status: 404 });

  const baseSlug = slugify(`${original.slug}-copy`);
  const slug = await uniqueSlug(baseSlug, async (s) => Boolean(await prisma.blogPost.findUnique({ where: { slug: s } })));

  const duplicate = await prisma.blogPost.create({
    data: {
      title: `${original.title} (Copy)`,
      slug,
      excerpt: original.excerpt,
      content: original.content as Prisma.InputJsonValue,
      featuredImage: original.featuredImage,
      featuredImageAlt: original.featuredImageAlt,
      featuredImageDecorative: original.featuredImageDecorative,
      featuredImageWidth: original.featuredImageWidth,
      featuredImageHeight: original.featuredImageHeight,
      category: original.category,
      tags: original.tags,
      status: 'DRAFT',
      metaTitle: original.metaTitle,
      metaDescription: original.metaDescription,
      authorId: original.authorId,
      publishedAt: null,
    },
  });

  return NextResponse.json({ ok: true, post: duplicate }, { status: 201 });
});
