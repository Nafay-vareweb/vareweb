import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';

// Admin-visible feed of what clients and the dev/design team are doing
// across every client's portal — see src/lib/server/clientActivity.ts for
// what gets logged and why this is separate from AuditLog.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const clientId = req.nextUrl.searchParams.get('clientId');
  const activities = await prisma.clientActivity.findMany({
    where: clientId ? { clientId } : undefined,
    orderBy: { createdAt: 'desc' },
    take: 200,
    include: { client: { select: { id: true, name: true, companyName: true } } },
  });
  return NextResponse.json({ ok: true, activities });
});
