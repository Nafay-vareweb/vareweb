import { NextRequest } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { getSetting } from '@/lib/server/settings';
import { buildBuckets, bucketKeyFor, chooseUnit, isValidTimeZone, monthRange } from '@/lib/server/analytics';
import { pickLiveBanner } from '@/lib/promo/selection';
import { computeShiftDate } from '@/lib/attendance';
import {
  CONVERTED_STATUSES,
  LEAD_TYPES,
  LEAD_TYPE_META,
  TERMINAL_LEAD_STATUSES,
  leadStatusLabel,
  type LeadStatusId,
  type LeadTypeId,
} from '@/lib/leads';

// Everything the admin overview shows, computed server-side from real
// records in one round trip. Totals are exact counts (the old dashboard
// counted the newest 200 leads it had fetched, so it capped at 200).

const SALES_TYPES: LeadTypeId[] = ['CONTACT', 'APPOINTMENT', 'MOCKUP'];
const MAX_RANGE_MS = 400 * 24 * 60 * 60 * 1000;

const querySchema = z.object({
  from: z.string().datetime(),
  to: z.string().datetime(),
  tz: z.string().max(64).optional(),
});

const ACTION_LABELS: Record<string, string> = {
  'leave.approved': 'approved a leave request',
  'leave.rejected': 'rejected a leave request',
  'attendance.resumed': 'reopened a check-in',
  'attendance.deduction_applied': 'applied an attendance deduction',
  'employee.created': 'added an employee',
  'employee.updated': 'updated an employee',
  'employee.terminated': 'terminated an employee',
  'employee.roles_changed': "changed an employee's roles",
  'employee.deleted': 'deleted an employee',
  'employee.bulk_imported': 'bulk-imported employees',
  'payroll.generated': 'generated payroll',
  'payroll.edited': 'edited a payroll sheet',
  'payroll.finalized': 'finalized a payroll sheet',
  'announcement.created': 'posted an announcement',
  'announcement.deleted': 'deleted an announcement',
  'email_template.updated': 'edited a confirmation email',
  'email_template.enabled': 'turned on a confirmation email',
  'email_template.disabled': 'turned off a confirmation email',
  'email_template.reset': 'reset a confirmation email to default',
  'client.created': 'added a client',
  'client.updated': 'updated a client',
  'client.project_status_changed': "changed a client's project status",
  'client.password_reset': "reset a client's password",
  'client.deleted': 'deleted a client',
};

const AUTH_ACTIONS = ['auth.signed_in', 'auth.sign_in_failed', 'auth.signed_out', 'auth.password_changed'];

type LeadRow = { type: string; status: string; createdAt: Date };

function ratio(n: number, d: number): number | null {
  return d > 0 ? n / d : null;
}

export const GET = withErrorHandling(async (req: NextRequest) => {
  const parsed = querySchema.safeParse(Object.fromEntries(req.nextUrl.searchParams));
  if (!parsed.success) return noStoreJson({ ok: false, error: 'Invalid date range.' }, { status: 400 });

  const from = new Date(parsed.data.from);
  const to = new Date(parsed.data.to);
  if (!(from < to) || to.getTime() - from.getTime() > MAX_RANGE_MS) {
    return noStoreJson({ ok: false, error: 'Choose a date range of up to 400 days.' }, { status: 400 });
  }
  const tz = isValidTimeZone(parsed.data.tz) ? parsed.data.tz : 'UTC';
  const span = to.getTime() - from.getTime();
  const prevFrom = new Date(from.getTime() - span);
  const now = new Date();
  const unit = chooseUnit(from, to);
  const month = monthRange(now, tz);
  const todayStart = buildBuckets(now, now, tz, 'day')[0]?.start ?? now;
  const tomorrowStart = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);
  const openLead = { status: { notIn: TERMINAL_LEAD_STATUSES } };

  const [
    currentLeads,
    previousLeads,
    overdue,
    dueToday,
    upcoming,
    followUpItems,
    emailGroups,
    banners,
    promoSettings,
    publishedInRange,
    drafts,
    recentPosts,
    auditEntries,
    recentLeads,
    activeEmployees,
    pendingLeaves,
    monthSheets,
    dashboardSettings,
    monthSalesLeads,
    onShiftNow,
  ] = await Promise.all([
    prisma.lead.findMany({ where: { createdAt: { gte: from, lte: to } }, select: { type: true, status: true, createdAt: true } }),
    prisma.lead.findMany({ where: { createdAt: { gte: prevFrom, lt: from } }, select: { type: true, status: true, createdAt: true } }),
    prisma.lead.count({ where: { ...openLead, followUpAt: { lt: now } } }),
    prisma.lead.count({ where: { ...openLead, followUpAt: { gte: now, lt: tomorrowStart } } }),
    prisma.lead.count({ where: { ...openLead, followUpAt: { gte: tomorrowStart, lt: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000) } } }),
    prisma.lead.findMany({
      where: { ...openLead, followUpAt: { not: null, lt: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000) } },
      orderBy: { followUpAt: 'asc' },
      take: 6,
      select: { id: true, type: true, name: true, email: true, status: true, followUpAt: true, assignedTo: { select: { name: true } } },
    }),
    prisma.emailLog.groupBy({
      by: ['kind', 'status'],
      where: { createdAt: { gte: from, lte: to }, kind: { in: ['AUTO_REPLY', 'INTERNAL'] } },
      _count: { _all: true },
    }),
    prisma.promoBanner.findMany({
      where: { deletedAt: null, OR: [{ endDate: null }, { endDate: { gte: now } }] },
      orderBy: [{ startDate: 'asc' }],
      select: {
        id: true, title: true, emoji: true, isActive: true, startDate: true, endDate: true, priority: true,
        source: true, createdAt: true, eventKey: true, colorFrom: true, colorTo: true,
      },
    }),
    getSetting('promo.automation'),
    prisma.blogPost.count({ where: { status: 'PUBLISHED', publishedAt: { gte: from, lte: to } } }),
    prisma.blogPost.count({ where: { status: 'DRAFT' } }),
    prisma.blogPost.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { publishedAt: 'desc' },
      take: 5,
      select: { id: true, title: true, slug: true, publishedAt: true, author: { select: { name: true } } },
    }),
    // Sign-ins would crowd out the decisions this feed is for; they stay in the Activity log.
    prisma.auditLog.findMany({
      where: { action: { notIn: AUTH_ACTIONS } },
      orderBy: { createdAt: 'desc' },
      take: 8,
      select: { id: true, actorName: true, action: true, createdAt: true },
    }),
    prisma.lead.findMany({ orderBy: { createdAt: 'desc' }, take: 8, select: { id: true, type: true, name: true, email: true, createdAt: true } }),
    prisma.employee.count({ where: { status: { not: 'TERMINATED' } } }),
    prisma.leaveRequest.count({ where: { status: 'PENDING' } }),
    prisma.salarySheet.findMany({
      where: {
        periodStart: { gte: new Date(Date.UTC(month.startCivil.year, month.startCivil.month - 1, 1)) },
        periodEnd: { lte: new Date(Date.UTC(month.endCivil.year, month.endCivil.month - 1, month.endCivil.day)) },
      },
      select: { status: true },
    }),
    getSetting('dashboard'),
    prisma.lead.count({ where: { type: { in: SALES_TYPES }, createdAt: { gte: month.start, lte: month.end } } }),
    prisma.attendanceRecord.findMany({
      where: { checkOutAt: null, shiftDate: { gte: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000) } },
      select: { employeeId: true, breaks: { where: { breakEndAt: null }, select: { id: true }, take: 1 } },
    }),
  ]);

  const presentToday = await prisma.attendanceRecord.findMany({
    where: { shiftDate: computeShiftDate(now) },
    select: { employeeId: true },
    distinct: ['employeeId'],
  });

  // ── KPIs ───────────────────────────────────────────────────────────
  const countBy = (rows: LeadRow[], pred: (r: LeadRow) => boolean) => rows.filter(pred).length;
  const isSales = (r: LeadRow) => SALES_TYPES.includes(r.type as LeadTypeId);
  const isConverted = (r: LeadRow) => CONVERTED_STATUSES.includes(r.status as LeadStatusId);

  const salesCurrent = countBy(currentLeads, isSales);
  const salesPrevious = countBy(previousLeads, isSales);
  const convertedCurrent = countBy(currentLeads, (r) => isSales(r) && isConverted(r));
  const convertedPrevious = countBy(previousLeads, (r) => isSales(r) && isConverted(r));
  const salesNew = countBy(currentLeads, (r) => isSales(r) && r.status === 'new');

  const statusCounts: Record<string, number> = {};
  for (const r of currentLeads) {
    const key = r.status === 'won' ? 'converted' : r.status;
    statusCounts[key] = (statusCounts[key] ?? 0) + 1;
  }
  const statusOrder = ['new', 'contacted', 'qualified', 'converted', 'lost', 'fake'];
  const statusBreakdown = statusOrder.map((s) => ({ status: s, label: leadStatusLabel(s), count: statusCounts[s] ?? 0 }));
  for (const [s, count] of Object.entries(statusCounts)) {
    if (!statusOrder.includes(s)) statusBreakdown.push({ status: s, label: leadStatusLabel(s), count });
  }

  const byType = LEAD_TYPES.map((t) => ({
    type: t,
    label: LEAD_TYPE_META[t].label,
    count: countBy(currentLeads, (r) => r.type === t),
    previous: countBy(previousLeads, (r) => r.type === t),
  }));

  // ── Time series ─────────────────────────────────────────────────────
  const buckets = buildBuckets(from, to, tz, unit);
  const index = new Map(buckets.map((b, i) => [b.key, i]));
  const series = buckets.map((b) => ({
    key: b.key,
    label: b.label,
    total: 0,
    previous: 0,
    ...Object.fromEntries(LEAD_TYPES.map((t) => [t, 0])),
  })) as Array<Record<string, number | string> & { key: string; label: string; total: number; previous: number }>;
  for (const r of currentLeads) {
    const i = index.get(bucketKeyFor(r.createdAt, tz, unit));
    if (i === undefined) continue;
    series[i].total += 1;
    series[i][r.type] = ((series[i][r.type] as number) ?? 0) + 1;
  }
  // Previous period, aligned by position (bucket 1 vs bucket 1).
  const prevBuckets = buildBuckets(prevFrom, new Date(from.getTime() - 1), tz, unit);
  const prevIndex = new Map(prevBuckets.map((b, i) => [b.key, i]));
  const offset = prevBuckets.length - buckets.length;
  for (const r of previousLeads) {
    const pi = prevIndex.get(bucketKeyFor(r.createdAt, tz, unit));
    if (pi === undefined) continue;
    const i = pi - Math.max(0, offset);
    if (i >= 0 && i < series.length) series[i].previous += 1;
  }

  // ── Email delivery ──────────────────────────────────────────────────
  const email = { total: 0, accepted: 0, failed: 0, pending: 0, skipped: 0, autoReplies: 0, internal: 0 };
  for (const g of emailGroups) {
    const n = g._count._all;
    email.total += n;
    if (g.kind === 'AUTO_REPLY') email.autoReplies += n;
    if (g.kind === 'INTERNAL') email.internal += n;
    if (g.status === 'ACCEPTED') email.accepted += n;
    else if (g.status === 'FAILED') email.failed += n;
    else if (g.status === 'SKIPPED') email.skipped += n;
    else email.pending += n;
  }

  // ── Campaigns ───────────────────────────────────────────────────────
  const live = pickLiveBanner(banners, now, promoSettings);
  const upcomingCampaigns = banners
    .filter((b) => b.isActive && b.startDate && b.startDate > now)
    .slice(0, 4)
    .map((b) => ({ id: b.id, title: b.title, emoji: b.emoji, startDate: b.startDate!.toISOString(), endDate: b.endDate?.toISOString() ?? null, source: b.source }));

  // ── Activity feed ───────────────────────────────────────────────────
  const activity = [
    ...auditEntries.map((a) => ({
      id: `audit:${a.id}`,
      kind: 'team' as const,
      title: `${a.actorName} ${ACTION_LABELS[a.action] ?? a.action}`,
      at: a.createdAt.toISOString(),
      href: '/admin/hr/activity',
    })),
    ...recentLeads.map((l) => ({
      id: `lead:${l.id}`,
      kind: 'lead' as const,
      title: `${l.name || l.email || 'Someone'} submitted the ${LEAD_TYPE_META[l.type as LeadTypeId]?.formName.toLowerCase() ?? 'form'}`,
      at: l.createdAt.toISOString(),
      href: `/admin/leads?lead=${l.id}`,
    })),
    ...recentPosts
      .filter((p) => p.publishedAt)
      .map((p) => ({
        id: `post:${p.id}`,
        kind: 'content' as const,
        title: `“${p.title}” was published${p.author ? ` by ${p.author.name}` : ''}`,
        at: p.publishedAt!.toISOString(),
        href: `/admin/blogs/${p.id}/edit`,
      })),
  ]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 10);

  const payrollStatus =
    monthSheets.length === 0
      ? 'Not generated'
      : monthSheets.every((s) => s.status === 'FINALIZED')
        ? 'Finalized'
        : `${monthSheets.filter((s) => s.status === 'DRAFT').length} draft`;

  return noStoreJson({
    ok: true,
    range: { from: from.toISOString(), to: to.toISOString(), prevFrom: prevFrom.toISOString(), unit, tz },
    kpis: {
      submissions: { current: currentLeads.length, previous: previousLeads.length },
      salesLeads: { current: salesCurrent, previous: salesPrevious },
      newUncontacted: salesNew,
      contacted: statusCounts.contacted ?? 0,
      qualified: statusCounts.qualified ?? 0,
      converted: { current: convertedCurrent, previous: convertedPrevious },
      conversionRate: { current: ratio(convertedCurrent, salesCurrent), previous: ratio(convertedPrevious, salesPrevious) },
      responseRate: ratio(salesCurrent - salesNew, salesCurrent),
      newsletter: { current: byType.find((b) => b.type === 'NEWSLETTER')!.count, previous: byType.find((b) => b.type === 'NEWSLETTER')!.previous },
      applications: { current: byType.find((b) => b.type === 'CAREER')!.count, previous: byType.find((b) => b.type === 'CAREER')!.previous },
    },
    followUps: {
      overdue,
      dueToday,
      upcoming,
      items: followUpItems.map((f) => ({
        id: f.id,
        type: f.type,
        name: f.name || f.email || 'Unnamed lead',
        status: f.status,
        followUpAt: f.followUpAt!.toISOString(),
        assignee: f.assignedTo?.name ?? null,
      })),
    },
    series,
    statusBreakdown,
    byType,
    email: { ...email, acceptanceRate: ratio(email.accepted, email.accepted + email.failed) },
    campaigns: {
      automationEnabled: promoSettings.enabled,
      live: live
        ? { id: live.id, title: live.title, emoji: live.emoji, source: live.source, endDate: live.endDate?.toISOString() ?? null, startDate: live.startDate?.toISOString() ?? null, colorFrom: live.colorFrom, colorTo: live.colorTo }
        : null,
      upcoming: upcomingCampaigns,
    },
    blog: {
      publishedInRange,
      drafts,
      recent: recentPosts.map((p) => ({ id: p.id, title: p.title, slug: p.slug, publishedAt: p.publishedAt?.toISOString() ?? null, author: p.author?.name ?? null })),
    },
    activity,
    team: {
      employees: activeEmployees,
      presentToday: presentToday.length,
      onShiftNow: new Set(onShiftNow.map((r) => r.employeeId)).size,
      onBreakNow: new Set(onShiftNow.filter((r) => r.breaks.length > 0).map((r) => r.employeeId)).size,
      pendingLeaves,
      payrollStatus,
    },
    target: { monthlyLeadTarget: dashboardSettings.monthlyLeadTarget, monthToDate: monthSalesLeads, monthLabel: month.label },
  });
});
