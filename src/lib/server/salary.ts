import { prisma } from '@/lib/prisma';

export type DeductionLine = { date: string; reason: string; amount: number };

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function totalBreakMs(breaks: { breakStartAt: Date; breakEndAt: Date | null }[]): number {
  return breaks.reduce((sum, b) => {
    if (!b.breakEndAt) return sum;
    return sum + (b.breakEndAt.getTime() - b.breakStartAt.getTime());
  }, 0);
}

// Shared by salary generation (src/app/api/admin/hr/salary/route.ts) and
// nothing else yet, but kept out of the route file since it's the one piece
// of real computation in the payroll feature.
export async function computeEmployeePeriodEarnings(
  employeeId: string,
  hourlyRate: number,
  periodStart: Date,
  periodEnd: Date
): Promise<{ totalHours: number; grossAmount: number; deductionAmount: number; deductionBreakdown: DeductionLine[] }> {
  const records = await prisma.attendanceRecord.findMany({
    where: {
      employeeId,
      checkOutAt: { not: null },
      shiftDate: { gte: periodStart, lte: periodEnd },
    },
    include: { breaks: true },
  });

  let totalMs = 0;
  const deductionBreakdown: DeductionLine[] = [];
  let deductionAmount = 0;

  for (const r of records) {
    if (r.checkOutAt) {
      totalMs += r.checkOutAt.getTime() - r.checkInAt.getTime() - totalBreakMs(r.breaks);
    }
    const amount = Number(r.deductionAmount);
    if (amount > 0) {
      deductionAmount += amount;
      deductionBreakdown.push({
        date: r.shiftDate.toISOString().slice(0, 10),
        reason: r.deductionNote || 'Attendance correction',
        amount,
      });
    }
  }

  const totalHours = round2(Math.max(0, totalMs) / 3_600_000);
  const grossAmount = round2(totalHours * hourlyRate);

  return { totalHours, grossAmount, deductionAmount: round2(deductionAmount), deductionBreakdown };
}
