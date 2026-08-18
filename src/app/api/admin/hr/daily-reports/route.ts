import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';

// GET only — this is the employee's own record; admin gets visibility, not
// edit/delete rights over what an employee wrote about their own work.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const params = req.nextUrl.searchParams;
  const employeeId = params.get('employeeId');
  const from = params.get('from');
  const to = params.get('to');

  const now = new Date();
  const defaultFrom = new Date(now.getFullYear(), now.getMonth(), 1);
  const defaultTo = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const reports = await prisma.dailyReport.findMany({
    where: {
      ...(employeeId ? { employeeId } : {}),
      reportDate: {
        gte: from ? new Date(from) : defaultFrom,
        lte: to ? new Date(to) : defaultTo,
      },
    },
    include: { employee: { select: { id: true, employeeCode: true, name: true } } },
    orderBy: { reportDate: 'desc' },
  });

  return NextResponse.json({ ok: true, reports });
});
