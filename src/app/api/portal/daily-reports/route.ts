import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { computeShiftDate, DEFAULT_SHIFT_START_HOUR_PKT } from '@/lib/attendance';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const reports = await prisma.dailyReport.findMany({
    where: { employeeId: session.sub },
    orderBy: { reportDate: 'desc' },
    take: 30,
  });

  return NextResponse.json({ ok: true, reports });
});

const schema = z.object({
  tasksCompleted: z.string().trim().min(1, 'Please describe what you worked on.'),
  clientNotes: z.string().trim().optional(),
});

// Upsert, not create — one report per shift date. reportDate is computed
// the same way attendance anchors shiftDate, using this employee's own
// shiftStartHour, so a report submitted at 2am still belongs to the shift
// that started the evening before.
export const POST = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
      { status: 400 }
    );
  }

  const employee = await prisma.employee.findUnique({
    where: { id: session.sub },
    select: { shiftStartHour: true },
  });
  const shiftStartHour = employee?.shiftStartHour ?? DEFAULT_SHIFT_START_HOUR_PKT;
  const reportDate = computeShiftDate(new Date(), shiftStartHour);

  const report = await prisma.dailyReport.upsert({
    where: { employeeId_reportDate: { employeeId: session.sub, reportDate } },
    create: {
      employeeId: session.sub,
      reportDate,
      tasksCompleted: parsed.data.tasksCompleted,
      clientNotes: parsed.data.clientNotes || null,
    },
    update: {
      tasksCompleted: parsed.data.tasksCompleted,
      clientNotes: parsed.data.clientNotes || null,
    },
  });

  return NextResponse.json({ ok: true, report });
});
