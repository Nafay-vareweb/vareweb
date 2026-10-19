'use client';

import { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  History,
  KeyRound,
  LogIn,
  LogOut,
  Mail,
  MailCheck,
  MailX,
  Megaphone,
  MinusCircle,
  Pencil,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Upload,
  UserPlus,
  UserX,
  Wallet,
  XCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { EmptyState, ErrorState, PageHeader } from '@/components/console/primitives';

interface ActivityEntry {
  id: string;
  actorType: string;
  actorName: string;
  action: string;
  targetType: string | null;
  detail: unknown;
  ip: string | null;
  createdAt: string;
}

type LoadResult =
  | { key: string; ok: true; entries: ActivityEntry[]; total: number; page: number; pageCount: number }
  | { key: string; ok: false; error: string };

type Tone = 'neutral' | 'warning' | 'critical';

// Also the order of the event filter: sign-ins first, then each console area.
const EVENTS: Record<string, { label: string; icon: LucideIcon; tone?: Tone }> = {
  'auth.signed_in': { label: 'Signed in', icon: LogIn },
  'auth.sign_in_failed': { label: 'Failed sign-in', icon: ShieldAlert, tone: 'warning' },
  'auth.signed_out': { label: 'Signed out', icon: LogOut },
  'auth.password_changed': { label: 'Password changed', icon: KeyRound },
  'employee.created': { label: 'Employee added', icon: UserPlus },
  'employee.updated': { label: 'Employee updated', icon: Pencil },
  'employee.roles_changed': { label: 'Roles changed', icon: ShieldCheck },
  'employee.terminated': { label: 'Employee terminated', icon: UserX, tone: 'critical' },
  'employee.deleted': { label: 'Employee deleted', icon: Trash2, tone: 'critical' },
  'employee.bulk_imported': { label: 'Employees imported', icon: Upload },
  'attendance.resumed': { label: 'Check-in reopened', icon: RotateCcw },
  'attendance.deduction_applied': { label: 'Deduction applied', icon: MinusCircle },
  'leave.approved': { label: 'Leave approved', icon: CheckCircle2 },
  'leave.rejected': { label: 'Leave rejected', icon: XCircle },
  'payroll.generated': { label: 'Payroll generated', icon: Wallet },
  'payroll.edited': { label: 'Payroll edited', icon: Pencil },
  'payroll.finalized': { label: 'Payroll finalized', icon: BadgeCheck },
  'announcement.created': { label: 'Announcement posted', icon: Megaphone },
  'announcement.deleted': { label: 'Announcement deleted', icon: Trash2, tone: 'critical' },
  'client.created': { label: 'Client added', icon: Building2 },
  'client.updated': { label: 'Client updated', icon: Pencil },
  'client.project_status_changed': { label: 'Project status changed', icon: RefreshCw },
  'client.password_reset': { label: 'Client password reset', icon: KeyRound },
  'client.deleted': { label: 'Client deleted', icon: Trash2, tone: 'critical' },
  'email_template.updated': { label: 'Email edited', icon: Mail },
  'email_template.enabled': { label: 'Email turned on', icon: MailCheck },
  'email_template.disabled': { label: 'Email turned off', icon: MailX },
  'email_template.reset': { label: 'Email reset', icon: RotateCcw },
};

const TONE_CLASSES: Record<Tone, string> = {
  neutral: 'bg-muted text-muted-foreground',
  warning: 'bg-[color-mix(in_srgb,var(--status-warning)_18%,transparent)] text-amber-700 dark:text-amber-300',
  critical: 'bg-[color-mix(in_srgb,var(--status-critical)_14%,transparent)] text-[var(--status-critical)] dark:text-red-400',
};

const PAGE_SIZE = 25;

const WHEN_FORMAT = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

/** 'LeaveRequest' → 'leave request', 'ON_LEAVE' → 'on leave'. */
function humanize(value: string): string {
  return value
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[._]+/g, ' ')
    .trim()
    .toLowerCase();
}

function eventMeta(action: string) {
  const meta = EVENTS[action];
  if (meta) return { tone: 'neutral' as Tone, ...meta };
  const label = humanize(action);
  return { label: label.charAt(0).toUpperCase() + label.slice(1), icon: History, tone: 'neutral' as Tone };
}

function roleLabel(actorType: string): string {
  if (actorType === 'ADMIN') return 'admin';
  if (actorType === 'EMPLOYEE') return 'employee';
  return actorType.toLowerCase();
}

// One short phrase per entry: who or what it touched, or the new state.
function describeDetail(entry: ActivityEntry): string {
  const d: Record<string, unknown> =
    entry.detail && typeof entry.detail === 'object' && !Array.isArray(entry.detail) ? (entry.detail as Record<string, unknown>) : {};
  const text = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : null);
  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);

  if (entry.action.startsWith('auth.')) return text(d.reason) ?? 'auth';

  const status = text(d.status);
  if (status) return `→ ${humanize(status)}`;
  if (Array.isArray(d.roles)) return d.roles.length ? `→ ${d.roles.map((r) => humanize(String(r))).join(', ')}` : '→ no roles';

  const count = num(d.count);
  if (count !== null) {
    if (entry.action === 'payroll.generated') return `${count} ${count === 1 ? 'payslip' : 'payslips'}`;
    const total = num(d.total);
    return total !== null ? `${count} of ${total}` : String(count);
  }
  const amount = num(d.amount);
  if (amount !== null) return [`−${amount.toLocaleString('en-US')}`, text(d.note)].filter(Boolean).join(' · ');
  const net = num(d.netAmount);
  if (net !== null) return `net ${net.toLocaleString('en-US')}`;

  return text(d.name) ?? text(d.title) ?? (entry.targetType ? humanize(entry.targetType) : '—');
}

function EventIcon({ action }: { action: string }) {
  const { icon: Icon, tone } = eventMeta(action);
  return (
    <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full', TONE_CLASSES[tone])}>
      <Icon className="size-3.5" aria-hidden />
    </span>
  );
}

function DeleteButton({ entry, busy, onDelete }: { entry: ActivityEntry; busy: boolean; onDelete: (id: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onDelete(entry.id)}
      disabled={busy}
      aria-label={`Delete “${eventMeta(entry.action).label}” entry`}
      className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground outline-none transition-opacity hover:bg-muted hover:text-destructive focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/60 disabled:opacity-40 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
    >
      <Trash2 className="size-3.5" aria-hidden />
    </button>
  );
}

export default function AdminActivityPage() {
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(1);
  const [reloadToken, setReloadToken] = useState(0);
  const [result, setResult] = useState<LoadResult | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);

  // Each response is tagged with the request it answers, so a slow reply
  // for an old filter or page can never overwrite a newer one.
  const key = `${filter}|${page}|${reloadToken}`;
  useEffect(() => {
    let cancelled = false;
    const qs = new URLSearchParams({ page: String(page), pageSize: String(PAGE_SIZE) });
    if (filter) qs.set('action', filter);
    fetch(`/api/admin/hr/activity?${qs}`, { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        setResult(
          data.ok
            ? { key, ok: true, entries: data.entries, total: data.total, page: data.page, pageCount: data.pageCount }
            : { key, ok: false, error: data.error || 'Could not load the activity log.' }
        );
      })
      .catch(() => {
        if (!cancelled) setResult({ key, ok: false, error: 'Could not load the activity log. Check your connection and try again.' });
      });
    return () => {
      cancelled = true;
    };
  }, [key]);

  const loading = result?.key !== key;
  const data = result?.ok ? result : null;
  const currentPage = data?.page ?? page;
  const pageCount = data?.pageCount ?? 1;
  const reload = () => setReloadToken((n) => n + 1);

  const changeFilter = (action: string) => {
    setFilter(action);
    setPage(1);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this activity entry? This can't be undone.")) return;
    setDeletingId(id);
    await fetch(`/api/admin/hr/activity/${id}`, { method: 'DELETE' }).catch(() => {});
    setDeletingId(null);
    reload();
  };

  const handleClear = async () => {
    const scope = filter ? `every “${eventMeta(filter).label}” entry` : 'the whole activity log';
    if (!window.confirm(`Clear ${scope}? This can't be undone.`)) return;
    setClearing(true);
    await fetch(`/api/admin/hr/activity${filter ? `?action=${encodeURIComponent(filter)}` : ''}`, { method: 'DELETE' }).catch(() => {});
    setClearing(false);
    setPage(1);
    reload();
  };

  return (
    <div>
      <PageHeader
        title="Activity log"
        description="Every sign-in and change made in the dashboards — who did what, and when."
        actions={
          <div className="relative w-full shrink-0 sm:w-60">
            <select
              value={filter}
              onChange={(e) => changeFilter(e.target.value)}
              aria-label="Filter by event"
              className="h-10 w-full appearance-none rounded-lg border bg-card pl-3.5 pr-9 text-sm text-foreground outline-none transition-colors hover:border-foreground/25 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 dark:[color-scheme:dark]"
            >
              <option value="">All events</option>
              {Object.entries(EVENTS).map(([action, meta]) => (
                <option key={action} value={action}>
                  {meta.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          </div>
        }
      />

      {result && !result.ok && !loading ? (
        <ErrorState message={result.error} onRetry={reload} />
      ) : (
        <section
          aria-busy={loading}
          className="overflow-hidden rounded-2xl border bg-card shadow-[0_1px_2px_rgba(16,16,20,0.04)]"
        >
          {!data ? (
            <ActivitySkeleton />
          ) : data.entries.length === 0 ? (
            <EmptyState
              icon={History}
              title={filter ? `No “${eventMeta(filter).label}” events yet` : 'No activity yet'}
              description="Sign-ins and changes made in the admin console and employee portal will appear here."
              className="py-16"
            />
          ) : (
            <div className={cn('transition-opacity', loading && 'opacity-60')}>
              {/* Laptops and up: the full table. IP gets its own column once
                  there's room for it; until then it sits under the actor. */}
              <table className="hidden w-full text-left lg:table">
                <thead>
                  <tr className="border-b text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    <th scope="col" className="w-[26%] py-3.5 pl-5 pr-3 font-semibold">Event</th>
                    <th scope="col" className="w-[24%] px-3 py-3.5 font-semibold">Who</th>
                    <th scope="col" className="w-[18%] px-3 py-3.5 font-semibold">Details</th>
                    <th scope="col" className="hidden w-[14%] px-3 py-3.5 font-semibold xl:table-cell">IP</th>
                    <th scope="col" className="py-3.5 pl-3 pr-2 text-right font-semibold">When</th>
                    <th scope="col" className="w-11 py-3.5 pr-3">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.entries.map((entry) => {
                    const at = new Date(entry.createdAt);
                    return (
                      <tr key={entry.id} className="group border-b transition-colors last:border-0 hover:bg-muted/40">
                        <td className="py-4 pl-5 pr-3">
                          <div className="flex items-center gap-3">
                            <EventIcon action={entry.action} />
                            <span className="text-[13.5px] font-medium">{eventMeta(entry.action).label}</span>
                          </div>
                        </td>
                        <td className="px-3 py-4">
                          <p className="text-[13px] leading-5 [overflow-wrap:anywhere]">{entry.actorName}</p>
                          <p className="text-[11px] leading-4 text-muted-foreground">
                            {roleLabel(entry.actorType)}
                            {entry.ip && <span className="font-mono xl:hidden"> · {entry.ip}</span>}
                          </p>
                        </td>
                        <td className="px-3 py-4">
                          <p className="line-clamp-2 text-[13px] text-muted-foreground [overflow-wrap:anywhere]">{describeDetail(entry)}</p>
                        </td>
                        <td className="hidden whitespace-nowrap px-3 py-4 xl:table-cell">
                          <span className="font-mono text-xs text-muted-foreground">{entry.ip ?? '—'}</span>
                        </td>
                        <td className="whitespace-nowrap py-4 pl-3 pr-2 text-right text-[13px] text-muted-foreground tabular-nums">
                          <time dateTime={entry.createdAt}>{WHEN_FORMAT.format(at)}</time>
                        </td>
                        <td className="py-4 pr-3 text-right">
                          <DeleteButton entry={entry} busy={deletingId === entry.id} onDelete={handleDelete} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {/* Phones and tablets: one card per entry, same fields stacked. */}
              <ul className="divide-y lg:hidden">
                {data.entries.map((entry) => (
                  <li key={entry.id} className="group flex gap-3 px-4 py-4">
                    <EventIcon action={entry.action} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[13.5px] font-medium leading-7">{eventMeta(entry.action).label}</p>
                        <DeleteButton entry={entry} busy={deletingId === entry.id} onDelete={handleDelete} />
                      </div>
                      <p className="text-[13px] [overflow-wrap:anywhere]">
                        {entry.actorName} <span className="text-[11px] text-muted-foreground">· {roleLabel(entry.actorType)}</span>
                      </p>
                      <p className="mt-0.5 text-[13px] text-muted-foreground [overflow-wrap:anywhere]">{describeDetail(entry)}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                        <time dateTime={entry.createdAt} className="tabular-nums">
                          {WHEN_FORMAT.format(new Date(entry.createdAt))}
                        </time>
                        {entry.ip && <span className="font-mono">{entry.ip}</span>}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {data && (
            <footer className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 text-xs text-muted-foreground sm:px-5">
              <div className="flex items-center gap-2">
                <span className="tabular-nums">
                  {data.total.toLocaleString('en-US')} {data.total === 1 ? 'event' : 'events'}
                </span>
                {data.total > 0 && (
                  <>
                    <span aria-hidden>·</span>
                    <button
                      type="button"
                      onClick={handleClear}
                      disabled={clearing}
                      className="rounded outline-none hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring/60 disabled:opacity-50"
                    >
                      {clearing ? 'Clearing…' : filter ? 'Clear filtered' : 'Clear all'}
                    </button>
                  </>
                )}
              </div>
              <nav aria-label="Pagination" className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setPage(currentPage - 1)}
                  disabled={currentPage <= 1 || loading}
                  aria-label="Previous page"
                  className="inline-flex size-8 items-center justify-center rounded-md outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-40"
                >
                  <ChevronLeft className="size-4" aria-hidden />
                </button>
                <span className="px-2 text-[13px] tabular-nums text-foreground/80" aria-live="polite">
                  Page {currentPage} of {pageCount}
                </span>
                <button
                  type="button"
                  onClick={() => setPage(currentPage + 1)}
                  disabled={currentPage >= pageCount || loading}
                  aria-label="Next page"
                  className="inline-flex size-8 items-center justify-center rounded-md outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-40"
                >
                  <ChevronRight className="size-4" aria-hidden />
                </button>
              </nav>
            </footer>
          )}
        </section>
      )}
    </div>
  );
}

function ActivitySkeleton() {
  return (
    <div aria-hidden>
      <div className="hidden h-[45px] border-b lg:block" />
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 border-b px-4 py-4 last:border-0 sm:px-5">
          <div className="size-7 animate-pulse rounded-full bg-muted" />
          <div className="h-3.5 w-32 animate-pulse rounded bg-muted" />
          <div className="ml-auto hidden h-3.5 w-40 animate-pulse rounded bg-muted lg:block" />
          <div className="hidden h-3.5 w-24 animate-pulse rounded bg-muted lg:block" />
          <div className="h-3.5 w-28 animate-pulse rounded bg-muted" />
        </div>
      ))}
    </div>
  );
}
