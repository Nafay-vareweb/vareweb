import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { CLIENTS_ROLES } from '@/lib/roles';

// No per-employee assignment — same "all visible to role-holders" precedent
// LEADS_ROLES already uses for /api/portal/leads.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, CLIENTS_ROLES);
  if (!access.employee) {
    return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
  }

  const clients = await prisma.client.findMany({
    where: { status: 'ACTIVE' },
    orderBy: { createdAt: 'desc' },
    omit: { passwordHash: true },
    include: { project: { select: { status: true } } },
  });
  return NextResponse.json({ ok: true, clients });
});
