'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarClock, Loader2, Play, Wand2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { ErrorState, Panel, StatusPill } from '@/components/console/primitives';
import { selectClassName } from '@/components/leads/leadUi';
import { US_TIME_ZONES } from '@/lib/promo/usEvents';
import { PROMO_BANNER_PRESETS } from '@/lib/promoBannerThemes';
import { timeAgo } from '@/lib/format';
import type { AutomationOverview, AutomationSettings } from '@/components/promo/types';

function fmtInZone(iso: string, timeZone: string, withYear = false) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(withYear ? { year: 'numeric' } : {}), timeZone });
}

function fmtCivil(isoDate: string) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export function AutomationPanel({ apiBase, onChanged }: { apiBase: string; onChanged: () => void }) {
  const [data, setData] = useState<AutomationOverview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [running, setRunning] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [draft, setDraft] = useState<Pick<AutomationSettings, 'leadDays' | 'timeZone' | 'overlapStrategy' | 'manualOverridesAuto'> | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`${apiBase}/automation`, { cache: 'no-store' });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load automation settings.');
      setData(json);
      setDraft({
        leadDays: json.settings.leadDays,
        timeZone: json.settings.timeZone,
        overlapStrategy: json.settings.overlapStrategy,
        manualOverridesAuto: json.settings.manualOverridesAuto,
      });
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load automation settings.');
    }
  }, [apiBase]);

  useEffect(() => {
    load();
  }, [load]);

  const patch = async (body: Partial<AutomationSettings>, successMessage: string) => {
    setSaving(true);
    try {
      const res = await fetch(`${apiBase}/automation`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not save.');
      const created = json.report?.created?.length ?? 0;
      const retimed = json.report?.retimed?.length ?? 0;
      toast.success(successMessage, {
        description: json.report ? `${created} campaign${created === 1 ? '' : 's'} created, ${retimed} re-timed.` : undefined,
      });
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
      if (!res.ok || !json.ok) throw new Error(json.error || json.result?.error || 'The scheduler run failed.');
      const detail = json.result?.detail;
      toast.success('Scheduler finished', {
        description: detail?.enabled === false ? 'Automation is off, so nothing was scheduled.' : `${detail?.created?.length ?? 0} created, ${detail?.retimed?.length ?? 0} re-timed, ${detail?.errors?.length ?? 0} errors.`,
      });
      await load();
      onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'The scheduler run failed.');
    } finally {
      setRunning(false);
    }
  };

  const failedEvents = useMemo(() => {
    const lastRun = data?.runs.find((r) => r.status !== 'RUNNING');
    const map = new Map<string, string>();
    for (const e of lastRun?.detail?.errors ?? []) map.set(e.eventKey, e.error);
    return map;
  }, [data]);

  if (error && !data) return <ErrorState message={error} onRetry={load} />;
  if (!data || !draft) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" /> Loading automation…
      </div>
    );
  }

  const { settings } = data;
  const now = Date.now();
  const goingLiveNow = data.pending.filter((p) => new Date(p.start).getTime() <= now);
  const settingsDirty =
    draft.leadDays !== settings.leadDays ||
    draft.timeZone !== settings.timeZone ||
    draft.overlapStrategy !== settings.overlapStrategy ||
    draft.manualOverridesAuto !== settings.manualOverridesAuto;

  return (
    <div className="space-y-4">
      <Panel>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent">
              <Wand2 className="size-5 text-primary dark:text-[var(--console-brand-text)]" />
            </span>
            <div>
              <p className="font-medium">Automatic US holiday campaigns</p>
              <p className="mt-0.5 max-w-xl text-sm text-muted-foreground">
                When on, a banner is scheduled for each enabled event {settings.leadDays} days ahead and expires the night of the event — no manual date
                maths. Edited or removed campaigns are never overwritten.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <StatusPill tone={settings.enabled ? 'good' : 'neutral'}>{settings.enabled ? 'On' : 'Off'}</StatusPill>
            <Switch
              checked={settings.enabled}
              disabled={saving}
              onCheckedChange={(v) => (v ? setConfirmOpen(true) : patch({ enabled: false }, 'Automatic campaigns turned off'))}
              aria-label="Automatic US holiday campaigns"
            />
          </div>
        </div>
      </Panel>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent className="max-h-[90vh] overflow-y-auto">
          <AlertDialogHeader>
            <AlertDialogTitle>Turn on automatic campaigns?</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  This schedules {data.pending.length} campaign{data.pending.length === 1 ? '' : 's'} on the public website using the default copy (editable any time).
                  {goingLiveNow.length > 0 && (
                    <>
                      {' '}
                      <strong className="text-foreground">
                        {goingLiveNow.length} will go live immediately
                      </strong>{' '}
                      because {goingLiveNow.length === 1 ? 'its' : 'their'} window has already started.
                    </>
                  )}
                </p>
                <ul className="max-h-48 space-y-1 overflow-y-auto rounded-md border p-2">
                  {data.pending.map((p) => {
                    const ev = data.events.find((e) => e.key === p.eventKey);
                    return (
                      <li key={`${p.eventKey}-${p.eventYear}`} className="flex justify-between gap-3 text-xs">
                        <span className="text-foreground">
                          {ev ? PROMO_BANNER_PRESETS[ev.theme].emoji : ''} {ev?.name ?? p.eventKey} {p.eventYear}
                        </span>
                        <span>
                          {fmtInZone(p.start, settings.timeZone)} – {fmtInZone(p.end, settings.timeZone, true)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => patch({ enabled: true }, 'Automatic campaigns turned on')}>Turn on</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Panel title="Scheduling rules" description="Apply to every automatic campaign (existing ones that haven't started are re-timed)">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <label className="block">
            <span className="mb-1 block text-xs text-muted-foreground">Start this many days before each event</span>
            <Input
              type="number"
              min={1}
              max={90}
              value={draft.leadDays}
              onChange={(e) => setDraft({ ...draft, leadDays: Math.max(1, Math.min(90, Number(e.target.value) || 1)) })}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-muted-foreground">Time zone for start & end times</span>
            <select value={draft.timeZone} onChange={(e) => setDraft({ ...draft, timeZone: e.target.value })} className={selectClassName('h-9 w-full')}>
              {US_TIME_ZONES.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-muted-foreground">When campaigns overlap, show</span>
            <select
              value={draft.overlapStrategy}
              onChange={(e) => setDraft({ ...draft, overlapStrategy: e.target.value as AutomationSettings['overlapStrategy'] })}
              className={selectClassName('h-9 w-full')}
            >
              <option value="NEAREST_EVENT">The nearest upcoming event</option>
              <option value="PRIORITY">The highest priority</option>
            </select>
          </label>
          <label className="flex items-center gap-2.5 pt-5">
            <Switch checked={draft.manualOverridesAuto} onCheckedChange={(v) => setDraft({ ...draft, manualOverridesAuto: v })} />
            <span className="text-sm">Manual banners override automatic ones</span>
          </label>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            Campaigns start at 12:00 AM and end at 11:59 PM in the chosen time zone; daylight-saving changes are handled automatically.
          </p>
          <Button size="sm" disabled={!settingsDirty || saving} onClick={() => patch(draft, 'Scheduling rules saved')}>
            {saving && <Loader2 className="size-3.5 animate-spin" />} Save rules
          </Button>
        </div>
      </Panel>

      <Panel title="US events" description={`Next occurrence of each event, computed for ${settings.timeZone.replace('_', ' ')}`} bodyClassName="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b text-left text-[12px] text-muted-foreground">
                <th scope="col" className="px-5 py-2.5 font-medium">Event</th>
                <th scope="col" className="px-3 py-2.5 font-medium">Next date</th>
                <th scope="col" className="px-3 py-2.5 font-medium">Banner runs</th>
                <th scope="col" className="px-3 py-2.5 font-medium">Lead days</th>
                {settings.overlapStrategy === 'PRIORITY' && <th scope="col" className="px-3 py-2.5 font-medium">Priority</th>}
                <th scope="col" className="px-5 py-2.5 text-right font-medium">Enabled</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.events.map((ev) => {
                const failed = failedEvents.get(ev.key);
                return (
                  <tr key={ev.key} className={ev.enabled ? '' : 'text-muted-foreground'}>
                    <td className="px-5 py-3">
                      <span className="flex items-center gap-2 font-medium text-foreground">
                        <span aria-hidden>{PROMO_BANNER_PRESETS[ev.theme].emoji}</span> {ev.name}
                        {failed && (
                          <StatusPill tone="critical" className="ml-1">
                            Failed
                          </StatusPill>
                        )}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {ev.rule}
                        {ev.kind !== 'fixed' && ' · date moves each year'}
                      </span>
                      {failed && <span className="mt-1 block text-xs text-[var(--status-critical)]">{failed}</span>}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-[13px]">{ev.next ? fmtCivil(ev.next.eventDate) : '—'}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-[13px]">
                      {ev.next ? (
                        <>
                          {fmtInZone(ev.next.start, settings.timeZone)} – {fmtInZone(ev.next.end, settings.timeZone)}
                        </>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="px-3 py-3">
                      <Input
                        type="number"
                        min={1}
                        max={90}
                        defaultValue={ev.leadDaysOverride ?? ''}
                        placeholder={String(settings.leadDays)}
                        className="h-8 w-20"
                        aria-label={`Lead days for ${ev.name}`}
                        onBlur={(e) => {
                          const raw = e.target.value.trim();
                          const next = raw === '' ? null : Math.max(1, Math.min(90, Number(raw) || settings.leadDays));
                          if (next === ev.leadDaysOverride) return;
                          patch({ events: { [ev.key]: { leadDays: next } } }, `${ev.name} lead time updated`);
                        }}
                      />
                    </td>
                    {settings.overlapStrategy === 'PRIORITY' && (
                      <td className="px-3 py-3">
                        <Input
                          type="number"
                          min={-100}
                          max={100}
                          defaultValue={ev.priority}
                          className="h-8 w-20"
                          aria-label={`Priority for ${ev.name}`}
                          onBlur={(e) => {
                            const next = Math.max(-100, Math.min(100, Math.round(Number(e.target.value) || 0)));
                            if (next === ev.priority) return;
                            patch({ events: { [ev.key]: { priority: next } } }, `${ev.name} priority updated`);
                          }}
                        />
                      </td>
                    )}
                    <td className="px-5 py-3 text-right">
                      <Switch
                        checked={ev.enabled}
                        disabled={saving}
                        onCheckedChange={(v) => patch({ events: { [ev.key]: { enabled: v } } }, `${ev.name} ${v ? 'enabled' : 'disabled'}`)}
                        aria-label={`Schedule ${ev.name}`}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel
        title="Scheduler activity"
        description="Runs hourly in the background and right after any change here"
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
                    {(r.detail.created?.length ?? 0)} created · {(r.detail.retimed?.length ?? 0)} re-timed · {(r.detail.errors?.length ?? 0)} errors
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
