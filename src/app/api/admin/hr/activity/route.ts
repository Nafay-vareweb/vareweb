import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const action = req.nextUrl.searchParams.get('action');
  const takeParam = req.nextUrl.searchParams.get('take');
  const take = takeParam ? Math.min(Number(takeParam) || 100, 200) : 100;

  const entries = await prisma.auditLog.findMany({
    where: action ? { action } : undefined,
    orderBy: { createdAt: 'desc' },
    take,
  });

  return NextResponse.json({ ok: true, entries });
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
