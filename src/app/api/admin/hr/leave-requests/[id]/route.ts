import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { logActivity, getAdminActor } from '@/lib/server/auditLog';
import { notifyEmployee } from '@/lib/server/notify';

// APPROVED/REJECTED only — CANCELLED is employee-only (src/app/api/portal/leave-requests/[id]/route.ts).
// Admin can change their mind after an initial decision (APPROVED <-> REJECTED,
// any number of times) — only a request the EMPLOYEE has cancelled is locked
// from admin review, since that's the employee's own withdrawal.
const schema = z.object({
  status: z.enum(['APPROVED', 'REJECTED']),
  adminNote: z.string().trim().optional(),
});

export const PATCH = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Invalid data.' }, { status: 400 });
    }

    const existing = await prisma.leaveRequest.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ ok: false, error: 'Leave request not found.' }, { status: 404 });
    }
    if (existing.status === 'CANCELLED') {
      return NextResponse.json(
        { ok: false, error: 'This request was cancelled by the employee and can no longer be reviewed.' },
        { status: 409 }
      );
    }

    const leaveRequest = await prisma.leaveRequest.update({
      where: { id },
      data: {
        status: parsed.data.status,
        adminNote: parsed.data.adminNote || null,
        reviewedAt: new Date(),
      },
      include: { employee: { select: { name: true } } },
    });

    const actor = await getAdminActor(req);
    if (actor) {
      await logActivity({
        actorType: 'ADMIN',
        ...actor,
        action: parsed.data.status === 'APPROVED' ? 'leave.approved' : 'leave.rejected',
        targetType: 'LeaveRequest',
        targetId: id,
        detail: { name: leaveRequest.employee.name },
      });
    }
    // Re-saving the same decision isn't news. A genuine change (including a
    // later flip back) is: the key is tied to the state version it replaced,
    // so two concurrent identical requests collapse into one notification.
    if (existing.status !== parsed.data.status) {
      await notifyEmployee(leaveRequest.employeeId, {
        type: 'LEAVE_DECIDED',
        title: `Your leave request was ${parsed.data.status.toLowerCase()}`,
        body: parsed.data.adminNote || `Your ${leaveRequest.type.replace(/_/g, ' ').toLowerCase()} request has been ${parsed.data.status.toLowerCase()}.`,
        link: '/portal/leave',
        dedupeKey: `leave:${id}:${parsed.data.status}:${existing.updatedAt.getTime()}`,
      });
    }

    return NextResponse.json({ ok: true, request: leaveRequest });
  }
);
