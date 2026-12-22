'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { Trophy } from 'lucide-react';
import { ACHIEVEMENTS, TROPHY_EVENT, getUnlocked, type Achievement, type AchievementId, type TrophyEventDetail } from './achievements';

function subscribe(onChange: () => void) {
  window.addEventListener(TROPHY_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(TROPHY_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}
const snapshot = () => [...getUnlocked()].sort().join(',');
const serverSnapshot = () => '';

/** The set of trophies this visitor has earned, kept in sync across the page. */
export function useTrophies(): Set<AchievementId> {
  const key = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  return useMemo(() => new Set(key ? (key.split(',') as AchievementId[]) : []), [key]);
}

/** Pop-up toasts announcing each new trophy. */
export function TrophyToasts() {
  const [toasts, setToasts] = useState<{ key: number; a: Achievement }[]>([]);

  useEffect(() => {
    let n = 0;
    const timers = new Set<number>();
    const onTrophy = (e: Event) => {
      const id = (e as CustomEvent<TrophyEventDetail>).detail?.id;
      const a = ACHIEVEMENTS.find((x) => x.id === id);
      if (!a) return;
      const key = ++n;
      setToasts((t) => [...t.slice(-2), { key, a }]);
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        setToasts((t) => t.filter((x) => x.key !== key));
      }, 4300);
      timers.add(timer);
    };
    window.addEventListener(TROPHY_EVENT, onTrophy);
    return () => {
      window.removeEventListener(TROPHY_EVENT, onTrophy);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-3 z-[70] flex w-[min(21rem,calc(100vw-1.5rem))] flex-col gap-2 sm:right-5"
      style={{ top: 'calc(var(--vareweb-banner-h, 0px) + 5.5rem)' }}
    >
      {toasts.map(({ key, a }) => (
        <div key={key} className="gx-toast gx-frame gx-clip-sm shadow-[0_18px_40px_-18px_rgba(128,0,255,0.6)]">
          <div className="gx-clip-sm flex items-center gap-3 bg-(--gx-surface) px-3.5 py-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#c000ff,#8000ff)] text-white shadow-[0_0_18px_rgba(192,0,255,0.55)]">
              <Trophy className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[9px] font-bold tracking-[0.24em] text-(--gx-ink) uppercase">Achievement unlocked · +{a.xp} XP</p>
              <p className="truncate text-sm font-extrabold text-(--gx-fg)">{a.title}</p>
              <p className="truncate text-xs text-(--gx-fg-3)">{a.desc}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
