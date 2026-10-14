import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import {
  ensureLegacyNotificationsReconciled,
  listEmployeeNotifications,
  visibleNotificationsWhere,
} from '@/lib/server/notifications';

// The calling employee's own notifications only — every query is scoped to
// session.sub, and deleted ones are excluded server-side so they can never
// come back on refresh, re-login, or from another device.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) {
    return noStoreJson({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  await ensureLegacyNotificationsReconciled(session.sub);
  const { notifications, unreadCount, total } = await listEmployeeNotifications(session.sub);

  return noStoreJson({ ok: true, notifications, unreadCount, total });
});

// "Clear all" — soft-deletes every visible notification and returns their
// ids so the client can offer a one-click undo.
export const DELETE = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) {
    return noStoreJson({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const where = visibleNotificationsWhere(session.sub);
  const rows = await prisma.notification.findMany({ where, select: { id: true } });
  const ids = rows.map((r) => r.id);
  if (ids.length > 0) {
    await prisma.notification.updateMany({
      where: { id: { in: ids }, employeeId: session.sub, deletedAt: null },
      data: { deletedAt: new Date() },
    });
  }

  return noStoreJson({ ok: true, ids });
});
