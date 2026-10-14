import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';

// No role gate — team presence isn't sensitive/role-scoped, unlike
// Leads/Blogs. Any authenticated employee can see who else is checked in
// and whether they're on a break right now.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) {
    return noStoreJson({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const openRecords = await prisma.attendanceRecord.findMany({
    where: { checkOutAt: null, employee: { status: { not: 'TERMINATED' } } },
    select: {
      checkInAt: true,
      employee: { select: { id: true, name: true, profileImage: true, department: true, designation: true } },
      breaks: { where: { breakEndAt: null }, orderBy: { breakStartAt: 'desc' }, take: 1, select: { breakStartAt: true } },
    },
    orderBy: { checkInAt: 'asc' },
  });

  // One row per person, even if a split session left two records open.
  const byEmployee = new Map<string, (typeof openRecords)[number]>();
  for (const r of openRecords) byEmployee.set(r.employee.id, r);

  const online = [...byEmployee.values()].map((r) => ({
    employeeId: r.employee.id,
    name: r.employee.name,
    profileImage: r.employee.profileImage,
    department: r.employee.department,
    designation: r.employee.designation,
    checkInAt: r.checkInAt,
    onBreakSince: r.breaks[0]?.breakStartAt ?? null,
  }));

  return noStoreJson({ ok: true, online });
});
