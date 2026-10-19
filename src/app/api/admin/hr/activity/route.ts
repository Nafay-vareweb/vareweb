import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';

const DEFAULT_PAGE_SIZE = 25;
const MAX_PAGE_SIZE = 100;

export const GET = withErrorHandling(async (req: NextRequest) => {
  const params = req.nextUrl.searchParams;
  const action = params.get('action');
  const pageSize = Math.min(Math.max(Number(params.get('pageSize')) || DEFAULT_PAGE_SIZE, 1), MAX_PAGE_SIZE);
  const where = action ? { action } : undefined;

  const total = await prisma.auditLog.count({ where });
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  // Clamp, so deleting the last rows of the final page lands on the new last page.
  const page = Math.min(Math.max(Math.floor(Number(params.get('page')) || 1), 1), pageCount);

  const entries = await prisma.auditLog.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    skip: (page - 1) * pageSize,
    take: pageSize,
    select: { id: true, actorType: true, actorName: true, action: true, targetType: true, detail: true, ip: true, createdAt: true },
  });

  return NextResponse.json({ ok: true, entries, total, page, pageSize, pageCount });
});

// Bulk "clear old activity" — respects the same ?action= filter as GET, so
// clearing while filtered to one action type only clears that type. Not
// itself logged: a self-referential "deleted the audit log" entry adds
// noise without real accountability value here (admin-only, intentional
// housekeeping, not a decision affecting an employee).
export const DELETE = withErrorHandling(async (req: NextRequest) => {
  const action = req.nextUrl.searchParams.get('action');
  const result = await prisma.auditLog.deleteMany({ where: action ? { action } : undefined });
  return NextResponse.json({ ok: true, deleted: result.count });
});
