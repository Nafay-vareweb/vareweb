import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { CLIENTS_ROLES } from '@/lib/roles';
import { toCredentialResponse } from '@/lib/server/clientCredentials';

// Read-only — same access level Development/Designing employees already
// have to Pages/Project Details/Updates. They see the full list (including
// items not yet marked needed), same as Admin, since they're the ones who'll
// actually use these credentials to build the site.
export const GET = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const access = await requireEmployeeWithRole(req, CLIENTS_ROLES);
    if (!access.employee) {
      return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
    }

    const { id } = await params;
    const rows = await prisma.clientCredential.findMany({ where: { clientId: id }, orderBy: { createdAt: 'asc' } });
    return NextResponse.json({ ok: true, credentials: rows.map(toCredentialResponse) });
  }
);
