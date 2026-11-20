import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import type { Prisma } from '@/generated/prisma/client';
import { slugify, uniqueSlug } from '@/lib/server/slug';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { getAdminActor } from '@/lib/server/auditLog';
import { recordSlugChange, releaseBlogSlug } from '@/lib/server/blogRedirects';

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
  // Accessible description of the featured image (also its visible caption).
  featuredImageAlt: z.string().trim().max(500).optional(),
  featuredImageDecorative: z.boolean().optional(),
  // Reported by the upload endpoint (Cloudinary) — lets pages reserve the
  // real aspect ratio instead of cropping into a fixed box.
  featuredImageWidth: z.number().int().positive().max(20000).nullable().optional(),
  featuredImageHeight: z.number().int().positive().max(20000).nullable().optional(),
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

  const imageChanged = data.featuredImage !== undefined && (data.featuredImage || null) !== existing.featuredImage;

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
      ...(data.featuredImageAlt !== undefined ? { featuredImageAlt: data.featuredImageAlt || null } : {}),
      ...(data.featuredImageDecorative !== undefined ? { featuredImageDecorative: data.featuredImageDecorative } : {}),
      // A replaced image invalidates the stored size unless the new one's
      // size came with the request.
      ...(data.featuredImageWidth !== undefined || imageChanged
        ? { featuredImageWidth: data.featuredImage === '' ? null : (data.featuredImageWidth ?? null) }
        : {}),
      ...(data.featuredImageHeight !== undefined || imageChanged
        ? { featuredImageHeight: data.featuredImage === '' ? null : (data.featuredImageHeight ?? null) }
        : {}),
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
  revalidatePath('/blog');
  revalidatePath('/blogs');
  revalidatePath(`/blog/${post.slug}`);
  revalidatePath(`/blogs/${post.slug}`);
  if (slug !== existing.slug) {
    revalidatePath(`/blog/${existing.slug}`);
    revalidatePath(`/blogs/${existing.slug}`);
    // A published URL that changes keeps working: the old one forwards to the new one.
    if (existing.status === 'PUBLISHED') {
      const actor = await getAdminActor(req);
      await recordSlugChange(existing.slug, slug, actor?.actorName ?? 'Admin');
    }
  }
  // A post going live at a URL (first publish, or moved there) takes over any redirect parked on it.
  if (post.status === 'PUBLISHED' && (existing.status !== 'PUBLISHED' || slug !== existing.slug)) {
    await releaseBlogSlug(post.slug);
  }

  return NextResponse.json({ ok: true, post });
});

export const DELETE = withErrorHandling(async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  try {
    const deleted = await prisma.blogPost.delete({ where: { id } });
    revalidatePath('/blog');
    revalidatePath('/blogs');
    revalidatePath(`/blog/${deleted.slug}`);
    revalidatePath(`/blogs/${deleted.slug}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'Post not found.' }, { status: 404 });
  }
});
