import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';

export const POST = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) {
    return noStoreJson({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { count } = await prisma.notification.updateMany({
    where: { employeeId: session.sub, isRead: false, deletedAt: null },
    data: { isRead: true, readAt: new Date() },
  });

  return noStoreJson({ ok: true, updated: count });
});
