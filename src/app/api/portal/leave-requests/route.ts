import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const requests = await prisma.leaveRequest.findMany({
    where: { employeeId: session.sub },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({ ok: true, requests });
});

const schema = z
  .object({
    type: z.enum(['SICK', 'CASUAL', 'ANNUAL', 'UNPAID', 'WORK_FROM_HOME']),
    startDate: z.string().trim().min(1),
    endDate: z.string().trim().min(1),
    reason: z.string().trim().min(1, 'Please provide a reason.'),
  })
  .refine((data) => new Date(data.endDate).getTime() >= new Date(data.startDate).getTime(), {
    message: 'End date must be on or after the start date.',
    path: ['endDate'],
  });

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

  const { type, startDate, endDate, reason } = parsed.data;

  const leaveRequest = await prisma.leaveRequest.create({
    data: {
      employeeId: session.sub,
      type,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      reason,
      status: 'PENDING',
    },
  });

  return NextResponse.json({ ok: true, request: leaveRequest }, { status: 201 });
});
