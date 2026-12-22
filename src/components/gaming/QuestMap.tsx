'use client';

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import {
  ArrowRight,
  AudioLines,
  BarChart3,
  Box,
  Boxes,
  Bug,
  CalendarRange,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  CodeXml,
  Cpu,
  Crown,
  FileText,
  Flag,
  FlaskConical,
  Gamepad2,
  Gauge,
  Hammer,
  Layers,
  LayoutPanelTop,
  LifeBuoy,
  Lightbulb,
  Map as MapIcon,
  MessagesSquare,
  Package,
  PackageCheck,
  Palette,
  Pause,
  PenTool,
  Play,
  Rocket,
  Server,
  Users,
  Wand2,
  type LucideIcon,
} from 'lucide-react';
import Reveal from './Reveal';
import { unlock } from './achievements';
import { deferred } from './defer';

type Stage = {
  name: string;
  zone: string;
  /** Typical length, shown in the quest log. */
  time: string;
  /** The same, short enough for the map label. */
  short: string;
  icon: LucideIcon;
  summary: string;
  objectives: string[];
  loot: { label: string; icon: LucideIcon }[];
  party: string[];
  checkpoint: { title: string; body: string };
};

// How a game gets made here, told as a five-stage campaign. The durations are
// typical ranges for a small-to-mid-size project; adjust them to match yours.
const STAGES: Stage[] = [
  {
    name: 'Concept',
    zone: 'The spark',
    time: '1–3 weeks',
    short: '1–3 wks',
    icon: Lightbulb,
    summary: 'We turn your idea into a plan: who the game is for, what keeps them playing and what it takes to build.',
    objectives: ['Workshop the idea, audience and platforms', 'Define the pillars and the core loop', 'Choose the engine and tech stack', 'Scope, budget and milestone plan'],
    loot: [
      { label: 'Game design doc', icon: FileText },
      { label: 'Art direction board', icon: Palette },
      { label: 'Roadmap & quote', icon: MapIcon },
    ],
    party: ['Game designer', 'Art director', 'Producer'],
    checkpoint: { title: 'Greenlight', body: 'You approve the scope, budget and plan before production starts.' },
  },
  {
    name: 'Prototype',
    zone: 'Find the fun',
    time: '3–6 weeks',
    short: '3–6 wks',
    icon: FlaskConical,
    summary: 'Grey-box levels and placeholder art, built fast, to prove the core loop is fun on your target devices.',
    objectives: ['Build the core mechanics in grey-box', 'Tune the controls and game feel', 'Playtest on real devices', 'Prove the risky tech early'],
    loot: [
      { label: 'Playable prototype', icon: Gamepad2 },
      { label: 'Playtest findings', icon: ClipboardList },
      { label: 'Technical plan', icon: Cpu },
    ],
    party: ['Game designer', 'Gameplay engineer', 'Technical artist'],
    checkpoint: { title: 'Prove the fun', body: 'You play the prototype, then we decide together: go, adjust or stop.' },
  },
  {
    name: 'Production',
    zone: 'Build the world',
    time: '2–6 months',
    short: '2–6 mo',
    icon: Hammer,
    summary: 'The full game comes together in sprints: art, animation, levels, systems, UI and audio, in builds you can play.',
    objectives: ['Art, animation, VFX and audio', 'Levels, systems, UI and HUD', 'Multiplayer and backend, if the game needs them', 'A playable build at the end of every sprint'],
    loot: [
      { label: 'Vertical slice', icon: Layers },
      { label: 'Alpha build', icon: Package },
      { label: 'Content-complete beta', icon: Boxes },
    ],
    party: ['Gameplay engineer', '3D artist & animator', 'UI & HUD designer', 'Sound designer', 'Producer'],
    checkpoint: { title: 'Alpha & beta', body: 'You review the vertical slice, the alpha and the beta as each one lands.' },
  },
  {
    name: 'Polish & QA',
    zone: 'Bug hunt',
    time: '3–6 weeks',
    short: '3–6 wks',
    icon: Bug,
    summary: 'We tune, optimise and test until the game runs smoothly on every device it ships to.',
    objectives: ['Frame-rate and load-time passes', 'Balancing and difficulty tuning', 'Bug hunts and device testing', 'Store and platform requirement checks'],
    loot: [
      { label: 'Release candidate', icon: PackageCheck },
      { label: 'QA report', icon: ClipboardCheck },
      { label: 'Performance report', icon: Gauge },
    ],
    party: ['QA tester', 'Gameplay engineer', 'Game designer'],
    checkpoint: { title: 'Final sign-off', body: 'You approve the release candidate that goes to the stores.' },
  },
  {
    name: 'Launch & live',
    zone: 'Boss stage',
    time: 'Launch, then ongoing',
    short: 'Ongoing',
    icon: Rocket,
    summary: 'We submit to the stores, watch launch day closely and keep the game growing once players arrive.',
    objectives: ['Store submission and release', 'Analytics and crash reporting', 'Patches and content updates', 'Live events and player feedback'],
    loot: [
      { label: 'Live game', icon: Rocket },
      { label: 'Analytics dashboard', icon: BarChart3 },
      { label: 'Update roadmap', icon: CalendarRange },
    ],
    party: ['Producer', 'Backend & live-ops engineer', 'QA tester'],
    checkpoint: { title: 'Launch day', body: 'Your game goes live, and we stay on for updates and support.' },
  },
];

const ROLE_ICONS: Record<string, LucideIcon> = {
  'Game designer': PenTool,
  'Art director': Palette,
  Producer: ClipboardList,
  'Gameplay engineer': CodeXml,
  'Technical artist': Wand2,
  '3D artist & animator': Box,
  'UI & HUD designer': LayoutPanelTop,
  'Sound designer': AudioLines,
  'QA tester': Bug,
  'Backend & live-ops engineer': Server,
};

const RULES: { title: string; body: string; icon: LucideIcon }[] = [
  { title: 'Play it as it grows', body: 'You get playable builds along the way, not just slides and promises.', icon: Gamepad2 },
  { title: 'A checkpoint per stage', body: 'Each stage ends with your sign-off before the next one starts.', icon: Flag },
  { title: 'Always in the loop', body: 'Regular updates on progress, risks and what comes next.', icon: MessagesSquare },
  { title: 'Here after launch', body: 'Patches, updates and live events once players arrive.', icon: LifeBuoy },
];

// Where each stage sits on the map, in % of its width and height. High nodes
// (y < 50) carry their label above, low nodes below, so labels clear the trail.
const NODES = [
  { x: 8, y: 65 },
  { x: 29, y: 35 },
  { x: 50, y: 62 },
  { x: 71, y: 34 },
  { x: 92, y: 56 },
];

type Pt = { x: number; y: number };
type Geometry = { d: string; samples: (Pt & { len: number })[]; nodeLen: number[]; total: number };

const bezier = (a: number, b: number, c: number, d: number, t: number) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

/** The trail through the nodes for a map of w × h pixels, sampled so points can be found by distance along it. */
function mapGeometry(w: number, h: number): Geometry {
  const pts = NODES.map((n) => ({ x: (n.x / 100) * w, y: (n.y / 100) * h }));
  const f = (v: number) => Math.round(v * 10) / 10;
  let d = `M${f(pts[0].x)} ${f(pts[0].y)}`;
  const samples = [{ ...pts[0], len: 0 }];
  const nodeLen = [0];
  let len = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    // Catmull-Rom through the nodes, written as cubic Béziers.
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${f(c1.x)} ${f(c1.y)} ${f(c2.x)} ${f(c2.y)} ${f(p2.x)} ${f(p2.y)}`;
    let prev: Pt = p1;
    for (let k = 1; k <= 32; k++) {
      const t = k / 32;
      const p = { x: bezier(p1.x, c1.x, c2.x, p2.x, t), y: bezier(p1.y, c1.y, c2.y, p2.y, t) };
      len += Math.hypot(p.x - prev.x, p.y - prev.y);
      samples.push({ ...p, len });
      prev = p;
    }
    nodeLen.push(len);
  }
  return { d, samples, nodeLen, total: len };
}

/** Distance along the trail at a position counted in stages (1.5 is halfway from stage 2 to stage 3). */
function lengthAt(g: Geometry, pos: number): number {
  const i = Math.max(0, Math.min(g.nodeLen.length - 2, Math.floor(pos)));
  const k = Math.max(0, Math.min(1, pos - i));
  return g.nodeLen[i] + (g.nodeLen[i + 1] - g.nodeLen[i]) * k;
}

function pointAt(g: Geometry, len: number): Pt {
  const s = g.samples;
  let lo = 0;
  let hi = s.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (s[mid].len < len) lo = mid;
    else hi = mid;
  }
  const a = s[lo];
  const b = s[hi];
  const k = b.len > a.len ? Math.max(0, Math.min(1, (len - a.len) / (b.len - a.len))) : 0;
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
}

const lv = (i: number) => String(i + 1).padStart(2, '0');

/** How long the map shows each stage before the tour moves on to the next one. */
const TOUR_MS = 3000;

export default function QuestMap() {
  const uid = useId();
  const [sel, setSel] = useState(0);
  const [seen, setSeen] = useState<boolean[]>(() => STAGES.map((_, i) => i === 0));
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // Where the marker is, in stages; survives resizes since it doesn't depend on pixels.
  const posRef = useRef(0);
  // The tour moves the map to the next stage every TOUR_MS while it's on screen, unless the
  // visitor paused it or keyboard focus is inside it. It doesn't stop for the mouse: the map
  // is most of the screen, so the cursor is nearly always resting on it.
  const [tour, setTour] = useState(true);
  const [hold, setHold] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLSpanElement>(null);
  const tourMs = useRef(0);

  // Visitors who ask for less motion start with the tour paused.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setTour(false);
  }, []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const touring = tour && !hold && onScreen;
  useEffect(() => {
    if (!touring) return;
    let last = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      // Capped per frame, so time spent in a background tab doesn't count.
      tourMs.current += Math.min(100, now - last);
      last = now;
      if (tourMs.current >= TOUR_MS) {
        tourMs.current = 0;
        setSel((s) => (s + 1) % STAGES.length);
      }
      barsRef.current?.style.setProperty('--gx-tour', String(tourMs.current / TOUR_MS));
      raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [touring]);

  // Keyboard focus holds the tour; a mouse click on a button doesn't (it isn't :focus-visible).
  const focusIn = (e: FocusEvent<HTMLDivElement>) => {
    if (e.target.matches(':focus-visible')) setHold(true);
  };
  const focusOut = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false);
  };

  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize((s) => (s && Math.abs(s.w - width) < 1 && Math.abs(s.h - height) < 1 ? s : { w: width, h: height }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const geo = useMemo(() => (size ? mapGeometry(size.w, size.h) : null), [size]);

  // Move the marker along the trail to the chosen stage, lighting the trail behind it.
  // A layout effect, so the first placement lands before the map is painted.
  useLayoutEffect(() => {
    if (!geo) return;
    const place = (pos: number) => {
      posRef.current = pos;
      const len = lengthAt(geo, pos);
      const p = pointAt(geo, len);
      if (ringRef.current) ringRef.current.style.transform = `translate(${p.x}px, ${p.y}px)`;
      if (trailRef.current) trailRef.current.style.strokeDashoffset = String(geo.total - len);
    };
    const from = posRef.current;
    if (from === sel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      place(sel);
      return;
    }
    const duration = Math.min(1200, 380 + 260 * Math.abs(sel - from));
    const start = performance.now();
    let raf = requestAnimationFrame(function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      place(from + (sel - from) * eased);
      if (t < 1) raf = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(raf);
  }, [sel, geo]);

  const explored = seen.filter(Boolean).length;
  useEffect(() => {
    if (explored === STAGES.length) unlock('campaign');
  }, [explored]);

  // A stage picked by hand gets the full TOUR_MS before the tour moves on; only these count
  // toward the Campaign Planner trophy.
  const go = (i: number) => {
    const next = Math.max(0, Math.min(STAGES.length - 1, i));
    tourMs.current = 0;
    barsRef.current?.style.setProperty('--gx-tour', '0');
    setSel(next);
    setSeen((s) => (s[next] ? s : s.map((v, k) => v || k === next)));
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = STAGES.length - 1;
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? Math.min(last, sel + 1)
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? Math.max(0, sel - 1)
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    go(next);
    tabRefs.current[next]?.focus();
  };

  const road = size && size.w < 640 ? 12 : 18;

  return (
    <section id="process" className="gx-defer gx-section-alt relative scroll-mt-20 overflow-hidden py-24 sm:py-32" style={deferred(2195, 1827, 1404)}>
      <div className="gx-glow-blob left-1/2 top-1/4 h-[380px] w-[620px] -translate-x-1/2 bg-[#4b0082]/60" />
      <div className="gx-glow-blob bottom-10 right-[-10%] h-[340px] w-[340px] bg-[#8000ff]/30" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="gx-eyebrow mb-4">07 · The campaign</p>
            <h2 className="gx-display text-[clamp(2.3rem,5.5vw,4.6rem)] uppercase leading-[0.92]">
              <span className="gx-text-silver">From first spark</span>
              <br />
              <span className="gx-text-neon">to launch day.</span>
            </h2>
          </div>
          <p className="max-w-md text-(--gx-fg-2) lg:pb-2">
            Every game we build follows the same five-stage campaign. The map walks through it stage by stage, or pick one to
            see what we do, what you get and when you sign off.
          </p>
        </Reveal>

        <Reveal>
          <div
            ref={frameRef}
            onFocus={focusIn}
            onBlur={focusOut}
            className="gx-frame gx-clip shadow-[0_0_80px_rgba(128,0,255,0.18)]"
          >
            <div className="gx-clip gx-on-media relative overflow-hidden bg-[#0d0716]">
              <div className="gx-pixels pointer-events-none absolute inset-0 opacity-40" aria-hidden />
              <div className="pointer-events-none absolute -left-24 top-6 h-[360px] w-[360px] rounded-full bg-[#8000ff]/25 blur-[90px]" aria-hidden />
              <div className="pointer-events-none absolute -right-20 top-40 h-[320px] w-[320px] rounded-full bg-[#c000ff]/15 blur-[90px]" aria-hidden />

              {/* Map HUD */}
              <div className="relative flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-white/10 px-4 py-3 sm:px-6">
                <p className="gx-mono flex items-center gap-2 text-[10px] tracking-[0.26em] text-[#e3c4ff] uppercase">
                  <MapIcon className="h-3.5 w-3.5" /> World map · Pick a stage
                </p>
                <div className="flex items-center gap-3">
                  {/* One bar per stage: done, filling while the tour runs, still to come */}
                  <span ref={barsRef} className="flex gap-1" aria-hidden>
                    {STAGES.map((s, i) => (
                      <span key={s.name} className="relative h-1.5 w-5 skew-x-[-18deg] overflow-hidden bg-white/15 sm:w-7">
                        <span
                          className="absolute inset-y-0 left-0 bg-[linear-gradient(90deg,#c000ff,#8000ff)] shadow-[0_0_8px_#c000ff]"
                          style={{ width: i < sel ? '100%' : i > sel ? '0%' : tour ? 'calc(var(--gx-tour, 0) * 100%)' : '100%' }}
                        />
                      </span>
                    ))}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTour((t) => !t)}
                    aria-label={tour ? 'Pause the stage tour' : 'Play the stage tour'}
                    className="gx-mono inline-flex items-center gap-1.5 border border-white/15 px-2 py-1 text-[10px] tracking-[0.22em] text-white/75 uppercase transition-colors hover:border-[#c000ff] hover:text-white"
                  >
                    {tour ? <Pause className="h-3 w-3" aria-hidden /> : <Play className="h-3 w-3" aria-hidden />}
                    {tour ? 'Pause' : 'Play'}
                  </button>
                </div>
              </div>

              {/* Map */}
              <div className="relative px-4 sm:px-8 lg:px-10">
                <div ref={mapRef} role="tablist" aria-label="Campaign stages" className="relative h-[180px] sm:h-[264px] lg:h-[310px]">
                  {geo && size && (
                    <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden>
                      <defs>
                        <linearGradient id="gx-campaign-trail" x1="0" x2="1" y1="0" y2="0">
                          <stop offset="0" stopColor="#c000ff" />
                          <stop offset="1" stopColor="#9b30ff" />
                        </linearGradient>
                      </defs>
                      {/* Terrain contours */}
                      <g fill="none" stroke="rgba(255,255,255,0.05)">
                        {[0, 1, 2, 3].map((k) => (
                          <ellipse key={`a${k}`} cx={size.w * 0.19} cy={size.h * 0.78} rx={40 + k * 34} ry={16 + k * 14} />
                        ))}
                        {[0, 1, 2].map((k) => (
                          <ellipse key={`b${k}`} cx={size.w * 0.61} cy={size.h * 0.16} rx={36 + k * 30} ry={12 + k * 11} />
                        ))}
                        {[0, 1, 2].map((k) => (
                          <ellipse key={`c${k}`} cx={size.w * 0.83} cy={size.h * 0.86} rx={30 + k * 28} ry={10 + k * 10} />
                        ))}
                      </g>
                      {/* The road, its dotted centre line, and the stretch already cleared */}
                      <path d={geo.d} fill="none" stroke="rgba(160,32,240,0.32)" strokeWidth={road + 4} strokeLinecap="round" />
                      <path d={geo.d} fill="none" stroke="#0d0716" strokeWidth={road} strokeLinecap="round" />
                      <path d={geo.d} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={2} strokeLinecap="round" strokeDasharray="1 9" />
                      <path
                        ref={trailRef}
                        d={geo.d}
                        fill="none"
                        stroke="url(#gx-campaign-trail)"
                        strokeWidth={3}
                        strokeDasharray={`${geo.total} ${geo.total}`}
                        style={{ strokeDashoffset: geo.total, filter: 'drop-shadow(0 0 6px #c000ff)' }}
                      />
                    </svg>
                  )}

                  {/* The marker: a reticle that travels the trail to the chosen stage */}
                  {geo && (
                    <div ref={ringRef} className="pointer-events-none absolute left-0 top-0" aria-hidden>
                      <span className="absolute -left-[30px] -top-[30px] block h-[60px] w-[60px] sm:-left-[38px] sm:-top-[38px] sm:h-[76px] sm:w-[76px]">
                        <span className="absolute inset-[12px] rounded-full bg-[#c000ff]/35 blur-lg" />
                        <svg viewBox="0 0 76 76" className="gx-spin absolute inset-0 h-full w-full">
                          <circle cx="38" cy="38" r="35" fill="none" stroke="#e3c4ff" strokeWidth="1.5" strokeDasharray="5 7" strokeLinecap="round" />
                        </svg>
                      </span>
                    </div>
                  )}

                  {STAGES.map((s, i) => {
                    const n = NODES[i];
                    const on = i === sel;
                    const cleared = i < sel;
                    const above = n.y < 50;
                    const Icon = s.icon;
                    return (
                      <button
                        key={s.name}
                        ref={(el) => {
                          tabRefs.current[i] = el;
                        }}
                        id={`${uid}-tab-${i}`}
                        type="button"
                        role="tab"
                        aria-selected={on}
                        aria-controls={`${uid}-panel-${i}`}
                        aria-label={`Stage ${i + 1}: ${s.name}`}
                        tabIndex={on ? 0 : -1}
                        onClick={() => go(i)}
                        onKeyDown={onTabKey}
                        className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 outline-none"
                        style={{ left: `${n.x}%`, top: `${n.y}%` }}
                      >
                        {i === STAGES.length - 1 && (
                          <Crown className="absolute -top-6 left-1/2 h-4 w-4 -translate-x-1/2 text-[#e3c4ff] drop-shadow-[0_0_8px_#c000ff] sm:-top-7 sm:h-5 sm:w-5" aria-hidden />
                        )}
                        <span className="block transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110 group-focus-visible:drop-shadow-[0_0_10px_rgba(255,255,255,0.95)]">
                          <span
                            className={`gx-hex grid h-[40px] w-[46px] place-items-center p-[2px] sm:h-[52px] sm:w-[60px] ${
                              on || cleared ? 'bg-[linear-gradient(135deg,#f0dcff,#a020f0)]' : 'bg-white/30'
                            }`}
                          >
                            <span
                              className={`gx-hex grid h-full w-full place-items-center transition-colors duration-500 ${
                                on
                                  ? 'bg-[linear-gradient(135deg,#c000ff,#6a00d6)] text-white'
                                  : cleared
                                    ? 'bg-[#3a0a6b] text-[#e3c4ff]'
                                    : 'bg-[#150b24] text-white/75'
                              }`}
                            >
                              <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
                            </span>
                          </span>
                        </span>
                        <span className={`absolute left-1/2 w-max -translate-x-1/2 text-center max-sm:hidden ${above ? 'bottom-full mb-[18px]' : 'top-full mt-[18px]'}`}>
                          <span className={`gx-mono block text-[9px] tracking-[0.26em] uppercase ${on ? 'text-[#e3c4ff]' : 'text-white/45'}`}>Lv {lv(i)}</span>
                          <span className={`gx-display block text-[13px] uppercase leading-tight lg:text-[15px] ${on ? 'text-white' : 'text-white/70'}`}>{s.name}</span>
                          <span className="gx-mono block text-[9.5px] tracking-[0.12em] text-white/45">{s.short}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quest log */}
              {STAGES.map((s, i) => (
                <div
                  key={s.name}
                  id={`${uid}-panel-${i}`}
                  role="tabpanel"
                  aria-labelledby={`${uid}-tab-${i}`}
                  hidden={i !== sel}
                  className="relative border-t border-white/10"
                >
                  <div className="grid gap-8 p-5 sm:p-8 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-10 lg:p-10">
                    <div className="gx-fade-up md:col-span-2 lg:col-span-1">
                      <p className="gx-mono text-[10px] tracking-[0.25em] text-[#e3c4ff] uppercase">
                        Stage {lv(i)} of {lv(STAGES.length - 1)} · {s.zone}
                      </p>
                      <h3 className="gx-display mt-1.5 text-[clamp(2rem,4vw,3rem)] uppercase leading-[0.95]">{s.name}</h3>
                      <p className="gx-mono mt-4 inline-flex items-center gap-2 border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-[10.5px] tracking-[0.16em] text-white uppercase">
                        <CalendarRange className="h-3.5 w-3.5 text-[#e3c4ff]" /> Typical: {s.time}
                      </p>
                      <p className="mt-4 text-[15px] leading-relaxed text-white/80">{s.summary}</p>
                      <div className="mt-5 flex gap-3 border-l-2 border-[#c000ff] bg-[#c000ff]/10 px-4 py-3.5">
                        <Flag className="mt-0.5 h-4 w-4 shrink-0 text-[#e3c4ff]" aria-hidden />
                        <div>
                          <p className="gx-mono text-[10px] tracking-[0.22em] text-[#e3c4ff] uppercase">Checkpoint · {s.checkpoint.title}</p>
                          <p className="mt-1 text-[13.5px] leading-snug text-white/80">{s.checkpoint.body}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="gx-mono mb-3 text-[10px] tracking-[0.25em] text-white/55 uppercase">Objectives</p>
                      <ul className="space-y-3">
                        {s.objectives.map((o, k) => (
                          <li key={o} className="gx-fade-up flex items-start gap-3 text-[14.5px] leading-snug text-white/85" style={{ animationDelay: `${100 + k * 80}ms` }}>
                            <span className="mt-px grid h-5 w-5 shrink-0 place-items-center bg-[linear-gradient(135deg,#a020f0,#8000ff)] shadow-[0_0_10px_rgba(192,0,255,0.5)]">
                              <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                            </span>
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="gx-mono mb-3 text-[10px] tracking-[0.25em] text-white/55 uppercase">Loot</p>
                      <ul className="grid gap-2">
                        {s.loot.map((l, k) => {
                          const Icon = l.icon;
                          return (
                            <li key={l.label} className="gx-fade-up flex items-center gap-3 border border-white/12 bg-white/[0.04] p-2" style={{ animationDelay: `${160 + k * 80}ms` }}>
                              <span className="grid h-9 w-9 shrink-0 place-items-center bg-white/10 text-[#e3c4ff] ring-1 ring-white/15">
                                <Icon className="h-[18px] w-[18px]" aria-hidden />
                              </span>
                              <span className="text-[14px] font-semibold text-white">{l.label}</span>
                            </li>
                          );
                        })}
                      </ul>
                      <p className="gx-mono mb-2.5 mt-6 text-[10px] tracking-[0.25em] text-white/55 uppercase">Party</p>
                      <ul className="flex flex-wrap gap-1.5">
                        {s.party.map((r) => {
                          const Icon = ROLE_ICONS[r] ?? Users;
                          return (
                            <li key={r} className="gx-mono inline-flex items-center gap-1.5 border border-white/15 bg-white/[0.04] px-2 py-1 text-[11px] text-white/85">
                              <Icon className="h-3.5 w-3.5 text-[#e3c4ff]" aria-hidden /> {r}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}

              <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4 sm:px-8 lg:px-10">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => go(sel - 1)}
                    disabled={sel === 0}
                    aria-label="Previous stage"
                    className="gx-btn-ghost !px-3 !py-2.5 disabled:pointer-events-none disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span className="max-sm:hidden">Previous</span>
                  </button>
                  <span className="gx-mono px-1 text-[10px] tracking-[0.22em] text-white/55 uppercase" aria-hidden>
                    {sel + 1} / {STAGES.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => go(sel + 1)}
                    disabled={sel === STAGES.length - 1}
                    aria-label="Next stage"
                    className="gx-btn-ghost !px-3 !py-2.5 disabled:pointer-events-none disabled:opacity-35"
                  >
                    <span className="max-sm:hidden">Next stage</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <a href="#builder" className="gx-btn !px-5 !py-3 max-sm:w-full max-sm:justify-center">
                  Plan your game <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {RULES.map((r, i) => {
            const Icon = r.icon;
            return (
              <Reveal as="li" key={r.title} delay={i * 70} className="gx-card flex gap-3.5 p-4 sm:p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center bg-(--gx-chip) text-(--gx-ink)">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-[14.5px] font-extrabold text-(--gx-fg)">{r.title}</p>
                  <p className="mt-1 text-[13px] leading-snug text-(--gx-fg-2)">{r.body}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
