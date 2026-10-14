'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Loader2, MailX, RefreshCw, RotateCw } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { EmptyState, ErrorState, Panel, StatusPill, type PillTone } from '@/components/console/primitives';
import { selectClassName } from '@/components/leads/leadUi';
import { timeAgo, formatDateTime } from '@/lib/format';

interface LogRow {
  id: string;
  kind: 'AUTO_REPLY' | 'INTERNAL' | 'TEST';
  templateKey: string | null;
  leadId: string | null;
  toAddress: string;
  subject: string;
  status: string;
  attempts: number;
  maxAttempts: number;
  nextAttemptAt: string | null;
  lastError: string | null;
  providerResponse: string | null;
  acceptedAt: string | null;
  createdAt: string;
}

const STATUS: Record<string, { label: string; tone: PillTone }> = {
  ACCEPTED: { label: 'Accepted', tone: 'good' },
  PENDING: { label: 'Queued', tone: 'info' },
  SENDING: { label: 'Sending', tone: 'info' },
  RETRY: { label: 'Retrying', tone: 'warning' },
  FAILED: { label: 'Failed', tone: 'critical' },
  SKIPPED: { label: 'Not sent', tone: 'neutral' },
};

const KIND_LABELS: Record<string, string> = { AUTO_REPLY: 'Confirmation', INTERNAL: 'Team alert', TEST: 'Test' };

export function EmailLogTable({ templateNames }: { templateNames: Record<string, string> }) {
  const [rows, setRows] = useState<LogRow[] | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [status, setStatus] = useState('');
  const [kind, setKind] = useState('');
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page) });
      if (status) params.set('status', status);
      if (kind) params.set('kind', kind);
      const res = await fetch(`/api/admin/email-logs?${params}`, { cache: 'no-store' });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load the log.');
      setRows(json.logs);
      setCounts(json.statusCounts);
      setPageCount(json.pageCount);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load the log.');
    } finally {
      setLoading(false);
    }
  }, [page, status, kind]);

  useEffect(() => {
    load();
  }, [load]);

  const resend = async (row: LogRow) => {
    if (!window.confirm(`Send this email to ${row.toAddress} again?${row.status === 'ACCEPTED' ? ' It was already accepted once, so they may get it twice.' : ''}`)) return;
    setBusy(row.id);
    try {
      const res = await fetch(`/api/admin/email-logs/${row.id}/resend`, { method: 'POST' });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Resend failed.');
      toast.success('Email accepted by the mail server');
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Resend failed.');
    } finally {
      setBusy(null);
    }
  };

  const processNow = async () => {
    setBusy('process');
    try {
      const res = await fetch('/api/admin/email-logs/process', { method: 'POST' });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || json.result?.error || 'Could not process the queue.');
      const d = json.result?.detail;
      toast.success('Queue processed', { description: d ? `${d.accepted ?? 0} accepted, ${d.retrying ?? 0} retrying, ${d.failed ?? 0} failed.` : json.note });
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not process the queue.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <Panel
      title="Delivery log"
      description="Every automated email, its status, and what the mail server answered"
      actions={
        <>
          <Button size="sm" variant="outline" onClick={processNow} disabled={busy === 'process'}>
            {busy === 'process' ? <Loader2 className="size-3.5 animate-spin" /> : <RotateCw className="size-3.5" />} Process queue
          </Button>
          <Button size="icon" variant="ghost" className="size-8" onClick={load} aria-label="Refresh log">
            <RefreshCw className={cn('size-3.5', loading && 'animate-spin')} />
          </Button>
        </>
      }
      bodyClassName="p-0"
    >
      <div className="flex flex-wrap items-center gap-2 border-b px-5 py-3">
        {['', 'ACCEPTED', 'PENDING', 'RETRY', 'FAILED', 'SKIPPED'].map((s) => (
          <button
            key={s || 'all'}
            type="button"
            aria-pressed={status === s}
            onClick={() => {
              setStatus(s);
              setPage(1);
            }}
            className={cn(
              'rounded-full border px-2.5 py-1 text-xs font-medium',
              status === s ? 'border-foreground/80 bg-foreground text-background' : 'bg-background text-foreground/80 hover:bg-muted'
            )}
          >
            {s ? STATUS[s].label : 'All'}
            {s && <span className="ml-1 tabular-nums opacity-70">{counts[s] ?? 0}</span>}
          </button>
        ))}
        <select
          aria-label="Email type"
          value={kind}
          onChange={(e) => {
            setKind(e.target.value);
            setPage(1);
          }}
          className={selectClassName('ml-auto')}
        >
          <option value="">All types</option>
          <option value="AUTO_REPLY">Confirmations</option>
          <option value="INTERNAL">Team alerts</option>
          <option value="TEST">Tests</option>
        </select>
      </div>

      {error && !rows ? (
        <div className="p-5">
          <ErrorState message={error} onRetry={load} />
        </div>
      ) : !rows ? (
        <div className="space-y-2 p-5">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-8 animate-pulse rounded bg-muted" />)}</div>
      ) : rows.length === 0 ? (
        <EmptyState icon={MailX} title="No emails yet" description="Form confirmations and team alerts will appear here as they're sent." />
      ) : (
        <>
          <div className={cn('overflow-x-auto transition-opacity', loading && 'opacity-60')}>
            <table className="w-full min-w-[820px] text-sm">
              <thead>
                <tr className="border-b text-left text-[12px] text-muted-foreground">
                  <th scope="col" className="px-5 py-2.5 font-medium">When</th>
                  <th scope="col" className="px-3 py-2.5 font-medium">Email</th>
                  <th scope="col" className="px-3 py-2.5 font-medium">Recipient</th>
                  <th scope="col" className="px-3 py-2.5 font-medium">Status</th>
                  <th scope="col" className="px-5 py-2.5 text-right font-medium"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {rows.map((r) => (
                  <tr key={r.id} className="align-top">
                    <td className="whitespace-nowrap px-5 py-3">
                      <span className="block text-[13px]" title={formatDateTime(r.createdAt)}>{timeAgo(r.createdAt)}</span>
                      <span className="block text-xs text-muted-foreground">{KIND_LABELS[r.kind] ?? r.kind}</span>
                    </td>
                    <td className="max-w-[320px] px-3 py-3">
                      <span className="block truncate text-[13px]" title={r.subject}>{r.subject}</span>
                      <span className="block text-xs text-muted-foreground">
                        {r.templateKey ? templateNames[r.templateKey] ?? r.templateKey : 'Internal alert'}
                        {r.leadId && (
                          <>
                            {' · '}
                            <Link href={`/admin/leads?lead=${r.leadId}`} className="underline-offset-2 hover:underline">
                              view lead
                            </Link>
                          </>
                        )}
                      </span>
                    </td>
                    <td className="max-w-[220px] truncate px-3 py-3 text-[13px]">{r.toAddress}</td>
                    <td className="max-w-[300px] px-3 py-3">
                      <StatusPill tone={STATUS[r.status]?.tone ?? 'neutral'}>{STATUS[r.status]?.label ?? r.status}</StatusPill>
                      <span className="mt-1 block text-[11px] text-muted-foreground">
                        {r.attempts} attempt{r.attempts === 1 ? '' : 's'}
                        {r.status === 'RETRY' && r.nextAttemptAt ? ` · next ${timeAgo(r.nextAttemptAt)}` : ''}
                      </span>
                      {r.lastError && r.status !== 'ACCEPTED' && (
                        <span className="mt-1 block text-[11px] text-muted-foreground" title={r.lastError}>
                          {r.lastError.length > 140 ? `${r.lastError.slice(0, 140)}…` : r.lastError}
                        </span>
                      )}
                      {r.status === 'ACCEPTED' && r.providerResponse && (
                        <span className="mt-1 block truncate text-[11px] text-muted-foreground" title={r.providerResponse}>
                          {r.providerResponse}
                        </span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-right">
                      {['FAILED', 'SKIPPED', 'ACCEPTED'].includes(r.status) && (
                        <Button size="sm" variant="ghost" disabled={busy === r.id} onClick={() => resend(r)}>
                          {busy === r.id ? <Loader2 className="size-3.5 animate-spin" /> : <RotateCw className="size-3.5" />} Resend
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-end gap-2 border-t px-5 py-3 text-sm">
            <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} aria-label="Previous page">
              <ChevronLeft className="size-4" />
            </Button>
            <span className="tabular-nums text-muted-foreground">
              {page} / {pageCount}
            </span>
            <Button size="sm" variant="outline" disabled={page >= pageCount} onClick={() => setPage((p) => p + 1)} aria-label="Next page">
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </>
      )}
    </Panel>
  );
}
