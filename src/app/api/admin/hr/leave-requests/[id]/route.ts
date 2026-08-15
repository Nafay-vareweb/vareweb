import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';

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
    });

    return NextResponse.json({ ok: true, request: leaveRequest });
  }
);
