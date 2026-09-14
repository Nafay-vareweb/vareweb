import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';

// Public, unauthenticated — the site-wide banner the marketing pages render.
// Only the single highest-priority currently-eligible banner is ever
// returned (not a stacked/rotating set); see prisma/schema.prisma's
// PromoBanner comment for why.
export const GET = withErrorHandling(async () => {
  const now = new Date();

  const banner = await prisma.promoBanner.findFirst({
    where: {
      isActive: true,
      AND: [
        { OR: [{ startDate: null }, { startDate: { lte: now } }] },
        { OR: [{ endDate: null }, { endDate: { gte: now } }] },
      ],
    },
    orderBy: [{ priority: 'desc' }, { createdAt: 'desc' }],
    select: {
      id: true,
      theme: true,
      title: true,
      message: true,
      emoji: true,
      colorFrom: true,
      colorTo: true,
      ctaText: true,
      ctaLink: true,
    },
  });

  return NextResponse.json({ ok: true, banner });
});
