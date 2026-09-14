import { prisma } from '@/lib/prisma';

// Shared by all four promo-banner write routes (portal + admin, POST + PATCH):
// only one banner may be "live" (active AND within its date window, if set)
// at any moment — this mirrors the exact eligibility query /api/promo-banner
// itself uses to pick the public banner. A second banner can be created and
// even marked Active in advance (e.g. scheduled for next month) without
// conflict; the block only fires when saving would make THIS banner live
// right now, at the same time as some other banner that already is.
export function liveNowWhere(excludeId?: string) {
  const now = new Date();
  return {
    isActive: true,
    ...(excludeId ? { id: { not: excludeId } } : {}),
    AND: [
      { OR: [{ startDate: null }, { startDate: { lte: now } }] },
      { OR: [{ endDate: null }, { endDate: { gte: now } }] },
    ],
  };
}

export async function findConflictingLiveBanner(excludeId?: string) {
  return prisma.promoBanner.findFirst({
    where: liveNowWhere(excludeId),
    select: { id: true, title: true },
  });
}

// Would the given field values (a partial PATCH input, or a full POST input)
// make a banner live right this moment? `current` supplies the values a
// PATCH didn't touch, so a bare `{ isActive: true }` PATCH correctly reads
// the banner's already-set dates rather than treating them as absent.
export function wouldBeLiveNow(
  input: { isActive?: boolean; startDate?: string | null; endDate?: string | null },
  current?: { isActive: boolean; startDate: Date | null; endDate: Date | null }
): boolean {
  const isActive = input.isActive ?? current?.isActive ?? false;
  if (!isActive) return false;

  const now = new Date();
  const startDate =
    input.startDate !== undefined ? (input.startDate ? new Date(input.startDate) : null) : (current?.startDate ?? null);
  const endDate =
    input.endDate !== undefined ? (input.endDate ? new Date(input.endDate) : null) : (current?.endDate ?? null);

  if (startDate && startDate > now) return false;
  if (endDate && endDate < now) return false;
  return true;
}
