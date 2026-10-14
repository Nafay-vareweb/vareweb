'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight, Hand, Inbox, RefreshCw, Search, SearchX, X } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { EmptyState, ErrorState, PageHeader } from '@/components/console/primitives';
import {
  LEAD_TYPES,
  LEAD_TYPE_META,
  SELECTABLE_LEAD_STATUSES,
  formatFieldValue,
  leadStatusLabel,
  type LeadTypeId,
} from '@/lib/leads';
import { timeAgo } from '@/lib/format';
import { CopyLeadButton, FollowUpLabel, LeadTypeBadge, selectClassName, type LeadRecord } from '@/components/leads/leadUi';
import { LeadDetailSheet, type Assignee } from '@/components/leads/LeadDetailSheet';

interface ListResponse {
  leads: LeadRecord[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
  typeCounts: Record<string, number>;
  statusCounts: Record<string, number>;
  allowedTypes?: LeadTypeId[];
  me?: { id: string; name: string };
}

const FILTER_KEYS = ['q', 'type', 'status', 'assigned', 'followUp', 'sort', 'page', 'pageSize'] as const;
const POLL_MS = 30_000;

const PIPELINE = [
  { id: 'new', label: 'New' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'qualified', label: 'Qualified' },
  { id: 'converted', label: 'Converted' },
  { id: 'lost', label: 'Lost' },
  { id: 'fake', label: 'Spam' },
];

function leadDisplayName(lead: LeadRecord) {
  return lead.name || formatFieldValue(lead.payload.fullName) || lead.email || 'Unnamed lead';
}

export function LeadsWorkspace({ mode }: { mode: 'admin' | 'portal' }) {
  const apiBase = mode === 'admin' ? '/api/admin/leads' : '/api/portal/leads';
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo(() => {
    const f: Record<string, string> = {};
    for (const k of FILTER_KEYS) {
      const v = searchParams.get(k);
      if (v) f[k] = v;
    }
    return f;
  }, [searchParams]);
  const selectedId = searchParams.get('lead');
  const filterKey = JSON.stringify(filters);

  const [data, setData] = useState<ListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [assignees, setAssignees] = useState<Assignee[]>([]);
  const [detail, setDetail] = useState<LeadRecord | null>(null);
  const [searchDraft, setSearchDraft] = useState(filters.q ?? '');
  const [reloadTick, setReloadTick] = useState(0);
  const requestSeq = useRef(0);

  const updateUrl = useCallback(
    (patch: Record<string, string | null>, opts: { resetPage?: boolean } = {}) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [k, v] of Object.entries(patch)) {
        if (v === null || v === '') params.delete(k);
        else params.set(k, v);
      }
      if (opts.resetPage) params.delete('page');
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  // ── data ──────────────────────────────────────────────────────────────
  const load = useCallback(
    async (silent = false) => {
      const seq = ++requestSeq.current;
      if (!silent) setLoading(true);
      try {
        const params = new URLSearchParams(filters);
        params.set('tz', Intl.DateTimeFormat().resolvedOptions().timeZone);
        const res = await fetch(`${apiBase}?${params.toString()}`, { cache: 'no-store' });
        if (res.status === 403) {
          setForbidden(true);
          return;
        }
        const json = await res.json();
        if (seq !== requestSeq.current) return;
        if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load leads.');
        setData(json);
        setError(null);
      } catch (err) {
        if (seq !== requestSeq.current) return;
        if (!silent) setError(err instanceof Error ? err.message : 'Could not load leads.');
      } finally {
        if (seq === requestSeq.current) setLoading(false);
      }
    },
    [apiBase, filterKey]
  );

  useEffect(() => {
    load();
  }, [load, reloadTick]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') load(true);
    }, POLL_MS);
    return () => window.clearInterval(interval);
  }, [load]);

  useEffect(() => {
    if (mode !== 'admin') return;
    fetch('/api/admin/leads/assignees', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) setAssignees(d.assignees);
      })
      .catch(() => {});
  }, [mode]);

  // Debounced search → URL.
  useEffect(() => {
    setSearchDraft(filters.q ?? '');
  }, [filters.q]);
  useEffect(() => {
    const t = window.setTimeout(() => {
      if ((filters.q ?? '') !== searchDraft.trim()) updateUrl({ q: searchDraft.trim() || null }, { resetPage: true });
    }, 300);
    return () => window.clearTimeout(t);
  }, [searchDraft]);

  // Selected lead: use the list row instantly, then fetch the full record.
  useEffect(() => {
    if (!selectedId) {
      setDetail(null);
      return;
    }
    const fromList = data?.leads.find((l) => l.id === selectedId);
    if (fromList) setDetail(fromList);
    let cancelled = false;
    fetch(`${apiBase}/${selectedId}`, { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return;
        if (d.ok) setDetail(d.lead);
        else if (!fromList) {
          toast.error(d.error || 'Lead not found.');
          updateUrl({ lead: null });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [selectedId, apiBase]);

  const applyLeadUpdate = (lead: LeadRecord) => {
    setData((prev) => (prev ? { ...prev, leads: prev.leads.map((l) => (l.id === lead.id ? lead : l)) } : prev));
    if (detail?.id === lead.id) setDetail(lead);
  };

  const quickPatch = async (lead: LeadRecord, body: Record<string, unknown>, successMessage: string) => {
    const previous = lead;
    if (typeof body.status === 'string') applyLeadUpdate({ ...lead, status: body.status });
    try {
      const res = await fetch(`${apiBase}/${lead.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not save.');
      applyLeadUpdate(json.lead);
      toast.success(successMessage);
    } catch (err) {
      applyLeadUpdate(previous);
      toast.error(err instanceof Error ? err.message : 'Could not save.');
    }
  };

  // ── derived ──────────────────────────────────────────────────────────
  const allowedTypes: LeadTypeId[] = mode === 'admin' ? [...LEAD_TYPES] : (data?.allowedTypes ?? []);
  const me = data?.me ?? null;
  const hasFilters = FILTER_KEYS.some((k) => k !== 'sort' && k !== 'page' && k !== 'pageSize' && filters[k]);
  const totalAllTypes = Object.values(data?.typeCounts ?? {}).reduce((a, b) => a + b, 0);
  const page = data?.page ?? 1;
  const pageCount = data?.pageCount ?? 1;
  const pageSize = data?.pageSize ?? 25;
  const rangeStart = data && data.total > 0 ? (page - 1) * pageSize + 1 : 0;
  const rangeEnd = data ? Math.min(page * pageSize, data.total) : 0;

  if (forbidden) {
    return (
      <>
        <PageHeader title="Leads" />
        <EmptyState icon={Inbox} title="You don't have access to leads" description="Ask an admin to give you the Sales, Lead Generation or HR role." />
      </>
    );
  }

  return (
    <div>
      <PageHeader
        title="Leads"
        description={
          mode === 'admin'
            ? 'Every form submission from the website, with status, ownership and follow-ups.'
            : 'Leads you can work on. Claim an unassigned lead to make it yours.'
        }
        actions={
          <Button variant="outline" size="sm" onClick={() => setReloadTick((t) => t + 1)} disabled={loading}>
            <RefreshCw className={cn('size-3.5', loading && 'animate-spin')} /> Refresh
          </Button>
        }
      />

      {/* Pipeline strip */}
      <div className="mb-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {PIPELINE.map((s) => {
          const count = (data?.statusCounts[s.id] ?? 0) + (s.id === 'converted' ? data?.statusCounts.won ?? 0 : 0);
          const active = filters.status === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => updateUrl({ status: active ? null : s.id }, { resetPage: true })}
              aria-pressed={active}
              className={cn(
                'rounded-lg border bg-card px-3 py-2.5 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60',
                active ? 'border-primary/50 ring-1 ring-primary/30' : 'hover:border-foreground/15'
              )}
            >
              <span className="block text-[12px] text-muted-foreground">{s.label}</span>
              <span className="block text-lg font-semibold tabular-nums">{data ? count : '—'}</span>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="mb-3 rounded-xl border bg-card p-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchDraft}
              onChange={(e) => setSearchDraft(e.target.value)}
              placeholder="Search name, email, phone, company or message…"
              className="h-9 pl-8"
              aria-label="Search leads"
            />
            {searchDraft && (
              <button
                type="button"
                onClick={() => setSearchDraft('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:flex">
            <select
              aria-label="Filter by status"
              value={filters.status ?? ''}
              onChange={(e) => updateUrl({ status: e.target.value || null }, { resetPage: true })}
              className={selectClassName('h-9')}
            >
              <option value="">All statuses</option>
              <option value="open">Open (not closed)</option>
              {SELECTABLE_LEAD_STATUSES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by owner"
              value={filters.assigned ?? ''}
              onChange={(e) => updateUrl({ assigned: e.target.value || null }, { resetPage: true })}
              className={selectClassName('h-9')}
            >
              <option value="">Anyone</option>
              {mode === 'portal' && <option value="me">Assigned to me</option>}
              <option value="unassigned">Unassigned</option>
              <option value="assigned">Assigned</option>
              {mode === 'admin' &&
                assignees.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
            </select>
            <select
              aria-label="Filter by follow-up"
              value={filters.followUp ?? ''}
              onChange={(e) => updateUrl({ followUp: e.target.value || null }, { resetPage: true })}
              className={selectClassName('h-9')}
            >
              <option value="">Any follow-up</option>
              <option value="overdue">Overdue</option>
              <option value="today">Due today</option>
              <option value="upcoming">Next 7 days</option>
              <option value="scheduled">Has a follow-up</option>
              <option value="none">No follow-up</option>
            </select>
            <select
              aria-label="Sort"
              value={filters.sort ?? 'newest'}
              onChange={(e) => updateUrl({ sort: e.target.value === 'newest' ? null : e.target.value }, { resetPage: true })}
              className={selectClassName('h-9')}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="followUp">Follow-up date</option>
              <option value="name">Name A–Z</option>
              <option value="status">Status</option>
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <TypeChip label="All forms" count={totalAllTypes} active={!filters.type} onClick={() => updateUrl({ type: null }, { resetPage: true })} />
          {allowedTypes.map((t) => (
            <TypeChip
              key={t}
              label={LEAD_TYPE_META[t].label}
              color={`var(${LEAD_TYPE_META[t].seriesVar})`}
              count={data?.typeCounts[t] ?? 0}
              active={filters.type === t}
              onClick={() => updateUrl({ type: filters.type === t ? null : t }, { resetPage: true })}
            />
          ))}
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSearchDraft('');
                router.replace(pathname, { scroll: false });
              }}
              className="ml-auto text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {error && !data ? (
        <ErrorState message={error} onRetry={() => setReloadTick((t) => t + 1)} />
      ) : (
        <div className={cn('rounded-xl border bg-card transition-opacity', loading && data && 'opacity-60')} aria-busy={loading}>
          {!data ? (
            <div className="divide-y">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 px-4 py-3.5">
                  <div className="h-4 w-40 animate-pulse rounded bg-muted" />
                  <div className="h-4 w-24 animate-pulse rounded bg-muted" />
                  <div className="ml-auto h-7 w-24 animate-pulse rounded bg-muted" />
                </div>
              ))}
            </div>
          ) : data.leads.length === 0 ? (
            hasFilters ? (
              <EmptyState
                icon={SearchX}
                title="No leads match these filters"
                description="Try a different search or clear the filters."
                action={
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSearchDraft('');
                      router.replace(pathname, { scroll: false });
                    }}
                  >
                    Clear filters
                  </Button>
                }
              />
            ) : (
              <EmptyState icon={Inbox} title="No leads yet" description="New form submissions from the website will appear here automatically." />
            )
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-[12px] text-muted-foreground">
                      <th scope="col" className="px-4 py-2.5 font-medium">Lead</th>
                      <th scope="col" className="px-3 py-2.5 font-medium">Form</th>
                      <th scope="col" className="px-3 py-2.5 font-medium">Submitted</th>
                      <th scope="col" className="px-3 py-2.5 font-medium">Status</th>
                      <th scope="col" className="px-3 py-2.5 font-medium">Owner</th>
                      <th scope="col" className="px-3 py-2.5 font-medium">Follow-up</th>
                      <th scope="col" className="px-4 py-2.5 text-right font-medium">
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {data.leads.map((lead) => {
                      const lockedForMe = mode === 'portal' && !!lead.assignedTo && lead.assignedTo.id !== me?.id;
                      const service = formatFieldValue(lead.payload.serviceType);
                      return (
                        <tr key={lead.id} className={cn('group hover:bg-muted/40', selectedId === lead.id && 'bg-accent/50')}>
                          <td className="max-w-[260px] px-4 py-3">
                            <button
                              type="button"
                              onClick={() => updateUrl({ lead: lead.id })}
                              className="block max-w-full text-left outline-none focus-visible:underline"
                            >
                              <span className="block truncate font-medium">{leadDisplayName(lead)}</span>
                              <span className="block truncate text-xs text-muted-foreground">
                                {[lead.email, lead.phone].filter(Boolean).join(' · ') || '—'}
                              </span>
                            </button>
                          </td>
                          <td className="px-3 py-3">
                            <LeadTypeBadge type={lead.type} />
                            {service && <span className="mt-1 block max-w-[180px] truncate text-xs text-muted-foreground">{service}</span>}
                          </td>
                          <td className="whitespace-nowrap px-3 py-3">
                            <span className="block text-[13px]">
                              {new Date(lead.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                            <span className="block text-xs text-muted-foreground">{timeAgo(lead.createdAt)}</span>
                          </td>
                          <td className="px-3 py-3">
                            <select
                              aria-label={`Status for ${leadDisplayName(lead)}`}
                              value={lead.status}
                              disabled={lockedForMe}
                              onChange={(e) => quickPatch(lead, { status: e.target.value }, `Status set to ${leadStatusLabel(e.target.value)}`)}
                              className={selectClassName('w-[124px]')}
                            >
                              {SELECTABLE_LEAD_STATUSES.map((s) => (
                                <option key={s.id} value={s.id}>
                                  {s.label}
                                </option>
                              ))}
                              {lead.status === 'won' && <option value="won">Won</option>}
                            </select>
                          </td>
                          <td className="whitespace-nowrap px-3 py-3 text-[13px]">
                            {lead.assignedTo ? (
                              <span className={cn(lead.assignedTo.id === me?.id && 'font-medium')}>
                                {lead.assignedTo.id === me?.id ? 'You' : lead.assignedTo.name}
                              </span>
                            ) : mode === 'portal' ? (
                              <Button size="sm" variant="ghost" className="-ml-2 h-7" onClick={() => quickPatch(lead, { assign: 'me' }, 'Lead claimed — it’s yours')}>
                                <Hand className="size-3.5" /> Claim
                              </Button>
                            ) : (
                              <span className="text-muted-foreground">Unassigned</span>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-3 py-3">
                            <FollowUpLabel iso={lead.followUpAt} status={lead.status} />
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <CopyLeadButton lead={lead} label="Copy details" className="h-8" />
                              <Button size="sm" variant="ghost" className="h-8" onClick={() => updateUrl({ lead: lead.id })}>
                                View
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <ul className="divide-y md:hidden">
                {data.leads.map((lead) => {
                  const lockedForMe = mode === 'portal' && !!lead.assignedTo && lead.assignedTo.id !== me?.id;
                  return (
                    <li key={lead.id} className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <button type="button" onClick={() => updateUrl({ lead: lead.id })} className="min-w-0 text-left">
                          <span className="block truncate font-medium">{leadDisplayName(lead)}</span>
                          <span className="block truncate text-xs text-muted-foreground">{lead.email || lead.phone || '—'}</span>
                        </button>
                        <LeadTypeBadge type={lead.type} className="shrink-0" />
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
                        <span>{timeAgo(lead.createdAt)}</span>
                        <span>·</span>
                        <span>{lead.assignedTo ? (lead.assignedTo.id === me?.id ? 'You' : lead.assignedTo.name) : 'Unassigned'}</span>
                        {lead.followUpAt && <FollowUpLabel iso={lead.followUpAt} status={lead.status} />}
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <select
                          aria-label={`Status for ${leadDisplayName(lead)}`}
                          value={lead.status}
                          disabled={lockedForMe}
                          onChange={(e) => quickPatch(lead, { status: e.target.value }, `Status set to ${leadStatusLabel(e.target.value)}`)}
                          className={selectClassName('h-9 flex-1 min-w-[120px]')}
                        >
                          {SELECTABLE_LEAD_STATUSES.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.label}
                            </option>
                          ))}
                          {lead.status === 'won' && <option value="won">Won</option>}
                        </select>
                        <CopyLeadButton lead={lead} label="Copy" className="h-9" />
                        <Button size="sm" variant="outline" className="h-9" onClick={() => updateUrl({ lead: lead.id })}>
                          View
                        </Button>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Pagination */}
              <div className="flex flex-col items-center justify-between gap-3 border-t px-4 py-3 text-sm sm:flex-row">
                <p className="text-muted-foreground">
                  Showing <span className="font-medium text-foreground tabular-nums">{rangeStart}</span>–
                  <span className="font-medium text-foreground tabular-nums">{rangeEnd}</span> of{' '}
                  <span className="font-medium text-foreground tabular-nums">{data.total}</span>
                </p>
                <div className="flex items-center gap-2">
                  <select
                    aria-label="Rows per page"
                    value={String(pageSize)}
                    onChange={(e) => updateUrl({ pageSize: e.target.value === '25' ? null : e.target.value }, { resetPage: true })}
                    className={selectClassName()}
                  >
                    {[25, 50, 100].map((n) => (
                      <option key={n} value={n}>
                        {n} / page
                      </option>
                    ))}
                  </select>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={page <= 1}
                    onClick={() => updateUrl({ page: page - 1 <= 1 ? null : String(page - 1) })}
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="size-4" />
                  </Button>
                  <span className="tabular-nums text-muted-foreground">
                    {page} / {pageCount}
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={page >= pageCount}
                    onClick={() => updateUrl({ page: String(page + 1) })}
                    aria-label="Next page"
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      <LeadDetailSheet
        mode={mode}
        apiBase={apiBase}
        lead={detail}
        open={Boolean(selectedId)}
        onOpenChange={(open) => {
          if (!open) updateUrl({ lead: null });
        }}
        onUpdated={applyLeadUpdate}
        onDeleted={(id) => {
          setData((prev) => (prev ? { ...prev, leads: prev.leads.filter((l) => l.id !== id), total: prev.total - 1 } : prev));
          setReloadTick((t) => t + 1);
        }}
        assignees={assignees}
        me={me}
      />
    </div>
  );
}

function TypeChip({ label, count, active, onClick, color }: { label: string; count: number; active: boolean; onClick: () => void; color?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60',
        active ? 'border-foreground/80 bg-foreground text-background' : 'bg-background text-foreground/80 hover:bg-muted'
      )}
    >
      {color && <span className="size-2 rounded-full" style={{ background: color }} aria-hidden />}
      {label}
      <span className={cn('tabular-nums', active ? 'text-background/70' : 'text-muted-foreground')}>{count}</span>
    </button>
  );
}
