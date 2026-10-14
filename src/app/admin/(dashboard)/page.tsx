'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlarmClock,
  ArrowRight,
  CalendarCheck,
  ClipboardList,
  FileText,
  IdCard,
  Inbox,
  MailCheck,
  Megaphone,
  Newspaper,
  PartyPopper,
  Percent,
  RefreshCw,
  Send,
  Target,
  UserCheck,
  Users,
  Wallet,
  Activity as ActivityIcon,
  Pencil,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Delta, EmptyState, ErrorState, Meter, PageHeader, Panel, StatTile, StatusPill, compactNumber, percent } from '@/components/console/primitives';
import { DateRangeFilter, describeRange, useStoredRange } from '@/components/dashboard/DateRangeFilter';
import { LeadAcquisitionChart, StatusDonut, TrendChart, type SeriesPoint } from '@/components/dashboard/charts';
import { FollowUpLabel, LeadTypeBadge } from '@/components/leads/leadUi';
import { greeting, timeAgo, formatDate } from '@/lib/format';
import AttendanceTrendChart from '@/components/admin/AttendanceTrendChart';
import LeaveStatusChart from '@/components/admin/LeaveStatusChart';

interface Pair {
  current: number;
  previous: number;
}

interface DashboardData {
  range: { from: string; to: string; unit: 'day' | 'week' | 'month'; tz: string };
  kpis: {
    submissions: Pair;
    salesLeads: Pair;
    newUncontacted: number;
    contacted: number;
    qualified: number;
    converted: Pair;
    conversionRate: { current: number | null; previous: number | null };
    responseRate: number | null;
    newsletter: Pair;
    applications: Pair;
  };
  followUps: {
    overdue: number;
    dueToday: number;
    upcoming: number;
    items: Array<{ id: string; type: string; name: string; status: string; followUpAt: string; assignee: string | null }>;
  };
  series: SeriesPoint[];
  statusBreakdown: Array<{ status: string; label: string; count: number }>;
  byType: Array<{ type: string; label: string; count: number; previous: number }>;
  email: { total: number; accepted: number; failed: number; pending: number; skipped: number; autoReplies: number; internal: number; acceptanceRate: number | null };
  campaigns: {
    automationEnabled: boolean;
    live: { id: string; title: string; emoji: string; source: string; endDate: string | null; colorFrom: string; colorTo: string } | null;
    upcoming: Array<{ id: string; title: string; emoji: string; startDate: string; endDate: string | null; source: string }>;
  };
  blog: { publishedInRange: number; drafts: number; recent: Array<{ id: string; title: string; slug: string; publishedAt: string | null; author: string | null }> };
  activity: Array<{ id: string; kind: 'team' | 'lead' | 'content'; title: string; at: string; href: string }>;
  team: { employees: number; presentToday: number; onShiftNow: number; onBreakNow?: number; pendingLeaves: number; payrollStatus: string };
  target: { monthlyLeadTarget: number | null; monthToDate: number; monthLabel: string };
}

const ACTIVITY_ICONS = { team: Users, lead: Inbox, content: Newspaper } as const;

function TargetEditor({ value, onSaved }: { value: number | null; onSaved: (v: number | null) => void }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value ? String(value) : '');
  const [saving, setSaving] = useState(false);
  useEffect(() => setDraft(value ? String(value) : ''), [value]);

  const save = async (next: number | null) => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings/dashboard', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ monthlyLeadTarget: next }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error);
      onSaved(data.settings.monthlyLeadTarget);
      toast.success(next ? `Monthly target set to ${next} leads` : 'Monthly target removed');
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof Error && err.message ? err.message : "Couldn't save the target.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
          <Pencil className="size-3" /> {value ? 'Edit target' : 'Set target'}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64">
        <p className="text-sm font-medium">Monthly sales-lead target</p>
        <p className="mt-0.5 text-xs text-muted-foreground">Contact, consultation and mockup requests per calendar month.</p>
        <Input type="number" min={1} value={draft} onChange={(e) => setDraft(e.target.value)} className="mt-3" placeholder="e.g. 40" />
        <div className="mt-3 flex gap-2">
          <Button size="sm" className="flex-1" disabled={saving || !Number(draft)} onClick={() => save(Math.round(Number(draft)))}>
            Save
          </Button>
          {value && (
            <Button size="sm" variant="outline" disabled={saving} onClick={() => save(null)}>
              Remove
            </Button>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default function AdminDashboardPage() {
  const [range, setRange] = useStoredRange('30d');
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adminName, setAdminName] = useState<string | null>(null);
  const seq = useRef(0);
  // The greeting depends on the viewer's clock — render it after mount only.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);

  useEffect(() => {
    fetch('/api/admin/auth/me', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => d.ok && setAdminName(d.user.name?.split(' ')[0] ?? null))
      .catch(() => {});
  }, []);

  const load = useCallback(async () => {
    const mySeq = ++seq.current;
    setLoading(true);
    try {
      const params = new URLSearchParams({
        from: range.from,
        to: range.to,
        tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
      });
      const res = await fetch(`/api/admin/dashboard?${params}`, { cache: 'no-store' });
      const json = await res.json();
      if (mySeq !== seq.current) return;
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load the dashboard.');
      setData(json);
      setError(null);
    } catch (err) {
      if (mySeq === seq.current) setError(err instanceof Error ? err.message : 'Could not load the dashboard.');
    } finally {
      if (mySeq === seq.current) setLoading(false);
    }
  }, [range.from, range.to]);

  useEffect(() => {
    load();
  }, [load]);

  const k = data?.kpis;
  const unitLabel = data?.range.unit === 'week' ? 'week' : data?.range.unit === 'month' ? 'month' : 'day';
  const first = !data;

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${now ? greeting(now) : 'Welcome back'}${adminName ? `, ${adminName}` : ''}`}
        description={`Performance for ${describeRange(range).toLowerCase()}, compared with the previous period.`}
        actions={
          <>
            <DateRangeFilter value={range} onChange={setRange} />
            <Button variant="outline" size="icon" className="size-8" onClick={load} disabled={loading} aria-label="Refresh dashboard">
              <RefreshCw className={loading ? 'size-3.5 animate-spin' : 'size-3.5'} />
            </Button>
          </>
        }
        className="mb-0"
      />

      {error && <ErrorState message={error} onRetry={load} />}

      {/* Headline KPIs */}
      <section aria-label="Key metrics" className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <StatTile
          label="Form submissions"
          icon={Inbox}
          href="/admin/leads"
          loading={first}
          emphasis
          value={k ? compactNumber(k.submissions.current) : '—'}
          hint={k && <Delta current={k.submissions.current} previous={k.submissions.previous} />}
        />
        <StatTile
          label="Sales leads"
          icon={UserCheck}
          href="/admin/leads?status=open"
          loading={first}
          value={k ? compactNumber(k.salesLeads.current) : '—'}
          hint={k && <Delta current={k.salesLeads.current} previous={k.salesLeads.previous} />}
        />
        <StatTile
          label="Conversion rate"
          icon={Percent}
          loading={first}
          value={k ? percent(k.conversionRate.current, 1) : '—'}
          hint={
            k && k.conversionRate.current !== null && k.conversionRate.previous !== null ? (
              <Delta current={k.conversionRate.current} previous={k.conversionRate.previous} />
            ) : (
              <span className="text-xs text-muted-foreground">{k ? `${k.converted.current} converted` : ''}</span>
            )
          }
        />
        <StatTile
          label="Follow-ups due"
          icon={AlarmClock}
          href="/admin/leads?followUp=overdue"
          loading={first}
          value={data ? data.followUps.overdue + data.followUps.dueToday : '—'}
          hint={
            data && (
              <span className="text-xs">
                <span className={data.followUps.overdue > 0 ? 'font-medium text-[var(--status-critical)]' : 'text-muted-foreground'}>
                  {data.followUps.overdue} overdue
                </span>
                <span className="text-muted-foreground"> · {data.followUps.dueToday} later today</span>
              </span>
            )
          }
        />
      </section>

      <section aria-label="More metrics" className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <StatTile
          label="New — not yet contacted"
          icon={Send}
          href="/admin/leads?status=new"
          loading={first}
          value={k ? k.newUncontacted : '—'}
          hint={k && <span className="text-xs text-muted-foreground">{k.contacted} contacted · {k.qualified} qualified</span>}
        />
        <StatTile
          label="Newsletter signups"
          icon={Newspaper}
          href="/admin/leads?type=NEWSLETTER"
          loading={first}
          value={k ? k.newsletter.current : '—'}
          hint={k && <Delta current={k.newsletter.current} previous={k.newsletter.previous} />}
        />
        <StatTile
          label="Job applications"
          icon={IdCard}
          href="/admin/leads?type=CAREER"
          loading={first}
          value={k ? k.applications.current : '—'}
          hint={k && <Delta current={k.applications.current} previous={k.applications.previous} />}
        />
        <StatTile
          label="Emails accepted"
          icon={MailCheck}
          href="/admin/email-templates?tab=log"
          loading={first}
          value={data ? `${data.email.accepted}/${data.email.accepted + data.email.failed}` : '—'}
          hint={
            data && (
              <span className={data.email.failed > 0 ? 'text-xs font-medium text-[var(--status-critical)]' : 'text-xs text-muted-foreground'}>
                {data.email.failed > 0 ? `${data.email.failed} failed` : `${data.email.autoReplies} confirmations sent`}
              </span>
            )
          }
        />
      </section>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <LeadAcquisitionChart data={data?.series ?? []} unitLabel={unitLabel} loading={loading && !!data} />
        </div>
        <StatusDonut data={data?.statusBreakdown ?? []} loading={loading && !!data} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TrendChart data={data?.series ?? []} loading={loading && !!data} />
        </div>
        <Panel
          title="Targets & performance"
          description="Progress on what matters this period"
          actions={data && <TargetEditor value={data.target.monthlyLeadTarget} onSaved={(v) => setData((d) => (d ? { ...d, target: { ...d.target, monthlyLeadTarget: v } } : d))} />}
        >
          {!data ? (
            <div className="space-y-5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-9 animate-pulse rounded bg-muted" />
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {data.target.monthlyLeadTarget ? (
                <Meter
                  label={`Sales leads — ${data.target.monthLabel}`}
                  value={data.target.monthToDate}
                  max={data.target.monthlyLeadTarget}
                  display={`${data.target.monthToDate} / ${data.target.monthlyLeadTarget}`}
                  caption={
                    data.target.monthToDate >= data.target.monthlyLeadTarget
                      ? 'Target reached this month.'
                      : `${data.target.monthlyLeadTarget - data.target.monthToDate} to go this month.`
                  }
                  tone={data.target.monthToDate >= data.target.monthlyLeadTarget ? 'good' : 'brand'}
                />
              ) : (
                <div className="flex items-start gap-3 rounded-lg border border-dashed p-3">
                  <Target className="mt-0.5 size-4 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">
                    Set a monthly sales-lead target to track progress here. {data.target.monthToDate} so far in {data.target.monthLabel}.
                  </p>
                </div>
              )}
              <Meter
                label="Leads followed up"
                value={data.kpis.responseRate ?? 0}
                max={1}
                display={percent(data.kpis.responseRate)}
                caption="Sales leads moved past “New” (contacted or further)."
              />
              <Meter
                label="Conversion rate"
                value={data.kpis.conversionRate.current ?? 0}
                max={1}
                display={percent(data.kpis.conversionRate.current, 1)}
                caption={`${data.kpis.converted.current} of ${data.kpis.salesLeads.current} sales leads converted.`}
                tone="good"
              />
              <Meter
                label="Email acceptance"
                value={data.email.acceptanceRate ?? 0}
                max={1}
                display={data.email.acceptanceRate === null ? '—' : percent(data.email.acceptanceRate)}
                caption={
                  data.email.accepted + data.email.failed === 0
                    ? 'No emails sent in this period.'
                    : `${data.email.accepted} accepted by the mail server, ${data.email.failed} failed.`
                }
                tone={data.email.failed > 0 ? 'warning' : 'good'}
              />
            </div>
          )}
        </Panel>
      </div>

      {/* Work lists */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <Panel
          title="Follow-ups"
          description={data ? `${data.followUps.overdue} overdue · ${data.followUps.dueToday} later today · ${data.followUps.upcoming} this week` : undefined}
          actions={
            <Link href="/admin/leads?followUp=scheduled&sort=followUp" className="text-xs font-medium text-muted-foreground hover:text-foreground">
              View all
            </Link>
          }
          bodyClassName="p-0"
        >
          {!data ? (
            <div className="space-y-3 p-5">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-10 animate-pulse rounded bg-muted" />)}</div>
          ) : data.followUps.items.length === 0 ? (
            <EmptyState icon={CalendarCheck} title="No follow-ups due" description="Schedule follow-ups from any lead's detail panel." />
          ) : (
            <ul className="divide-y">
              {data.followUps.items.map((f) => (
                <li key={f.id}>
                  <Link href={`/admin/leads?lead=${f.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-muted/50">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{f.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{f.assignee ? `Owner: ${f.assignee}` : 'Unassigned'}</p>
                    </div>
                    <FollowUpLabel iso={f.followUpAt} status={f.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel
          title="Recent activity"
          actions={
            <Link href="/admin/hr/activity" className="text-xs font-medium text-muted-foreground hover:text-foreground">
              Activity log
            </Link>
          }
          bodyClassName="p-0"
        >
          {!data ? (
            <div className="space-y-3 p-5">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-8 animate-pulse rounded bg-muted" />)}</div>
          ) : data.activity.length === 0 ? (
            <EmptyState icon={ActivityIcon} title="No activity yet" />
          ) : (
            <ul className="divide-y">
              {data.activity.map((a) => {
                const Icon = ACTIVITY_ICONS[a.kind];
                return (
                  <li key={a.id}>
                    <Link href={a.href} className="flex items-start gap-3 px-5 py-3 hover:bg-muted/50">
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-muted">
                        <Icon className="size-3.5 text-muted-foreground" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm leading-snug">{a.title}</span>
                        <span className="block text-xs text-muted-foreground">{timeAgo(a.at)}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>

        <div className="space-y-4">
          <Panel
            title="Promotions"
            actions={
              <Link href="/admin/promo-banners" className="text-xs font-medium text-muted-foreground hover:text-foreground">
                Manage
              </Link>
            }
          >
            {!data ? (
              <div className="h-24 animate-pulse rounded bg-muted" />
            ) : (
              <div className="space-y-3">
                {data.campaigns.live ? (
                  <div className="rounded-lg p-3 text-white" style={{ backgroundImage: `linear-gradient(120deg, ${data.campaigns.live.colorFrom}, ${data.campaigns.live.colorTo})` }}>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-white/80">Live on the site</p>
                    <p className="mt-0.5 text-sm font-semibold">
                      {data.campaigns.live.emoji} {data.campaigns.live.title}
                    </p>
                    {data.campaigns.live.endDate && <p className="text-xs text-white/80">Ends {formatDate(data.campaigns.live.endDate)}</p>}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No banner is live right now.</p>
                )}
                {data.campaigns.upcoming.length > 0 && (
                  <ul className="space-y-2">
                    {data.campaigns.upcoming.map((c) => (
                      <li key={c.id} className="flex items-center gap-2 text-sm">
                        <span aria-hidden>{c.emoji}</span>
                        <span className="min-w-0 flex-1 truncate">{c.title}</span>
                        <span className="text-xs text-muted-foreground">{formatDate(c.startDate, { year: undefined })}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <PartyPopper className="size-3.5" />
                  Automatic holiday campaigns:{' '}
                  <StatusPill tone={data.campaigns.automationEnabled ? 'good' : 'neutral'}>{data.campaigns.automationEnabled ? 'On' : 'Off'}</StatusPill>
                </div>
              </div>
            )}
          </Panel>

          <Panel
            title="Blog"
            description={data ? `${data.blog.publishedInRange} published this period · ${data.blog.drafts} drafts` : undefined}
            actions={
              <Link href="/admin/blogs/new" className="text-xs font-medium text-muted-foreground hover:text-foreground">
                New post
              </Link>
            }
            bodyClassName="p-0"
          >
            {!data ? (
              <div className="h-24 animate-pulse rounded bg-muted m-5" />
            ) : data.blog.recent.length === 0 ? (
              <EmptyState icon={FileText} title="No published posts yet" />
            ) : (
              <ul className="divide-y">
                {data.blog.recent.slice(0, 4).map((p) => (
                  <li key={p.id}>
                    <Link href={`/admin/blogs/${p.id}/edit`} className="block px-5 py-2.5 hover:bg-muted/50">
                      <span className="block truncate text-sm">{p.title}</span>
                      <span className="block text-xs text-muted-foreground">
                        {p.publishedAt ? formatDate(p.publishedAt) : '—'}
                        {p.author ? ` · ${p.author}` : ''}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>

      {/* Submissions by form */}
      <Panel title="Submissions by form" description="This period vs the previous one" bodyClassName="p-0">
        {!data ? (
          <div className="h-32 animate-pulse rounded bg-muted m-5" />
        ) : (
          <ul className="divide-y">
            {data.byType.map((t) => {
              const max = Math.max(1, ...data.byType.map((b) => b.count));
              return (
                <li key={t.type}>
                  <Link href={`/admin/leads?type=${t.type}`} className="grid grid-cols-[140px_1fr_auto] items-center gap-4 px-5 py-3 hover:bg-muted/50 sm:grid-cols-[180px_1fr_160px]">
                    <LeadTypeBadge type={t.type} className="justify-self-start" />
                    <div className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
                      <div className="h-full rounded-full bg-[var(--pipeline-3)]" style={{ width: `${(t.count / max) * 100}%` }} />
                    </div>
                    <div className="flex items-center justify-end gap-3">
                      <span className="text-sm font-semibold tabular-nums">{t.count}</span>
                      <span className="hidden sm:inline">
                        <Delta current={t.count} previous={t.previous} label="" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>

      {/* Team */}
      <section aria-label="Team">
        <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Team today</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          <StatTile label="Employees" icon={IdCard} href="/admin/hr/employees" loading={first} value={data?.team.employees ?? '—'} />
          <StatTile label="Present today" icon={CalendarCheck} href="/admin/hr/attendance" loading={first} value={data?.team.presentToday ?? '—'} />
          <StatTile
            label="On shift now"
            icon={Users}
            href="/admin/hr/attendance"
            loading={first}
            value={data?.team.onShiftNow ?? '—'}
            hint={
              data && data.team.onShiftNow > 0 ? (
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className={data.team.onBreakNow ? 'size-1.5 rounded-full bg-[var(--status-warning)]' : 'size-1.5 rounded-full bg-[var(--status-good)]'} aria-hidden />
                  {data.team.onBreakNow ? `${data.team.onBreakNow} on break` : 'Everyone working'}
                </span>
              ) : undefined
            }
          />
          <StatTile label="Pending leave" icon={ClipboardList} href="/admin/hr/leave-requests" loading={first} value={data?.team.pendingLeaves ?? '—'} />
          <StatTile label="Payroll this month" icon={Wallet} href="/admin/hr/salary" loading={first} value={<span className="text-lg">{data?.team.payrollStatus ?? '—'}</span>} />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <AttendanceTrendChart />
          <LeaveStatusChart />
        </div>
      </section>

      <div className="flex justify-end">
        <Link href="/admin/hr/announcements" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
          <Megaphone className="size-3.5" /> Post an announcement <ArrowRight className="size-3" />
        </Link>
      </div>
    </div>
  );
}
