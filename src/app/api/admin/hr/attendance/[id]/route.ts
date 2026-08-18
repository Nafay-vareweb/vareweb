import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { logActivity, getAdminActor } from '@/lib/server/auditLog';
import { notifyEmployee } from '@/lib/server/notify';

export const GET = withErrorHandling(
  async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const record = await prisma.attendanceRecord.findUnique({
      where: { id },
      include: { breaks: { orderBy: { breakStartAt: 'desc' } }, employee: { select: { id: true, employeeCode: true, name: true } } },
    });
    if (!record) {
      return NextResponse.json({ ok: false, error: 'Attendance record not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, record });
  }
);

// Admin correction endpoint: (a) "resume" a record an employee accidentally
// checked out of, by clearing checkOutAt/isEarlyLeave, and/or (b) attach a
// money deduction + reason — independently of resuming, e.g. for unrelated
// disciplinary reasons. Both can be sent in the same request.
const schema = z.object({
  resume: z.boolean().optional(),
  deductionAmount: z.number().min(0).optional(),
  deductionNote: z.string().trim().optional(),
});

export const PATCH = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Invalid data.' }, { status: 400 });
    }

    const data = parsed.data;
    try {
      const record = await prisma.attendanceRecord.update({
        where: { id },
        data: {
          ...(data.resume ? { checkOutAt: null, isEarlyLeave: false } : {}),
          ...(data.deductionAmount !== undefined ? { deductionAmount: data.deductionAmount } : {}),
          ...(data.deductionNote !== undefined ? { deductionNote: data.deductionNote || null } : {}),
        },
        include: { breaks: { orderBy: { breakStartAt: 'desc' } } },
      });

      const actor = await getAdminActor(req);
      if (actor) {
        if (data.resume) {
          await logActivity({ actorType: 'ADMIN', ...actor, action: 'attendance.resumed', targetType: 'AttendanceRecord', targetId: id });
        }
        if (data.deductionAmount) {
          await logActivity({
            actorType: 'ADMIN',
            ...actor,
            action: 'attendance.deduction_applied',
            targetType: 'AttendanceRecord',
            targetId: id,
            detail: { amount: data.deductionAmount, note: data.deductionNote },
          });
        }
      }
      if (data.resume || data.deductionAmount) {
        await notifyEmployee(record.employeeId, {
          type: 'ATTENDANCE_CORRECTED',
          title: data.resume ? 'Your check-in was reopened' : 'An attendance deduction was applied',
          body:
            data.deductionNote ||
            (data.resume
              ? 'An admin reopened one of your shifts — check out again once you\'re actually done.'
              : `A deduction of Rs ${data.deductionAmount} was applied to one of your shifts.`),
          link: '/portal/attendance',
        });
      }

      return NextResponse.json({ ok: true, record });
    } catch {
      return NextResponse.json({ ok: false, error: 'Attendance record not found.' }, { status: 404 });
    }
  }
);
