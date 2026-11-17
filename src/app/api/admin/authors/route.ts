import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { slugify, uniqueSlug } from '@/lib/server/slug';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { formErrorMessage, optionalEmailField } from '@/lib/server/fields';

export const GET = withErrorHandling(async () => {
  const authors = await prisma.author.findMany({
    orderBy: { name: 'asc' },
    select: { id: true, name: true, avatarUrl: true, email: true },
  });
  return NextResponse.json({ ok: true, authors });
});

const schema = z.object({
  name: z.string().trim().min(1),
  avatarUrl: z.string().trim().optional(),
  bio: z.string().trim().optional(),
  email: optionalEmailField,
  linkedin: z.string().trim().optional(),
  twitter: z.string().trim().optional(),
  website: z.string().trim().optional(),
  github: z.string().trim().optional(),
  googleScholarUrl: z.string().trim().optional(),
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: formErrorMessage(parsed.error, 'Please provide at least a name.') }, { status: 400 });
  }
  const data = parsed.data;

  const slug = await uniqueSlug(slugify(data.name), async (s) =>
    Boolean(await prisma.author.findUnique({ where: { slug: s } }))
  );

  const author = await prisma.author.create({
    data: {
      name: data.name,
      slug,
      avatarUrl: data.avatarUrl || null,
      bio: data.bio || null,
      email: data.email || null,
      linkedin: data.linkedin || null,
      twitter: data.twitter || null,
      website: data.website || null,
      github: data.github || null,
      googleScholarUrl: data.googleScholarUrl || null,
    },
  });
  return NextResponse.json({ ok: true, author }, { status: 201 });
});
