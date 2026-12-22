'use client';

import { useEffect, useRef, useState } from 'react';
import { Crown, Radio, Trophy, WifiOff } from 'lucide-react';
import { BOARD_SIZE, type BoardEntry } from '@/lib/arcade';
import { SHIPS } from './game/loadout';
import { POLL_MS, getBoardSnapshot, refreshBoard, rowKey, useBoard, type BoardStatus } from './scoreboard';

const TABS = [
  { id: 'all', label: 'All time', empty: 'No scores yet. Post a run and take the top spot.' },
  { id: 'week', label: 'Last 7 days', empty: 'No runs in the last 7 days. Post one to lead the week.' },
] as const;

const pad = (n: number) => Math.floor(n).toString().padStart(7, '0');
const shipOf = (id: string) => SHIPS.find((s) => s.id === id);

/** "3m ago", measured on the server's clock so a wrong device clock can't skew it. */
function ago(at: string, now: string): string {
  const s = Math.max(0, (Date.parse(now) - Date.parse(at)) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86_400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86_400)}d ago`;
}

function StatusBadge({ status }: { status: BoardStatus }) {
  const base = 'gx-mono inline-flex shrink-0 items-center gap-1.5 border px-2 py-1 text-[9.5px] tracking-[0.22em] uppercase';
  if (status === 'live') {
    return (
      <span className={`${base} border-[#a020f0]/45 bg-[#a020f0]/10 text-(--gx-ink)`}>
        <span className="gx-pulse-dot h-1.5 w-1.5 rounded-full bg-[#c000ff] text-[#c000ff]" aria-hidden /> Live
      </span>
    );
  }
  if (status === 'offline') {
    return (
      <span className={`${base} border-(--gx-line) text-(--gx-fg-3)`}>
        <WifiOff className="h-3 w-3" /> Offline
      </span>
    );
  }
  return <span className={`${base} border-(--gx-line) text-(--gx-fg-3)`}>Connecting…</span>;
}

function YouTag() {
  return <span className="shrink-0 bg-[#a020f0] px-1 py-px text-[8px] font-bold tracking-[0.14em] text-white uppercase">You</span>;
}

function Diamond({ ship, size = 'h-2 w-2' }: { ship: string; size?: string }) {
  const s = shipOf(ship);
  // The outline keeps the pale Bastion diamond visible on the light theme's white card.
  return <span className={`${size} shrink-0 rotate-45 ring-1 ring-[#4b0082]/30 dark:ring-transparent`} style={{ background: s?.css ?? '#9b30ff' }} title={s?.name} aria-hidden />;
}

/** The global Rift Runner leaderboard beside the arcade cabinet. Refreshes itself while on screen. */
export default function Leaderboard({ className = '' }: { className?: string }) {
  const { status, boards, fresh, mine, best } = useBoard();
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('all');
  const ref = useRef<HTMLDivElement>(null);

  // Poll while the board is on (or near) the screen and the browser tab is
  // visible; while it is offline, only once a minute.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let near = false;
    const tick = () => {
      if (!near || document.visibilityState !== 'visible') return;
      void refreshBoard(getBoardSnapshot().status === 'offline' ? 60_000 : 5_000);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        const was = near;
        near = entry.isIntersecting;
        if (near && !was) tick();
      },
      { rootMargin: '800px 0px' },
    );
    io.observe(el);
    const timer = window.setInterval(tick, POLL_MS);
    document.addEventListener('visibilitychange', tick);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);

  const current = TABS.find((t) => t.id === tab) ?? TABS[0];
  const list: BoardEntry[] = boards ? boards[tab] : [];

  return (
    <div ref={ref} className={`gx-card flex flex-col p-5 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <p className="gx-display flex items-center gap-2 text-lg uppercase tracking-wide text-(--gx-fg)">
          <Trophy className="h-4 w-4 text-(--gx-ink)" /> High scores
        </p>
        <StatusBadge status={status} />
      </div>

      <div role="group" aria-label="Leaderboard period" className="mt-4 grid grid-cols-2 gap-1 border border-(--gx-line) p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`gx-mono py-1.5 text-[10px] tracking-[0.18em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#9b30ff] ${
              tab === t.id ? 'bg-[linear-gradient(135deg,#a020f0,#8000ff)] text-white' : 'text-(--gx-fg-2) hover:bg-(--gx-chip) hover:text-(--gx-fg)'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ol className="mt-3 space-y-1" aria-label={`${current.label} top ${BOARD_SIZE}`}>
        {Array.from({ length: BOARD_SIZE }, (_, i) => {
          const e = list[i];
          if (!e) {
            return (
              <li key={`empty-${i}`} className="gx-mono flex items-center gap-2.5 px-2 py-1.5 text-[12px] text-(--gx-fg-3)">
                <span className="flex w-5 justify-center">{i + 1}</span>
                <span className="w-9 tracking-[0.16em]">---</span>
                <span className="ml-auto tabular-nums">0000000</span>
              </li>
            );
          }
          const key = rowKey(e);
          const you = mine.has(e.id);
          return (
            <li
              key={key}
              className={`gx-mono flex items-center gap-2.5 px-2 py-1.5 text-[12px] ${i === 0 ? 'bg-(--gx-chip) text-(--gx-fg)' : 'text-(--gx-fg-2)'} ${
                you ? 'shadow-[inset_2px_0_0_#a020f0]' : ''
              } ${fresh.has(key) ? 'gx-flash' : ''}`}
            >
              <span className="flex w-5 justify-center text-(--gx-ink)">
                {i === 0 ? (
                  <>
                    <Crown className="h-3.5 w-3.5" aria-hidden />
                    <span className="sr-only">1</span>
                  </>
                ) : (
                  i + 1
                )}
              </span>
              <span className="w-9 font-bold tracking-[0.16em] text-(--gx-fg)">{e.name}</span>
              <Diamond ship={e.ship} />
              {you && <YouTag />}
              <span className={`ml-auto text-[10px] ${e.won ? 'font-bold text-(--gx-ink)' : 'text-(--gx-fg-3)'}`} title={e.won ? 'Sealed the rift' : undefined}>
                W{e.wave}
                {e.won && <span className="sr-only">, sealed the rift</span>}
              </span>
              <span className="tabular-nums text-(--gx-fg)">{pad(e.score)}</span>
            </li>
          );
        })}
      </ol>

      {status === 'live' && list.length === 0 && <p className="mt-3 text-[12.5px] leading-snug text-(--gx-fg-2)">{current.empty}</p>}
      {status === 'offline' && !boards && (
        <p className="mt-3 text-[12.5px] leading-snug text-(--gx-fg-2)">The live board can’t be reached right now. Your best run is kept on this device.</p>
      )}

      {boards && boards.recent.length > 0 && (
        <div className="mt-5 border-t border-(--gx-line) pt-4">
          <p className="gx-mono mb-2 flex items-center gap-2 text-[10px] tracking-[0.22em] text-(--gx-fg-3) uppercase">
            <Radio className="h-3.5 w-3.5 text-(--gx-ink)" /> Just played
          </p>
          <ul className="space-y-1">
            {boards.recent.map((e) => {
              const key = rowKey(e);
              return (
                <li key={key} className={`gx-mono flex items-center gap-2.5 px-2 py-1 text-[11.5px] text-(--gx-fg-2) ${fresh.has(key) ? 'gx-flash' : ''}`}>
                  <Diamond ship={e.ship} size="h-1.5 w-1.5" />
                  <span className="w-9 font-bold tracking-[0.16em] text-(--gx-fg)">{e.name}</span>
                  {mine.has(e.id) && <YouTag />}
                  <span className="tabular-nums">{pad(e.score)}</span>
                  <span className="ml-auto text-[10px] text-(--gx-fg-3)">{ago(e.at, boards.at)}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="mt-auto pt-5">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-(--gx-line) pt-3">
          <p className="gx-mono text-[9.5px] tracking-[0.18em] text-(--gx-fg-3) uppercase">
            {status === 'live' && boards
              ? `${boards.total.toLocaleString('en-US')} ${boards.total === 1 ? 'run' : 'runs'} posted`
              : status === 'offline'
                ? 'Retrying in a moment'
                : 'Initials only · no sign-up'}
          </p>
          {best > 0 && (
            <p className="gx-mono text-[9.5px] tracking-[0.18em] text-(--gx-fg-3) uppercase">
              Your best <span className="text-(--gx-fg)">{pad(best)}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
