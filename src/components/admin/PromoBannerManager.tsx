'use client';

import { useCallback, useEffect, useState } from 'react';
import { Eye, Pause, Pencil, Play, Plus, RotateCcw, Trash2, Wand2, CalendarRange } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import PromoBannerVisual from '@/components/PromoBannerVisual';
import { EmptyState, ErrorState, PageHeader, Panel, StatusPill, type PillTone } from '@/components/console/primitives';
import { BannerEditorDialog } from '@/components/promo/BannerEditorDialog';
import { AutomationPanel } from '@/components/promo/AutomationPanel';
import { ScheduleTimeline } from '@/components/promo/ScheduleTimeline';
import { US_EVENT_MAP, isUsEventKey } from '@/lib/promo/usEvents';
import { formatDateTime } from '@/lib/format';
import type { CampaignStatus } from '@/lib/promo/selection';
import type { BannerListResponse, PromoBannerRow } from '@/components/promo/types';

// Shared by /admin/promo-banners and /portal/promo-banners (PROMOTIONS
// role) — `apiBase` points at the matching, separately-authorized API.

const STATUS_META: Record<CampaignStatus, { label: string; tone: PillTone }> = {
  live: { label: 'Live now', tone: 'good' },
  queued: { label: 'Active · outranked', tone: 'info' },
  scheduled: { label: 'Scheduled', tone: 'brand' },
  paused: { label: 'Paused', tone: 'neutral' },
  completed: { label: 'Completed', tone: 'neutral' },
};

function windowLabel(b: Pick<PromoBannerRow, 'startDate' | 'endDate'>) {
  if (!b.startDate && !b.endDate) return 'No schedule — runs while active';
  const fmt = (iso: string) => formatDateTime(iso);
  return `${b.startDate ? fmt(b.startDate) : 'Now'} → ${b.endDate ? fmt(b.endDate) : 'until switched off'}`;
}

function sourceLabel(b: PromoBannerRow) {
  if (b.source !== 'AUTO') return `Manual · by ${b.createdByName}`;
  const ev = b.eventKey && isUsEventKey(b.eventKey) ? US_EVENT_MAP[b.eventKey].name : b.eventKey;
  return `Automatic · ${ev} ${b.eventYear ?? ''}${b.customizedAt ? ' · edited' : ''}`;
}

export default function PromoBannerManager({ apiBase }: { apiBase: string }) {
  const [list, setList] = useState<BannerListResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editor, setEditor] = useState<{ open: boolean; banner: PromoBannerRow | null }>({ open: false, banner: null });
  const [preview, setPreview] = useState<PromoBannerRow | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch(apiBase, { cache: 'no-store' });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load banners.');
      setList(json);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load banners.');
    }
  }, [apiBase]);

  useEffect(() => {
    load();
  }, [load]);

  const patchBanner = async (b: { id: string; title: string }, body: Record<string, unknown>, message: string) => {
    setBusyId(b.id);
    try {
      const res = await fetch(`${apiBase}/${b.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not update the banner.');
      toast.success(message, json.warning ? { description: json.warning } : undefined);
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not update the banner.');
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (b: PromoBannerRow) => {
    const confirmText =
      b.source === 'AUTO'
        ? `Remove “${b.title}”? It comes off the site immediately and won't be re-created for ${b.eventYear}. You can restore it later.`
        : `Delete “${b.title}” permanently? It comes off the site immediately if it's live.`;
    if (!window.confirm(confirmText)) return;
    setBusyId(b.id);
    try {
      const res = await fetch(`${apiBase}/${b.id}`, { method: 'DELETE' });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not delete the banner.');
      toast.success(json.softDeleted ? 'Campaign removed' : 'Banner deleted');
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not delete the banner.');
    } finally {
      setBusyId(null);
    }
  };

  const live = list?.banners.find((b) => b.id === list.liveId) ?? null;
  const groups: Array<{ title: string; statuses: CampaignStatus[] }> = [
    { title: 'Running now', statuses: ['live', 'queued'] },
    { title: 'Scheduled', statuses: ['scheduled'] },
    { title: 'Paused', statuses: ['paused'] },
  ];
  const completed = list?.banners.filter((b) => b.status === 'completed').sort((a, b) => (b.endDate ?? '').localeCompare(a.endDate ?? '')) ?? [];

  const row = (b: PromoBannerRow) => (
    <li key={b.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
      <span
        className="hidden size-10 shrink-0 items-center justify-center rounded-lg text-lg sm:flex"
        style={{ backgroundImage: `linear-gradient(135deg, ${b.colorFrom}, ${b.colorTo})` }}
        aria-hidden
      >
        {b.emoji}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate text-sm font-medium">
            <span className="sm:hidden" aria-hidden>{b.emoji} </span>
            {b.title}
          </p>
          <StatusPill tone={STATUS_META[b.status].tone}>{STATUS_META[b.status].label}</StatusPill>
        </div>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">{b.message}</p>
        <p className="mt-1 text-[11px] text-muted-foreground">
          {windowLabel(b)} · {sourceLabel(b)}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <Button size="sm" variant="ghost" onClick={() => setPreview(b)} aria-label={`Preview ${b.title}`}>
          <Eye className="size-3.5" />
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setEditor({ open: true, banner: b })} aria-label={`Edit ${b.title}`}>
          <Pencil className="size-3.5" />
        </Button>
        {b.status !== 'completed' && (
          <Button
            size="sm"
            variant="ghost"
            disabled={busyId === b.id}
            onClick={() => patchBanner(b, { isActive: !b.isActive }, b.isActive ? 'Banner paused' : 'Banner resumed')}
            aria-label={b.isActive ? `Pause ${b.title}` : `Resume ${b.title}`}
          >
            {b.isActive ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          </Button>
        )}
        <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-destructive" disabled={busyId === b.id} onClick={() => remove(b)} aria-label={`Delete ${b.title}`}>
          <Trash2 className="size-3.5" />
        </Button>
      </div>
    </li>
  );

  return (
    <div>
      <PageHeader
        title="Promotional banners"
        description="The site-wide banner on the public website. Only one shows at a time; it starts and expires on schedule by itself."
        actions={
          <Button size="sm" onClick={() => setEditor({ open: true, banner: null })}>
            <Plus className="size-4" /> New manual banner
          </Button>
        }
      />

      {error && !list && <ErrorState message={error} onRetry={load} />}

      <Panel className="mb-6" bodyClassName="p-0 overflow-hidden rounded-xl">
        {!list ? (
          <div className="h-16 animate-pulse bg-muted" />
        ) : live ? (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-2.5 text-xs">
              <span className="flex items-center gap-2 font-medium">
                <span className="size-2 animate-pulse rounded-full bg-[var(--status-good)]" aria-hidden /> Live on the website now
              </span>
              <span className="text-muted-foreground">
                {sourceLabel(live)} · {live.endDate ? `ends ${formatDateTime(live.endDate)}` : 'no end date'}
              </span>
            </div>
            <PromoBannerVisual banner={live} />
          </div>
        ) : (
          <p className="flex items-center gap-2 px-5 py-4 text-sm text-muted-foreground">
            <span className="size-2 rounded-full bg-muted-foreground/40" aria-hidden /> No banner is live on the website right now.
          </p>
        )}
      </Panel>

      <Tabs defaultValue="schedule">
        <TabsList>
          <TabsTrigger value="schedule">
            <CalendarRange className="size-3.5" /> Schedule
          </TabsTrigger>
          <TabsTrigger value="automation">
            <Wand2 className="size-3.5" /> Automation
          </TabsTrigger>
        </TabsList>

        <TabsContent value="schedule" className="mt-4 space-y-4">
          <Panel title="Next 12 months" description="Bars show when each banner is eligible to appear. The ringed bar is live now.">
            {list ? (
              <ScheduleTimeline banners={list.banners} liveId={list.liveId} onSelect={(b) => setPreview(b)} />
            ) : (
              <div className="h-40 animate-pulse rounded bg-muted" />
            )}
          </Panel>

          {list && list.banners.filter((b) => b.status !== 'completed').length === 0 && (
            <Panel>
              <EmptyState
                icon={CalendarRange}
                title="No banners scheduled"
                description="Create a manual banner, or turn on automatic US holiday campaigns in the Automation tab."
                action={
                  <Button size="sm" onClick={() => setEditor({ open: true, banner: null })}>
                    <Plus className="size-4" /> New manual banner
                  </Button>
                }
              />
            </Panel>
          )}

          {list &&
            groups.map((g) => {
              const items = list.banners.filter((b) => g.statuses.includes(b.status));
              if (items.length === 0) return null;
              return (
                <Panel key={g.title} title={g.title} description={`${items.length} banner${items.length === 1 ? '' : 's'}`} bodyClassName="p-0">
                  <ul className="divide-y">{items.map(row)}</ul>
                </Panel>
              );
            })}

          {list && list.removed.length > 0 && (
            <Panel title="Removed automatic campaigns" description="Won't be re-created for that year unless you restore them" bodyClassName="p-0">
              <ul className="divide-y">
                {list.removed.map((r) => (
                  <li key={r.id} className="flex items-center gap-3 px-5 py-3 text-sm">
                    <span aria-hidden>{r.emoji}</span>
                    <span className="min-w-0 flex-1 truncate">
                      {r.title} <span className="text-xs text-muted-foreground">· {r.eventYear}</span>
                    </span>
                    <Button size="sm" variant="outline" disabled={busyId === r.id} onClick={() => patchBanner(r, { restore: true }, 'Campaign restored')}>
                      <RotateCcw className="size-3.5" /> Restore
                    </Button>
                  </li>
                ))}
              </ul>
            </Panel>
          )}

          {completed.length > 0 && (
            <details className="rounded-xl border bg-card">
              <summary className="cursor-pointer select-none px-5 py-3 text-sm font-medium">Completed ({completed.length})</summary>
              <ul className="divide-y border-t">{completed.slice(0, 20).map(row)}</ul>
            </details>
          )}
        </TabsContent>

        <TabsContent value="automation" className="mt-4">
          <AutomationPanel apiBase={apiBase} onChanged={load} />
        </TabsContent>
      </Tabs>

      <BannerEditorDialog open={editor.open} onOpenChange={(open) => setEditor((e) => ({ ...e, open }))} banner={editor.banner} apiBase={apiBase} onSaved={load} />

      <Dialog open={Boolean(preview)} onOpenChange={(open) => !open && setPreview(null)}>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>{preview?.title}</DialogTitle>
            <DialogDescription>{preview ? `${windowLabel(preview)} · ${sourceLabel(preview)}` : ''}</DialogDescription>
          </DialogHeader>
          {preview && (
            <div className="overflow-hidden rounded-lg border">
              <PromoBannerVisual banner={preview} />
            </div>
          )}
          {preview && (
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setEditor({ open: true, banner: preview });
                  setPreview(null);
                }}
              >
                <Pencil className="size-3.5" /> Edit
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
