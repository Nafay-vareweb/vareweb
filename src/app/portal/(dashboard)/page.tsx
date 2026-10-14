'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlarmClock,
  AlertCircle,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock,
  Coffee,
  FileText,
  Inbox,
  LogIn,
  LogOut,
  Megaphone,
  NotebookText,
  Play,
  Timer,
  TrendingUp,
  Users,
  Wallet,
  ClipboardList,
  CircleCheck,
  CircleDashed,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState, ErrorState, PageHeader, Panel, StatTile, StatusPill, percent } from '@/components/console/primitives';
import { FollowUpLabel } from '@/components/leads/leadUi';
import { HoursChart, LeadAcquisitionChart, StatusDonut, type HoursPoint, type SeriesPoint } from '@/components/dashboard/charts';
import { PersonAvatar } from '@/components/console/PersonAvatar';
import { formatShiftWindow } from '@/lib/attendance';
import { greeting, timeAgo, formatDate } from '@/lib/format';

interface AttendanceBreak {
  id: string;
  breakStartAt: string;
  breakEndAt: string | null;
}

interface AttendanceRecord {
  id: string;
  shiftDate: string;
  checkInAt: string;
  checkOutAt: string | null;
  status: 'PRESENT' | 'LATE';
  isEarlyLeave: boolean;
  breaks: AttendanceBreak[];
}

interface DashboardData {
  employee: { name: string; designation: string | null; department: string | null; shiftStartHour: number };
  month: { label: string };
  attendance: { present: number; late: number; shifts: number; earlyLeaves: number; hoursWorked: number; punctuality: number | null };
  leave: { approvedThisMonth: number; pending: number; upcoming: Array<{ id: string; type: string; startDate: string; endDate: string }> };
  dailyReport: { submitted: boolean; updatedAt: string | null };
  leads: {
    assignedOpen: number;
    overdue: number;
    dueToday: number;
    unclaimed: number;
    convertedThisMonth: number;
    workedThisMonth: number;
    conversionRate: number | null;
    followUps: Array<{ id: string; type: string; name: string; status: string; followUpAt: string }>;
  } | null;
  blog: { drafts: number; publishedThisMonth: number } | null;
  clients: { active: number } | null;
  announcements: Array<{ id: string; title: string; body: string; createdAt: string }>;
  charts: {
    hours: HoursPoint[];
    leads: { types: string[]; received: SeriesPoint[]; pipeline: Array<{ status: string; label: string; count: number }> } | null;
  };
}

interface OnlineEmployee {
  employeeId: string;
  name: string;
  profileImage: string | null;
  department: string | null;
  designation: string | null;
  checkInAt: string;
  onBreakSince: string | null;
}

function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function TeamOnline({ refreshKey }: { refreshKey: number }) {
  const [online, setOnline] = useState<OnlineEmployee[] | null>(null);

  // Presence changes all day (check-ins, breaks), so poll while the tab is
  // visible and refresh as soon as it becomes visible again.
  useEffect(() => {
    let cancelled = false;
    const fetchOnline = () =>
      fetch('/api/portal/team/online', { cache: 'no-store' })
        .then((r) => r.json())
        .then((d) => {
          if (!cancelled) setOnline(d.ok ? d.online : []);
        })
        .catch(() => {
          if (!cancelled) setOnline((prev) => prev ?? []);
        });
    void fetchOnline();
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') void fetchOnline();
    }, 60_000);
    const onVisible = () => {
      if (document.visibilityState === 'visible') void fetchOnline();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [refreshKey]);

  const onBreak = online?.filter((e) => e.onBreakSince).length ?? 0;
  const working = (online?.length ?? 0) - onBreak;

  return (
    <Panel
      title="Team online now"
      actions={
        online && online.length > 0 ? (
          <span className="text-xs text-muted-foreground">
            {working} working{onBreak > 0 ? ` · ${onBreak} on break` : ''}
          </span>
        ) : undefined
      }
      bodyClassName="p-0"
    >
      {!online ? (
        <div className="space-y-3 p-5">{Array.from({ length: 2 }).map((_, i) => <div key={i} className="h-8 animate-pulse rounded bg-muted" />)}</div>
      ) : online.length === 0 ? (
        <EmptyState icon={Users} title="No one is checked in right now" />
      ) : (
        <ul className="divide-y">
          {online.map((e) => (
            <li key={e.employeeId} className="flex items-center gap-3 px-5 py-3 text-sm">
              <span className="relative shrink-0">
                <PersonAvatar src={e.profileImage} name={e.name} className="size-8" />
                <span
                  className={`absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full ring-2 ring-card ${e.onBreakSince ? 'bg-[var(--status-warning)]' : 'bg-[var(--status-good)]'}`}
                  aria-hidden
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{e.name}</span>
                <span className="block truncate text-xs text-muted-foreground">{e.designation || e.department || ''}</span>
              </span>
              {e.onBreakSince ? (
                <span className="flex shrink-0 flex-col items-end gap-0.5 text-right">
                  <StatusPill tone="warning">
                    <Coffee className="size-3" aria-hidden /> On break
                  </StatusPill>
                  <span className="text-[11px] text-muted-foreground">since {fmtTime(e.onBreakSince)}</span>
                </span>
              ) : (
                <span className="flex shrink-0 flex-col items-end gap-0.5 text-right">
                  <StatusPill tone="good">Working</StatusPill>
                  <span className="text-[11px] text-muted-foreground">since {fmtTime(e.checkInAt)}</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

export default function PortalDashboardPage() {
  const [records, setRecords] = useState<AttendanceRecord[] | null>(null);
  const [dash, setDash] = useState<DashboardData | null>(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  // Greeting and date depend on the viewer's clock/time zone, so they're
  // only rendered after mount — the server's clock may be elsewhere.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  // Bumped after check-in/break/check-out so "Team online now" reflects it at once.
  const [teamRefresh, setTeamRefresh] = useState(0);

  const load = useCallback(async () => {
    setError(false);
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const [attRes, dashRes] = await Promise.all([
        fetch('/api/portal/attendance', { cache: 'no-store' }).then((r) => r.json()),
        fetch(`/api/portal/dashboard?tz=${encodeURIComponent(tz)}`, { cache: 'no-store' }).then((r) => r.json()),
      ]);
      if (!attRes.ok || !dashRes.ok) throw new Error();
      setRecords(attRes.records);
      setDash(dashRes);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openRecord = records?.find((r) => !r.checkOutAt) ?? null;
  const openBreak = openRecord?.breaks.find((b) => !b.breakEndAt) ?? null;
  const loading = !records && !error;

  const runAction = async (url: string, errorFallback: string) => {
    setBusy(true);
    setActionError(null);
    try {
      const res = await fetch(url, { method: 'POST' });
      const data = await res.json();
      if (!data.ok) {
        setActionError(data.error || errorFallback);
        return;
      }
      setTeamRefresh((n) => n + 1);
      await load();
    } catch {
      setActionError(errorFallback);
    } finally {
      setBusy(false);
    }
  };

  const firstName = dash?.employee.name.split(' ')[0];
  const today = now ? now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : '';

  const quickActions = [
    { href: '/portal/daily-report', label: dash?.dailyReport.submitted ? 'Update daily report' : 'Submit daily report', icon: NotebookText },
    { href: '/portal/leave', label: 'Request leave', icon: ClipboardList },
    ...(dash?.leads ? [{ href: '/portal/leads?assigned=me', label: 'My leads', icon: Inbox }] : []),
    ...(dash?.blog ? [{ href: '/portal/blogs/new', label: 'New blog post', icon: FileText }] : []),
    ...(dash?.clients ? [{ href: '/portal/clients', label: 'Clients', icon: Building2 }] : []),
    { href: '/portal/payslips', label: 'Payslips', icon: Wallet },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${now ? greeting(now) : 'Welcome back'}${firstName ? `, ${firstName}` : ''}`}
        description={
          <>
            {today ? `${today} · ` : ''}Shift {formatShiftWindow(dash?.employee.shiftStartHour)} (PKT)
          </>
        }
        className="mb-0"
      />

      {error && <ErrorState message="Couldn't load your dashboard." onRetry={load} />}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Attendance — the existing check-in / break / check-out workflow */}
        <Panel title="Attendance" description={openRecord ? (openBreak ? 'On a break' : 'Checked in') : 'Not checked in'} className="lg:col-span-2">
          {loading ? (
            <div className="h-28 animate-pulse rounded-lg bg-muted" />
          ) : (
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div
                  className={
                    openRecord
                      ? 'flex size-14 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--status-good)_14%,transparent)]'
                      : 'flex size-14 items-center justify-center rounded-full bg-muted'
                  }
                >
                  {openBreak ? <Coffee className="size-6 text-amber-600" /> : <Clock className={openRecord ? 'size-6 text-[var(--status-good-text)]' : 'size-6 text-muted-foreground'} />}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{openRecord ? (openBreak ? 'On break since' : 'Checked in at') : 'Ready when you are'}</p>
                  <p className="text-2xl font-semibold tracking-tight">
                    {openRecord ? fmtTime(openBreak ? openBreak.breakStartAt : openRecord.checkInAt) : 'Not checked in'}
                  </p>
                </div>
              </div>
              <div className="flex flex-1 flex-wrap gap-2 sm:justify-end">
                {openRecord ? (
                  openBreak ? (
                    <Button onClick={() => runAction('/api/portal/attendance/break-end', 'Could not end break.')} disabled={busy} size="lg" variant="outline" className="flex-1 sm:flex-none">
                      <Play className="size-4" /> {busy ? 'Ending break…' : 'End break'}
                    </Button>
                  ) : (
                    <>
                      <Button onClick={() => runAction('/api/portal/attendance/break-start', 'Could not start break.')} disabled={busy} size="lg" variant="outline" className="flex-1 sm:flex-none">
                        <Coffee className="size-4" /> Break
                      </Button>
                      <Button onClick={() => runAction('/api/portal/attendance/check-out', 'Could not check out.')} disabled={busy} size="lg" className="flex-1 sm:flex-none">
                        <LogOut className="size-4" /> {busy ? 'Checking out…' : 'Check out'}
                      </Button>
                    </>
                  )
                ) : (
                  <Button onClick={() => runAction('/api/portal/attendance/check-in', 'Could not check in.')} disabled={busy} size="lg" className="w-full sm:w-auto">
                    <LogIn className="size-4" /> {busy ? 'Checking in…' : 'Check in'}
                  </Button>
                )}
              </div>
            </div>
          )}
          {actionError && (
            <p role="alert" className="mt-3 text-sm text-destructive">
              {actionError}
            </p>
          )}
        </Panel>

        {/* Today checklist */}
        <Panel title="Today">
          {!dash ? (
            <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-6 animate-pulse rounded bg-muted" />)}</div>
          ) : (
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                {openRecord || records?.some((r) => r.checkOutAt && new Date(r.checkInAt).toDateString() === new Date().toDateString()) ? (
                  <CircleCheck className="size-4 text-[var(--status-good-text)]" />
                ) : (
                  <CircleDashed className="size-4 text-muted-foreground" />
                )}
                <span className="flex-1">Checked in for your shift</span>
              </li>
              <li className="flex items-center gap-2.5">
                {dash.dailyReport.submitted ? <CircleCheck className="size-4 text-[var(--status-good-text)]" /> : <CircleDashed className="size-4 text-muted-foreground" />}
                <span className="flex-1">Daily report</span>
                {dash.dailyReport.submitted ? (
                  <span className="text-xs text-muted-foreground">Submitted</span>
                ) : (
                  <Link href="/portal/daily-report" className="text-xs font-medium text-primary hover:underline dark:text-[var(--console-brand-text)]">
                    Submit
                  </Link>
                )}
              </li>
              {dash.leads && (
                <li className="flex items-center gap-2.5">
                  {dash.leads.overdue + dash.leads.dueToday === 0 ? (
                    <CircleCheck className="size-4 text-[var(--status-good-text)]" />
                  ) : (
                    <AlarmClock className="size-4 text-[var(--status-critical)]" />
                  )}
                  <span className="flex-1">Follow-ups due</span>
                  <Link href="/portal/leads?assigned=me&followUp=overdue" className="text-xs font-medium tabular-nums hover:underline">
                    {dash.leads.overdue + dash.leads.dueToday}
                  </Link>
                </li>
              )}
              <li className="flex items-center gap-2.5">
                <CalendarClock className="size-4 text-muted-foreground" />
                <span className="flex-1">Pending leave requests</span>
                <span className="text-xs tabular-nums text-muted-foreground">{dash.leave.pending}</span>
              </li>
            </ul>
          )}
        </Panel>
      </div>

      {/* Personal metrics */}
      <section aria-label={`Your ${dash?.month.label ?? 'month'}`}>
        <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Your {dash?.month.label ?? 'month'}</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          <StatTile label="Shifts on time" icon={CheckCircle2} loading={!dash} value={dash?.attendance.present ?? '—'} hint={dash && <span className="text-xs text-muted-foreground">{percent(dash.attendance.punctuality)} punctuality</span>} />
          <StatTile label="Late check-ins" icon={AlertCircle} loading={!dash} value={dash?.attendance.late ?? '—'} hint={dash && <span className="text-xs text-muted-foreground">{dash.attendance.earlyLeaves} early leave{dash.attendance.earlyLeaves === 1 ? '' : 's'}</span>} />
          <StatTile label="Hours worked" icon={Timer} loading={!dash} value={dash ? dash.attendance.hoursWorked.toLocaleString('en-US') : '—'} hint={dash && <span className="text-xs text-muted-foreground">{dash.attendance.shifts} shift{dash.attendance.shifts === 1 ? '' : 's'}, breaks excluded</span>} />
          <StatTile label="Leave days approved" icon={CalendarClock} href="/portal/leave" loading={!dash} value={dash?.leave.approvedThisMonth ?? '—'} hint={dash && <span className="text-xs text-muted-foreground">{dash.leave.pending} pending</span>} />
        </div>
        {dash?.leads && (
          <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            <StatTile label="My open leads" icon={Inbox} href="/portal/leads?assigned=me&status=open" value={dash.leads.assignedOpen} hint={<span className="text-xs text-muted-foreground">{dash.leads.unclaimed} new unclaimed in the pool</span>} />
            <StatTile label="Follow-ups due" icon={AlarmClock} href="/portal/leads?assigned=me&followUp=overdue" value={dash.leads.overdue + dash.leads.dueToday} hint={<span className={dash.leads.overdue > 0 ? 'text-xs font-medium text-[var(--status-critical)]' : 'text-xs text-muted-foreground'}>{dash.leads.overdue} overdue</span>} />
            <StatTile label="Converted this month" icon={TrendingUp} value={dash.leads.convertedThisMonth} hint={<span className="text-xs text-muted-foreground">{dash.leads.workedThisMonth} leads updated</span>} />
            <StatTile label="My conversion rate" icon={CheckCircle2} value={percent(dash.leads.conversionRate)} hint={<span className="text-xs text-muted-foreground">All leads assigned to you</span>} />
          </div>
        )}
      </section>

      {/* Charts */}
      <section aria-label="Charts" className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {!dash ? (
          <div className="h-[300px] animate-pulse rounded-xl bg-muted lg:col-span-3" />
        ) : (
          <>
            <div className={dash.charts.leads ? 'min-w-0 lg:col-span-2' : 'min-w-0 lg:col-span-3'}>
              <HoursChart data={dash.charts.hours} />
            </div>
            {dash.charts.leads && (
              <StatusDonut
                data={dash.charts.leads.pipeline}
                title="My pipeline"
                description="Leads assigned to you, by stage"
                emptyTitle="No leads assigned to you yet"
              />
            )}
            {dash.charts.leads && (
              <div className="min-w-0 lg:col-span-3">
                <LeadAcquisitionChart
                  data={dash.charts.leads.received}
                  unitLabel="day"
                  types={dash.charts.leads.types}
                  title="Leads received"
                  description="New submissions per day for the forms you work, last 30 days"
                />
              </div>
            )}
          </>
        )}
      </section>

      {/* Quick actions */}
      <section aria-label="Quick actions" className="flex flex-wrap gap-2">
        {quickActions.map(({ href, label, icon: Icon }) => (
          <Button key={href} asChild variant="outline" size="sm" className="h-9 bg-card">
            <Link href={href}>
              <Icon className="size-4" /> {label}
            </Link>
          </Button>
        ))}
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {dash?.leads ? (
          <Panel
            title="My follow-ups"
            description="Due in the next 7 days"
            actions={
              <Link href="/portal/leads?assigned=me&followUp=scheduled&sort=followUp" className="text-xs font-medium text-muted-foreground hover:text-foreground">
                View all
              </Link>
            }
            bodyClassName="p-0"
          >
            {dash.leads.followUps.length === 0 ? (
              <EmptyState icon={CalendarClock} title="Nothing due this week" description="Schedule follow-ups from a lead's detail panel." />
            ) : (
              <ul className="divide-y">
                {dash.leads.followUps.map((f) => (
                  <li key={f.id}>
                    <Link href={`/portal/leads?lead=${f.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-muted/50">
                      <span className="min-w-0 flex-1 truncate text-sm font-medium">{f.name}</span>
                      <FollowUpLabel iso={f.followUpAt} status={f.status} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        ) : (
          <Panel title="Recent shifts" bodyClassName="p-0">
            {loading ? (
              <div className="h-32 animate-pulse rounded bg-muted m-5" />
            ) : records && records.length > 0 ? (
              <ul className="divide-y">
                {records.slice(0, 5).map((r) => (
                  <li key={r.id} className="flex items-center justify-between px-5 py-3 text-sm">
                    <span>
                      <span className="block font-medium">{new Date(r.shiftDate).toLocaleDateString(undefined, { timeZone: 'UTC' })}</span>
                      <span className="block text-xs text-muted-foreground">
                        {fmtTime(r.checkInAt)} – {r.checkOutAt ? fmtTime(r.checkOutAt) : 'still checked in'}
                      </span>
                    </span>
                    <StatusPill tone={r.status === 'LATE' ? 'warning' : 'good'}>{r.status === 'LATE' ? 'Late' : 'On time'}</StatusPill>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState icon={Clock} title="No shifts recorded yet" />
            )}
          </Panel>
        )}

        <Panel
          title="Announcements"
          actions={
            <Link href="/portal/announcements" className="text-xs font-medium text-muted-foreground hover:text-foreground">
              View all
            </Link>
          }
          bodyClassName="p-0"
        >
          {!dash ? (
            <div className="h-32 animate-pulse rounded bg-muted m-5" />
          ) : dash.announcements.length === 0 ? (
            <EmptyState icon={Megaphone} title="No announcements yet" />
          ) : (
            <ul className="divide-y">
              {dash.announcements.map((a) => (
                <li key={a.id} className="px-5 py-3">
                  <p className="text-sm font-medium">{a.title}</p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{a.body}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{timeAgo(a.createdAt)}</p>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <TeamOnline refreshKey={teamRefresh} />
      </div>

      {dash?.leads && records && records.length > 0 && (
        <Panel title="Recent shifts" actions={<Link href="/portal/attendance" className="text-xs font-medium text-muted-foreground hover:text-foreground">View all</Link>} bodyClassName="p-0">
          <ul className="divide-y sm:grid sm:grid-cols-2 sm:divide-y-0">
            {records.slice(0, 6).map((r) => (
              <li key={r.id} className="flex items-center justify-between border-b px-5 py-3 text-sm sm:odd:border-r">
                <span>
                  <span className="block font-medium">{new Date(r.shiftDate).toLocaleDateString(undefined, { timeZone: 'UTC' })}</span>
                  <span className="block text-xs text-muted-foreground">
                    {fmtTime(r.checkInAt)} – {r.checkOutAt ? fmtTime(r.checkOutAt) : 'still checked in'}
                  </span>
                </span>
                <span className="flex items-center gap-1.5">
                  {r.isEarlyLeave && <StatusPill tone="warning">Early leave</StatusPill>}
                  <StatusPill tone={r.status === 'LATE' ? 'warning' : 'good'}>{r.status === 'LATE' ? 'Late' : 'On time'}</StatusPill>
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      {dash?.leave.upcoming && dash.leave.upcoming.length > 0 && (
        <p className="text-xs text-muted-foreground">
          Upcoming approved leave:{' '}
          {dash.leave.upcoming
            .map((l) => `${l.type.replace(/_/g, ' ').toLowerCase()} ${formatDate(l.startDate, { timeZone: 'UTC' })} – ${formatDate(l.endDate, { timeZone: 'UTC' })}`)
            .join(' · ')}
        </p>
      )}
    </div>
  );
}
