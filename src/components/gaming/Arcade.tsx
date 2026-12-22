'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  ChevronsUp,
  Coins,
  Crown,
  Flame,
  Gamepad2,
  Gauge,
  HeartPulse,
  Infinity as InfinityIcon,
  Layers,
  Magnet,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Rocket,
  RotateCcw,
  ShieldCheck,
  Split,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  Weight,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { BannerTone, DraftOffer, GameState, Hud, RiftRunner, RunStats } from './game/riftRunner';
import { PERK_BY_ID, SECTORS, SHIPS, VICTORY_WAVE, type PerkId, type ShipId } from './game/loadout';
import { BOARD_SIZE, cleanInitials, initialsProblem } from '@/lib/arcade';
import Leaderboard from './Leaderboard';
import Reveal from './Reveal';
import { unlock } from './achievements';
import { getBoardSnapshot, lastInitials, postScore, recordBest, startRun, useBoard } from './scoreboard';
import { deferred } from './defer';

type Banner = { id: number; title: string; sub?: string; tone: BannerTone };
/** `best`: beats this device's best. `record`: beats the top of the live board. */
type Result = RunStats & { best: boolean; record: boolean; won: boolean };
type Post =
  | { kind: 'idle' }
  | { kind: 'posting' }
  | { kind: 'posted'; rank: number; total: number }
  | { kind: 'error'; message: string; field?: 'name' }
  | { kind: 'offline' };

const MUTE_KEY = 'gx-rift-muted';
const SHIP_KEY = 'gx-rift-ship';

const PERK_ICONS: Record<PerkId, LucideIcon> = {
  overclock: Gauge,
  heavy: Weight,
  pierce: ChevronsUp,
  fan: Split,
  seeker: Rocket,
  plating: Layers,
  nanites: HeartPulse,
  shield: ShieldCheck,
  capacitor: BatteryCharging,
  combo: Flame,
  bounty: Coins,
  fuse: Timer,
  magnet: Magnet,
};

const pad = (n: number) => Math.floor(n).toString().padStart(7, '0');
const shipById = (id: ShipId | undefined) => SHIPS.find((s) => s.id === id);

function Key({ children }: { children: ReactNode }) {
  return (
    <kbd className="gx-mono inline-flex min-w-[1.6rem] items-center justify-center border border-white/20 bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-white/90 shadow-[inset_0_-2px_0_rgba(255,255,255,0.08)]">
      {children}
    </kbd>
  );
}

/** Top-down silhouette of a ship for the select screen. */
function ShipGlyph({ id, color }: { id: ShipId; color: string }) {
  const [sx, sz] = id === 'phantom' ? [0.82, 1.18] : id === 'bastion' ? [1.22, 0.92] : [1, 1];
  return (
    <svg viewBox="-2 -1.7 4 3.2" className="h-full w-full" aria-hidden>
      <g transform={`scale(${sx} ${sz})`}>
        <polygon
          points="0,-1.35 0.32,-0.25 1.45,0.5 1.12,0.74 0.3,0.5 0.18,0.9 -0.18,0.9 -0.3,0.5 -1.12,0.74 -1.45,0.5 -0.32,-0.25"
          fill="rgba(26,6,51,0.85)"
          stroke={color}
          strokeWidth="0.07"
          strokeLinejoin="round"
        />
        <ellipse cx="0" cy="-0.25" rx="0.13" ry="0.3" fill={color} opacity="0.9" />
        <circle cx="-0.16" cy="1.05" r="0.12" fill={color} />
        <circle cx="0.16" cy="1.05" r="0.12" fill={color} />
      </g>
    </svg>
  );
}

function StatBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="gx-mono w-[4.6rem] shrink-0 text-[9px] tracking-[0.18em] text-white/60 uppercase">{label}</span>
      <span className="grid flex-1 grid-cols-5 gap-[3px]">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className="h-1.5 skew-x-[-18deg]" style={{ background: i < value ? color : 'rgba(255,255,255,0.12)' }} />
        ))}
      </span>
    </div>
  );
}

export default function Arcade() {
  const sectionRef = useRef<HTMLElement>(null);
  const cabinetRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<RiftRunner | null>(null);
  const selectRef = useRef<HTMLDivElement>(null);
  const draftRef = useRef<HTMLDivElement>(null);
  const bannerId = useRef(0);
  const [phase, setPhase] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [load, setLoad] = useState(false);
  const [state, setState] = useState<GameState>('attract');
  const [menu, setMenu] = useState<'title' | 'select'>('title');
  const [shipId, setShipId] = useState<ShipId>('striker');
  const [hud, setHud] = useState<Hud | null>(null);
  const [banner, setBanner] = useState<Banner | null>(null);
  const [draft, setDraft] = useState<DraftOffer | null>(null);
  const [owned, setOwned] = useState<Partial<Record<PerkId, number>>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [muted, setMuted] = useState(false);
  const [initials, setInitials] = useState('');
  const [post, setPost] = useState<Post>({ kind: 'idle' });
  const [fs, setFs] = useState(false);
  const [coarse, setCoarse] = useState(false);
  // A run that seals the rift and goes on into endless mode still counts as won.
  const wonRef = useRef(false);

  const { status: boardStatus, boards, best } = useBoard();
  const record = boards?.all[0];
  const ship = shipById(shipId) ?? SHIPS[0];

  useEffect(() => {
    setInitials(lastInitials());
    setMuted(localStorage.getItem(MUTE_KEY) === '1');
    setCoarse(window.matchMedia('(pointer: coarse)').matches);
    const savedShip = localStorage.getItem(SHIP_KEY) as ShipId | null;
    if (savedShip && shipById(savedShip)) setShipId(savedShip);
  }, []);

  // Load the engine shortly before the arcade scrolls into view.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setPhase('loading');
        setLoad(true);
      },
      { rootMargin: '700px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const finish = useCallback((stats: RunStats, won: boolean) => {
    const { status, boards: live, best: before } = getBoardSnapshot();
    const top = status === 'live' && live ? (live.all[0]?.score ?? 0) : Infinity;
    if (won) wonRef.current = true;
    setResult({ ...stats, best: stats.score > before, record: stats.score > top, won });
    setPost({ kind: 'idle' });
    recordBest(stats.score);
  }, []);

  useEffect(() => {
    if (!load) return;
    let cancelled = false;
    const lowPower = window.matchMedia('(max-width: 768px)').matches || (navigator.hardwareConcurrency || 8) <= 4;
    import('./game/riftRunner')
      .then(({ createRiftRunner }) => {
        if (cancelled || !canvasRef.current) return;
        try {
          engineRef.current = createRiftRunner(
            canvasRef.current,
            {
              onHud: (h) => setHud(h),
              onState: (s) => {
                setState(s);
                if (s !== 'draft') setDraft(null);
              },
              onBanner: (title, sub, tone) => setBanner({ id: ++bannerId.current, title, sub, tone }),
              onGameOver: (stats) => finish(stats, false),
              onVictory: (stats) => finish(stats, true),
              onDraft: (offer) => setDraft(offer),
              onBossDown: () => unlock('warden'),
            },
            { lowPower },
          );
          engineRef.current.setMuted(localStorage.getItem(MUTE_KEY) === '1');
          const savedShip = localStorage.getItem(SHIP_KEY) as ShipId | null;
          if (savedShip && shipById(savedShip)) engineRef.current.previewShip(savedShip);
          setPhase('ready');
        } catch {
          setPhase('error');
        }
      })
      .catch(() => !cancelled && setPhase('error'));
    return () => {
      cancelled = true;
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, [load, finish]);

  // Render only while the cabinet is on screen.
  useEffect(() => {
    const el = cabinetRef.current;
    if (!el || phase !== 'ready') return;
    const io = new IntersectionObserver(([entry]) => engineRef.current?.setVisible(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    const ro = new ResizeObserver(() => engineRef.current?.resize());
    if (canvasRef.current) ro.observe(canvasRef.current);
    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, [phase]);

  useEffect(() => {
    if (!banner) return;
    const t = setTimeout(() => setBanner(null), banner.tone === 'pickup' ? 1300 : 2200);
    return () => clearTimeout(t);
  }, [banner]);

  useEffect(() => {
    const onFs = () => {
      setFs(document.fullscreenElement === cabinetRef.current);
      engineRef.current?.resize();
    };
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // Move focus into the menus as they open, for keyboard players.
  useEffect(() => {
    if (state === 'attract' && menu === 'select') selectRef.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus({ preventScroll: true });
  }, [state, menu]);
  useEffect(() => {
    if (state === 'draft' && draft) draftRef.current?.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
  }, [state, draft]);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      localStorage.setItem(MUTE_KEY, next ? '1' : '0');
      engineRef.current?.setMuted(next);
      return next;
    });
  }, []);

  const pickPerk = useCallback((id: PerkId) => {
    if (!engineRef.current || engineRef.current.getState() !== 'draft') return;
    setOwned((o) => ({ ...o, [id]: (o[id] ?? 0) + 1 }));
    engineRef.current.choosePerk(id);
    cabinetRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
      if ((e.key === 'm' || e.key === 'M') && (state === 'playing' || state === 'paused' || state === 'draft')) toggleMute();
      if (state === 'draft' && draft && ['1', '2', '3'].includes(e.key)) {
        const option = draft.options[Number(e.key) - 1];
        if (option) {
          e.preventDefault();
          pickPerk(option.id);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state, draft, toggleMute, pickPerk]);

  const chooseShip = (id: ShipId) => {
    setShipId(id);
    engineRef.current?.previewShip(id);
  };

  const launch = (id: ShipId = shipId) => {
    const engine = engineRef.current;
    if (!engine) return;
    setShipId(id);
    localStorage.setItem(SHIP_KEY, id);
    setResult(null);
    setHud(null);
    setDraft(null);
    setOwned({});
    setPost({ kind: 'idle' });
    setMenu('title');
    wonRef.current = false;
    startRun();
    engine.setMuted(muted);
    engine.start(id);
    unlock('runner');
    cabinetRef.current?.focus({ preventScroll: true });
    const rect = cabinetRef.current?.getBoundingClientRect();
    if (rect && (rect.top < 0 || rect.bottom > window.innerHeight)) {
      cabinetRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const openSelect = () => {
    if (phase !== 'ready') return;
    if (state !== 'attract') engineRef.current?.quit();
    setResult(null);
    setMenu('select');
  };

  const onSelectKey = (e: ReactKeyboardEvent) => {
    const i = SHIPS.findIndex((s) => s.id === shipId);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next = SHIPS[(i + (e.key === 'ArrowRight' ? 1 : SHIPS.length - 1)) % SHIPS.length];
      chooseShip(next.id);
      selectRef.current?.querySelector<HTMLButtonElement>(`[data-ship="${next.id}"]`)?.focus({ preventScroll: true });
    } else if (['1', '2', '3'].includes(e.key)) {
      chooseShip(SHIPS[Number(e.key) - 1].id);
    } else if (e.key === 'Enter' && (e.target as HTMLElement).dataset.ship) {
      e.preventDefault();
      launch((e.target as HTMLElement).dataset.ship as ShipId);
    } else if (e.key === 'Escape') {
      setMenu('title');
    }
  };

  const toggleFs = () => {
    const el = cabinetRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else el.requestFullscreen?.().catch(() => {});
  };

  const submitScore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!result || post.kind === 'posting') return;
    const name = cleanInitials(initials);
    const problem = initialsProblem(name);
    if (problem) {
      setPost({ kind: 'error', message: problem, field: 'name' });
      return;
    }
    setPost({ kind: 'posting' });
    const res = await postScore({
      name,
      score: Math.floor(result.score),
      wave: result.wave,
      kills: result.kills,
      seconds: Math.round(result.seconds),
      ship: shipId,
      won: wonRef.current || result.won,
    });
    if (res.ok) {
      setPost({ kind: 'posted', rank: res.rank, total: res.total });
      unlock('ranked');
    } else if (res.offline) setPost({ kind: 'offline' });
    else setPost({ kind: 'error', message: res.error, field: res.field });
  };

  const playing = state === 'playing' || state === 'paused';
  const ownedList = (Object.keys(owned) as PerkId[]).filter((id) => (owned[id] ?? 0) > 0);
  const sector = hud ? SECTORS[hud.sector % SECTORS.length] : SECTORS[0];
  const hullPct = hud ? (hud.hull / hud.hullMax) * 100 : 100;
  const controlBtn =
    'gx-mono flex h-10 items-center gap-2 border border-(--gx-line-strong) bg-(--gx-surface) px-3 text-[10px] tracking-[0.2em] text-(--gx-fg) uppercase transition-colors hover:border-[#c000ff] disabled:opacity-40';

  const scorePanel = (r: Result) => (
    <>
      <p className="gx-display mt-2 text-3xl font-bold tabular-nums tracking-widest sm:text-4xl">{pad(r.score)}</p>
      <div className="mt-3 grid grid-cols-4 gap-2 sm:mt-5">
        {[
          ['Wave', r.wave],
          ['Kills', r.kills],
          ['Combo', r.maxCombo],
          ['Aim', `${Math.round(r.accuracy * 100)}%`],
        ].map(([label, value]) => (
          <div key={label} className="border border-white/10 bg-white/[0.04] px-1 py-1.5 sm:py-2">
            <p className="gx-mono text-[9px] tracking-[0.2em] text-[#c9a6ff] uppercase">{label}</p>
            <p className="gx-display text-lg font-bold">{value}</p>
          </div>
        ))}
      </div>
      {r.score > 0 &&
        (post.kind === 'posted' ? (
          <p role="status" className="gx-mono mt-3 flex flex-wrap items-center justify-center gap-2 text-[10.5px] tracking-[0.22em] text-[#e3c4ff] uppercase sm:mt-5">
            <Trophy className="h-4 w-4" />
            {post.rank === 1 ? 'World record · ' : ''}Rank #{post.rank} of {post.total.toLocaleString('en-US')} worldwide
          </p>
        ) : boardStatus === 'offline' || post.kind === 'offline' ? (
          <p className="gx-mono mt-3 text-[10px] tracking-[0.22em] text-white/60 uppercase sm:mt-5">Leaderboard offline · your best is saved on this device</p>
        ) : (
          <form onSubmit={submitScore} noValidate className="mt-3 sm:mt-5">
            <p className="gx-mono text-[10px] tracking-[0.24em] text-[#e3c4ff] uppercase">{postHint(r)}</p>
            <div className="mt-2 flex items-center justify-center gap-2">
              <label htmlFor="gx-initials" className="gx-mono text-[10px] tracking-[0.25em] text-white/70 uppercase">
                Initials
              </label>
              <input
                id="gx-initials"
                value={initials}
                onChange={(e) => {
                  setInitials(cleanInitials(e.target.value));
                  if (post.kind === 'error') setPost({ kind: 'idle' });
                }}
                maxLength={3}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                placeholder="AAA"
                aria-invalid={post.kind === 'error' && post.field === 'name'}
                aria-describedby={post.kind === 'error' ? 'gx-post-error' : undefined}
                className="gx-display w-20 border border-[#c000ff]/60 bg-black/60 px-2 py-1.5 text-center text-lg font-bold tracking-[0.3em] text-white uppercase outline-none placeholder:text-white/25 focus:border-[#c000ff] focus:shadow-[0_0_16px_rgba(192,0,255,0.5)] aria-invalid:border-[#ff7ad9]"
              />
              <button type="submit" disabled={post.kind === 'posting'} className="gx-btn-ghost !px-3 !py-2 disabled:cursor-wait disabled:opacity-60">
                <Trophy className="h-4 w-4" /> {post.kind === 'posting' ? 'Posting…' : 'Post score'}
              </button>
            </div>
            {post.kind === 'error' && (
              <p id="gx-post-error" role="alert" className="mt-2 text-[12px] text-[#ffc2f2]">
                {post.message}
              </p>
            )}
          </form>
        ))}
    </>
  );

  /** What posting this run would mean, judged from the board as it stands. */
  function postHint(r: Result) {
    if (boardStatus !== 'live' || !boards) return 'Post it to the live board';
    const all = boards.all;
    if (r.score > (all[0]?.score ?? 0)) return 'Top score! Claim #1 on the live board';
    if (all.length < BOARD_SIZE || r.score > all[all.length - 1].score) return 'Top 10 run! Post it to the live board';
    return 'Post it to see your world rank';
  }

  return (
    <section ref={sectionRef} id="arcade" className="gx-defer gx-section relative scroll-mt-20 overflow-hidden py-24 sm:py-32" style={deferred(2171, 1848, 1384)}>
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(128,0,255,0.12),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_50%_0%,rgba(128,0,255,0.28),transparent_55%)]" />
        <div className="gx-grid-floor !h-[35%] !opacity-20 dark:!opacity-25" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="gx-eyebrow mb-4">06 · Arcade</p>
            <h2 className="gx-display text-[clamp(2.3rem,5.5vw,4.6rem)] font-bold uppercase leading-[0.92]">
              <span className="gx-text-silver">Don&apos;t just watch.</span>
              <br />
              <span className="gx-text-neon">Play.</span>
            </h2>
          </div>
          <p className="max-w-md text-(--gx-fg-2) lg:pb-2">
            RIFT RUNNER is a 3D arcade shooter we built for this page. Pick one of three ships, draft an upgrade after every
            wave and fight through three sectors to the final Warden. It runs in your browser with real-time lighting and a
            soundtrack synthesized as you play. Nothing to download.
          </p>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            {/* Cabinet */}
            <div className="gx-frame gx-clip shadow-[0_0_80px_rgba(128,0,255,0.25)]">
              <div
                ref={cabinetRef}
                tabIndex={-1}
                className={`gx-on-media gx-clip relative overflow-hidden bg-black outline-none ${fs ? 'h-screen w-screen' : 'aspect-[4/5] sm:aspect-video'}`}
              >
                <canvas ref={canvasRef} className="absolute inset-0 h-full w-full touch-none select-none" aria-label="RIFT RUNNER game screen" />
                <div className="gx-scanlines pointer-events-none opacity-30" />

                {/* HUD */}
                {playing && hud && (
                  <div className="pointer-events-none absolute inset-0 p-3 sm:p-5" aria-live="off">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="gx-mono text-[9px] tracking-[0.3em] text-[#c9a6ff] uppercase sm:text-[10px]">Score</p>
                        <p className="gx-display text-2xl font-bold tabular-nums leading-none tracking-wider sm:text-4xl">{pad(hud.score)}</p>
                        {hud.combo > 1 && (
                          <p key={hud.mult} className="gx-rise gx-display mt-1.5 inline-flex items-center gap-1.5 bg-[#c000ff]/90 px-2 py-0.5 text-xs font-bold uppercase shadow-[0_0_16px_#c000ff]">
                            x{hud.mult} <span className="font-medium opacity-80">· {hud.combo} combo</span>
                          </p>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col items-center">
                        <p className="gx-display text-sm font-bold uppercase tracking-[0.3em] sm:text-base">Wave {hud.wave}</p>
                        <p className="gx-mono mt-0.5 whitespace-nowrap text-[9px] tracking-[0.28em] uppercase" style={{ color: sector.css }}>
                          Sector {hud.sector + 1}
                          <span className="max-sm:hidden"> · {sector.name}</span>
                        </p>
                        {hud.boss !== null && (
                          <div className="mt-2 w-full max-w-[340px]">
                            <p className="gx-mono mb-1 text-center text-[9px] tracking-[0.3em] text-[#ff9cf5] uppercase">The Warden</p>
                            <div className="h-2.5 border border-[#ff9cf5]/60 bg-black/50 p-[2px]">
                              <div className="h-full bg-gradient-to-r from-[#c000ff] to-[#ff7af5] shadow-[0_0_12px_#ff7af5] transition-[width] duration-150" style={{ width: `${hud.boss * 100}%` }} />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="w-[38%] max-w-[200px] text-right">
                        <p className="gx-mono text-[9px] tracking-[0.3em] text-[#c9a6ff] uppercase sm:text-[10px]">
                          Hull {Math.ceil(hud.hull)}/{hud.hullMax}
                        </p>
                        <div className="mt-1 flex gap-[3px]">
                          {Array.from({ length: 10 }, (_, i) => (
                            <span
                              key={i}
                              className="h-2.5 flex-1 skew-x-[-18deg]"
                              style={{
                                background: hullPct > i * 10 ? (hullPct <= 30 ? '#ff4fd8' : 'linear-gradient(180deg,#e9d5ff,#9b30ff)') : 'rgba(255,255,255,0.1)',
                                boxShadow: hullPct > i * 10 ? '0 0 8px rgba(192,0,255,0.6)' : 'none',
                              }}
                            />
                          ))}
                        </div>
                        {hud.shield !== null && (
                          <p className={`gx-mono mt-1.5 text-[9px] tracking-[0.24em] uppercase ${hud.shield >= 1 ? 'text-[#e3c4ff]' : 'text-white/45'}`}>
                            Deflector {hud.shield >= 1 ? 'ready' : `${Math.floor(hud.shield * 100)}%`}
                          </p>
                        )}
                        <p className={`gx-mono mt-2 text-[9px] tracking-[0.3em] uppercase sm:text-[10px] ${hud.nova >= 100 ? 'gx-blink text-white' : 'text-[#c9a6ff]'}`}>
                          {hud.nova >= 100 ? (coarse ? 'Nova ready' : 'Nova ready · Space') : `Nova ${Math.floor(hud.nova)}%`}
                        </p>
                        <div className="mt-1 h-1.5 bg-white/10">
                          <div className="h-full bg-gradient-to-r from-[#8000ff] to-[#c000ff] shadow-[0_0_10px_#c000ff]" style={{ width: `${hud.nova}%` }} />
                        </div>
                      </div>
                    </div>

                    <div className="absolute bottom-3 left-3 space-y-2 sm:bottom-5 sm:left-5">
                      {hud.power && (
                        <p className="gx-display flex w-fit items-center gap-2 border border-[#c000ff]/60 bg-black/50 px-2.5 py-1 text-xs font-bold uppercase tracking-[0.2em]">
                          <Zap className="h-3.5 w-3.5 text-[#e3c4ff]" />
                          {hud.power === 'rapid' ? 'Rapid fire' : 'Spread shot'}
                          <span className="tabular-nums text-white/60">{Math.ceil(hud.powerLeft)}s</span>
                        </p>
                      )}
                      {ownedList.length > 0 && (
                        <ul className="flex max-w-[60vw] flex-wrap gap-1" aria-label="Upgrades">
                          {ownedList.map((id) => {
                            const Icon = PERK_ICONS[id];
                            return (
                              <li key={id} title={PERK_BY_ID[id].name} className="flex items-center gap-0.5 border border-white/15 bg-black/45 px-1 py-0.5">
                                <Icon className="h-3 w-3 text-[#e3c4ff]" />
                                {(owned[id] ?? 0) > 1 && <span className="gx-mono text-[9px] text-white/75">{owned[id]}</span>}
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </div>
                )}

                {/* Touch nova */}
                {state === 'playing' && coarse && hud && (
                  <button
                    type="button"
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      engineRef.current?.nova();
                    }}
                    disabled={hud.nova < 100}
                    className="gx-display absolute bottom-4 right-4 grid h-16 w-16 place-items-center rounded-full border-2 border-[#c000ff] bg-[#1a0633]/80 text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_0_24px_#c000ff] disabled:opacity-40"
                  >
                    Nova
                  </button>
                )}

                {/* Banner */}
                {banner && (state === 'playing' || state === 'won') && (
                  <div key={banner.id} className="pointer-events-none absolute inset-x-0 top-[30%] text-center [text-shadow:0_2px_18px_rgba(0,0,0,0.95)]">
                    <p
                      className={`gx-lower-third gx-display inline-block font-bold uppercase tracking-[0.12em] ${
                        banner.tone === 'pickup' ? 'text-xl text-[#f0e0ff] sm:text-2xl' : 'text-4xl sm:text-6xl'
                      } ${banner.tone === 'warn' ? 'text-[#ff8ff2] drop-shadow-[0_0_20px_#ff4fd8]' : 'drop-shadow-[0_0_24px_rgba(192,0,255,0.9)]'}`}
                    >
                      {banner.title}
                    </p>
                    {banner.sub && <p className="gx-mono mt-2 text-[11px] tracking-[0.35em] text-white/80 uppercase">{banner.sub}</p>}
                  </div>
                )}

                {/* Title screen */}
                {state === 'attract' && menu === 'title' && (
                  <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,rgba(8,8,8,0.35),rgba(8,8,8,0.88))] p-5 text-center">
                    <div className="max-w-xl">
                      <p className="gx-mono mb-3 text-[11px] font-bold tracking-[0.3em] text-[#e3c4ff] uppercase">Vareweb arcade · Episode 01</p>
                      <h3 className="gx-display gx-text-neon text-[clamp(2.6rem,8vw,5.6rem)] font-bold uppercase leading-none">Rift Runner</h3>
                      <p className="mx-auto mt-3 max-w-sm text-sm text-white/75 sm:text-base">
                        Three ships. Three sectors. One Warden at the end of each. Seal the rift.
                      </p>
                      <button type="button" onClick={openSelect} disabled={phase !== 'ready'} className="gx-btn mt-7 disabled:cursor-wait disabled:opacity-70">
                        {phase === 'ready' ? (
                          <>
                            <Play className="h-4 w-4 fill-current" /> Press start
                          </>
                        ) : phase === 'error' ? (
                          'WebGL unavailable'
                        ) : (
                          'Booting engine…'
                        )}
                      </button>
                      <p className="gx-mono gx-blink mt-4 text-[10px] tracking-[0.4em] text-[#e3c4ff] uppercase">Insert coin · 1 credit</p>
                      <div className="gx-mono mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] tracking-[0.12em] text-white/70 uppercase">
                        {coarse ? (
                          <>
                            <span>Drag to fly</span>
                            <span>Auto-fire</span>
                            <span>Tap Nova when charged</span>
                          </>
                        ) : (
                          <>
                            <span className="flex items-center gap-1.5">
                              <Key>Mouse</Key>/<Key>WASD</Key> fly
                            </span>
                            <span>Auto-fire</span>
                            <span className="flex items-center gap-1.5">
                              <Key>Space</Key> nova
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Key>P</Key> pause
                            </span>
                          </>
                        )}
                      </div>
                      {(record || best > 0) && (
                        <p className="gx-mono mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10px] tracking-[0.26em] text-white/55 uppercase">
                          {record && (
                            <span>
                              World record <span className="text-white/85">{record.name}</span> {pad(record.score)}
                            </span>
                          )}
                          {best > 0 && <span>Your best {pad(best)}</span>}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Ship select */}
                {state === 'attract' && menu === 'select' && (
                  <div
                    ref={selectRef}
                    onKeyDown={onSelectKey}
                    className="absolute inset-0 flex overflow-y-auto bg-[linear-gradient(180deg,rgba(8,8,8,0.55),rgba(8,8,8,0.92))] p-3 sm:p-6"
                  >
                    <div className="m-auto flex w-full flex-col items-center">
                    <p className="gx-mono text-[10px] tracking-[0.3em] text-[#e3c4ff] uppercase">Hangar</p>
                    <h3 className="gx-display mt-1 text-2xl font-bold uppercase tracking-[0.08em] sm:text-4xl">Choose your ship</h3>
                    <div className="mt-3 grid w-full max-w-3xl grid-cols-3 gap-2 sm:mt-5 sm:gap-3" role="radiogroup" aria-label="Ships">
                      {SHIPS.map((s, i) => {
                        const on = s.id === shipId;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            data-ship={s.id}
                            onClick={() => chooseShip(s.id)}
                            onDoubleClick={() => launch(s.id)}
                            onMouseEnter={() => chooseShip(s.id)}
                            className="relative flex flex-col items-stretch border bg-black/55 p-2 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:p-3.5"
                            style={{
                              borderColor: on ? s.css : 'rgba(255,255,255,0.12)',
                              boxShadow: on ? `0 0 0 1px ${s.css}, 0 0 30px ${s.css}55` : 'none',
                              transform: on ? 'translateY(-3px)' : 'none',
                            }}
                          >
                            <span className="gx-mono absolute right-2 top-2 text-[9px] text-white/40 max-sm:hidden">{i + 1}</span>
                            <span className="mx-auto block h-12 w-16 sm:h-20 sm:w-28">
                              <ShipGlyph id={s.id} color={s.css} />
                            </span>
                            <span className="gx-display mt-1 text-sm font-bold uppercase tracking-wide sm:text-lg" style={{ color: on ? s.css : '#fff' }}>
                              {s.name}
                            </span>
                            <span className="gx-mono text-[8.5px] tracking-[0.2em] text-white/55 uppercase sm:text-[9px]">{s.role}</span>
                            <span className="mt-2 hidden space-y-1 sm:block">
                              <StatBar label="Firepower" value={s.stats.firepower} color={s.css} />
                              <StatBar label="Speed" value={s.stats.speed} color={s.css} />
                              <StatBar label="Armor" value={s.stats.armor} color={s.css} />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-3 w-full max-w-3xl border border-white/10 bg-black/45 px-3 py-2 text-center sm:mt-4 sm:px-4 sm:py-3">
                      <p className="text-[12px] text-white/85 sm:text-sm">{ship.blurb}</p>
                      <p className="gx-mono mt-1 text-[9.5px] tracking-[0.2em] uppercase" style={{ color: ship.css }}>
                        {ship.trait} · Hull {ship.hull}
                      </p>
                    </div>
                    <div className="mt-4 flex justify-center gap-2 sm:gap-3">
                      <button type="button" onClick={() => setMenu('title')} className="gx-btn-ghost !px-3 !py-3 sm:!px-4">
                        <ArrowLeft className="h-4 w-4" /> Back
                      </button>
                      <button type="button" onClick={() => launch()} className="gx-btn !px-4 !py-3 sm:!px-6">
                        <Rocket className="h-4 w-4" />
                        <span>
                          Launch <span className="max-sm:sr-only">{ship.name}</span>
                        </span>
                      </button>
                    </div>
                    {!coarse && (
                      <p className="gx-mono mt-3 flex items-center gap-2 text-[9.5px] tracking-[0.16em] text-white/55 uppercase max-sm:hidden">
                        <Key>←</Key>
                        <Key>→</Key> choose · <Key>Enter</Key> launch · <Key>Esc</Key> back
                      </p>
                    )}
                    </div>
                  </div>
                )}

                {/* Upgrade draft */}
                {state === 'draft' && draft && (
                  <div className="absolute inset-0 flex overflow-y-auto bg-[radial-gradient(ellipse_at_center,rgba(26,6,51,0.55),rgba(8,8,8,0.9))] p-3 text-center sm:p-6">
                    <div className="m-auto flex w-full flex-col items-center">
                    <p className="gx-mono text-[10px] tracking-[0.3em] text-[#e3c4ff] uppercase">
                      Wave {draft.wave} cleared
                      {draft.wave % 4 === 0 ? ' · Warden down' : ''}
                    </p>
                    <h3 className="gx-display mt-1 text-2xl font-bold uppercase tracking-[0.08em] sm:text-4xl">Choose an upgrade</h3>
                    <div ref={draftRef} className="mt-4 grid w-full max-w-3xl gap-2 sm:mt-6 sm:grid-cols-3 sm:gap-3">
                      {draft.options.map((o, i) => {
                        const perk = PERK_BY_ID[o.id];
                        const Icon = PERK_ICONS[o.id];
                        return (
                          <button
                            key={o.id}
                            type="button"
                            onClick={() => pickPerk(o.id)}
                            className="gx-rise group relative flex items-center gap-3 border border-white/15 bg-black/55 p-3 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#c000ff] hover:shadow-[0_0_30px_rgba(192,0,255,0.45)] focus-visible:border-[#c000ff] focus-visible:shadow-[0_0_30px_rgba(192,0,255,0.45)] focus-visible:outline-none sm:flex-col sm:items-start sm:p-4"
                            style={{ animationDelay: `${i * 90}ms` }}
                          >
                            <span className="gx-mono absolute right-2.5 top-2.5 text-[10px] text-white/40 max-sm:hidden">{i + 1}</span>
                            <span className="grid h-10 w-10 shrink-0 place-items-center bg-[linear-gradient(135deg,#a020f0,#4b0082)] shadow-[0_0_18px_rgba(160,32,240,0.5)] sm:h-12 sm:w-12">
                              <Icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />
                            </span>
                            <span className="min-w-0">
                              <span className="gx-mono block text-[9px] tracking-[0.22em] text-[#c9a6ff] uppercase">{perk.kind}</span>
                              <span className="gx-display block text-base font-bold uppercase leading-tight sm:text-lg">{perk.name}</span>
                              <span className="mt-1 block text-[12px] leading-snug text-white/75 sm:text-[13px]">{perk.desc(o.level + 1)}</span>
                              <span className="mt-2 flex gap-1" aria-label={`Level ${o.level + 1} of ${perk.max}`}>
                                {Array.from({ length: perk.max }, (_, l) => (
                                  <span key={l} className={`h-1.5 w-5 ${l < o.level ? 'bg-[#9b30ff]' : l === o.level ? 'bg-white shadow-[0_0_8px_#fff]' : 'bg-white/15'}`} />
                                ))}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {!coarse && (
                      <p className="gx-mono mt-4 flex items-center gap-2 text-[9.5px] tracking-[0.16em] text-white/55 uppercase">
                        Press <Key>1</Key>
                        <Key>2</Key>
                        <Key>3</Key> or click
                      </p>
                    )}
                    </div>
                  </div>
                )}

                {/* Paused */}
                {state === 'paused' && (
                  <div className="absolute inset-0 grid place-items-center bg-black/70 p-5 text-center backdrop-blur-sm">
                    <div>
                      <p className="gx-display text-5xl font-bold uppercase tracking-[0.2em]">Paused</p>
                      <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <button type="button" onClick={() => engineRef.current?.resume()} className="gx-btn">
                          <Play className="h-4 w-4 fill-current" /> Resume
                        </button>
                        <button type="button" onClick={() => engineRef.current?.quit()} className="gx-btn-ghost">
                          Quit to title
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Game over */}
                {state === 'over' && result && (
                  <div className="absolute inset-0 flex overflow-y-auto bg-black/75 p-4 text-center backdrop-blur-sm">
                    <div className="m-auto w-full max-w-md">
                      <p className={`gx-display text-4xl font-bold uppercase tracking-[0.12em] sm:text-6xl ${result.record || result.best ? 'gx-text-neon' : ''}`}>
                        {result.record ? 'New world record' : result.best ? 'New personal best' : 'Game over'}
                      </p>
                      <p className="gx-mono mt-2 text-[10px] tracking-[0.26em] text-white/60 uppercase">
                        {ship.name} · Sector {Math.min(SECTORS.length, Math.floor((result.wave - 1) / 4) + 1)} of {SECTORS.length}
                      </p>
                      {scorePanel(result)}
                      <div className="mt-4 flex flex-wrap justify-center gap-2 sm:mt-6 sm:gap-3">
                        <button type="button" onClick={() => launch()} className="gx-btn max-sm:!px-4 max-sm:!py-3">
                          <RotateCcw className="h-4 w-4" /> Play again
                        </button>
                        <button type="button" onClick={openSelect} className="gx-btn-ghost max-sm:!px-4 max-sm:!py-3">
                          Change ship
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Victory */}
                {state === 'won' && result && (
                  <div className="absolute inset-0 flex overflow-y-auto bg-[radial-gradient(ellipse_at_center,rgba(26,6,51,0.6),rgba(8,8,8,0.9))] p-4 text-center">
                    <div className="m-auto w-full max-w-md">
                      <Crown className="gx-rise mx-auto h-8 w-8 text-[#e3c4ff] drop-shadow-[0_0_18px_#c000ff] sm:h-10 sm:w-10" />
                      <p className="gx-display gx-text-neon mt-2 text-4xl font-bold uppercase tracking-[0.1em] sm:text-6xl">Rift sealed</p>
                      <p className="gx-mono mt-2 text-[10px] tracking-[0.26em] text-white/70 uppercase">
                        All {SECTORS.length} sectors cleared with the {ship.name} · {VICTORY_WAVE} waves
                      </p>
                      {scorePanel(result)}
                      <div className="mt-4 flex flex-wrap justify-center gap-2 sm:mt-6 sm:gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setResult(null);
                            engineRef.current?.continueEndless();
                          }}
                          className="gx-btn max-sm:!px-4 max-sm:!py-3"
                        >
                          <InfinityIcon className="h-4 w-4" />
                          <span>
                            <span className="max-sm:sr-only">Keep going · </span>Endless
                          </span>
                        </button>
                        <button type="button" onClick={() => engineRef.current?.quit()} className="gx-btn-ghost max-sm:!px-4 max-sm:!py-3">
                          Title screen
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* In-cabinet controls when fullscreen */}
                {fs && (
                  <div className="absolute right-3 top-3 flex gap-2">
                    <button type="button" onClick={toggleMute} className="grid h-9 w-9 place-items-center border border-white/20 bg-black/50" aria-label={muted ? 'Sound on' : 'Mute'}>
                      {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                    <button type="button" onClick={toggleFs} className="grid h-9 w-9 place-items-center border border-white/20 bg-black/50" aria-label="Exit fullscreen">
                      <Minimize2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Cabinet controls */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => (state === 'playing' ? engineRef.current?.pause() : state === 'paused' ? engineRef.current?.resume() : state === 'attract' ? (menu === 'select' ? launch() : openSelect()) : undefined)}
                disabled={phase !== 'ready' || state === 'draft' || state === 'over' || state === 'won'}
                className={controlBtn}
              >
                {state === 'playing' ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {state === 'playing' ? 'Pause' : state === 'paused' ? 'Resume' : menu === 'select' && state === 'attract' ? 'Launch' : 'Start'}
              </button>
              <button type="button" onClick={toggleMute} className={controlBtn}>
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                {muted ? 'Sound off' : 'Sound on'}
              </button>
              <button type="button" onClick={toggleFs} className={controlBtn}>
                <Maximize2 className="h-4 w-4" /> Fullscreen
              </button>
              <span className="gx-mono ml-auto text-[10px] tracking-[0.2em] text-(--gx-fg-3) uppercase max-sm:hidden">three.js · WebGL 2 · Web Audio</span>
            </div>
          </div>

          {/* Live leaderboard: beside the cabinet on desktop, right under it on phones */}
          <Leaderboard className="lg:row-span-2" />

          <div className="gx-card p-5 lg:col-start-1">
            <p className="gx-display mb-3 flex items-center gap-2 text-lg font-bold uppercase tracking-wide text-(--gx-fg)">
              <Gamepad2 className="h-4 w-4 text-(--gx-ink)" /> Field manual
            </p>
            <ul className="grid gap-x-7 gap-y-2.5 text-[14px] text-(--gx-fg-2) sm:grid-cols-2 xl:grid-cols-3">
              <li>
                <b className="text-(--gx-fg)">Three ships.</b> Striker is balanced, Phantom is fast and fragile, Bastion is a slow, heavy-hitting tank.
              </li>
              <li>
                <b className="text-(--gx-fg)">Drones, crystals and hunters</b> fill the lane. Hunters park in front of you and fire spreads.
              </li>
              <li>
                <b className="text-(--gx-fg)">Laser fences</b> sweep down the lane from wave 3. Line up with the gap.
              </li>
              <li>
                <b className="text-(--gx-fg)">After every wave</b> you draft one of three upgrades, and they stack.
              </li>
              <li>
                <b className="text-(--gx-fg)">The Warden</b> guards the end of each sector. Beat the third to seal the rift.
              </li>
              <li>
                Chain kills for up to <b className="text-(--gx-fg)">x8</b> score. Grab pickups for repairs, rapid fire, spread shot and nova charge.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
