import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { getAdminSession } from '@/lib/server/adminSession';
import { LEAD_TYPE_META, TERMINAL_LEAD_STATUSES, type LeadTypeId } from '@/lib/leads';

const DAY_MS = 24 * 60 * 60 * 1000;

interface AdminNotificationItem {
  id: string;
  kind: 'lead' | 'leave' | 'email' | 'followup';
  title: string;
  body: string;
  href: string;
  createdAt: string;
}

// The admin notification center is derived from live state rather than
// stored rows: an item disappears on its own once it's dealt with (lead
// contacted, leave decided, email resent). "Read" is a per-admin watermark
// (AdminUser.notificationsSeenAt), so it persists across logins/browsers.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const session = await getAdminSession(req);
  if (!session) return noStoreJson({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const now = new Date();
  const [admin, newLeads, newLeadsCount, pendingLeaves, pendingLeavesCount, failedEmails, overdue] = await Promise.all([
    prisma.adminUser.findUnique({ where: { id: session.sub }, select: { notificationsSeenAt: true } }),
    prisma.lead.findMany({
      where: { status: 'new', createdAt: { gte: new Date(now.getTime() - 14 * DAY_MS) } },
      orderBy: { createdAt: 'desc' },
      take: 15,
      select: { id: true, type: true, name: true, email: true, createdAt: true },
    }),
    prisma.lead.count({ where: { status: 'new' } }),
    prisma.leaveRequest.findMany({
      where: { status: 'PENDING' },
      orderBy: { createdAt: 'desc' },
      take: 10,
      select: { id: true, type: true, startDate: true, endDate: true, createdAt: true, employee: { select: { name: true } } },
    }),
    prisma.leaveRequest.count({ where: { status: 'PENDING' } }),
    prisma.emailLog.findMany({
      where: { status: 'FAILED', kind: { in: ['AUTO_REPLY', 'INTERNAL'] }, updatedAt: { gte: new Date(now.getTime() - 7 * DAY_MS) } },
      orderBy: { updatedAt: 'desc' },
      take: 5,
      select: { id: true, subject: true, toAddress: true, updatedAt: true },
    }),
    prisma.lead.findMany({
      where: { followUpAt: { lt: now }, status: { notIn: TERMINAL_LEAD_STATUSES } },
      orderBy: { followUpAt: 'desc' },
      select: { followUpAt: true },
      take: 200,
    }),
  ]);

  const items: AdminNotificationItem[] = [];

  for (const l of newLeads) {
    const meta = LEAD_TYPE_META[l.type as LeadTypeId];
    items.push({
      id: `lead:${l.id}`,
      kind: 'lead',
      title: `New ${meta?.formName.toLowerCase() ?? 'form submission'}`,
      body: [l.name, l.email].filter(Boolean).join(' · ') || 'Anonymous submission',
      href: `/admin/leads?lead=${l.id}`,
      createdAt: l.createdAt.toISOString(),
    });
  }

  for (const r of pendingLeaves) {
    const fmt = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
    items.push({
      id: `leave:${r.id}`,
      kind: 'leave',
      title: `Leave request from ${r.employee.name}`,
      body: `${r.type.replace(/_/g, ' ').toLowerCase()} · ${fmt(r.startDate)} – ${fmt(r.endDate)}`,
      href: '/admin/hr/leave-requests',
      createdAt: r.createdAt.toISOString(),
    });
  }

  for (const e of failedEmails) {
    items.push({
      id: `email:${e.id}`,
      kind: 'email',
      title: 'An automated email failed to send',
      body: `${e.subject} → ${e.toAddress}`,
      href: '/admin/email-templates?tab=log',
      createdAt: e.updatedAt.toISOString(),
    });
  }

  if (overdue.length > 0 && overdue[0].followUpAt) {
    items.push({
      id: 'followups:overdue',
      kind: 'followup',
      title: `${overdue.length} follow-up${overdue.length === 1 ? '' : 's'} overdue`,
      body: 'Leads are waiting on a follow-up past its due date.',
      href: '/admin/leads?followUp=overdue',
      // The most recently passed due date: a newly-overdue follow-up makes
      // this item unread again even if the admin had already seen it.
      createdAt: overdue[0].followUpAt.toISOString(),
    });
  }

  items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const seenAt = admin?.notificationsSeenAt ?? null;
  const withRead = items.map((i) => ({ ...i, isRead: seenAt ? new Date(i.createdAt) <= seenAt : false }));

  return noStoreJson({
    ok: true,
    items: withRead,
    unreadCount: withRead.filter((i) => !i.isRead).length,
    counts: { newLeads: newLeadsCount, pendingLeaves: pendingLeavesCount, overdueFollowUps: overdue.length },
  });
});
