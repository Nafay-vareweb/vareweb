import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireEmployeeSession } from '@/lib/auth/employee-session';
import { withErrorHandling } from '@/lib/server/apiHandler';

// No role gate — team presence isn't sensitive/role-scoped, unlike
// Leads/Blogs. Any authenticated employee can see who else is checked in.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const session = await requireEmployeeSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const openRecords = await prisma.attendanceRecord.findMany({
    where: { checkOutAt: null },
    include: { employee: { select: { id: true, name: true, profileImage: true, department: true, designation: true } } },
    orderBy: { checkInAt: 'asc' },
  });

  const online = openRecords.map((r) => ({
    employeeId: r.employee.id,
    name: r.employee.name,
    profileImage: r.employee.profileImage,
    department: r.employee.department,
    designation: r.employee.designation,
    checkInAt: r.checkInAt,
  }));

  return NextResponse.json({ ok: true, online });
});
