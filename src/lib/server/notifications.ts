import { prisma } from '@/lib/prisma';
import type { Prisma } from '@/generated/prisma/client';
import { isUniqueViolation } from '@/lib/server/prismaErrors';

export const NOTIFICATION_PAGE_SIZE = 30;

const NOTIFICATION_SELECT = {
  id: true,
  type: true,
  title: true,
  body: true,
  link: true,
  isRead: true,
  createdAt: true,
} as const;

// Every employee-facing read goes through here, so "deleted" can never leak
// back in through one query that forgot the filter.
export function visibleNotificationsWhere(employeeId: string): Prisma.NotificationWhereInput {
  return { employeeId, deletedAt: null };
}

export async function listEmployeeNotifications(employeeId: string) {
  const where = visibleNotificationsWhere(employeeId);
  const [notifications, unreadCount, total] = await Promise.all([
    prisma.notification.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: NOTIFICATION_PAGE_SIZE,
      select: NOTIFICATION_SELECT,
    }),
    prisma.notification.count({ where: { ...where, isRead: false } }),
    prisma.notification.count({ where }),
  ]);
  return { notifications, unreadCount, total };
}

/**
 * One-time repair for announcement notifications created before they were
 * linked to their Announcement (announcementId was introduced to fix the
 * "deleted announcement still in the bell" bug).
 *
 * The fan-out always ran in the same request right after the announcement
 * was created, so a legacy row is matched to the announcement created just
 * before it (title match preferred). A row with no surviving announcement
 * is an orphan of a deleted one and is removed. Idempotent: linked rows
 * are never revisited.
 */
export async function reconcileLegacyAnnouncementNotifications(employeeId?: string) {
  const legacy = await prisma.notification.findMany({
    where: { type: 'ANNOUNCEMENT', announcementId: null, ...(employeeId ? { employeeId } : {}) },
    select: { id: true, employeeId: true, title: true, createdAt: true },
    orderBy: { createdAt: 'asc' },
    take: 500,
  });
  if (legacy.length === 0) return { linked: 0, removed: 0 };

  const earliest = legacy[0].createdAt.getTime();
  const latest = legacy[legacy.length - 1].createdAt.getTime();
  const announcements = await prisma.announcement.findMany({
    where: {
      createdAt: { gte: new Date(earliest - 10 * 60_000), lte: new Date(latest + 10 * 60_000) },
    },
    select: { id: true, title: true, createdAt: true },
  });

  let linked = 0;
  let removed = 0;

  for (const n of legacy) {
    const t = n.createdAt.getTime();
    const candidates = announcements.filter((a) => {
      const at = a.createdAt.getTime();
      return t >= at - 5_000 && t <= at + 120_000;
    });
    const match =
      candidates.find((a) => a.title === n.title) ??
      candidates.sort((a, b) => Math.abs(a.createdAt.getTime() - t) - Math.abs(b.createdAt.getTime() - t))[0];

    if (!match) {
      await prisma.notification.deleteMany({ where: { id: n.id } });
      removed++;
      continue;
    }

    try {
      await prisma.notification.update({
        where: { id: n.id },
        data: { announcementId: match.id, dedupeKey: `announcement:${match.id}` },
      });
      linked++;
    } catch (err) {
      // Same employee already holds a notification for this announcement —
      // this row is a duplicate from a double fan-out.
      if (isUniqueViolation(err)) {
        await prisma.notification.deleteMany({ where: { id: n.id } });
        removed++;
      } else {
        throw err;
      }
    }
  }

  if (linked || removed) {
    console.info(`[notifications] reconciled legacy announcement notifications: linked=${linked} removed=${removed}`);
  }
  return { linked, removed };
}

// Per-process memo so the legacy check costs one query per employee per
// server lifetime rather than one per poll.
const reconciledEmployees = new Set<string>();

export async function ensureLegacyNotificationsReconciled(employeeId: string) {
  if (reconciledEmployees.has(employeeId)) return;
  const pending = await prisma.notification.count({
    where: { employeeId, type: 'ANNOUNCEMENT', announcementId: null },
  });
  if (pending > 0) await reconcileLegacyAnnouncementNotifications(employeeId);
  reconciledEmployees.add(employeeId);
}

// Soft-deleted notifications are only kept long enough to support "Undo".
export async function purgeDeletedNotifications(olderThanDays = 30) {
  const cutoff = new Date(Date.now() - olderThanDays * 24 * 60 * 60 * 1000);
  const { count } = await prisma.notification.deleteMany({ where: { deletedAt: { lt: cutoff } } });
  return count;
}
