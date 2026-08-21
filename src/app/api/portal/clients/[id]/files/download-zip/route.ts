import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { CLIENTS_ROLES } from '@/lib/roles';
import { streamFilesAsZip, getClientFilesForZip } from '@/lib/server/clientFilesZip';
import { withErrorHandling } from '@/lib/server/apiHandler';

export const GET = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const access = await requireEmployeeWithRole(req, CLIENTS_ROLES);
    if (!access.employee) {
      return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
    }

    const { id } = await params;
    const client = await prisma.client.findUnique({ where: { id }, select: { name: true } });
    if (!client) {
      return NextResponse.json({ ok: false, error: 'Client not found.' }, { status: 404 });
    }

    const files = await getClientFilesForZip(id);
    if (files.length === 0) {
      return NextResponse.json({ ok: false, error: 'No files to download yet.' }, { status: 404 });
    }

    const safeName = client.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
    return new Response(streamFilesAsZip(files), {
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${safeName}-files.zip"`,
      },
    });
  }
);
