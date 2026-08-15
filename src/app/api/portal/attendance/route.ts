import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireEmployeeSession } from '@/lib/auth/employee-session';
import { withErrorHandling } from '@/lib/server/apiHandler';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const session = await requireEmployeeSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const records = await prisma.attendanceRecord.findMany({
    where: { employeeId: session.sub },
    orderBy: { shiftDate: 'desc' },
    take: 90,
    include: { breaks: { orderBy: { breakStartAt: 'desc' } } },
  });

  return NextResponse.json({ ok: true, records });
});
