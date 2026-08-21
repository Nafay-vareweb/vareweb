import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { CLIENTS_ROLES } from '@/lib/roles';

// Read-only for employees — pages/sections are client-authored content, not
// something Development/Designing edit directly (see /api/admin/clients/[id]/pages
// for the editable admin equivalent).
export const GET = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const access = await requireEmployeeWithRole(req, CLIENTS_ROLES);
    if (!access.employee) {
      return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
    }

    const { id } = await params;
    const pages = await prisma.clientPage.findMany({
      where: { clientId: id },
      orderBy: { createdAt: 'asc' },
      include: {
        sections: { orderBy: { order: 'asc' }, include: { files: { orderBy: { createdAt: 'desc' } } } },
        files: { orderBy: { createdAt: 'desc' } },
      },
    });
    return NextResponse.json({ ok: true, pages });
  }
);
