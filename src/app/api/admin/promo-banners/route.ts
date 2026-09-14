import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { PromoBannerTheme } from '@/generated/prisma/enums';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { getAdminActor } from '@/lib/server/auditLog';
import { findConflictingLiveBanner, wouldBeLiveNow } from '@/lib/server/promoBannerConflict';

// No inline auth check — src/proxy.ts already gates every /api/admin/* route
// on a valid Admin session before this handler ever runs.
export const GET = withErrorHandling(async () => {
  const banners = await prisma.promoBanner.findMany({ orderBy: [{ priority: 'desc' }, { createdAt: 'desc' }] });
  return NextResponse.json({ ok: true, banners });
});

const schema = z.object({
  theme: z.nativeEnum(PromoBannerTheme),
  title: z.string().trim().min(1, 'Title is required.'),
  message: z.string().trim().min(1, 'Message is required.'),
  emoji: z.string().trim().min(1, 'Emoji is required.'),
  colorFrom: z.string().trim().min(1),
  colorTo: z.string().trim().min(1),
  ctaText: z.string().trim().optional().nullable(),
  ctaLink: z.string().trim().optional().nullable(),
  isActive: z.boolean().optional(),
  startDate: z.string().datetime().optional().nullable(),
  endDate: z.string().datetime().optional().nullable(),
  priority: z.number().int().optional(),
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
      { status: 400 }
    );
  }

  if (wouldBeLiveNow(parsed.data)) {
    const conflict = await findConflictingLiveBanner();
    if (conflict) {
      return NextResponse.json(
        { ok: false, error: `"${conflict.title}" is already live. End its date range, deactivate it, or delete it before activating another banner.` },
        { status: 409 }
      );
    }
  }

  const actor = await getAdminActor(req);
  const { startDate, endDate, ...rest } = parsed.data;
  const banner = await prisma.promoBanner.create({
    data: {
      ...rest,
      startDate: startDate ? new Date(startDate) : null,
      endDate: endDate ? new Date(endDate) : null,
      createdByType: 'ADMIN',
      createdById: actor?.actorId ?? 'unknown',
      createdByName: actor?.actorName ?? 'Admin',
    },
  });

  return NextResponse.json({ ok: true, banner }, { status: 201 });
});
