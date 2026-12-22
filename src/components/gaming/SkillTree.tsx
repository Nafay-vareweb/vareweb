import { Gamepad2, Globe2, MonitorPlay, Palette, Rocket, Smartphone, Swords, Users, type LucideIcon } from 'lucide-react';
import Reveal from './Reveal';
import { deferred } from './defer';

type Skill = { icon: LucideIcon; title: string; body: string; proof: string[] };

export const SKILLS: Skill[] = [
  {
    icon: Rocket,
    title: 'Full-cycle game development',
    body: 'Concept, prototype, production, launch and live updates, handled by one team from the first sketch to the store page.',
    proof: ['Concept → launch'],
  },
  {
    icon: Gamepad2,
    title: '3D action & adventure',
    body: 'Third- and first-person games with traversal, combat, cinematics and boss fights.',
    proof: ['WAHM', 'GGC', 'APES PLANET'],
  },
  {
    icon: Swords,
    title: 'Fighting & arcade',
    body: 'Versus fighters, toy-car brawlers and pick-up-and-play party games.',
    proof: ['APES PLANET', 'CRAZY BATTLE'],
  },
  {
    icon: Users,
    title: 'Multiplayer & backend',
    body: 'Online rounds, live chat, turn timers, leaderboards and the servers that run them.',
    proof: ['BEE GAMES'],
  },
  {
    icon: Smartphone,
    title: 'Mobile games',
    body: 'iOS and Android games with touch-first controls and UI built for phones.',
    proof: ['KINGDOMLAND'],
  },
  {
    icon: MonitorPlay,
    title: 'Web & browser games',
    body: 'WebGL games that load in a browser tab, like the one you can play on this page.',
    proof: ['RIFT RUNNER'],
  },
  {
    icon: Globe2,
    title: 'Metaverse & virtual worlds',
    body: 'Real-world maps, land ownership, live economies and building systems.',
    proof: ['KINGDOMLAND'],
  },
  {
    icon: Palette,
    title: 'Game art, UI & animation',
    body: 'Characters, worlds, VFX, menus and HUDs: designed, animated and lit to feel alive.',
    proof: ['WAHM', 'APES PLANET'],
  },
];

export default function SkillTree() {
  return (
    <section id="skills" className="gx-defer gx-section scroll-mt-20 py-24 sm:py-32" style={deferred(2562, 1555, 1061)}>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#a020f0]/60 to-transparent" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="gx-eyebrow mb-4">03 · Game development services</p>
            <h2 className="gx-display text-[clamp(2.3rem,5.5vw,4.6rem)] uppercase leading-[0.92]">
              <span className="gx-text-silver">Every skill</span> <span className="gx-text-neon">unlocked.</span>
            </h2>
          </div>
          <p className="max-w-md text-(--gx-fg-2) lg:pb-2">
            Full-cycle game development under one roof: design, code, art, audio, multiplayer and launch. Each skill points to
            a game on this page that proves it.
          </p>
        </Reveal>

        <div className="relative">
          {/* Tree wiring */}
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" preserveAspectRatio="none" aria-hidden>
            <line x1="12.5%" y1="50%" x2="87.5%" y2="50%" stroke="rgba(160,32,240,0.35)" strokeDasharray="4 6" />
            {[12.5, 37.5, 62.5, 87.5].map((x) => (
              <line key={x} x1={`${x}%`} y1="25%" x2={`${x}%`} y2="75%" stroke="rgba(160,32,240,0.35)" strokeDasharray="4 6" />
            ))}
          </svg>
          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={(i % 4) * 80}>
                  <div className="group gx-frame gx-clip h-full">
                    <div className="gx-clip relative h-full bg-(--gx-surface) p-6 transition-colors duration-300 group-hover:bg-(--gx-surface-2)">
                      <div className="mb-5 flex items-center justify-between">
                        <span
                          className="grid h-12 w-12 place-items-center bg-gradient-to-br from-[#a020f0] to-[#4b0082] text-white shadow-[0_0_24px_rgba(160,32,240,0.45)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                          style={{ clipPath: 'polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)' }}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="gx-mono text-[9px] tracking-[0.25em] text-(--gx-ink) uppercase">Lv max</span>
                      </div>
                      <h3 className="gx-display text-xl uppercase leading-tight">{s.title}</h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-(--gx-fg-2)">{s.body}</p>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {s.proof.map((p) => (
                          <span key={p} className="gx-mono border border-(--gx-line-strong) bg-(--gx-chip) px-1.5 py-0.5 text-[9px] tracking-[0.15em] text-(--gx-ink) uppercase">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
