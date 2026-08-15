import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { LeadType } from '@/generated/prisma/enums';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { LEADS_ROLES } from '@/lib/roles';

function isLeadType(value: string | null): value is LeadType {
  return Boolean(value) && Object.values(LeadType).includes(value as LeadType);
}

export const GET = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, LEADS_ROLES);
  if (!access.employee) {
    return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
  }

  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  const status = searchParams.get('status');

  const leads = await prisma.lead.findMany({
    where: {
      ...(isLeadType(type) ? { type } : {}),
      ...(status ? { status } : {}),
    },
    orderBy: { createdAt: 'desc' },
    take: 200,
  });
  return NextResponse.json({ ok: true, leads });
});
