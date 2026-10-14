import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { isCheckoutEarly } from '@/lib/attendance';

export const POST = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  // Never recompute "today" here — checkout naturally happens after
  // midnight, on the next calendar date. Just close whichever record is
  // still open for this employee.
  const openRecord = await prisma.attendanceRecord.findFirst({
    where: { employeeId: session.sub, checkOutAt: null },
    orderBy: { checkInAt: 'desc' },
  });
  if (!openRecord) {
    return NextResponse.json(
      { ok: false, error: "You don't have an open check-in to close." },
      { status: 409 }
    );
  }

  const openBreak = await prisma.attendanceBreak.findFirst({
    where: { attendanceRecordId: openRecord.id, breakEndAt: null },
  });
  if (openBreak) {
    return NextResponse.json(
      { ok: false, error: 'End your break before checking out.' },
      { status: 409 }
    );
  }

  const now = new Date();
  // Uses the shiftStartHour snapshotted on this record at check-in time, not
  // the employee's current setting — if admin changed their shift time
  // mid-session, this session's early-leave check stays consistent with
  // what was true when they clocked in.
  const record = await prisma.attendanceRecord.update({
    where: { id: openRecord.id },
    data: { checkOutAt: now, isEarlyLeave: isCheckoutEarly(now, openRecord.shiftDate, openRecord.shiftStartHour) },
  });

  return NextResponse.json({ ok: true, record });
});
