'use client';

import { useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { ArrowRight, AudioLines, Code2, GitBranch, Palette, Rocket, Server, Smartphone, type LucideIcon } from 'lucide-react';
import BrandLogo from './BrandLogo';
import Reveal from './Reveal';
import type { LogoId } from './techLogos';
import { deferred } from './defer';

type Engine = {
  id: string;
  name: string;
  short: string;
  logo: LogoId;
  tagline: string;
  why: string;
  langs: string[];
  stats: { label: string; value: number }[];
  bestFor: string[];
  features: { name: string; logo?: LogoId }[];
  proof?: { label: string; href: string };
};

const ENGINES: Engine[] = [
  {
    id: 'unreal',
    name: 'Unreal Engine 5',
    short: 'Unreal',
    logo: 'unreal',
    tagline: 'High-end 3D',
    why: 'For games that have to look like a blockbuster. Nanite and Lumen give film-grade detail and lighting, and Sequencer cuts the cinematics in the engine.',
    langs: ['C++', 'Blueprints'],
    stats: [
      { label: 'Visual fidelity', value: 5 },
      { label: 'Speed to prototype', value: 3 },
      { label: 'Platform reach', value: 4 },
    ],
    bestFor: ['Open worlds', 'Cinematic action', 'Shooters', 'Realistic 3D'],
    features: [{ name: 'Nanite' }, { name: 'Lumen' }, { name: 'MetaHuman' }, { name: 'Niagara VFX' }, { name: 'Chaos physics' }, { name: 'Sequencer' }],
  },
  {
    id: 'unity',
    name: 'Unity 6',
    short: 'Unity',
    logo: 'unity',
    tagline: 'Mobile & cross-platform',
    why: 'The widest reach of any engine. One C# codebase ships to iOS, Android, PC, consoles and headsets, so it is our default for mobile and multiplayer.',
    langs: ['C#'],
    stats: [
      { label: 'Visual fidelity', value: 4 },
      { label: 'Speed to prototype', value: 4 },
      { label: 'Platform reach', value: 5 },
    ],
    bestFor: ['Mobile games', 'Multiplayer', 'AR & VR', 'Stylized 3D & 2D'],
    features: [{ name: 'URP & HDRP' }, { name: 'Shader Graph' }, { name: 'Netcode' }, { name: 'Addressables' }, { name: 'AR Foundation' }, { name: 'Cinemachine' }],
  },
  {
    id: 'godot',
    name: 'Godot 4',
    short: 'Godot',
    logo: 'godot',
    tagline: 'Lean & open source',
    why: 'Fast to prototype, free under the MIT licence and light enough for small downloads. A great fit for 2D games and lean 3D.',
    langs: ['GDScript', 'C#'],
    stats: [
      { label: 'Visual fidelity', value: 3 },
      { label: 'Speed to prototype', value: 5 },
      { label: 'Platform reach', value: 4 },
    ],
    bestFor: ['2D games', 'Prototypes', 'Indie 3D', 'No licence fees'],
    features: [{ name: 'Scenes & nodes' }, { name: 'GDScript' }, { name: 'Vulkan renderer', logo: 'vulkan' }, { name: 'Small exports' }, { name: 'MIT licence' }, { name: 'Animation tools' }],
  },
  {
    id: 'web',
    name: 'WebGL & three.js',
    short: 'Web',
    logo: 'three',
    tagline: 'Instant play in a browser',
    why: 'No install and no store: the link is the download. The portal at the top of this page and the Rift Runner arcade game are both built this way.',
    langs: ['TypeScript', 'GLSL'],
    stats: [
      { label: 'Visual fidelity', value: 3 },
      { label: 'Speed to prototype', value: 4 },
      { label: 'Platform reach', value: 5 },
    ],
    bestFor: ['Browser games', 'Playable ads', 'Brand experiences', '3D configurators'],
    features: [
      { name: 'three.js', logo: 'three' },
      { name: 'WebGL 2', logo: 'webgl' },
      { name: 'WebGPU', logo: 'webgpu' },
      { name: 'Babylon.js', logo: 'babylon' },
      { name: 'PlayCanvas', logo: 'playcanvas' },
      { name: 'Web Audio' },
    ],
    proof: { label: 'Play Rift Runner', href: '#arcade' },
  },
];

type KitItem = { name: string; logo?: LogoId; icon?: LucideIcon; note?: string };
type Kit = { title: string; blurb: string; icon: LucideIcon; items: KitItem[] };

const KIT: Kit[] = [
  {
    title: 'Code & shaders',
    blurb: 'Gameplay, engine and tools code',
    icon: Code2,
    items: [
      { name: 'C++', logo: 'cpp' },
      { name: 'C#', logo: 'dotnet' },
      { name: 'GDScript', logo: 'godot' },
      { name: 'TypeScript', logo: 'typescript' },
      { name: 'Lua', logo: 'lua' },
      { name: 'Python', logo: 'python', note: 'tools' },
      { name: 'HLSL & GLSL' },
      { name: 'Vulkan', logo: 'vulkan' },
    ],
  },
  {
    title: 'Art & animation',
    blurb: 'Characters, worlds, VFX and UI',
    icon: Palette,
    items: [
      { name: 'Blender', logo: 'blender' },
      { name: 'Maya', logo: 'maya' },
      { name: 'Houdini', logo: 'houdini' },
      { name: 'ZBrush' },
      { name: 'Substance 3D' },
      { name: 'Photoshop' },
      { name: 'Aseprite', logo: 'aseprite', note: 'pixel art' },
      { name: 'Spine', logo: 'spine', note: '2D rigs' },
    ],
  },
  {
    title: 'Audio',
    blurb: 'Music and sound that react to play',
    icon: AudioLines,
    items: [{ name: 'FMOD', logo: 'fmod' }, { name: 'Wwise' }, { name: 'Web Audio API' }, { name: 'Adaptive music' }, { name: 'Spatial audio' }],
  },
  {
    title: 'Multiplayer & backend',
    blurb: 'Servers, accounts and live data',
    icon: Server,
    items: [
      { name: 'Photon', logo: 'photon' },
      { name: 'Unity Netcode', logo: 'unity' },
      { name: 'Nakama' },
      { name: 'Node.js', logo: 'node' },
      { name: 'Socket.IO', logo: 'socketio' },
      { name: 'Firebase', logo: 'firebase' },
      { name: 'Steamworks', logo: 'steam' },
      { name: 'Epic Online Services', logo: 'epic' },
    ],
  },
  {
    title: 'Pipeline & QA',
    blurb: 'Builds, versions and testing',
    icon: GitBranch,
    items: [
      { name: 'Git', logo: 'git' },
      { name: 'Git LFS', logo: 'gitlfs' },
      { name: 'Perforce', logo: 'perforce' },
      { name: 'Jira', logo: 'jira' },
      { name: 'GitHub Actions', logo: 'githubactions' },
      { name: 'Jenkins', logo: 'jenkins' },
      { name: 'Sentry', logo: 'sentry' },
      { name: 'Real-device testing', icon: Smartphone },
    ],
  },
  {
    title: 'Ship to',
    blurb: 'Stores and platforms',
    icon: Rocket,
    items: [
      { name: 'Steam', logo: 'steam' },
      { name: 'Epic Games Store', logo: 'epic' },
      { name: 'iOS', icon: Smartphone },
      { name: 'Android', logo: 'android' },
      { name: 'Web browsers', logo: 'webgl' },
      { name: 'Meta Quest', logo: 'meta' },
    ],
  },
];

const HEX = 'polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)';

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="gx-mono text-[10px] tracking-[0.2em] text-white/65 uppercase">{label}</span>
        <span className="gx-mono text-[11px] text-[#e3c4ff]">{value}/5</span>
      </div>
      <div className="flex gap-1" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <span
            key={i}
            className="h-2.5 flex-1 skew-x-[-18deg]"
            style={{
              background: i < value ? 'linear-gradient(180deg,#e9d5ff,#9b30ff)' : 'rgba(255,255,255,0.12)',
              boxShadow: i < value ? '0 0 10px rgba(192,0,255,0.55)' : 'none',
            }}
          />
        ))}
      </div>
      <span className="sr-only">
        {label}: {value} out of 5
      </span>
    </div>
  );
}

export default function TechStack() {
  const uid = useId();
  const [sel, setSel] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const engine = ENGINES[sel];

  // Arrow keys move between engines, as in any tab list.
  const onTabKey = (e: ReactKeyboardEvent) => {
    let next = sel;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (sel + 1) % ENGINES.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (sel - 1 + ENGINES.length) % ENGINES.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = ENGINES.length - 1;
    else return;
    e.preventDefault();
    setSel(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="stack" className="gx-defer gx-section-alt relative scroll-mt-20 overflow-hidden py-24 sm:py-32" style={deferred(3227, 2576, 1657)}>
      <div className="gx-glow-blob left-[-14%] top-28 h-[420px] w-[420px] bg-[#8000ff]/35" />
      <div className="gx-glow-blob bottom-24 right-[-12%] h-[380px] w-[380px] bg-[#4b0082]/45" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="gx-eyebrow mb-4">04 · Tech stack</p>
            <h2 className="gx-display text-[clamp(2.3rem,5.5vw,4.6rem)] uppercase leading-[0.92]">
              <span className="gx-text-silver">The tech</span>
              <br />
              <span className="gx-text-neon">behind the worlds.</span>
            </h2>
          </div>
          <p className="max-w-md text-(--gx-fg-2) lg:pb-2">
            We pick the engine to fit the game, never the other way round. Choose one to see what we build with it, then
            browse the full toolkit we use from the first prototype to launch day.
          </p>
        </Reveal>

        {/* Engine select */}
        <Reveal>
          <div role="tablist" aria-label="Game engines" className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            {ENGINES.map((e, i) => {
              const on = i === sel;
              return (
                <button
                  key={e.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`${uid}-tab-${e.id}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls={`${uid}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setSel(i)}
                  onKeyDown={onTabKey}
                  className={`gx-clip-sm group relative flex min-w-0 items-center gap-3 border p-3 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b30ff] sm:p-4 ${
                    on
                      ? 'border-transparent bg-[linear-gradient(135deg,#a020f0,#4b0082)] text-white shadow-[0_0_30px_rgba(160,32,240,0.45)]'
                      : 'border-(--gx-line-strong) bg-(--gx-surface) text-(--gx-fg) hover:-translate-y-0.5 hover:border-[#a020f0]'
                  }`}
                >
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12 ${
                      on ? 'bg-white/15 text-white' : 'bg-(--gx-chip) text-(--gx-ink)'
                    }`}
                  >
                    <BrandLogo id={e.logo} className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="gx-display block truncate text-[15px] uppercase leading-tight sm:text-lg">{e.short}</span>
                    <span className={`block truncate text-xs max-sm:hidden ${on ? 'text-white/80' : 'text-(--gx-fg-3)'}`}>{e.tagline}</span>
                  </span>
                  <span className={`gx-mono absolute right-2.5 top-2 text-[9px] ${on ? 'text-white/70' : 'text-(--gx-fg-3)'}`}>0{i + 1}</span>
                </button>
              );
            })}
          </div>

          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${engine.id}`} className="gx-frame gx-clip mt-4">
            <div className="gx-clip gx-on-media relative overflow-hidden bg-[#0d0716]">
              <div className="gx-pixels absolute inset-0 opacity-50" aria-hidden />
              <div className="pointer-events-none absolute -right-28 -top-28 h-[460px] w-[460px] rounded-full bg-[#8000ff]/30 blur-[90px]" aria-hidden />
              <div className="pointer-events-none absolute -bottom-12 -right-8 text-white/[0.05]" aria-hidden>
                <BrandLogo id={engine.logo} className="h-56 w-56 sm:h-72 sm:w-72" />
              </div>

              <div key={engine.id} className="gx-portrait-in relative grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.15fr_0.85fr_1fr] lg:gap-10 lg:p-10">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center bg-white/10 ring-1 ring-white/20 sm:h-16 sm:w-16">
                      <BrandLogo id={engine.logo} className="h-8 w-8 sm:h-9 sm:w-9" />
                    </span>
                    <div className="min-w-0">
                      <p className="gx-mono text-[10px] tracking-[0.25em] text-[#e3c4ff] uppercase">
                        Engine {sel + 1} of {ENGINES.length}
                      </p>
                      <h3 className="gx-display text-[clamp(1.6rem,3.2vw,2.4rem)] uppercase leading-none">{engine.name}</h3>
                    </div>
                  </div>
                  <p className="mt-5 text-[15px] leading-relaxed text-white/80">{engine.why}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="gx-mono text-[10px] tracking-[0.2em] text-white/55 uppercase">Code in</span>
                    {engine.langs.map((lang) => (
                      <span key={lang} className="gx-mono border border-white/20 bg-white/[0.06] px-2 py-1 text-[11px] tracking-[0.08em] text-white">
                        {lang}
                      </span>
                    ))}
                  </div>
                  {engine.proof && (
                    <a href={engine.proof.href} className="gx-btn mt-6">
                      {engine.proof.label} <ArrowRight className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <div className="space-y-4 lg:pt-2">
                  <p className="gx-mono text-[10px] tracking-[0.25em] text-[#e3c4ff] uppercase">Our read</p>
                  {engine.stats.map((s) => (
                    <Meter key={s.label} label={s.label} value={s.value} />
                  ))}
                  <p className="gx-mono pt-1 text-[9px] tracking-[0.18em] text-white/45 uppercase">Out of 5, for the projects we build</p>
                </div>

                <div className="space-y-6 lg:pt-2">
                  <div>
                    <p className="gx-mono mb-2.5 text-[10px] tracking-[0.25em] text-[#e3c4ff] uppercase">Best for</p>
                    <div className="flex flex-wrap gap-2">
                      {engine.bestFor.map((b) => (
                        <span key={b} className="bg-[linear-gradient(135deg,rgba(160,32,240,0.45),rgba(75,0,130,0.45))] px-2.5 py-1 text-[12px] font-semibold text-white ring-1 ring-[#c000ff]/40">
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="gx-mono mb-2.5 text-[10px] tracking-[0.25em] text-[#e3c4ff] uppercase">What we use</p>
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                      {engine.features.map((f) => (
                        <li key={f.name} className="flex min-w-0 items-center gap-2 text-[13px] text-white/85">
                          {f.logo ? (
                            <BrandLogo id={f.logo} className="h-3.5 w-3.5 shrink-0 text-[#e3c4ff]" />
                          ) : (
                            <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#c000ff] shadow-[0_0_8px_#c000ff]" />
                          )}
                          <span className="truncate">{f.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Full toolkit */}
        <div className="mt-16 sm:mt-20">
          <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="gx-eyebrow mb-2">The full loadout</p>
              <h3 className="gx-display text-[clamp(1.6rem,3vw,2.3rem)] uppercase leading-none">Every tool in the pipeline</h3>
            </div>
            <p className="max-w-sm text-[14px] text-(--gx-fg-2)">Code, art, audio, servers, builds and stores: the kit behind every game we ship.</p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {KIT.map((k, i) => {
              const Icon = k.icon;
              return (
                <Reveal key={k.title} delay={(i % 3) * 80}>
                  <div className="gx-card group relative h-full overflow-hidden p-5 transition-colors duration-300 hover:border-(--gx-line-strong) sm:p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <span
                        className="grid h-11 w-11 shrink-0 place-items-center bg-gradient-to-br from-[#a020f0] to-[#4b0082] text-white shadow-[0_0_22px_rgba(160,32,240,0.4)] transition-transform duration-300 group-hover:rotate-6"
                        style={{ clipPath: HEX }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="gx-display text-lg uppercase leading-tight">{k.title}</p>
                        <p className="text-[12.5px] text-(--gx-fg-3)">{k.blurb}</p>
                      </div>
                      <span className="gx-mono ml-auto self-start text-[10px] text-(--gx-fg-3)">{String(k.items.length).padStart(2, '0')}</span>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {k.items.map((it) => {
                        const ItemIcon = it.icon;
                        return (
                          <li
                            key={it.name}
                            className="inline-flex items-center gap-2 border border-(--gx-line) bg-(--gx-chip) px-2.5 py-1.5 text-[12.5px] font-semibold text-(--gx-fg) transition-colors hover:border-[#a020f0]"
                          >
                            {it.logo ? (
                              <BrandLogo id={it.logo} className="h-3.5 w-3.5 shrink-0 text-(--gx-ink)" />
                            ) : ItemIcon ? (
                              <ItemIcon className="h-3.5 w-3.5 shrink-0 text-(--gx-ink)" aria-hidden />
                            ) : (
                              <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#a020f0]" />
                            )}
                            {it.name}
                            {it.note && <span className="font-medium text-(--gx-fg-3)">· {it.note}</span>}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-8 max-w-3xl text-[11.5px] leading-relaxed text-(--gx-fg-3)">
            Product names and logos are trademarks of their owners and are shown only to name the tools we work with.
          </p>
        </div>
      </div>
    </section>
  );
}
