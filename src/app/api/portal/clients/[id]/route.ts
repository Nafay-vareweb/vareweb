import { NextRequest, NextResponse } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { CLIENTS_ROLES } from '@/lib/roles';
import { getClientWithDetails } from '@/lib/server/clientRecords';

export const GET = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const access = await requireEmployeeWithRole(req, CLIENTS_ROLES);
    if (!access.employee) {
      return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
    }

    const { id } = await params;
    const client = await getClientWithDetails(id);
    if (!client) {
      return NextResponse.json({ ok: false, error: 'Client not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, client });
  }
);
