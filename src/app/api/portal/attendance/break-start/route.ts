import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';

export const POST = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const openRecord = await prisma.attendanceRecord.findFirst({
    where: { employeeId: session.sub, checkOutAt: null },
    orderBy: { checkInAt: 'desc' },
  });
  if (!openRecord) {
    return NextResponse.json(
      { ok: false, error: 'Check in before starting a break.' },
      { status: 409 }
    );
  }

  const openBreak = await prisma.attendanceBreak.findFirst({
    where: { attendanceRecordId: openRecord.id, breakEndAt: null },
  });
  if (openBreak) {
    return NextResponse.json({ ok: false, error: "You're already on a break." }, { status: 409 });
  }

  const brk = await prisma.attendanceBreak.create({
    data: { attendanceRecordId: openRecord.id, breakStartAt: new Date() },
  });

  return NextResponse.json({ ok: true, break: brk }, { status: 201 });
});
