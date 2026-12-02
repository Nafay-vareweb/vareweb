import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { revalidateAuthorSurfaces } from '@/lib/server/blogRevalidate';
import { formErrorMessage, optionalEmailField } from '@/lib/server/fields';

export const GET = withErrorHandling(async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const author = await prisma.author.findUnique({ where: { id } });
  if (!author) return NextResponse.json({ ok: false, error: 'Author not found.' }, { status: 404 });
  return NextResponse.json({ ok: true, author });
});

const schema = z.object({
  name: z.string().trim().min(1).optional(),
  avatarUrl: z.string().trim().optional(),
  bio: z.string().trim().optional(),
  email: optionalEmailField,
  linkedin: z.string().trim().optional(),
  twitter: z.string().trim().optional(),
  website: z.string().trim().optional(),
  github: z.string().trim().optional(),
  googleScholarUrl: z.string().trim().optional(),
});

export const PATCH = withErrorHandling(async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: formErrorMessage(parsed.error, 'Invalid data.') }, { status: 400 });
  }
  const data = parsed.data;

  try {
    const author = await prisma.author.update({
      where: { id },
      data: {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.avatarUrl !== undefined ? { avatarUrl: data.avatarUrl || null } : {}),
        ...(data.bio !== undefined ? { bio: data.bio || null } : {}),
        ...(data.email !== undefined ? { email: data.email || null } : {}),
        ...(data.linkedin !== undefined ? { linkedin: data.linkedin || null } : {}),
        ...(data.twitter !== undefined ? { twitter: data.twitter || null } : {}),
        ...(data.website !== undefined ? { website: data.website || null } : {}),
        ...(data.github !== undefined ? { github: data.github || null } : {}),
        ...(data.googleScholarUrl !== undefined ? { googleScholarUrl: data.googleScholarUrl || null } : {}),
      },
    });
    revalidateAuthorSurfaces();
    return NextResponse.json({ ok: true, author });
  } catch {
    return NextResponse.json({ ok: false, error: 'Author not found.' }, { status: 404 });
  }
});

export const DELETE = withErrorHandling(async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  try {
    await prisma.author.delete({ where: { id } });
    revalidateAuthorSurfaces();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'Author not found.' }, { status: 404 });
  }
});
