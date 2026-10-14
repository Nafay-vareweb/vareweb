import { prisma } from '@/lib/prisma';

interface NotifyInput {
  type: 'LEAVE_DECIDED' | 'ATTENDANCE_CORRECTED' | 'ANNOUNCEMENT';
  title: string;
  body: string;
  link?: string;
  // Per-recipient idempotency key — a second call with the same key for the
  // same employee is silently dropped by the (employeeId, dedupeKey) index.
  dedupeKey?: string;
}

export async function notifyEmployee(employeeId: string, input: NotifyInput) {
  await prisma.notification.createMany({
    data: [{ employeeId, ...input }],
    skipDuplicates: true,
  });
}

// Fan-out to every active employee for one announcement. Each row is linked
// to the announcement (FK, onDelete: Cascade), so deleting the announcement
// removes it from every bell — the orphaned-notification bug this replaced.
// dedupeKey + skipDuplicates make a retried/double-submitted fan-out a no-op.
export async function notifyAllEmployeesOfAnnouncement(announcement: { id: string; title: string; body: string }) {
  const employees = await prisma.employee.findMany({
    where: { status: { not: 'TERMINATED' } },
    select: { id: true },
  });
  if (employees.length === 0) return;
  await prisma.notification.createMany({
    data: employees.map((e) => ({
      employeeId: e.id,
      type: 'ANNOUNCEMENT',
      title: announcement.title,
      body: announcement.body,
      link: '/portal/announcements',
      announcementId: announcement.id,
      dedupeKey: `announcement:${announcement.id}`,
    })),
    skipDuplicates: true,
  });
}
