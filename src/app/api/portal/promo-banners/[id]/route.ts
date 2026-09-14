import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { PromoBannerTheme } from '@/generated/prisma/enums';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { PROMO_BANNER_ROLES } from '@/lib/roles';
import { findConflictingLiveBanner, wouldBeLiveNow } from '@/lib/server/promoBannerConflict';

const schema = z.object({
  theme: z.nativeEnum(PromoBannerTheme).optional(),
  title: z.string().trim().min(1).optional(),
  message: z.string().trim().min(1).optional(),
  emoji: z.string().trim().min(1).optional(),
  colorFrom: z.string().trim().min(1).optional(),
  colorTo: z.string().trim().min(1).optional(),
  ctaText: z.string().trim().optional().nullable(),
  ctaLink: z.string().trim().optional().nullable(),
  isActive: z.boolean().optional(),
  startDate: z.string().datetime().optional().nullable(),
  endDate: z.string().datetime().optional().nullable(),
  priority: z.number().int().optional(),
});

export const PATCH = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const access = await requireEmployeeWithRole(req, PROMO_BANNER_ROLES);
    if (!access.employee) {
      return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
    }

    const { id } = await params;
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Invalid data.' }, { status: 400 });
    }

    const current = await prisma.promoBanner.findUnique({
      where: { id },
      select: { isActive: true, startDate: true, endDate: true },
    });
    if (!current) {
      return NextResponse.json({ ok: false, error: 'Banner not found.' }, { status: 404 });
    }

    if (wouldBeLiveNow(parsed.data, current)) {
      const conflict = await findConflictingLiveBanner(id);
      if (conflict) {
        return NextResponse.json(
          { ok: false, error: `"${conflict.title}" is already live. End its date range, deactivate it, or delete it before activating another banner.` },
          { status: 409 }
        );
      }
    }

    const { startDate, endDate, ...rest } = parsed.data;
    try {
      const banner = await prisma.promoBanner.update({
        where: { id },
        data: {
          ...rest,
          ...(startDate !== undefined ? { startDate: startDate ? new Date(startDate) : null } : {}),
          ...(endDate !== undefined ? { endDate: endDate ? new Date(endDate) : null } : {}),
        },
      });
      return NextResponse.json({ ok: true, banner });
    } catch {
      return NextResponse.json({ ok: false, error: 'Banner not found.' }, { status: 404 });
    }
  }
);

export const DELETE = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const access = await requireEmployeeWithRole(req, PROMO_BANNER_ROLES);
    if (!access.employee) {
      return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
    }

    const { id } = await params;
    try {
      await prisma.promoBanner.delete({ where: { id } });
      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json({ ok: false, error: 'Banner not found.' }, { status: 404 });
    }
  }
);
