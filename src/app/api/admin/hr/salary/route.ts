import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { computeEmployeePeriodEarnings } from '@/lib/server/salary';
import { logActivity, getAdminActor } from '@/lib/server/auditLog';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const params = req.nextUrl.searchParams;
  const periodStart = params.get('periodStart');
  const periodEnd = params.get('periodEnd');
  const employeeId = params.get('employeeId');

  const sheets = await prisma.salarySheet.findMany({
    where: {
      ...(periodStart && periodEnd ? { periodStart: new Date(periodStart), periodEnd: new Date(periodEnd) } : {}),
      ...(employeeId ? { employeeId } : {}),
    },
    include: { employee: { select: { id: true, employeeCode: true, name: true } } },
    orderBy: { generatedAt: 'desc' },
  });

  return NextResponse.json({ ok: true, sheets });
});

const schema = z
  .object({
    periodStart: z.string().trim().min(1),
    periodEnd: z.string().trim().min(1),
    // When set, generate only for this one employee instead of every
    // qualifying active employee — lets admin pick a specific person rather
    // than always running payroll for everyone at once.
    employeeId: z.string().trim().optional(),
  })
  .refine((d) => new Date(d.periodEnd).getTime() >= new Date(d.periodStart).getTime(), {
    message: 'Period end must be on or after period start.',
    path: ['periodEnd'],
  });

// Generates a DRAFT SalarySheet for every active employee with an hourly
// rate set (or just one, if employeeId is given), for the given period —
// skipping anyone who already has a sheet for that exact period (regenerate
// by deleting the existing DRAFT first).
export const POST = withErrorHandling(async (req: NextRequest) => {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
      { status: 400 }
    );
  }

  const periodStart = new Date(parsed.data.periodStart);
  const periodEnd = new Date(parsed.data.periodEnd);

  const employees = await prisma.employee.findMany({
    where: {
      status: { not: 'TERMINATED' },
      // Eligible if they have a rate matching their configured pay mode —
      // an HOURLY employee needs hourlyRate set, a FIXED employee needs
      // fixedSalary set.
      OR: [
        { salaryType: 'HOURLY', hourlyRate: { not: null } },
        { salaryType: 'FIXED', fixedSalary: { not: null } },
      ],
      ...(parsed.data.employeeId ? { id: parsed.data.employeeId } : {}),
    },
  });

  const existing = await prisma.salarySheet.findMany({
    where: { periodStart, periodEnd },
    select: { employeeId: true },
  });
  const alreadyGenerated = new Set(existing.map((s) => s.employeeId));

  const created: Awaited<ReturnType<typeof prisma.salarySheet.create>>[] = [];
  let skipped = 0;
  for (const emp of employees) {
    if (alreadyGenerated.has(emp.id)) {
      skipped++;
      continue;
    }
    const hourlyRate = emp.hourlyRate !== null ? Number(emp.hourlyRate) : null;
    const fixedSalary = emp.fixedSalary !== null ? Number(emp.fixedSalary) : null;
    const { totalHours, grossAmount, deductionAmount, deductionBreakdown } = await computeEmployeePeriodEarnings(
      emp.id,
      { salaryType: emp.salaryType, hourlyRate, fixedSalary },
      periodStart,
      periodEnd
    );

    const sheet = await prisma.salarySheet.create({
      data: {
        employeeId: emp.id,
        periodStart,
        periodEnd,
        salaryType: emp.salaryType,
        hourlyRate,
        fixedSalary,
        totalHours,
        grossAmount,
        deductionAmount,
        deductionBreakdown,
        netAmount: Math.max(0, grossAmount - deductionAmount),
        status: 'DRAFT',
      },
    });
    created.push(sheet);
  }

  if (created.length > 0) {
    const actor = await getAdminActor(req);
    if (actor) {
      await logActivity({
        actorType: 'ADMIN',
        ...actor,
        action: 'payroll.generated',
        detail: { count: created.length, periodStart: parsed.data.periodStart, periodEnd: parsed.data.periodEnd },
      });
    }
  }

  return NextResponse.json({ ok: true, created: created.length, skipped, sheets: created }, { status: 201 });
});
