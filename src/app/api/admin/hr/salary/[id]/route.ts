import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import type { DeductionLine } from '@/lib/server/salary';
import { logActivity, getAdminActor } from '@/lib/server/auditLog';

export const GET = withErrorHandling(
  async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const sheet = await prisma.salarySheet.findUnique({
      where: { id },
      include: { employee: { select: { id: true, employeeCode: true, name: true } } },
    });
    if (!sheet) {
      return NextResponse.json({ ok: false, error: 'Salary sheet not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, sheet });
  }
);

const schema = z.object({
  netAmount: z.number().min(0).optional(),
  addDeduction: z.object({ reason: z.string().trim().min(1), amount: z.number().positive() }).optional(),
  status: z.literal('FINALIZED').optional(),
});

// All edits (net amount override, appending a manual deduction line,
// finalizing) go through this one PATCH — a sheet is fully locked the
// moment it's FINALIZED, no exceptions in v1.
export const PATCH = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Invalid data.' }, { status: 400 });
    }

    const existing = await prisma.salarySheet.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ ok: false, error: 'Salary sheet not found.' }, { status: 404 });
    }
    if (existing.status === 'FINALIZED') {
      return NextResponse.json(
        { ok: false, error: 'This sheet has already been finalized and can no longer be edited.' },
        { status: 409 }
      );
    }

    const data = parsed.data;
    let deductionAmount = Number(existing.deductionAmount);
    let deductionBreakdown = existing.deductionBreakdown as DeductionLine[];
    let netAmount = Number(existing.netAmount);

    if (data.addDeduction) {
      deductionAmount += data.addDeduction.amount;
      deductionBreakdown = [
        ...deductionBreakdown,
        { date: new Date().toISOString().slice(0, 10), reason: data.addDeduction.reason, amount: data.addDeduction.amount },
      ];
      netAmount = Math.max(0, Number(existing.grossAmount) - deductionAmount);
    }
    if (data.netAmount !== undefined) {
      netAmount = data.netAmount;
    }

    const sheet = await prisma.salarySheet.update({
      where: { id },
      data: {
        ...(data.addDeduction ? { deductionAmount, deductionBreakdown } : {}),
        ...(data.netAmount !== undefined || data.addDeduction ? { netAmount } : {}),
        ...(data.status === 'FINALIZED' ? { status: 'FINALIZED', finalizedAt: new Date() } : {}),
      },
    });

    const actor = await getAdminActor(req);
    if (actor) {
      await logActivity({
        actorType: 'ADMIN',
        ...actor,
        action: data.status === 'FINALIZED' ? 'payroll.finalized' : 'payroll.edited',
        targetType: 'SalarySheet',
        targetId: id,
        detail: { netAmount },
      });
    }

    return NextResponse.json({ ok: true, sheet });
  }
);

export const DELETE = withErrorHandling(
  async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const existing = await prisma.salarySheet.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ ok: false, error: 'Salary sheet not found.' }, { status: 404 });
    }
    if (existing.status === 'FINALIZED') {
      return NextResponse.json(
        { ok: false, error: 'Finalized sheets cannot be deleted.' },
        { status: 409 }
      );
    }
    await prisma.salarySheet.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  }
);
