import { useSyncExternalStore } from 'react';
import type { ArcadeShip, BoardEntry, Boards } from '@/lib/arcade';

// The arcade's live leaderboard on the client. One shared snapshot holds the
// global boards (polled from /api/arcade/scores), this device's best score and
// the runs posted from it (marked "you"). The module also keeps the token of
// the run in play, which the score API needs before it accepts a post.

export type BoardStatus = 'loading' | 'live' | 'offline';

export type BoardSnapshot = {
  status: BoardStatus;
  boards: Boards | null;
  /** Rows (by rowKey) that arrived with the latest refresh, to animate in. */
  fresh: ReadonlySet<string>;
  /** This device's best score. */
  best: number;
  /** Ids of the runs posted from this device. */
  mine: ReadonlySet<string>;
};

export type RunPost = { name: string; score: number; wave: number; kills: number; seconds: number; ship: ArcadeShip; won: boolean };

export type PostResult =
  | { ok: true; id: string; rank: number; total: number }
  | { ok: false; error: string; field?: 'name'; offline?: boolean };

export const POLL_MS = 20_000;

const BEST_KEY = 'gx-rift-best';
const MINE_KEY = 'gx-rift-mine';
const NAME_KEY = 'gx-rift-initials';

/** Changes whenever a run's entry changes, so an improved run animates in again. */
export const rowKey = (e: BoardEntry) => `${e.id}@${e.at}`;

const NONE: ReadonlySet<string> = new Set();
const SERVER: BoardSnapshot = { status: 'loading', boards: null, fresh: NONE, best: 0, mine: NONE };

let snap = SERVER;
let localLoaded = false;
let lastFetch = 0;
let inflight: Promise<void> | null = null;
let runToken: Promise<string | null> | null = null;
const listeners = new Set<() => void>();

function update(next: Partial<BoardSnapshot>) {
  snap = { ...snap, ...next };
  listeners.forEach((fn) => fn());
}

function readStored(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable (private mode); the board still works for this visit.
  }
}

function loadLocal() {
  if (localLoaded || typeof window === 'undefined') return;
  localLoaded = true;
  const best = Number(readStored(BEST_KEY)) || 0;
  const mine = readStored(MINE_KEY);
  snap = { ...snap, best, mine: new Set(Array.isArray(mine) ? mine.filter((id): id is string => typeof id === 'string') : []) };
}

function toEntries(v: unknown): BoardEntry[] {
  return Array.isArray(v) ? v.filter((e) => typeof e?.id === 'string' && typeof e?.score === 'number') : [];
}

function toBoards(v: unknown): Boards | null {
  if (!v || typeof v !== 'object') return null;
  const b = v as Record<string, unknown>;
  return {
    all: toEntries(b.all),
    week: toEntries(b.week),
    recent: toEntries(b.recent),
    total: Number(b.total) || 0,
    at: typeof b.at === 'string' ? b.at : new Date().toISOString(),
  };
}

function applyBoards(boards: Boards, extra: Partial<BoardSnapshot> = {}) {
  const keys = (b: Boards) => [...b.all, ...b.week, ...b.recent].map(rowKey);
  const before = snap.boards ? new Set(keys(snap.boards)) : null;
  const fresh = before ? new Set(keys(boards).filter((k) => !before.has(k))) : NONE;
  update({ ...extra, status: 'live', boards, fresh });
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** The current snapshot, for code outside React (e.g. the game's callbacks). */
export function getBoardSnapshot(): BoardSnapshot {
  loadLocal();
  return snap;
}

const getServerSnapshot = () => SERVER;

/** The shared leaderboard state, kept in sync across components. */
export function useBoard(): BoardSnapshot {
  return useSyncExternalStore(subscribe, getBoardSnapshot, getServerSnapshot);
}

/** Fetches the boards, unless they were fetched less than `maxAgeMs` ago. */
export function refreshBoard(maxAgeMs = 0): Promise<void> {
  if (maxAgeMs && Date.now() - lastFetch < maxAgeMs) return Promise.resolve();
  inflight ??= (async () => {
    try {
      const res = await fetch('/api/arcade/scores', { cache: 'no-store' });
      const body = await res.json().catch(() => null);
      const boards = res.ok && body?.ok ? toBoards(body) : null;
      if (boards) applyBoards(boards);
      else update({ status: 'offline' });
    } catch {
      update({ status: 'offline' });
    } finally {
      lastFetch = Date.now();
      inflight = null;
    }
  })();
  return inflight;
}

/** Asks the server for a token for the run that is starting now. */
export function startRun() {
  runToken = (async () => {
    for (const wait of [0, 2000, 6000]) {
      if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
      try {
        const res = await fetch('/api/arcade/run', { method: 'POST' });
        const body = await res.json().catch(() => null);
        if (res.ok && typeof body?.token === 'string') return body.token as string;
        // Offline or refused: retrying won't help.
        if (res.status < 500 || res.status === 503) return null;
      } catch {
        // A network blip: try again.
      }
    }
    return null;
  })();
}

/** Posts the run in play to the global board. */
export async function postScore(run: RunPost): Promise<PostResult> {
  const token = runToken ? await runToken : null;
  if (!token) return { ok: false, offline: true, error: 'The leaderboard is offline, so this run stays on this device.' };
  try {
    const res = await fetch('/api/arcade/scores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, ...run }),
    });
    const body = await res.json().catch(() => null);
    if (res.ok && body?.ok && typeof body.id === 'string') {
      const id: string = body.id;
      const mine = [...snap.mine].filter((x) => x !== id).concat(id).slice(-40);
      store(MINE_KEY, JSON.stringify(mine));
      store(NAME_KEY, run.name);
      const boards = toBoards(body.boards);
      if (boards) applyBoards(boards, { mine: new Set(mine) });
      else update({ mine: new Set(mine) });
      lastFetch = Date.now();
      return { ok: true, id, rank: Number(body.rank) || 1, total: Number(body.total) || 1 };
    }
    return {
      ok: false,
      error: typeof body?.error === 'string' ? body.error : 'Couldn’t post the score. Try again.',
      field: body?.field === 'name' ? 'name' : undefined,
      offline: res.status === 503,
    };
  } catch {
    return { ok: false, error: 'Couldn’t reach the leaderboard. Check your connection and try again.' };
  }
}

/** Keeps this device's best score. */
export function recordBest(score: number) {
  loadLocal();
  if (score <= snap.best) return;
  store(BEST_KEY, String(score));
  update({ best: score });
}

/** The initials last posted from this device. */
export function lastInitials(): string {
  try {
    return localStorage.getItem(NAME_KEY) ?? '';
  } catch {
    return '';
  }
}
