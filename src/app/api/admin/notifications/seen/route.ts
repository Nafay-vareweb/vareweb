import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { getAdminSession } from '@/lib/server/adminSession';

// "Mark all as read" for the admin notification center: moves this admin's
// watermark to now. Server-side so it holds across sessions and browsers.
export const POST = withErrorHandling(async (req: NextRequest) => {
  const session = await getAdminSession(req);
  if (!session) return noStoreJson({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const seenAt = new Date();
  await prisma.adminUser.update({ where: { id: session.sub }, data: { notificationsSeenAt: seenAt } });
  return noStoreJson({ ok: true, seenAt: seenAt.toISOString() });
});
