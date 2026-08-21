import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClient } from '@/lib/server/clientAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';

// Read-only for the client — updates are posted from the admin/employee side
// only (see /api/admin/clients/[id]/updates and /api/portal/clients/[id]/updates).
export const GET = withErrorHandling(async (req: NextRequest) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const updates = await prisma.clientUpdate.findMany({
    where: { clientId: client.id },
    orderBy: { createdAt: 'desc' },
    include: { replies: { orderBy: { createdAt: 'asc' } } },
  });
  return NextResponse.json({ ok: true, updates });
});
