'use client';

import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import type { PromoBannerRow } from '@/components/promo/types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * 12-month Gantt of upcoming and running campaigns. Each bar spans the
 * campaign's live window; the vertical marker is "now". Bars carry each
 * banner's own gradient (its identity on the site) and a text label, so
 * nothing is encoded by color alone.
 */
export function ScheduleTimeline({ banners, liveId, onSelect }: { banners: PromoBannerRow[]; liveId: string | null; onSelect: (b: PromoBannerRow) => void }) {
  const { start, end, months, rows } = useMemo(() => {
    const now = new Date();
    const s = new Date(now.getFullYear(), now.getMonth(), 1);
    const e = new Date(now.getFullYear(), now.getMonth() + 12, 1);
    const m: Date[] = [];
    for (let i = 0; i < 12; i++) m.push(new Date(now.getFullYear(), now.getMonth() + i, 1));
    const r = banners
      .filter((b) => b.status !== 'completed')
      .filter((b) => {
        const bs = b.startDate ? new Date(b.startDate) : s;
        const be = b.endDate ? new Date(b.endDate) : e;
        return be >= s && bs <= e;
      })
      .sort((a, b) => (a.startDate ?? '').localeCompare(b.startDate ?? ''));
    return { start: s, end: e, months: m, rows: r };
  }, [banners]);

  const total = end.getTime() - start.getTime();
  const pct = (d: Date) => Math.max(0, Math.min(100, ((d.getTime() - start.getTime()) / total) * 100));
  const nowPct = pct(new Date());

  if (rows.length === 0) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Nothing scheduled in the next 12 months.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[720px]">
        <div className="grid grid-cols-[200px_1fr] text-[11px] text-muted-foreground">
          <div />
          <div className="relative h-6 border-b">
            {months.map((m, i) => (
              <span key={i} className="absolute top-1 -translate-x-0" style={{ left: `${pct(m)}%` }}>
                <span className="pl-1">{MONTHS[m.getMonth()]}</span>
                {m.getMonth() === 0 && <span className="pl-1 text-muted-foreground/70">{m.getFullYear()}</span>}
              </span>
            ))}
          </div>
        </div>
        <ul className="divide-y divide-border/60">
          {rows.map((b) => {
            const bs = b.startDate ? new Date(b.startDate) : start;
            const be = b.endDate ? new Date(b.endDate) : end;
            const left = pct(bs);
            const width = Math.max(0.8, pct(be) - left);
            const range = `${bs.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${b.endDate ? be.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'open-ended'}`;
            return (
              <li key={b.id} className="grid grid-cols-[200px_1fr] items-center">
                <button type="button" onClick={() => onSelect(b)} className="truncate py-2 pr-3 text-left text-[13px] hover:underline">
                  <span aria-hidden className="mr-1.5">{b.emoji}</span>
                  {b.title}
                </button>
                <div className="relative h-9">
                  {months.map((m, i) => (
                    <span key={i} className="absolute inset-y-0 w-px bg-[var(--chart-grid)]" style={{ left: `${pct(m)}%` }} aria-hidden />
                  ))}
                  <button
                    type="button"
                    onClick={() => onSelect(b)}
                    title={`${b.title}: ${range}`}
                    aria-label={`${b.title}, ${range}, ${b.status}`}
                    className={cn(
                      'absolute top-2 h-5 rounded-[4px] outline-none ring-offset-1 transition-opacity focus-visible:ring-2 focus-visible:ring-ring',
                      b.status === 'paused' && 'opacity-35',
                      b.status === 'queued' && 'opacity-70',
                      b.id === liveId && 'ring-2 ring-[var(--status-good)] ring-offset-background'
                    )}
                    style={{ left: `${left}%`, width: `${width}%`, backgroundImage: `linear-gradient(90deg, ${b.colorFrom}, ${b.colorTo})` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
        <div className="relative grid grid-cols-[200px_1fr]">
          <div />
          <div className="relative h-5">
            <span className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-[10px] font-medium text-[var(--status-critical)]" style={{ left: `${nowPct}%` }}>
              ▲ today
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
