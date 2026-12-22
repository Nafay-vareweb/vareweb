'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Car,
  Castle,
  Check,
  Copy,
  Crown,
  Dices,
  Footprints,
  Gamepad2,
  Ghost,
  Globe2,
  Hammer,
  Monitor,
  PartyPopper,
  Puzzle,
  Rocket,
  RotateCcw,
  Smartphone,
  Sparkles,
  Sword,
  Swords,
  Target,
  User,
  Users,
  Wand2,
  type LucideIcon,
} from 'lucide-react';
import Reveal from './Reveal';
import { unlock } from './achievements';
import { deferred } from './defer';

type Opt = { id: string; label: string; hint: string; icon: LucideIcon };

const GENRES: (Opt & { nouns: string[]; colors: [string, string]; loop: string })[] = [
  { id: 'action', label: 'Action-adventure', hint: 'Traversal, combat, bosses', icon: Sword, nouns: ['Vanguard', 'Reckoning', 'Ascent'], colors: ['#8000ff', '#1a0633'], loop: 'explore, fight, upgrade, repeat' },
  { id: 'fighting', label: 'Fighting', hint: 'Versus, combos, rosters', icon: Swords, nouns: ['Clash', 'Knuckle', 'Brawl'], colors: ['#ff2e7a', '#3a0066'], loop: 'pick a fighter, read the opponent, land the combo' },
  { id: 'shooter', label: 'Shooter', hint: 'Gunplay, arenas, loadouts', icon: Target, nouns: ['Protocol', 'Siege', 'Frontline'], colors: ['#ff7a1a', '#2a0a3a'], loop: 'drop in, gear up, outgun the squad' },
  { id: 'racing', label: 'Racing', hint: 'Speed, drift, tracks', icon: Car, nouns: ['Drift', 'Overdrive', 'Circuit'], colors: ['#00c2ff', '#2b0b6b'], loop: 'race, earn, tune the car, race faster' },
  { id: 'platformer', label: 'Platformer', hint: 'Jumps, levels, secrets', icon: Footprints, nouns: ['Leap', 'Skyward', 'Hopper'], colors: ['#33d17a', '#3b0f7a'], loop: 'run, jump, find the secret, beat the level' },
  { id: 'rpg', label: 'RPG', hint: 'Quests, builds, story', icon: Crown, nouns: ['Chronicle', 'Oath', 'Saga'], colors: ['#f5b400', '#4b0082'], loop: 'quest, level up, shape the story' },
  { id: 'party', label: 'Party & mini-games', hint: 'Quick rounds with friends', icon: PartyPopper, nouns: ['Mayhem', 'Fiesta', 'Arena'], colors: ['#ff4fd8', '#5a12b0'], loop: 'jump in, win the round, brag, rematch' },
  { id: 'world', label: 'Virtual world', hint: 'Land, economy, building', icon: Castle, nouns: ['Realms', 'Kingdoms', 'Frontier'], colors: ['#2dd4bf', '#1e0a4d'], loop: 'claim land, build, trade, grow' },
  { id: 'puzzle', label: 'Puzzle & casual', hint: 'Short sessions, big hooks', icon: Puzzle, nouns: ['Cascade', 'Riddle', 'Blocks'], colors: ['#7dd3fc', '#6d28d9'], loop: 'solve, combo, unlock the next board' },
  { id: 'horror', label: 'Horror', hint: 'Dread, survival, mystery', icon: Ghost, nouns: ['Dread', 'Asylum', 'Vigil'], colors: ['#9b1c31', '#0b0414'], loop: 'hide, scavenge, survive the night' },
];

const PLATFORMS: Opt[] = [
  { id: 'pc', label: 'PC', hint: 'Windows & Mac', icon: Monitor },
  { id: 'console', label: 'Console', hint: 'Living-room play', icon: Gamepad2 },
  { id: 'mobile', label: 'Mobile', hint: 'iOS & Android', icon: Smartphone },
  { id: 'web', label: 'Web browser', hint: 'Plays in a tab', icon: Globe2 },
];

// Each art style also paints a pattern over the box-art preview.
const ARTS: (Omit<Opt, 'icon'> & { swatch: string; pattern: CSSProperties })[] = [
  {
    id: 'stylized',
    label: 'Stylized 3D',
    hint: 'Bold shapes, painted light',
    swatch: 'linear-gradient(135deg,#ff7af5,#8000ff)',
    pattern: { backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.1) 0 14px, transparent 14px 28px)' },
  },
  {
    id: 'realistic',
    label: 'Realistic 3D',
    hint: 'Cinematic, physically lit',
    swatch: 'radial-gradient(circle at 30% 30%,#e9d5ff,#4b0082 70%)',
    pattern: { backgroundImage: 'radial-gradient(circle at 72% 22%, rgba(255,255,255,0.38), transparent 42%), radial-gradient(circle at 18% 92%, rgba(0,0,0,0.55), transparent 55%)' },
  },
  {
    id: 'lowpoly',
    label: 'Low-poly',
    hint: 'Faceted, clean, fast',
    swatch: 'conic-gradient(from 45deg,#c084fc,#6d28d9,#a020f0,#4b0082,#c084fc)',
    pattern: {
      backgroundImage:
        'conic-gradient(from 45deg at 30% 62%, rgba(255,255,255,0.16) 0 25%, transparent 0 50%, rgba(0,0,0,0.2) 0 75%, transparent 0), conic-gradient(from 200deg at 76% 30%, rgba(255,255,255,0.12) 0 30%, transparent 0 60%, rgba(0,0,0,0.14) 0)',
    },
  },
  {
    id: 'voxel',
    label: 'Voxel',
    hint: 'Built from blocks',
    swatch: 'conic-gradient(#8000ff 25%,#c084fc 0 50%,#8000ff 0 75%,#c084fc 0) 0 0/50% 50%',
    pattern: {
      backgroundImage:
        'linear-gradient(rgba(255,255,255,0.14) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.14) 2px, transparent 2px), conic-gradient(rgba(0,0,0,0.16) 25%, transparent 0 50%, rgba(0,0,0,0.16) 0 75%, transparent 0)',
      backgroundSize: '28px 28px, 28px 28px, 56px 56px',
    },
  },
  {
    id: 'pixel',
    label: 'Pixel art',
    hint: 'Retro, crisp, readable',
    swatch: 'conic-gradient(#ff4fd8 25%,#2b0b6b 0 50%,#ff4fd8 0 75%,#2b0b6b 0) 0 0/33% 33%',
    pattern: {
      backgroundImage: 'linear-gradient(rgba(0,0,0,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.2) 1px, transparent 1px)',
      backgroundSize: '8px 8px',
    },
  },
  {
    id: 'drawn',
    label: 'Hand-drawn 2D',
    hint: 'Illustrated, frame by frame',
    swatch: 'radial-gradient(#ffffff 1.5px, transparent 2px) 0 0/7px 7px, linear-gradient(135deg,#f472b6,#7c3aed)',
    pattern: { backgroundImage: 'radial-gradient(rgba(255,255,255,0.24) 1.2px, transparent 1.7px)', backgroundSize: '9px 9px' },
  },
];

const MODES: (Opt & { badge: string; weight: number })[] = [
  { id: 'solo', label: 'Single-player', hint: 'Story first', icon: User, badge: '1 player', weight: 0 },
  { id: 'coop', label: 'Co-op', hint: 'Friends on the same side', icon: Users, badge: '1–4 players', weight: 1 },
  { id: 'pvp', label: 'Competitive', hint: 'Ranked and versus', icon: Swords, badge: '2+ players online', weight: 1 },
  { id: 'massive', label: 'Massive online', hint: 'One shared, persistent world', icon: Globe2, badge: 'Massive online', weight: 2 },
];

const SCOPES: (Opt & { level: number })[] = [
  { id: 'prototype', label: 'Prototype', hint: 'A playable vertical slice that proves the core loop', icon: Wand2, level: 1 },
  { id: 'launch', label: 'Full launch', hint: 'Production, polish, QA and a store release', icon: Rocket, level: 2 },
  { id: 'live', label: 'Live game', hint: 'Launch, then updates, events and analytics', icon: Sparkles, level: 3 },
];

const ADJECTIVES = ['Neon', 'Iron', 'Crimson', 'Silent', 'Astral', 'Feral', 'Golden', 'Shattered', 'Rogue', 'Solar', 'Midnight', 'Ember'];
const AMBITION = ['Focused', 'Solid', 'Ambitious', 'Epic', 'Legendary'];

type Picks = { genre: string | null; platforms: string[]; art: string | null; mode: string | null; scope: string | null };
const EMPTY: Picks = { genre: null, platforms: [], art: null, mode: null, scope: null };

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const pickRandom = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

function squadFor(p: Picks) {
  const s = ['Game designer', 'Gameplay engineer'];
  if (p.art === 'pixel') s.push('Pixel artist');
  else if (p.art === 'drawn') s.push('2D illustrator & animator');
  else if (p.art) s.push('3D artist & animator');
  if (p.art === 'realistic') s.push('Technical artist');
  if (p.mode && p.mode !== 'solo') s.push('Network engineer');
  if (p.mode === 'massive' || p.scope === 'live') s.push('Backend & live-ops engineer');
  s.push(p.platforms.includes('mobile') ? 'Touch UI & HUD designer' : 'UI & HUD designer');
  if (p.scope && p.scope !== 'prototype') s.push('Producer');
  s.push('QA tester');
  return s;
}

function Step({ id, n, title, note, done, children }: { id: string; n: number; title: string; note?: string; done: boolean; children: ReactNode }) {
  return (
    <div role="group" aria-labelledby={id}>
      <div className="mb-3 flex items-center gap-3">
        <span
          className={`gx-mono grid h-7 w-7 shrink-0 place-items-center text-[11px] font-bold transition-colors ${
            done ? 'bg-[linear-gradient(135deg,#a020f0,#8000ff)] text-white' : 'border border-(--gx-line-strong) text-(--gx-ink)'
          }`}
        >
          {done ? <Check className="h-3.5 w-3.5" /> : n}
        </span>
        <h3 id={id} className="text-[12.5px] font-bold tracking-[0.2em] text-(--gx-fg) uppercase">
          {title}
        </h3>
        {note && <span className="text-[11.5px] text-(--gx-fg-3)">{note}</span>}
        <span className="h-px flex-1 bg-(--gx-line)" />
      </div>
      {children}
    </div>
  );
}

function Tile({
  on,
  onClick,
  icon: Icon,
  swatch,
  label,
  hint,
  multi = false,
}: {
  on: boolean;
  onClick: () => void;
  icon?: LucideIcon;
  swatch?: string;
  label: string;
  hint: string;
  multi?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`group relative flex h-full flex-col items-start gap-2 border p-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b30ff] ${
        on
          ? 'border-[#a020f0] bg-(--gx-chip) shadow-[0_0_0_1px_#a020f0,0_16px_34px_-20px_rgba(160,32,240,0.9)]'
          : 'border-(--gx-line) bg-(--gx-surface) hover:-translate-y-0.5 hover:border-(--gx-line-strong) hover:bg-(--gx-surface-2)'
      }`}
    >
      <span className="flex w-full items-center justify-between">
        {swatch ? (
          <span className="h-8 w-8 rounded-sm ring-1 ring-black/10" style={{ background: swatch }} />
        ) : Icon ? (
          <span
            className={`grid h-8 w-8 place-items-center rounded-sm transition-colors ${
              on ? 'bg-[linear-gradient(135deg,#a020f0,#8000ff)] text-white' : 'bg-(--gx-chip) text-(--gx-ink)'
            }`}
          >
            <Icon className="h-4 w-4" />
          </span>
        ) : null}
        <span
          className={`grid h-4 w-4 place-items-center border transition-colors ${multi ? 'rounded-[3px]' : 'rounded-full'} ${
            on ? 'border-transparent bg-[#a020f0] text-white' : 'border-(--gx-line-strong)'
          }`}
        >
          {on && <Check className="h-3 w-3" strokeWidth={3} />}
        </span>
      </span>
      <span className="text-[13px] font-bold leading-tight text-(--gx-fg)">{label}</span>
      <span className="text-[11.5px] leading-snug text-(--gx-fg-3)">{hint}</span>
    </button>
  );
}

export default function GameBuilder() {
  const router = useRouter();
  const [picks, setPicks] = useState<Picks>(EMPTY);
  const [seed, setSeed] = useState(0);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);

  const genre = GENRES.find((g) => g.id === picks.genre);
  const art = ARTS.find((a) => a.id === picks.art);
  const mode = MODES.find((m) => m.id === picks.mode);
  const scope = SCOPES.find((s) => s.id === picks.scope);
  const platforms = PLATFORMS.filter((p) => picks.platforms.includes(p.id));

  const progress = [genre, platforms.length > 0, art, mode, scope].filter(Boolean).length;
  const complete = progress === 5;

  const title = genre
    ? `${ADJECTIVES[hash(`${picks.art}${picks.mode}${seed}`) % ADJECTIVES.length]} ${genre.nouns[hash(`${genre.id}${seed}`) % genre.nouns.length]}`
    : 'Untitled project';

  const ambition = Math.max(
    1,
    Math.min(
      5,
      (scope?.level ?? 1) +
        (mode?.weight ?? 0) +
        (platforms.length > 2 ? 1 : 0) +
        (art?.id === 'realistic' ? 1 : 0),
    ),
  );
  const squad = useMemo(() => squadFor(picks), [picks]);

  const brief = [
    'GAME BRIEF · from the Vareweb game forge',
    `Working title: ${title} (placeholder)`,
    `Genre: ${genre ? `${genre.label} (${genre.loop})` : 'Not decided yet'}`,
    `Platforms: ${platforms.length ? platforms.map((p) => p.label).join(', ') : 'Not decided yet'}`,
    `Art style: ${art?.label ?? 'Not decided yet'}`,
    `Players: ${mode ? `${mode.label} (${mode.badge})` : 'Not decided yet'}`,
    `Scope: ${scope ? `${scope.label}: ${scope.hint.charAt(0).toLowerCase()}${scope.hint.slice(1)}` : 'Not decided yet'}`,
    `Suggested team: ${squad.join(', ')}`,
    `Ambition: ${ambition}/5 (${AMBITION[ambition - 1]})`,
    '',
    'About my game: ',
  ].join('\n');

  useEffect(() => {
    if (complete) unlock('designer');
  }, [complete]);
  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const choose = (key: 'genre' | 'art' | 'mode' | 'scope', id: string) => setPicks((p) => ({ ...p, [key]: p[key] === id ? null : id }));
  const togglePlatform = (id: string) =>
    setPicks((p) => ({ ...p, platforms: p.platforms.includes(id) ? p.platforms.filter((x) => x !== id) : [...p.platforms, id] }));

  const randomize = () => {
    const count = 1 + Math.floor(Math.random() * 3);
    const shuffled = [...PLATFORMS].sort(() => Math.random() - 0.5).slice(0, count);
    setPicks({
      genre: pickRandom(GENRES).id,
      platforms: shuffled.map((p) => p.id),
      art: pickRandom(ARTS).id,
      mode: pickRandom(MODES).id,
      scope: pickRandom(SCOPES).id,
    });
    setSeed((s) => s + 1);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard blocked: the brief is still sent with the button next to this one. */
    }
  };

  const send = () => {
    try {
      sessionStorage.setItem('gx-brief', brief);
      sessionStorage.setItem('scrollTarget', 'contact-form');
    } catch {
      /* Storage blocked: the contact page still opens, just without the brief. */
    }
    router.push('/contact');
  };

  const GenreIcon = genre?.icon ?? Hammer;
  const [c1, c2] = genre?.colors ?? ['#4b0082', '#1a0633'];

  return (
    <section id="builder" className="gx-defer gx-section relative scroll-mt-20 overflow-hidden py-24 sm:py-32" style={deferred(3271, 2749, 1672)}>
      <div className="gx-glow-blob left-[-10%] top-40 h-[440px] w-[440px] bg-[#a020f0]/40" />
      <div className="gx-glow-blob bottom-0 right-[-8%] h-[360px] w-[360px] bg-[#4b0082]/45" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="gx-eyebrow mb-4">08 · Game forge</p>
            <h2 className="gx-display text-[clamp(2.3rem,5.5vw,4.6rem)] uppercase leading-[0.92]">
              <span className="gx-text-silver">Forge your</span> <span className="gx-text-neon">game.</span>
            </h2>
          </div>
          <p className="max-w-md text-(--gx-fg-2) lg:pb-2">
            Pick a genre, platforms, a look and a scope. The forge turns your picks into a brief our team can plan
            from, and one click sends it to us.
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start xl:gap-14">
          {/* The choices */}
          <div className="space-y-9">
            <Step id="forge-genre" n={1} title="Genre" done={!!genre}>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
                {GENRES.map((g) => (
                  <Tile key={g.id} on={picks.genre === g.id} onClick={() => choose('genre', g.id)} icon={g.icon} label={g.label} hint={g.hint} />
                ))}
              </div>
            </Step>

            <Step id="forge-platforms" n={2} title="Platforms" note="Pick any" done={platforms.length > 0}>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PLATFORMS.map((p) => (
                  <Tile key={p.id} multi on={picks.platforms.includes(p.id)} onClick={() => togglePlatform(p.id)} icon={p.icon} label={p.label} hint={p.hint} />
                ))}
              </div>
            </Step>

            <Step id="forge-art" n={3} title="Art style" done={!!art}>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {ARTS.map((a) => (
                  <Tile key={a.id} on={picks.art === a.id} onClick={() => choose('art', a.id)} swatch={a.swatch} label={a.label} hint={a.hint} />
                ))}
              </div>
            </Step>

            <Step id="forge-players" n={4} title="Players" done={!!mode}>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {MODES.map((m) => (
                  <Tile key={m.id} on={picks.mode === m.id} onClick={() => choose('mode', m.id)} icon={m.icon} label={m.label} hint={m.hint} />
                ))}
              </div>
            </Step>

            <Step id="forge-scope" n={5} title="Scope" done={!!scope}>
              <div className="grid gap-2 sm:grid-cols-3">
                {SCOPES.map((s) => (
                  <Tile key={s.id} on={picks.scope === s.id} onClick={() => choose('scope', s.id)} icon={s.icon} label={s.label} hint={s.hint} />
                ))}
              </div>
            </Step>
          </div>

          {/* The live preview */}
          <div className="space-y-4 lg:sticky lg:top-28">
            <div className="gx-frame gx-clip gx-on-media">
              <div
                className="gx-clip relative aspect-[16/11] overflow-hidden transition-[background] duration-500"
                style={{ background: `linear-gradient(145deg, ${c1} 0%, ${c2} 100%)` }}
              >
                <div className="absolute inset-0 transition-opacity duration-500" style={art?.pattern} />
                <div className="absolute left-1/2 top-[44%] h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-3xl" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/35" />

                <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 bg-black/45 px-4 py-2 backdrop-blur-sm">
                  <span className="gx-mono truncate text-[10px] tracking-[0.22em] text-white/85 uppercase">
                    {platforms.length ? platforms.map((p) => p.label).join(' · ') : 'Choose platforms'}
                  </span>
                  <span className="gx-mono shrink-0 text-[10px] tracking-[0.2em] text-[#e3c4ff] uppercase">Forge {progress}/5</span>
                </div>

                <div className="absolute inset-x-0 top-[13%] flex justify-center">
                  <GenreIcon
                    key={genre?.id ?? 'none'}
                    className="gx-rise h-[clamp(4rem,9vw,6.5rem)] w-[clamp(4rem,9vw,6.5rem)] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
                    strokeWidth={1.25}
                  />
                </div>

                {complete && (
                  <span className="gx-mono absolute right-4 top-12 rotate-[-8deg] border-2 border-[#e3c4ff] bg-black/25 px-2 py-1 text-[11px] font-bold tracking-[0.22em] text-[#e3c4ff] uppercase">
                    Brief forged
                  </span>
                )}

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="gx-mono text-[10px] tracking-[0.24em] text-white/60 uppercase">Working title</p>
                  <div className="flex items-end justify-between gap-3">
                    <p className="gx-display text-[clamp(1.5rem,2.8vw,2.3rem)] uppercase leading-[0.95] text-white">{title}</p>
                    <button
                      type="button"
                      onClick={() => setSeed((s) => s + 1)}
                      disabled={!genre}
                      aria-label="Roll a new working title"
                      className="grid h-9 w-9 shrink-0 place-items-center border border-white/30 bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-40"
                    >
                      <Dices className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex min-h-[22px] flex-wrap gap-1.5">
                    {[genre?.label, art?.label, mode?.badge, scope?.label].filter(Boolean).map((t) => (
                      <span key={t} className="gx-mono rounded-sm bg-white/15 px-1.5 py-0.5 text-[9.5px] tracking-[0.16em] text-white/90 uppercase">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="gx-card p-5">
              <dl className="grid gap-4 text-[13px] sm:grid-cols-2">
                <div>
                  <dt className="gx-mono text-[9.5px] tracking-[0.22em] text-(--gx-ink) uppercase">Core loop</dt>
                  <dd className="mt-1 text-(--gx-fg)">{genre ? genre.loop : 'Pick a genre'}</dd>
                </div>
                <div>
                  <dt className="gx-mono text-[9.5px] tracking-[0.22em] text-(--gx-ink) uppercase">First milestone</dt>
                  <dd className="mt-1 text-(--gx-fg)">{scope ? scope.hint : 'Pick a scope'}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="gx-mono flex items-center justify-between text-[9.5px] tracking-[0.22em] text-(--gx-ink) uppercase">
                    Ambition <span className="text-(--gx-fg-3)">{AMBITION[ambition - 1]}</span>
                  </dt>
                  <dd className="mt-2 grid grid-cols-5 gap-1">
                    {/* A <dd> can't carry aria-label, so the meter's value is read from hidden text. */}
                    <span className="sr-only">{`${ambition} of 5`}</span>
                    {AMBITION.map((a, i) => (
                      <span
                        key={a}
                        aria-hidden
                        className={`h-2 transition-colors duration-300 ${i < ambition && progress > 0 ? 'bg-[linear-gradient(90deg,#a020f0,#c000ff)]' : 'bg-(--gx-line)'}`}
                      />
                    ))}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="gx-mono text-[9.5px] tracking-[0.22em] text-(--gx-ink) uppercase">Suggested team</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {squad.map((r) => (
                      <span key={r} className="gx-chip !text-[9.5px]">
                        {r}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-(--gx-line) pt-5">
                <button type="button" onClick={send} className="gx-btn flex-1 justify-center">
                  Send brief to the studio <ArrowRight className="h-4 w-4" />
                </button>
                <button type="button" onClick={copy} className="gx-btn-ghost !px-4">
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span className="max-sm:sr-only" aria-live="polite">
                    {copied ? 'Copied' : 'Copy brief'}
                  </span>
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between text-[12px]">
                <button type="button" onClick={randomize} className="inline-flex items-center gap-1.5 font-semibold text-(--gx-ink) hover:underline">
                  <Dices className="h-3.5 w-3.5" /> Roll a random game
                </button>
                {progress > 0 && (
                  <button
                    type="button"
                    onClick={() => setPicks(EMPTY)}
                    className="inline-flex items-center gap-1.5 text-(--gx-fg-3) hover:text-(--gx-fg)"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Start over
                  </button>
                )}
              </div>
            </div>
            <p className="text-[11.5px] text-(--gx-fg-3)">
              Sending opens the contact form with your brief filled in. Add a line about your idea and we&apos;ll reply
              with a plan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
