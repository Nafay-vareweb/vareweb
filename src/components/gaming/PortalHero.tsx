'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, ChevronsDown, ListVideo, Volume2, VolumeX } from 'lucide-react';
import { REEL_LOOP_END, REEL_LOOP_START, REEL_SRC } from './data';
import { GAMING_MEDIA } from './media';
import type { VoxelWorld } from './voxelWorld';
import SharpVideo from './SharpVideo';
import BrandLogo from './BrandLogo';
import type { LogoId } from './techLogos';
import { useIsDark } from './useIsDark';
import { unlock } from './achievements';

type Mode = 'boot' | 'webgl' | 'fallback';

// The engines named in the hero's "built with" corner.
const HERO_ENGINES: LogoId[] = ['unreal', 'unity', 'godot', 'three'];

const { day, night } = GAMING_MEDIA.heroStill;
const HERO_STILL_VARS = {
  '--gx-still-day-portrait': `url(${day.portrait})`,
  '--gx-still-day-medium': `url(${day.medium})`,
  '--gx-still-day-large': `url(${day.large})`,
  '--gx-still-night-portrait': `url(${night.portrait})`,
  '--gx-still-night-medium': `url(${night.medium})`,
  '--gx-still-night-large': `url(${night.large})`,
} as CSSProperties;

const HERO_PRELOADS = [
  { href: day.portrait, media: 'not all and (min-aspect-ratio: 1/1)' },
  { href: day.medium, media: '(min-aspect-ratio: 1/1) and (max-width: 1280px)' },
  { href: day.large, media: '(min-aspect-ratio: 1/1) and (min-width: 1281px)' },
];

// The first input that means someone is here: the 3D world boots then, not during page load.
const INTENT_EVENTS = ['pointermove', 'pointerdown', 'touchstart', 'keydown', 'wheel', 'scroll'] as const;

// Scroll progress where the reel takes over the screen, and where the 3D world stops drawing.
const REEL_IN = 0.84;
const REEL_FULL = 0.9;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!c.getContext('webgl2');
  } catch {
    return false;
  }
}

/** Small original pixel badge: a portal in a square, drawn on an 8x8 grid. */
function PixelPortal() {
  const rows = ['.XXXXXX.', 'X.PPPP.X', 'XP....PX', 'XP.gg.PX', 'XP.gg.PX', 'XP....PX', 'X.PPPP.X', '.XXXXXX.'];
  const fill: Record<string, string> = { X: '#4b0082', P: '#a020f0', g: '#e6c4ff' };
  return (
    <svg viewBox="0 0 8 8" className="h-full w-full" shapeRendering="crispEdges" aria-hidden>
      {rows.flatMap((row, y) =>
        row.split('').map((ch, x) => (fill[ch] ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill[ch]} /> : null)),
      )}
    </svg>
  );
}

function Laurel() {
  return (
    <svg viewBox="0 0 24 48" className="h-11 w-5" aria-hidden>
      <path d="M18 46 C8 38 5 26 9 6" fill="none" stroke="currentColor" strokeWidth="1.2" />
      {[8, 15, 22, 29, 36].map((y, i) => (
        <ellipse key={y} cx={9 + i * 0.4} cy={y} rx="2.2" ry="4.6" fill="currentColor" transform={`rotate(${-38 + i * 4} ${9 + i * 0.4} ${y})`} opacity={0.85} />
      ))}
    </svg>
  );
}

export default function PortalHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const cornersRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<VoxelWorld | null>(null);
  const [mode, setMode] = useState<Mode>('boot');
  const [reduced, setReduced] = useState(false);
  const [reelSrc, setReelSrc] = useState<string | undefined>(undefined);
  const [reelOn, setReelOn] = useState(false);
  const [muted, setMuted] = useState(true);
  const [sharpOk, setSharpOk] = useState(true);
  const isDark = useIsDark();
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
    worldRef.current?.setTheme(isDark ? 'dark' : 'light');
  }, [isDark]);

  // Keep the reel inside its footage range (skip the intro and outro cards).
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => {
      if (v.currentTime >= REEL_LOOP_END || v.currentTime < REEL_LOOP_START - 0.5) v.currentTime = REEL_LOOP_START;
    };
    const onEnded = () => {
      v.currentTime = REEL_LOOP_START;
      v.play().catch(() => {});
    };
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('ended', onEnded);
    return () => {
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('ended', onEnded);
    };
  }, []);

  // Boot the voxel world, or fall back to the still frame.
  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReduced(isReduced);
    if (isReduced || !hasWebGL()) {
      setMode('fallback');
      return;
    }
    let cancelled = false;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowPower =
      window.matchMedia('(max-width: 768px)').matches || (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4;

    // three.js and the world are about 1 MB of script plus shader compiles. The still frame is
    // the same scene, so the page paints and becomes usable first, and the world boots on the
    // visitor's first scroll, touch, key or mouse move, or (on a desktop or laptop) once the page
    // has loaded and gone idle, whichever comes first. It fades in over the still.
    let booted = false;
    const boot = () => {
      if (booted) return;
      booted = true;
      for (const type of INTENT_EVENTS) window.removeEventListener(type, boot);
      import('./voxelWorld')
        .then(async ({ createVoxelWorld }) => {
          const canvas = canvasRef.current;
          if (cancelled || !canvas) return;
          // Built in steps, so the page stays responsive meanwhile.
          const world = await createVoxelWorld(canvas, { lowPower, theme: isDarkRef.current ? 'dark' : 'light' });
          const stage = stageRef.current;
          if (cancelled || !stage) return world.dispose();
          worldRef.current = world;
          // The theme may have been switched while it was being built.
          world.setTheme(isDarkRef.current ? 'dark' : 'light', true);
          world.resize(stage.clientWidth, stage.clientHeight);
          world.start();
          world.ready.then(() => !cancelled && setMode('webgl'));
        })
        .catch(() => !cancelled && setMode('fallback'));
    };
    // Already scrolled (a reload or a back navigation): the visitor is mid-page, boot now.
    if (window.scrollY > 0) boot();
    else for (const type of INTENT_EVENTS) window.addEventListener(type, boot, { passive: true });

    // No input yet: on a desktop or laptop, boot anyway once the page has loaded and the browser
    // is idle, so the hero comes alive for someone who is only reading. It waits while the tab is
    // in the background. Phones and low-end machines wait for the first input (on a phone that
    // is the first touch to scroll, almost at once), sparing their battery, data and CPU, as does
    // a browser that asks to save data.
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const autoBoot = !booted && !lowPower && !conn?.saveData && !/2g$/.test(conn?.effectiveType ?? '');
    const hasIdle = typeof window.requestIdleCallback === 'function';
    let idleId = 0;
    const queueBoot = () => {
      if (booted || idleId || document.visibilityState !== 'visible' || document.readyState !== 'complete') return;
      idleId = hasIdle ? window.requestIdleCallback(boot, { timeout: 2500 }) : window.setTimeout(boot, 500);
    };
    if (autoBoot) {
      window.addEventListener('load', queueBoot);
      document.addEventListener('visibilitychange', queueBoot);
      queueBoot();
    }

    const stage = stageRef.current;
    const ro = new ResizeObserver(() => {
      if (stage) worldRef.current?.resize(stage.clientWidth, stage.clientHeight);
    });
    if (stage) ro.observe(stage);
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      worldRef.current?.setPointer((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      cancelled = true;
      for (const type of INTENT_EVENTS) window.removeEventListener(type, boot);
      window.removeEventListener('load', queueBoot);
      document.removeEventListener('visibilitychange', queueBoot);
      if (idleId) {
        if (hasIdle) window.cancelIdleCallback(idleId);
        else window.clearTimeout(idleId);
      }
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      worldRef.current?.dispose();
      worldRef.current = null;
    };
  }, []);

  // Scroll drives the camera; the reel takes over once we are through the portal. This runs
  // once per frame only while the page scrolls or resizes: reading the section's position
  // forces a style and layout pass, which polling every frame paid even when nothing moved.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let raf = 0;
    let lastP = -1;
    let rendering = true;
    let visible = false;

    const apply = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const span = Math.max(1, rect.height - window.innerHeight);
      const p = reduced ? 0 : Math.min(1, Math.max(0, -rect.top / span));
      if (Math.abs(p - lastP) < 0.0004) return;
      lastP = p;
      const world = worldRef.current;
      world?.setProgress(p);
      const shouldRender = visible && p < REEL_FULL + 0.02;
      if (shouldRender !== rendering) {
        rendering = shouldRender;
        if (shouldRender) world?.start();
        else world?.stop();
      }
      // Start fetching the reel well before it is needed, and only then.
      if (p > 0.4) setReelSrc((s) => s ?? REEL_SRC);
      const v = videoRef.current;
      if (v) {
        if (p > REEL_IN - 0.06 && visible) {
          if (v.paused) v.play().catch(() => {});
        } else if (!v.paused) v.pause();
      }
      setReelOn(p > REEL_IN);
      if (p > REEL_FULL) unlock('portal');

      const out = smooth(0.02, 0.17, p);
      if (copyRef.current) {
        copyRef.current.style.opacity = String(1 - out);
        copyRef.current.style.transform = `translate3d(${-out * 90}px, 0, 0)`;
        copyRef.current.style.pointerEvents = out > 0.6 ? 'none' : '';
      }
      if (scrimRef.current) scrimRef.current.style.opacity = String(1 - smooth(0.02, 0.22, p));
      if (cornersRef.current) cornersRef.current.style.opacity = String(1 - smooth(0.01, 0.12, p));
      if (hintRef.current) hintRef.current.style.opacity = String(1 - smooth(0, 0.05, p));
      if (reelRef.current) {
        const t = smooth(REEL_IN, REEL_FULL, p);
        reelRef.current.style.opacity = String(t);
        reelRef.current.style.transform = `scale(${1.06 - t * 0.06})`;
        reelRef.current.style.pointerEvents = t > 0.5 ? 'auto' : 'none';
      }
    };

    const schedule = () => {
      if (visible && !raf) raf = requestAnimationFrame(apply);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        lastP = -1;
        cancelAnimationFrame(raf);
        raf = 0;
        if (visible) {
          schedule();
          if (rendering) worldRef.current?.start();
        } else {
          worldRef.current?.stop();
          videoRef.current?.pause();
        }
      },
      { threshold: 0 },
    );
    io.observe(section);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(raf);
    };
  }, [reduced, mode]);

  // First time the reel shows, start it from the top of the footage.
  const startedRef = useRef(false);
  useEffect(() => {
    const v = videoRef.current;
    if (!reelOn || !v || startedRef.current) return;
    startedRef.current = true;
    const go = () => {
      v.currentTime = REEL_LOOP_START;
      v.play().catch(() => {});
    };
    if (v.readyState >= 1) go();
    else v.addEventListener('loadedmetadata', go, { once: true });
  }, [reelOn, reelSrc]);

  const enterWorld = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    setReelSrc((s) => s ?? REEL_SRC);
    if (reduced) {
      document.getElementById('reel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const top = section.getBoundingClientRect().top + window.scrollY;
    const span = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + span * (REEL_FULL + 0.03), behavior: 'smooth' });
  }, [reduced]);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) v.play().catch(() => {});
  };

  return (
    <section ref={sectionRef} aria-label="Vareweb game studio" className={reduced ? 'relative h-[100svh]' : 'relative h-[420vh]'}>
      {/* The still frame is the page's largest paint, but as a CSS background it is found late.
          Preload the light picture (the site's default theme, so every first visit) for this
          screen shape; the media queries match .gx-hero-still's. React moves these into <head>. */}
      <link rel="preconnect" href="https://res.cloudinary.com" />
      {HERO_PRELOADS.map(({ href, media }) => (
        <link key={media} rel="preload" as="image" href={href} media={media} fetchPriority="high" />
      ))}
      <div
        ref={stageRef}
        className="gx-hero-ui sticky w-full overflow-hidden bg-(--gx-bg)"
        style={{ top: 'var(--vareweb-banner-h, 0px)', height: 'calc(100svh - var(--vareweb-banner-h, 0px))' }}
      >
        {/* Still frame: shown until the world is running, and as the fallback. A CSS background
            (see .gx-hero-still), so only the picture for this theme and screen shape downloads. */}
        <div
          className={`gx-hero-still absolute inset-0 z-[1] transition-opacity duration-700 ${mode === 'webgl' ? 'opacity-0' : 'opacity-100'}`}
          style={HERO_STILL_VARS}
          aria-hidden
        />

        <canvas
          ref={canvasRef}
          className={`absolute inset-0 z-[2] h-full w-full transition-opacity duration-700 ${mode === 'webgl' ? 'opacity-100' : 'opacity-0'}`}
          style={{ display: mode === 'fallback' ? 'none' : undefined }}
          aria-hidden
        />

        {/* Readability scrim behind the copy (left on wide screens, top on phones) */}
        <div ref={scrimRef} className="pointer-events-none absolute inset-0 z-[3]">
          <div className="gx-hero-scrim absolute inset-0" />
          {/* Light theme: a soft light band under the site header, which sits on the world at the top of the page */}
          <div className="gx-hero-top absolute inset-x-0 top-0 h-24 md:h-32" />
        </div>
        <div className="pointer-events-none absolute inset-0 z-[4] overflow-hidden">
          <div className="gx-grain" />
        </div>

        {/* Copy, laid out like the reference: eyebrow, stacked headline, small caps, outlined button */}
        <div className="absolute inset-0 z-[5] mx-auto flex max-w-[1400px] items-start px-5 pt-[max(6.5rem,12vh)] sm:px-8 md:items-center md:pt-14 lg:px-12">
          <div ref={copyRef} className="max-w-[30rem] will-change-transform">
            <div className="gx-rise mb-5 flex items-center gap-3" style={{ animationDelay: '0.1s' }}>
              <span className="grid h-8 w-8 place-items-center border border-[#a020f0]/50 bg-[#1a0633]/80 p-1 shadow-[0_0_16px_rgba(160,32,240,0.4)]">
                <PixelPortal />
              </span>
              <span className="text-[10px] font-bold leading-[1.55] tracking-[0.24em] text-(--gx-fg-2) uppercase">
                Game development studio
                <br />
                Forged by Vareweb
              </span>
            </div>

            <h1 className="gx-display text-[clamp(3rem,5.9vw,6.4rem)] uppercase leading-[0.95]">
              <span className="sr-only">Vareweb game development studio: </span>
              <span className="gx-rise gx-text-silver block w-fit pr-[0.06em]" style={{ animationDelay: '0.2s' }}>
                Imagine
              </span>
              <span className="gx-rise gx-text-silver block w-fit pr-[0.06em]" style={{ animationDelay: '0.3s' }}>
                Build
              </span>
              <span className="gx-rise gx-text-neon block w-fit pr-[0.06em] pb-[0.08em]" style={{ animationDelay: '0.4s' }}>
                Beyond
              </span>
            </h1>

            <p className="gx-rise mt-5 max-w-[21rem] text-[10.5px] font-semibold leading-[1.8] tracking-[0.16em] text-(--gx-fg)/80 uppercase" style={{ animationDelay: '0.55s' }}>
              We design and develop games for PC, mobile and the web in Unreal Engine, Unity and WebGL, from the first sketch to launch day.
            </p>

            <div className="gx-rise mt-7" style={{ animationDelay: '0.7s' }}>
              <button type="button" onClick={enterWorld} className="gx-btn-outline">
                Enter the world <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Corners */}
        <div ref={cornersRef} className="gx-hero-floor pointer-events-none absolute inset-x-0 bottom-0 z-[5] pt-20">
          <div className="mx-auto flex max-w-[1400px] items-end justify-between px-5 pb-6 sm:px-8 lg:px-12">
            <div className="flex items-center gap-2 text-(--gx-fg-2) max-sm:hidden">
              <Laurel />
              <span className="text-[9px] font-bold leading-[1.5] tracking-[0.22em] uppercase">
                The game studio
                <br />
                by Vareweb
                <br />
                <span className="text-(--gx-fg-3)">Since 2022</span>
              </span>
            </div>
            <div className="flex items-center gap-3 text-(--gx-fg-2) max-sm:hidden">
              <span className="text-[9px] font-bold tracking-[0.3em] uppercase">Built with</span>
              {HERO_ENGINES.map((id) => (
                <BrandLogo key={id} id={id} labelled className="h-[18px] w-[18px]" />
              ))}
            </div>
          </div>
        </div>

        <div ref={hintRef} className="pointer-events-none absolute bottom-6 left-1/2 z-[5] -translate-x-1/2 text-center" aria-hidden>
          {!reduced && (
            <div className="flex flex-col items-center gap-2 text-(--gx-fg-2)">
              <span className="text-[9px] font-bold tracking-[0.35em] uppercase">Scroll to enter</span>
              <ChevronsDown className="gx-float h-4 w-4" />
            </div>
          )}
        </div>

        {/* The reel, once you are through the portal: full frame, sharp, nothing on top of it */}
        <div ref={reelRef} className="absolute inset-0 z-[6] bg-black opacity-0" style={{ pointerEvents: 'none' }}>
          <video
            ref={videoRef}
            src={reelSrc}
            // The reel comes from Cloudinary; CORS lets SharpVideo draw it with WebGL.
            crossOrigin="anonymous"
            muted
            playsInline
            preload={reelSrc ? 'auto' : 'none'}
            aria-label="Vareweb game development showreel"
            className="absolute inset-0 h-full w-full object-contain md:object-cover"
          />
          {sharpOk && <SharpVideo videoRef={videoRef} active={reelOn} fit="auto" sharpen={0.6} onSupport={setSharpOk} className="absolute inset-0 h-full w-full transition-opacity duration-300 data-[ready=false]:opacity-0" />}

          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 px-5 pb-5 sm:px-8 lg:px-12">
            <p className="gx-on-media rounded-full bg-black/45 px-3.5 py-2 text-[10px] font-bold tracking-[0.24em] uppercase backdrop-blur-md">
              You&apos;re in · Showreel 2026 · In-game footage
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleSound}
                className="gx-on-media inline-flex items-center gap-2 rounded-full bg-black/45 px-3.5 py-2 text-[10px] font-bold tracking-[0.2em] uppercase backdrop-blur-md transition hover:bg-black/65"
                aria-pressed={!muted}
              >
                {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                {muted ? 'Sound on' : 'Sound off'}
              </button>
              <a
                href="#reel"
                className="gx-on-media inline-flex items-center gap-2 rounded-full bg-[#8000ff]/80 px-3.5 py-2 text-[10px] font-bold tracking-[0.2em] uppercase backdrop-blur-md transition hover:bg-[#8000ff]"
              >
                <ListVideo className="h-3.5 w-3.5" /> Chapters
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
