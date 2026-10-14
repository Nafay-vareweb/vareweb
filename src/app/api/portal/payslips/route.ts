import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';

// Finalized sheets only — drafts stay internal to admin until finalized.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const sheets = await prisma.salarySheet.findMany({
    where: { employeeId: session.sub, status: 'FINALIZED' },
    orderBy: { periodStart: 'desc' },
  });

  return NextResponse.json({ ok: true, sheets });
});
