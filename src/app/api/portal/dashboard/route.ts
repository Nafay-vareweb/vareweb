import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { buildBuckets, bucketKeyFor, isValidTimeZone, monthRange } from '@/lib/server/analytics';
import { computeShiftDate, DEFAULT_SHIFT_START_HOUR_PKT } from '@/lib/attendance';
import { allowedLeadTypesForRoles, hasAnyRole, BLOGS_ROLES, CLIENTS_ROLES } from '@/lib/roles';
import { CONVERTED_STATUSES, TERMINAL_LEAD_STATUSES, leadStatusLabel } from '@/lib/leads';
import { civilDateInZone, zonedTimeToUtc } from '@/lib/promo/usEvents';

const DAY_MS = 24 * 60 * 60 * 1000;
const HOURS_CHART_DAYS = 14;
const LEADS_CHART_DAYS = 30;
const PIPELINE_ORDER = ['new', 'contacted', 'qualified', 'converted', 'lost', 'fake'];

function roundHours(ms: number): number {
  return Math.round((Math.max(0, ms) / 3_600_000) * 10) / 10;
}

// The calling employee's own dashboard — every query is scoped to
// session.sub, and role-dependent sections (leads, blog, clients) are only
// computed when the employee's roles grant them.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) return noStoreJson({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const employee = await prisma.employee.findUnique({
    where: { id: session.sub },
    select: { id: true, name: true, designation: true, department: true, roles: true, shiftStartHour: true, status: true },
  });
  if (!employee || employee.status === 'TERMINATED') return noStoreJson({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const tzParam = req.nextUrl.searchParams.get('tz');
  const tz = isValidTimeZone(tzParam) ? tzParam : 'Asia/Karachi';
  const now = new Date();
  const month = monthRange(now, tz);
  const monthStartDate = new Date(Date.UTC(month.startCivil.year, month.startCivil.month - 1, 1));
  const monthEndDate = new Date(Date.UTC(month.endCivil.year, month.endCivil.month - 1, month.endCivil.day, 23, 59, 59));
  const todayStart = zonedTimeToUtc(civilDateInZone(now, tz), tz);
  const tomorrowStart = new Date(todayStart.getTime() + DAY_MS);
  const shiftStartHour = employee.shiftStartHour ?? DEFAULT_SHIFT_START_HOUR_PKT;
  const reportDate = computeShiftDate(now, shiftStartHour);

  const leadTypes = allowedLeadTypesForRoles(employee.roles);
  const canBlogs = hasAnyRole(employee.roles, BLOGS_ROLES);
  const canClients = hasAnyRole(employee.roles, CLIENTS_ROLES);

  const hoursFrom = new Date(reportDate.getTime() - (HOURS_CHART_DAYS - 1) * DAY_MS);

  const [monthRecords, approvedLeavesThisMonth, pendingLeaves, upcomingLeaves, todaysReport, announcements, recentRecords] = await Promise.all([
    prisma.attendanceRecord.findMany({
      where: { employeeId: employee.id, shiftDate: { gte: monthStartDate, lte: monthEndDate } },
      select: { status: true, checkInAt: true, checkOutAt: true, isEarlyLeave: true, breaks: { select: { breakStartAt: true, breakEndAt: true } } },
    }),
    prisma.leaveRequest.count({
      where: { employeeId: employee.id, status: 'APPROVED', startDate: { lte: monthEndDate }, endDate: { gte: monthStartDate } },
    }),
    prisma.leaveRequest.count({ where: { employeeId: employee.id, status: 'PENDING' } }),
    prisma.leaveRequest.findMany({
      where: { employeeId: employee.id, status: 'APPROVED', endDate: { gte: todayStart } },
      orderBy: { startDate: 'asc' },
      take: 3,
      select: { id: true, type: true, startDate: true, endDate: true },
    }),
    prisma.dailyReport.findUnique({ where: { employeeId_reportDate: { employeeId: employee.id, reportDate } }, select: { id: true, updatedAt: true } }),
    prisma.announcement.findMany({ orderBy: { createdAt: 'desc' }, take: 3, select: { id: true, title: true, body: true, createdAt: true } }),
    prisma.attendanceRecord.findMany({
      where: { employeeId: employee.id, shiftDate: { gte: hoursFrom, lte: reportDate } },
      select: { shiftDate: true, checkInAt: true, checkOutAt: true, breaks: { select: { breakStartAt: true, breakEndAt: true } } },
    }),
  ]);

  // Hours per shift day for the last two weeks, breaks split out. Days
  // without a shift stay in the series as zero so gaps are visible.
  const hoursByDay = new Map<string, { worked: number; breaks: number }>();
  for (const r of recentRecords) {
    const key = r.shiftDate.toISOString().slice(0, 10);
    const end = (r.checkOutAt ?? now).getTime();
    let breakMs = 0;
    for (const b of r.breaks) breakMs += Math.max(0, (b.breakEndAt ?? now).getTime() - b.breakStartAt.getTime());
    const sessionMs = Math.max(0, end - r.checkInAt.getTime());
    const day = hoursByDay.get(key) ?? { worked: 0, breaks: 0 };
    day.worked += Math.max(0, sessionMs - breakMs);
    day.breaks += Math.min(breakMs, sessionMs);
    hoursByDay.set(key, day);
  }
  const hoursChart = Array.from({ length: HOURS_CHART_DAYS }, (_, i) => {
    const date = new Date(hoursFrom.getTime() + i * DAY_MS);
    const key = date.toISOString().slice(0, 10);
    const day = hoursByDay.get(key);
    return {
      key,
      label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }),
      worked: roundHours(day?.worked ?? 0),
      breaks: roundHours(day?.breaks ?? 0),
    };
  });

  // Worked time = session length minus breaks; an open session counts up to now.
  let workedMs = 0;
  for (const r of monthRecords) {
    const end = (r.checkOutAt ?? now).getTime();
    let ms = Math.max(0, end - r.checkInAt.getTime());
    for (const b of r.breaks) ms -= Math.max(0, (b.breakEndAt ?? now).getTime() - b.breakStartAt.getTime());
    workedMs += Math.max(0, ms);
  }
  const present = monthRecords.filter((r) => r.status === 'PRESENT').length;
  const late = monthRecords.filter((r) => r.status === 'LATE').length;

  let leads: {
    assignedOpen: number;
    overdue: number;
    dueToday: number;
    unclaimed: number;
    convertedThisMonth: number;
    workedThisMonth: number;
    conversionRate: number | null;
    followUps: Array<{ id: string; type: string; name: string; status: string; followUpAt: string }>;
  } | null = null;
  let leadCharts: {
    types: string[];
    received: Array<Record<string, number | string> & { key: string; label: string; total: number; previous: number }>;
    pipeline: Array<{ status: string; label: string; count: number }>;
  } | null = null;
  if (leadTypes.length > 0) {
    const mine = { assignedToId: employee.id, type: { in: leadTypes } };
    const open = { status: { notIn: TERMINAL_LEAD_STATUSES } };
    const [assignedOpen, overdue, dueToday, followUps, unclaimed, convertedThisMonth, workedThisMonth, myTotal, myConverted] = await Promise.all([
      prisma.lead.count({ where: { ...mine, ...open } }),
      prisma.lead.count({ where: { ...mine, ...open, followUpAt: { lt: now } } }),
      prisma.lead.count({ where: { ...mine, ...open, followUpAt: { gte: now, lt: tomorrowStart } } }),
      prisma.lead.findMany({
        where: { ...mine, ...open, followUpAt: { not: null, lt: new Date(now.getTime() + 7 * DAY_MS) } },
        orderBy: { followUpAt: 'asc' },
        take: 5,
        select: { id: true, type: true, name: true, email: true, status: true, followUpAt: true },
      }),
      prisma.lead.count({ where: { assignedToId: null, status: 'new', type: { in: leadTypes } } }),
      prisma.lead.count({ where: { ...mine, status: { in: CONVERTED_STATUSES }, statusChangedAt: { gte: month.start, lte: month.end } } }),
      prisma.lead.count({ where: { ...mine, statusChangedAt: { gte: month.start, lte: month.end } } }),
      prisma.lead.count({ where: { ...mine, status: { not: 'fake' } } }),
      prisma.lead.count({ where: { ...mine, status: { in: CONVERTED_STATUSES } } }),
    ]);
    leads = {
      assignedOpen,
      overdue,
      dueToday,
      unclaimed,
      convertedThisMonth,
      workedThisMonth,
      conversionRate: myTotal > 0 ? myConverted / myTotal : null,
      followUps: followUps.map((f) => ({ id: f.id, type: f.type, name: f.name || f.email || 'Unnamed lead', status: f.status, followUpAt: f.followUpAt!.toISOString() })),
    };

    // Charts: my assigned leads by stage, and what came in over the last
    // 30 days for the form types this employee works.
    const receivedFrom = new Date(todayStart.getTime() - (LEADS_CHART_DAYS - 1) * DAY_MS);
    const [byStatus, received] = await Promise.all([
      prisma.lead.groupBy({ by: ['status'], where: mine, _count: { _all: true } }),
      prisma.lead.findMany({ where: { type: { in: leadTypes }, createdAt: { gte: receivedFrom } }, select: { type: true, createdAt: true } }),
    ]);
    const statusCounts = new Map<string, number>();
    for (const row of byStatus) {
      const key = row.status === 'won' ? 'converted' : row.status;
      statusCounts.set(key, (statusCounts.get(key) ?? 0) + row._count._all);
    }
    const pipeline = PIPELINE_ORDER.map((s) => ({ status: s, label: leadStatusLabel(s), count: statusCounts.get(s) ?? 0 }));
    for (const [s, count] of statusCounts) if (!PIPELINE_ORDER.includes(s)) pipeline.push({ status: s, label: leadStatusLabel(s), count });

    const buckets = buildBuckets(receivedFrom, now, tz, 'day');
    const index = new Map(buckets.map((b, i) => [b.key, i]));
    const series = buckets.map((b) => ({
      key: b.key,
      label: b.label,
      total: 0,
      previous: 0,
      ...Object.fromEntries(leadTypes.map((t) => [t, 0])),
    })) as Array<Record<string, number | string> & { key: string; label: string; total: number; previous: number }>;
    for (const r of received) {
      const i = index.get(bucketKeyFor(r.createdAt, tz, 'day'));
      if (i === undefined) continue;
      series[i].total += 1;
      series[i][r.type] = ((series[i][r.type] as number) ?? 0) + 1;
    }
    leadCharts = { types: leadTypes, received: series, pipeline };
  }

  let blog: { drafts: number; publishedThisMonth: number } | null = null;
  if (canBlogs) {
    const [drafts, publishedThisMonth] = await Promise.all([
      prisma.blogPost.count({ where: { status: 'DRAFT' } }),
      prisma.blogPost.count({ where: { status: 'PUBLISHED', publishedAt: { gte: month.start, lte: month.end } } }),
    ]);
    blog = { drafts, publishedThisMonth };
  }

  const clients = canClients ? { active: await prisma.client.count({ where: { status: 'ACTIVE' } }) } : null;

  return noStoreJson({
    ok: true,
    employee: { name: employee.name, designation: employee.designation, department: employee.department, shiftStartHour },
    month: { label: month.label },
    attendance: {
      present,
      late,
      shifts: monthRecords.length,
      earlyLeaves: monthRecords.filter((r) => r.isEarlyLeave).length,
      hoursWorked: Math.round((workedMs / 3_600_000) * 10) / 10,
      punctuality: monthRecords.length > 0 ? present / monthRecords.length : null,
    },
    leave: {
      approvedThisMonth: approvedLeavesThisMonth,
      pending: pendingLeaves,
      upcoming: upcomingLeaves.map((l) => ({ id: l.id, type: l.type, startDate: l.startDate.toISOString(), endDate: l.endDate.toISOString() })),
    },
    dailyReport: { submitted: Boolean(todaysReport), updatedAt: todaysReport?.updatedAt.toISOString() ?? null },
    leads,
    blog,
    clients,
    announcements: announcements.map((a) => ({ ...a, createdAt: a.createdAt.toISOString() })),
    charts: { hours: hoursChart, leads: leadCharts },
  });
});
