'use client';

import { useCallback, useEffect, useState } from 'react';
import { CalendarClock, Loader2, Mail, Play } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { ErrorState, Panel, StatusPill, StatTile } from '@/components/console/primitives';
import { selectClassName } from '@/components/leads/leadUi';
import { US_TIME_ZONES } from '@/lib/promo/usEvents';
import { timeAgo } from '@/lib/format';
import type { AutomationOverview, NewsletterAutomationSettings } from '@/components/newsletter/types';

const WEEKDAYS = [
  { value: 0, label: 'Sun' },
  { value: 1, label: 'Mon' },
  { value: 2, label: 'Tue' },
  { value: 3, label: 'Wed' },
  { value: 4, label: 'Thu' },
  { value: 5, label: 'Fri' },
  { value: 6, label: 'Sat' },
];

function toggleDay(days: number[], day: number): number[] {
  return days.includes(day) ? days.filter((d) => d !== day) : [...days, day].sort();
}

export function NewsletterAutomationPanel({ apiBase, onChanged }: { apiBase: string; onChanged: () => void }) {
  const [data, setData] = useState<AutomationOverview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [running, setRunning] = useState(false);
  const [draft, setDraft] = useState<NewsletterAutomationSettings | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`${apiBase}/automation`, { cache: 'no-store' });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load automation settings.');
      setData(json);
      setDraft(json.settings);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load automation settings.');
    }
  }, [apiBase]);

  useEffect(() => {
    load();
  }, [load]);

  const patch = async (body: Partial<NewsletterAutomationSettings>, successMessage: string) => {
    setSaving(true);
    try {
      const res = await fetch(`${apiBase}/automation`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not save.');
      toast.success(successMessage);
      await load();
      onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not save.');
    } finally {
      setSaving(false);
    }
  };

  const runNow = async () => {
    setRunning(true);
    try {
      const res = await fetch(`${apiBase}/automation/run`, { method: 'POST' });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || json.result?.error || 'The run failed.');
      const detail = json.result?.detail;
      toast.success('Sequencer finished', {
        description: detail
          ? `${detail.welcome?.queued ?? 0} welcome email${detail.welcome?.queued === 1 ? '' : 's'} queued · broadcast ${detail.broadcast?.fired ? `sent to ${detail.broadcast.recipientsQueued}` : `skipped (${detail.broadcast?.skippedReason ?? 'n/a'})`}.`
          : undefined,
      });
      await load();
      onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'The run failed.');
    } finally {
      setRunning(false);
    }
  };

  if (error && !data) return <ErrorState message={error} onRetry={load} />;
  if (!data || !draft) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" /> Loading automation…
      </div>
    );
  }

  const { settings } = data;
  const dirty = JSON.stringify(draft) !== JSON.stringify(settings);
  const pendingCount = data.subscribersByStatus.PENDING_CONFIRM ?? 0;
  const activeCount = data.subscribersByStatus.ACTIVE ?? 0;

  return (
    <div className="space-y-4">
      <Panel>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent">
              <Mail className="size-5 text-primary dark:text-[var(--console-brand-text)]" />
            </span>
            <div>
              <p className="font-medium">Welcome series + ongoing cadence</p>
              <p className="mt-0.5 max-w-xl text-sm text-muted-foreground">
                While on, confirmed subscribers get day 2–7 of the welcome series automatically, then the next ready issue in the queue on each broadcast day. Day 1 and the confirm email always send,
                even while this is off.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <StatusPill tone={settings.enabled ? 'good' : 'neutral'}>{settings.enabled ? 'On' : 'Off'}</StatusPill>
            <Switch checked={settings.enabled} disabled={saving} onCheckedChange={(v) => patch({ enabled: v }, v ? 'Automation turned on' : 'Automation turned off')} aria-label="Newsletter automation" />
          </div>
        </div>
      </Panel>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatTile label="Awaiting confirmation" value={pendingCount} />
        <StatTile label="Active subscribers" value={activeCount} />
        <StatTile label="Ready in the queue" value={data.readyQueueDepth} hint={data.nextIssue ? <span className="truncate">Next: {data.nextIssue.subject}</span> : <span>No ready issue yet</span>} />
      </div>

      <Panel title="Schedule" description="Applies to welcome-series days and the ongoing broadcast alike">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-xs text-muted-foreground">Send hour</span>
            <Input
              type="number"
              min={0}
              max={23}
              value={draft.sendHour}
              onChange={(e) => setDraft({ ...draft, sendHour: Math.max(0, Math.min(23, Number(e.target.value) || 0)) })}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-muted-foreground">Time zone</span>
            <select value={draft.timeZone} onChange={(e) => setDraft({ ...draft, timeZone: e.target.value })} className={selectClassName('h-9 w-full')}>
              {US_TIME_ZONES.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-4">
          <span className="mb-1.5 block text-xs text-muted-foreground">Broadcast days (ongoing cadence only)</span>
          <div className="flex flex-wrap gap-1.5">
            {WEEKDAYS.map((d) => (
              <button
                key={d.value}
                type="button"
                onClick={() => setDraft({ ...draft, broadcastDays: toggleDay(draft.broadcastDays, d.value) })}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  draft.broadcastDays.includes(d.value) ? 'border-primary bg-primary text-primary-foreground' : 'border-input text-muted-foreground hover:border-foreground/30'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button size="sm" disabled={!dirty || saving} onClick={() => patch(draft, 'Schedule saved')}>
            {saving && <Loader2 className="size-3.5 animate-spin" />} Save schedule
          </Button>
        </div>
      </Panel>

      <Panel
        title="Sequencer activity"
        description="Runs every minute in the background"
        actions={
          <Button size="sm" variant="outline" onClick={runNow} disabled={running}>
            {running ? <Loader2 className="size-3.5 animate-spin" /> : <Play className="size-3.5" />} Run now
          </Button>
        }
        bodyClassName="p-0"
      >
        {data.runs.length === 0 ? (
          <p className="px-5 py-6 text-sm text-muted-foreground">
            <CalendarClock className="mr-1.5 inline size-4" /> No runs recorded yet.
          </p>
        ) : (
          <ul className="divide-y">
            {data.runs.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-5 py-3 text-sm">
                <StatusPill tone={r.status === 'SUCCESS' ? 'good' : r.status === 'FAILED' ? 'critical' : 'info'}>
                  {r.status === 'SUCCESS' ? 'Succeeded' : r.status === 'FAILED' ? 'Failed' : 'Running'}
                </StatusPill>
                <span className="text-muted-foreground">
                  {timeAgo(r.startedAt)} · {r.trigger === 'manual' ? 'run manually' : r.trigger === 'cron' ? 'external cron' : 'background schedule'}
                </span>
                {r.detail && (
                  <span className="text-xs text-muted-foreground">
                    {r.detail.welcome?.queued ?? 0} welcome emails queued · broadcast {r.detail.broadcast?.fired ? `sent to ${r.detail.broadcast.recipientsQueued}` : 'skipped'}
                  </span>
                )}
                {r.error && <span className="w-full text-xs text-[var(--status-critical)]">{r.error}</span>}
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}
