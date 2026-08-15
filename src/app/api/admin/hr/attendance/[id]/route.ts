import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';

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
      return NextResponse.json({ ok: true, record });
    } catch {
      return NextResponse.json({ ok: false, error: 'Attendance record not found.' }, { status: 404 });
    }
  }
);
