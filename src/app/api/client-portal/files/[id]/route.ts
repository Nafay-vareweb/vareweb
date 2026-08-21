import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClient } from '@/lib/server/clientAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';

// A client may only delete files they uploaded themselves — deliverables
// uploaded back by Admin/Employee are theirs to manage (see
// /api/admin/clients/[id]/files/[fileId]).
export const DELETE = withErrorHandling(async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const { id } = await params;
  const file = await prisma.clientFile.findUnique({ where: { id } });
  if (!file || file.clientId !== client.id || file.uploadedByType !== 'CLIENT') {
    return NextResponse.json({ ok: false, error: 'File not found.' }, { status: 404 });
  }

  await prisma.clientFile.delete({ where: { id } });
  return NextResponse.json({ ok: true });
});
