import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import type { Prisma } from '@/generated/prisma/client';
import { slugify, uniqueSlug } from '@/lib/server/slug';
import { withErrorHandling } from '@/lib/server/apiHandler';

// Everything that lists or links blog posts and must reflect a change at once.
function revalidateBlogSurfaces(...slugs: string[]) {
  revalidatePath('/blog');
  revalidatePath('/blogs');
  revalidatePath('/');            // homepage "From the blog" strip
  revalidatePath('/sitemap.xml');
  revalidatePath('/authors/[slug]', 'page');
  for (const slug of slugs) {
    revalidatePath(`/blog/${slug}`);
    revalidatePath(`/blogs/${slug}`);
  }
}

export const GET = withErrorHandling(async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const post = await prisma.blogPost.findUnique({ where: { id }, include: { author: true } });
  if (!post) return NextResponse.json({ ok: false, error: 'Post not found.' }, { status: 404 });
  return NextResponse.json({ ok: true, post });
});

const schema = z.object({
  title: z.string().trim().min(1).optional(),
  slug: z.string().trim().optional(),
  excerpt: z.string().trim().optional(),
  content: z.array(z.any()).optional(),
  featuredImage: z.string().trim().optional(),
  category: z.string().trim().optional(),
  tags: z.string().trim().optional(),
  status: z.enum(['DRAFT', 'PUBLISHED']).optional(),
  metaTitle: z.string().trim().optional(),
  metaDescription: z.string().trim().optional(),
  authorId: z.string().trim().nullable().optional(),
  publishedAt: z.string().trim().optional(),
});

export const PATCH = withErrorHandling(async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid data.' }, { status: 400 });
  }
  const data = parsed.data;

  const existing = await prisma.blogPost.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ ok: false, error: 'Post not found.' }, { status: 404 });

  let slug = existing.slug;
  if (data.slug && slugify(data.slug) !== existing.slug) {
    const base = slugify(data.slug);
    slug = await uniqueSlug(base, async (s) => {
      const found = await prisma.blogPost.findUnique({ where: { slug: s } });
      return Boolean(found && found.id !== id);
    });
  }

  const willPublishNow = data.status === 'PUBLISHED' && existing.status !== 'PUBLISHED';

  // An explicit date from the editor always wins (lets admins backdate or
  // schedule a post); otherwise keep the existing auto-stamp-on-first-publish
  // behavior so posts that never touch this field work as before.
  const publishedAtUpdate = data.publishedAt
    ? new Date(data.publishedAt)
    : willPublishNow
      ? new Date()
      : undefined;

  const post = await prisma.blogPost.update({
    where: { id },
    data: {
      ...(data.title !== undefined ? { title: data.title } : {}),
      slug,
      ...(data.excerpt !== undefined ? { excerpt: data.excerpt || null } : {}),
      ...(data.content !== undefined ? { content: data.content as Prisma.InputJsonValue } : {}),
      ...(data.featuredImage !== undefined ? { featuredImage: data.featuredImage || null } : {}),
      ...(data.category !== undefined ? { category: data.category || null } : {}),
      ...(data.tags !== undefined ? { tags: data.tags || null } : {}),
      ...(data.status !== undefined ? { status: data.status } : {}),
      ...(data.metaTitle !== undefined ? { metaTitle: data.metaTitle || null } : {}),
      ...(data.metaDescription !== undefined ? { metaDescription: data.metaDescription || null } : {}),
      ...(data.authorId !== undefined ? { authorId: data.authorId || null } : {}),
      ...(publishedAtUpdate ? { publishedAt: publishedAtUpdate } : {}),
    },
  });

  // Refresh the listing page plus both the old and new slug's post page —
  // otherwise publish/edit/unpublish wouldn't show up until the next
  // periodic revalidation (or a full redeploy for the listing page).
  revalidateBlogSurfaces(post.slug, ...(slug !== existing.slug ? [existing.slug] : []));

  return NextResponse.json({ ok: true, post });
});

export const DELETE = withErrorHandling(async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  try {
    const deleted = await prisma.blogPost.delete({ where: { id } });
    revalidateBlogSurfaces(deleted.slug);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'Post not found.' }, { status: 404 });
  }
});
