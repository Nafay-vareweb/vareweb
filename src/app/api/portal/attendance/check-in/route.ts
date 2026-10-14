import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { computeShiftDate, computeAttendanceStatus, DEFAULT_SHIFT_START_HOUR_PKT } from '@/lib/attendance';

export const POST = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const openRecord = await prisma.attendanceRecord.findFirst({
    where: { employeeId: session.sub, checkOutAt: null },
  });
  if (openRecord) {
    return NextResponse.json(
      { ok: false, error: "You're already checked in — check out first." },
      { status: 409 }
    );
  }

  const employee = await prisma.employee.findUnique({
    where: { id: session.sub },
    select: { shiftStartHour: true },
  });
  const shiftStartHour = employee?.shiftStartHour ?? DEFAULT_SHIFT_START_HOUR_PKT;

  const now = new Date();
  const shiftDate = computeShiftDate(now, shiftStartHour);

  // Multiple sessions per shift date are allowed (night-shift staff may
  // genuinely leave and return). Only the FIRST session of a shift date is
  // checked for lateness — a later same-day session is always PRESENT,
  // since returning from an errand isn't "arriving late."
  const earlierSessionToday = await prisma.attendanceRecord.findFirst({
    where: { employeeId: session.sub, shiftDate },
  });
  const status = earlierSessionToday ? 'PRESENT' : computeAttendanceStatus(now, shiftDate, shiftStartHour);

  const record = await prisma.attendanceRecord.create({
    data: { employeeId: session.sub, shiftDate, shiftStartHour, checkInAt: now, status },
  });

  return NextResponse.json({ ok: true, record }, { status: 201 });
});
