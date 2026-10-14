'use client';

import { useMemo, useState } from 'react';
import { CalendarRange } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { useStoredValue } from '@/hooks/useStoredValue';

export type RangePreset = 'today' | '7d' | '30d' | '90d' | 'month' | 'custom';

export interface DateRangeValue {
  preset: RangePreset;
  from: string; // ISO instant
  to: string; // ISO instant
}

const PRESETS: Array<{ id: Exclude<RangePreset, 'custom'>; label: string; short: string }> = [
  { id: 'today', label: 'Today', short: 'Today' },
  { id: '7d', label: 'Last 7 days', short: '7D' },
  { id: '30d', label: 'Last 30 days', short: '30D' },
  { id: '90d', label: 'Last 90 days', short: '90D' },
  { id: 'month', label: 'This month', short: 'Month' },
];

const STORAGE_KEY = 'console.dashboard.range';

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
function endOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);
}

export function rangeForPreset(preset: Exclude<RangePreset, 'custom'>, now = new Date()): DateRangeValue {
  const end = endOfDay(now);
  const days = { today: 0, '7d': 6, '30d': 29, '90d': 89 } as const;
  let start: Date;
  if (preset === 'month') start = new Date(now.getFullYear(), now.getMonth(), 1);
  else start = startOfDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - days[preset]));
  return { preset, from: start.toISOString(), to: end.toISOString() };
}

function toDateInput(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function describeRange(value: DateRangeValue): string {
  const preset = PRESETS.find((p) => p.id === value.preset);
  if (preset) return preset.label;
  const fmt = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  return `${fmt(value.from)} – ${fmt(value.to)}`;
}

function parseStoredRange(raw: string | null, fallback: Exclude<RangePreset, 'custom'>): DateRangeValue {
  if (raw) {
    try {
      const saved = JSON.parse(raw) as Partial<DateRangeValue>;
      if (saved.preset && saved.preset !== 'custom' && PRESETS.some((p) => p.id === saved.preset)) {
        return rangeForPreset(saved.preset);
      }
      if (saved.preset === 'custom' && saved.from && saved.to) return { preset: 'custom', from: saved.from, to: saved.to };
    } catch {
      // corrupt value — fall back to the default
    }
  }
  return rangeForPreset(fallback);
}

/** Restores the viewer's last choice (presets are recomputed for today). */
export function useStoredRange(defaultPreset: Exclude<RangePreset, 'custom'> = '30d') {
  const [raw, setRaw] = useStoredValue(STORAGE_KEY);
  // Keyed on the stored string so the range object (and the dashboard's
  // fetch) only changes when the choice actually changes.
  const value = useMemo(() => parseStoredRange(raw, defaultPreset), [raw, defaultPreset]);
  const update = (next: DateRangeValue) => setRaw(JSON.stringify(next));
  return [value, update] as const;
}

export function DateRangeFilter({ value, onChange }: { value: DateRangeValue; onChange: (v: DateRangeValue) => void }) {
  const [open, setOpen] = useState(false);
  const [fromDraft, setFromDraft] = useState(toDateInput(value.from));
  const [toDraft, setToDraft] = useState(toDateInput(value.to));
  const [error, setError] = useState<string | null>(null);

  // Start the custom-range fields from the current range each time it opens.
  const handleOpenChange = (next: boolean) => {
    if (next) {
      setFromDraft(toDateInput(value.from));
      setToDraft(toDateInput(value.to));
      setError(null);
    }
    setOpen(next);
  };

  const applyCustom = () => {
    if (!fromDraft || !toDraft) {
      setError('Pick both dates.');
      return;
    }
    const [fy, fm, fd] = fromDraft.split('-').map(Number);
    const [ty, tm, td] = toDraft.split('-').map(Number);
    const from = new Date(fy, fm - 1, fd);
    const to = new Date(ty, tm - 1, td, 23, 59, 59, 999);
    if (from > to) {
      setError('The start date must be before the end date.');
      return;
    }
    if (to.getTime() - from.getTime() > 400 * 86_400_000) {
      setError('Choose a range of up to 400 days.');
      return;
    }
    setError(null);
    onChange({ preset: 'custom', from: from.toISOString(), to: to.toISOString() });
    setOpen(false);
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex rounded-lg border bg-card p-0.5" role="group" aria-label="Date range">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onChange(rangeForPreset(p.id))}
            aria-pressed={value.preset === p.id}
            title={p.label}
            className={cn(
              'rounded-md px-2.5 py-1 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60',
              value.preset === p.id ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {p.short}
          </button>
        ))}
      </div>
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <Button variant={value.preset === 'custom' ? 'default' : 'outline'} size="sm" className="h-8">
            <CalendarRange className="size-3.5" />
            <span className="hidden sm:inline">{value.preset === 'custom' ? describeRange(value) : 'Custom'}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-72">
          <p className="mb-3 text-sm font-medium">Custom range</p>
          <div className="grid grid-cols-2 gap-2">
            <label className="text-xs text-muted-foreground">
              From
              <input type="date" value={fromDraft} onChange={(e) => setFromDraft(e.target.value)} className="mt-1 h-9 w-full rounded-md border bg-background px-2 text-sm text-foreground" />
            </label>
            <label className="text-xs text-muted-foreground">
              To
              <input type="date" value={toDraft} onChange={(e) => setToDraft(e.target.value)} className="mt-1 h-9 w-full rounded-md border bg-background px-2 text-sm text-foreground" />
            </label>
          </div>
          {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
          <Button size="sm" className="mt-3 w-full" onClick={applyCustom}>
            Apply range
          </Button>
        </PopoverContent>
      </Popover>
    </div>
  );
}
