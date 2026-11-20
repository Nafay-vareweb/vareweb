import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import type { Prisma } from '@/generated/prisma/client';
import { slugify, uniqueSlug } from '@/lib/server/slug';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { BLOGS_ROLES } from '@/lib/roles';
import { releaseBlogSlug } from '@/lib/server/blogRedirects';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, BLOGS_ROLES);
  if (!access.employee) {
    return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status');

  const posts = await prisma.blogPost.findMany({
    where: status === 'DRAFT' || status === 'PUBLISHED' ? { status } : undefined,
    orderBy: { updatedAt: 'desc' },
    select: {
      id: true,
      title: true,
      slug: true,
      status: true,
      updatedAt: true,
      author: { select: { id: true, name: true } },
    },
  });
  return NextResponse.json({ ok: true, posts });
});

// Same shape/behavior as /api/admin/blogs — employees with a blogs role can
// publish directly, same as admin (confirmed with the site owner: no
// separate draft-then-admin-review gate for v1).
const schema = z.object({
  title: z.string().trim().min(1),
  slug: z.string().trim().optional(),
  excerpt: z.string().trim().optional(),
  content: z.array(z.any()).default([]),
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
  status: z.enum(['DRAFT', 'PUBLISHED']).default('DRAFT'),
  metaTitle: z.string().trim().optional(),
  metaDescription: z.string().trim().optional(),
  authorId: z.string().trim().optional(),
  publishedAt: z.string().trim().optional(),
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, BLOGS_ROLES);
  if (!access.employee) {
    return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Please provide at least a title.' }, { status: 400 });
  }
  const data = parsed.data;

  const baseSlug = slugify(data.slug || data.title);
  const slug = await uniqueSlug(baseSlug, async (s) => Boolean(await prisma.blogPost.findUnique({ where: { slug: s } })));

  const post = await prisma.blogPost.create({
    data: {
      title: data.title,
      slug,
      excerpt: data.excerpt || null,
      content: data.content as Prisma.InputJsonValue,
      featuredImage: data.featuredImage || null,
      featuredImageAlt: data.featuredImageAlt || null,
      featuredImageDecorative: data.featuredImageDecorative ?? false,
      featuredImageWidth: data.featuredImage ? data.featuredImageWidth ?? null : null,
      featuredImageHeight: data.featuredImage ? data.featuredImageHeight ?? null : null,
      category: data.category || null,
      tags: data.tags || null,
      status: data.status,
      metaTitle: data.metaTitle || null,
      metaDescription: data.metaDescription || null,
      authorId: data.authorId || null,
      publishedAt: data.publishedAt
        ? new Date(data.publishedAt)
        : data.status === 'PUBLISHED'
          ? new Date()
          : null,
    },
  });

  if (post.status === 'PUBLISHED') {
    revalidatePath('/blog');
    revalidatePath('/blogs');
    revalidatePath(`/blog/${slug}`);
    revalidatePath(`/blogs/${slug}`);
    // A redirect left on this URL would send visitors away from the new post.
    await releaseBlogSlug(slug);
  }

  return NextResponse.json({ ok: true, post }, { status: 201 });
});
