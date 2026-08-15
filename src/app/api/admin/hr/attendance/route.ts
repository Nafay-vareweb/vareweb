import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';

// GET only — writes (create/checkout) stay employee-only; admin corrections
// (resume an accidental checkout, attach a deduction) go through
// /api/admin/hr/attendance/[id] instead of this collection route.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const params = req.nextUrl.searchParams;
  const employeeId = params.get('employeeId');
  const from = params.get('from');
  const to = params.get('to');

  const now = new Date();
  const defaultFrom = new Date(now.getFullYear(), now.getMonth(), 1);
  const defaultTo = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const records = await prisma.attendanceRecord.findMany({
    where: {
      ...(employeeId ? { employeeId } : {}),
      shiftDate: {
        gte: from ? new Date(from) : defaultFrom,
        lte: to ? new Date(to) : defaultTo,
      },
    },
    include: {
      employee: { select: { id: true, employeeCode: true, name: true } },
      breaks: { orderBy: { breakStartAt: 'desc' } },
    },
    orderBy: { shiftDate: 'desc' },
  });

  return NextResponse.json({ ok: true, records });
});
