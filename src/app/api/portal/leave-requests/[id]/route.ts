import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';

const schema = z.object({ status: z.literal('CANCELLED') });

// Employees may only cancel their own request, and only while it's still
// pending — approve/reject is admin-only (src/app/api/admin/hr/leave-requests/[id]/route.ts).
export const PATCH = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const session = await requireActiveEmployeeSession(req);
    if (!session) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Invalid data.' }, { status: 400 });
    }

    const { id } = await params;
    const existing = await prisma.leaveRequest.findUnique({ where: { id } });
    if (!existing || existing.employeeId !== session.sub) {
      return NextResponse.json({ ok: false, error: 'Leave request not found.' }, { status: 404 });
    }
    if (existing.status !== 'PENDING') {
      return NextResponse.json(
        { ok: false, error: 'Only a pending request can be cancelled.' },
        { status: 409 }
      );
    }

    const leaveRequest = await prisma.leaveRequest.update({
      where: { id },
      data: { status: 'CANCELLED' },
    });

    return NextResponse.json({ ok: true, request: leaveRequest });
  }
);
