'use client';

import { useEffect, useMemo, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { displaySerif } from '@/lib/fonts';
import { BRAND_IMAGES } from '@/lib/brandImages';

// Full-screen loading screen between signing in and the first dashboard
// paint. The sign-in page shows it the moment the password is accepted and
// leaves a "ticket" in sessionStorage; ConsoleShell then shows the same
// screen (time-synced from the ticket, so the hand-off is seamless) until
// the signed-in user has loaded, and fades it out to reveal the dashboard.

export interface SplashTicket {
  area: 'admin' | 'portal';
  name: string | null;
  startedAt: number;
}

const STORAGE_KEY = 'console.splash';
// Long enough for the intro to play out, short enough to never feel slow.
const MIN_MS = 2000;
// Never trap anyone behind it if the profile request stalls.
const MAX_MS = 8000;
// A ticket this old belongs to a sign-in that never reached the dashboard.
const STALE_MS = 20_000;
// Progress bar completes, then the screen fades (see the class delays below).
const EXIT_MS = 1000;

const AREA_COPY: Record<SplashTicket['area'], { label: string; steps: [string, string, string] }> = {
  admin: { label: 'Admin console', steps: ['Signing you in…', 'Loading your dashboard…', 'Almost ready…'] },
  portal: { label: 'Employee portal', steps: ['Signing you in…', 'Getting your workday ready…', 'Almost ready…'] },
};
const STEP_STARTS = [0, 700, 1500];

export function beginConsoleSplash(ticket: SplashTicket) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(ticket));
  } catch {
    // Storage blocked: the dashboard just opens without the loading screen.
  }
}

export function endConsoleSplash() {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {}
}

function readTicket(): string | null {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

const noopSubscribe = () => () => {};

/** The ticket a sign-in left a moment ago, or null (always null during SSR). */
export function useConsoleSplashTicket(): SplashTicket | null {
  const raw = useSyncExternalStore(noopSubscribe, readTicket, () => null);
  return useMemo(() => {
    if (!raw) return null;
    try {
      const t = JSON.parse(raw);
      if (typeof t?.startedAt !== 'number' || Date.now() - t.startedAt > STALE_MS) return null;
      return { area: t.area === 'portal' ? 'portal' : 'admin', name: typeof t.name === 'string' ? t.name : null, startedAt: t.startedAt };
    } catch {
      return null;
    }
  }, [raw]);
}

// Fixed, so the field of sparks is identical on every render.
const SPARKS = [
  [12, 18, 2, 0], [24, 72, 3, 900], [33, 34, 2, 1700], [8, 56, 2, 2300], [18, 88, 2, 400],
  [44, 12, 2, 1300], [58, 86, 3, 200], [67, 22, 2, 2000], [76, 64, 2, 700], [84, 14, 3, 1500],
  [90, 44, 2, 2600], [93, 80, 2, 1100], [52, 52, 2, 3000], [38, 92, 2, 1900],
] as const;

export function ConsoleSplash({
  ticket,
  ready = false,
  onDone,
}: {
  ticket: SplashTicket;
  /** Whether what the screen is waiting for has loaded. */
  ready?: boolean;
  /** Called once the exit animation has finished. Without it, the screen stays up. */
  onDone?: () => void;
}) {
  const copy = AREA_COPY[ticket.area];
  const [now, setNow] = useState(() => Date.now());
  // How far into the sequence this copy starts — applied as negative
  // animation delays so every loop and entrance continues seamlessly.
  const [offset] = useState(() => Math.max(0, Date.now() - ticket.startedAt));

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 100);
    return () => window.clearInterval(id);
  }, []);

  const elapsed = Math.max(0, now - ticket.startedAt);
  const finishing = Boolean(onDone) && ((ready && elapsed >= MIN_MS) || elapsed >= MAX_MS);

  useEffect(() => {
    if (!finishing || !onDone) return;
    const id = window.setTimeout(onDone, EXIT_MS);
    return () => window.clearTimeout(id);
  }, [finishing]);

  // Eases toward 92% while waiting; the last stretch only fills once ready.
  const progress = finishing ? 1 : 0.92 * (1 - Math.pow(1 - Math.min(elapsed / MIN_MS, 1), 3));
  const step = elapsed < STEP_STARTS[1] ? 0 : elapsed < STEP_STARTS[2] ? 1 : 2;
  const firstName = ticket.name?.trim().split(/\s+/)[0] || null;
  const at = (ms: number): CSSProperties => ({ animationDelay: `${ms - offset}ms` });

  // Portaled to <body> so no transformed or stacked ancestor can clip it.
  if (typeof document === 'undefined') return null;
  return createPortal(
    <div
      role="status"
      aria-live="polite"
      aria-busy={!finishing}
      className={cn(
        'fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0b0614] text-white',
        'transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
        finishing && 'pointer-events-none scale-[1.04] opacity-0 delay-[350ms]'
      )}
    >
      {/* Backdrop: a slow aurora, two drifting blooms, a faint grid and sparks. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 size-[160vmax] -translate-x-1/2 -translate-y-1/2">
          <div
            className="splash-aurora size-full rounded-full"
            style={{
              ...at(0),
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(124,77,187,0.42) 55deg, transparent 120deg, rgba(236,0,140,0.26) 195deg, transparent 255deg, rgba(167,139,250,0.3) 315deg, transparent 360deg)',
              WebkitMaskImage: 'radial-gradient(closest-side, black 0%, transparent 62%)',
              maskImage: 'radial-gradient(closest-side, black 0%, transparent 62%)',
              // Softens the point where the cone's colors meet; on the rotating
              // layer itself, so the blurred texture is rotated, not re-blurred.
              filter: 'blur(48px)',
            }}
          />
        </div>
        <div
          className="auth-drift absolute -right-40 -top-48 size-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(124,77,187,0.5),rgba(124,77,187,0))]"
          style={at(0)}
        />
        <div
          className="auth-drift-reverse absolute -bottom-56 -left-48 size-[660px] rounded-full bg-[radial-gradient(closest-side,rgba(236,0,140,0.24),rgba(236,0,140,0))]"
          style={at(0)}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 55% at 50% 50%, black, transparent)',
            maskImage: 'radial-gradient(ellipse 60% 55% at 50% 50%, black, transparent)',
          }}
        />
        {SPARKS.map(([x, y, size, delay]) => (
          <span
            key={`${x}-${y}`}
            className="splash-breathe absolute rounded-full bg-white shadow-[0_0_8px_2px_rgba(216,180,254,0.55)]"
            style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, ...at(-delay) }}
          />
        ))}
      </div>

      <div className="relative flex w-full max-w-xl flex-col items-center px-6 text-center">
        {/* Emblem: breathing glow, two counter-rotating orbits, glass tile with the mark. */}
        <div className="relative grid size-40 place-items-center sm:size-48">
          <div
            className="splash-breathe absolute -inset-6 rounded-full bg-[radial-gradient(closest-side,rgba(168,108,240,0.5),rgba(168,108,240,0))]"
            style={at(0)}
          />
          <div className="absolute inset-0 rounded-full border border-white/[0.08]" />
          <div
            className="splash-orbit absolute inset-0 rounded-full"
            style={{
              ...at(0),
              background: 'conic-gradient(from 0deg, transparent 0deg, transparent 170deg, rgba(124,77,187,0.95) 290deg, #ec008c 352deg, transparent 360deg)',
              WebkitMaskImage: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 2.5px))',
              maskImage: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 2.5px))',
            }}
          />
          <div className="splash-orbit absolute inset-0" style={at(0)}>
            <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff8fd0] shadow-[0_0_14px_5px_rgba(236,0,140,0.65)]" />
          </div>
          <div
            className="splash-orbit-slow absolute inset-5 rounded-full sm:inset-6"
            style={{
              ...at(0),
              background: 'conic-gradient(from 90deg, transparent 0deg, rgba(196,166,236,0.7) 80deg, transparent 150deg, transparent 210deg, rgba(196,166,236,0.45) 280deg, transparent 340deg)',
              WebkitMaskImage: 'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1px))',
              maskImage: 'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1px))',
            }}
          />
          <div
            className="splash-pop relative grid size-[84px] place-items-center overflow-hidden rounded-[26px] bg-white/[0.07] shadow-[0_24px_60px_-18px_rgba(236,0,140,0.55),inset_0_1px_0_rgba(255,255,255,0.18)] ring-1 ring-white/15 backdrop-blur-md sm:size-24 sm:rounded-[30px]"
            style={at(0)}
          >
            <Image src={BRAND_IMAGES.hoverLogo} alt="" width={723} height={508} className="h-9 w-auto sm:h-10" priority />
            <span aria-hidden className="pointer-events-none absolute inset-0">
              <span
                className="splash-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                style={at(900)}
              />
            </span>
          </div>
        </div>

        <p className="splash-rise mt-10 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/55 sm:mt-12" style={at(250)}>
          {copy.label}
        </p>
        <p
          className={cn(displaySerif.className, 'splash-rise mt-3 text-[34px] leading-[1.08] sm:text-[46px] lg:text-[52px]')}
          style={{ ...at(380), letterSpacing: '-0.02em' }}
        >
          Welcome back
          {firstName && (
            <>
              ,{' '}
              <em className="bg-gradient-to-r from-[#dccaf8] via-[#eab9e8] to-[#ff9fd2] bg-clip-text pr-[0.08em] italic text-transparent [overflow-wrap:anywhere]">
                {firstName}
              </em>
            </>
          )}
        </p>

        <div className="splash-rise mt-9 w-full max-w-[260px]" style={at(520)}>
          <div className="relative h-[3px] overflow-hidden rounded-full bg-white/10">
            <div
              className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-gradient-to-r from-[#8a5bcb] via-[#c06ee0] to-[#ec008c] transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${progress})` }}
            />
            <div className="splash-shimmer absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent" style={at(0)} />
          </div>
          <p
            key={step}
            className="splash-rise mt-4 text-[13px] text-white/60"
            style={{ animationDelay: `${Math.min(0, STEP_STARTS[step] - offset)}ms`, animationDuration: '0.5s' }}
          >
            {finishing ? 'Ready' : copy.steps[step]}
          </p>
        </div>
      </div>

      <p className="absolute inset-x-0 bottom-6 text-center text-xs text-white/35 sm:bottom-8">Vareweb · {copy.label}</p>
    </div>,
    document.body
  );
}
