'use client';

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import {
  Axe,
  BadgeCheck,
  Bike,
  Bot,
  Box,
  BowArrow,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crosshair,
  Eye,
  Feather,
  Flame,
  Ghost,
  Map as MapIcon,
  Medal,
  Music,
  Orbit,
  Radiation,
  Shield,
  Skull,
  Star,
  Sword,
  Target,
  VenetianMask,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import Reveal from './Reveal';
import { ERAS, LEGENDS, LEGEND_GENRES, type Legend, type LegendIcon } from './legendsData';
import { unlock } from './achievements';
import { deferred } from './defer';
import { legendAt } from './media';

const ICONS: Record<LegendIcon, LucideIcon> = {
  star: Star,
  axe: Axe,
  crosshair: Crosshair,
  sword: Sword,
  flame: Flame,
  orbit: Orbit,
  target: Target,
  mask: VenetianMask,
  badge: BadgeCheck,
  eye: Eye,
  bike: Bike,
  shield: Shield,
  compass: Compass,
  map: MapIcon,
  medal: Medal,
  box: Box,
  zap: Zap,
  ghost: Ghost,
  feather: Feather,
  radiation: Radiation,
  bow: BowArrow,
  music: Music,
  skull: Skull,
  bot: Bot,
};

type Genre = (typeof LEGEND_GENRES)[number];

const eraOf = (year: number) => ERAS.find((e) => year >= e.from && year <= e.to) ?? ERAS[ERAS.length - 1];
const no = (i: number) => String(i + 1).padStart(2, '0');
const indexesFor = (genre: Genre) => LEGENDS.flatMap((l, i) => (genre === 'All' || l.genre === genre ? [i] : []));
const BY_ERA = ERAS.map((era) => ({ era, items: indexesFor('All').filter((i) => eraOf(LEGENDS[i].year) === era) }));

// Spotlight portrait widths (it shows at 360px on desktop, 220px on tablets, 40vw on phones).
const LG_WIDTHS = [240, 360, 480, 720];

/** A legend's card art: the portrait uploaded for it, or original emblem art (its colours, monogram and class icon). */
function Art({ l, src, size }: { l: Legend; src?: string; size: 'lg' | 'sm' }) {
  const Icon = ICONS[l.icon];
  const lg = size === 'lg';
  return (
    <div className="absolute inset-0" style={{ background: `linear-gradient(150deg, ${l.colors[0]} 0%, ${l.colors[1]} 100%)` }}>
      {src ? (
        <>
          {/* Portrait uploaded by the studio (see src/lib/server/legendArt.ts), served by
              Cloudinary at the shown size: a short srcset keeps 24 timeline tiles light. */}
          <img
            src={legendAt(src, lg ? 480 : 64)}
            srcSet={lg ? LG_WIDTHS.map((w) => `${legendAt(src, w)} ${w}w`).join(', ') : `${legendAt(src, 64)} 1x, ${legendAt(src, 128)} 2x`}
            sizes={lg ? '(min-width: 1024px) 360px, (min-width: 640px) 220px, 40vw' : undefined}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: l.focus ?? '50% 22%' }}
          />
          {lg && <div className="absolute inset-0 opacity-50 mix-blend-soft-light" style={{ background: `linear-gradient(160deg, ${l.colors[0]}, transparent 55%)` }} />}
        </>
      ) : (
        <>
          <div className="gx-pixels absolute inset-0 opacity-70" />
          {lg && (
            <div
              className="gx-sunburst absolute left-1/2 top-[36%] h-[170%] w-[170%] opacity-25"
              style={{ background: 'repeating-conic-gradient(from 0deg, rgba(255,255,255,0.5) 0deg 6deg, transparent 6deg 18deg)' }}
            />
          )}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(255,255,255,0.3),transparent_55%)]" />
          {lg ? (
            <div className="absolute inset-x-0 top-[16%] flex flex-col items-center">
              <span className="gx-display text-[clamp(3.2rem,9vw,7.5rem)] leading-none text-white drop-shadow-[0_10px_24px_rgba(0,0,0,0.5)]">{l.monogram}</span>
              <span className="mt-4 grid h-12 w-12 place-items-center rounded-full border border-white/45 bg-black/25 text-white shadow-[0_0_30px_rgba(255,255,255,0.2)] backdrop-blur-sm sm:mt-6 sm:h-16 sm:w-16">
                <Icon className="h-5 w-5 sm:h-7 sm:w-7" />
              </span>
            </div>
          ) : (
            <span className="gx-display absolute inset-0 grid place-items-center text-[15px] leading-none text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]">
              {l.monogram}
            </span>
          )}
        </>
      )}
      <div className={`absolute inset-0 ${lg ? 'bg-gradient-to-t from-black/85 via-black/5 to-black/30' : 'bg-gradient-to-t from-black/45 to-transparent'}`} />
    </div>
  );
}

/** art maps a legend id to its portrait, uploaded to Cloudinary under that name (src/lib/server/legendArt.ts). */
export default function Legends({ art = {} }: { art?: Record<string, string> }) {
  const uid = useId();
  const panelId = `${uid}-panel`;
  const [sel, setSel] = useState(0);
  const [genre, setGenre] = useState<Genre>('All');
  const seen = useRef(new Set<string>([LEGENDS[0].id]));
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);
  const swipeX = useRef<number | null>(null);
  const railMoved = useRef(false);

  const pool = useMemo(() => indexesFor(genre), [genre]);
  const counts = useMemo(() => new Map(LEGEND_GENRES.map((g) => [g, indexesFor(g).length])), []);
  const l = LEGENDS[sel];
  const era = eraOf(l.year);
  const Icon = ICONS[l.icon];
  const pos = pool.indexOf(sel);
  const hasArt = LEGENDS.some((x) => art[x.id]);

  const pick = (i: number) => {
    setSel(i);
    // A legend outside the genre filter brings the whole timeline back.
    if (!indexesFor(genre).includes(i)) setGenre('All');
    seen.current.add(LEGENDS[i].id);
    if (seen.current.size >= 5) unlock('legends');
  };
  const step = (dir: 1 | -1) => {
    const n = pool.length;
    pick(pool[((pos === -1 ? 0 : pos) + dir + n) % n]);
  };
  const chooseGenre = (g: Genre) => {
    setGenre(g);
    const next = indexesFor(g);
    if (!next.includes(sel)) pick(next[0]);
  };

  // Keep the chosen legend in view on the timeline (scrolling the rail only, never the page).
  useEffect(() => {
    const rail = railRef.current;
    const tile = tabRefs.current[sel];
    if (!rail || !tile) return;
    // On first render the first legend is already in view: skip the measuring, which would
    // force a layout of this section while it is still off screen (see .gx-defer).
    if (!railMoved.current && sel === 0) {
      railMoved.current = true;
      return;
    }
    const left = tile.offsetLeft - (rail.clientWidth - tile.offsetWidth) / 2;
    const smooth = railMoved.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollTo({ left, behavior: smooth ? 'smooth' : 'auto' });
    railMoved.current = true;
  }, [sel]);

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = pool.length;
    const p = pos === -1 ? 0 : pos;
    const next =
      e.key === 'ArrowRight' ? pool[(p + 1) % n] : e.key === 'ArrowLeft' ? pool[(p - 1 + n) % n] : e.key === 'Home' ? pool[0] : e.key === 'End' ? pool[n - 1] : null;
    if (next === null) return;
    e.preventDefault();
    pick(next);
    tabRefs.current[next]?.focus();
  };

  // The spotlight card tilts and its foil follows the mouse; on touch, a sideways swipe changes legend.
  const onCardMove = (e: ReactPointerEvent) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - y) * 10}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 12}deg`);
  };
  const onCardLeave = () => {
    cardRef.current?.style.setProperty('--rx', '0deg');
    cardRef.current?.style.setProperty('--ry', '0deg');
  };
  const onCardDown = (e: ReactPointerEvent) => {
    swipeX.current = e.pointerType === 'mouse' ? null : e.clientX;
  };
  const onCardUp = (e: ReactPointerEvent) => {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  };

  return (
    <section id="legends" className="gx-defer gx-section-alt relative scroll-mt-20 overflow-hidden py-24 sm:py-32" style={deferred(1433, 1430, 1356)}>
      <div className="gx-glow-blob right-[-12%] top-24 h-[460px] w-[460px] bg-[#8000ff]/40" />
      <div className="gx-glow-blob bottom-10 left-[-10%] h-[380px] w-[380px] bg-[#4b0082]/50" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="gx-eyebrow mb-4">05 · Hall of Legends</p>
            <h2 className="gx-display text-[clamp(2.3rem,5.5vw,4.6rem)] uppercase leading-[0.92]">
              <span className="gx-text-silver">The legends</span>
              <br />
              <span className="gx-text-neon">that raised us.</span>
            </h2>
          </div>
          <p className="max-w-md text-(--gx-fg-2) lg:pb-2">
            Twenty-four icons across four decades. They set the bar for how a hero looks, moves and makes you feel, and
            it&apos;s the bar we hold our own characters to. Pick one on the timeline for their story.
          </p>
        </Reveal>

        <Reveal>
          <div className="gx-frame gx-clip shadow-[0_0_80px_rgba(128,0,255,0.18)]">
            <div className="gx-clip gx-on-media relative overflow-hidden bg-[#0d0716]">
              <div className="gx-pixels pointer-events-none absolute inset-0 opacity-30" aria-hidden />
              {/* The chosen legend's colours light the hall */}
              <div
                key={`glow-${l.id}`}
                className="gx-fade-up pointer-events-none absolute -left-32 -top-24 h-[520px] w-[520px] rounded-full opacity-45 blur-[110px]"
                style={{ background: l.colors[0] }}
                aria-hidden
              />
              <div
                key={`glow2-${l.id}`}
                className="gx-fade-up pointer-events-none absolute -right-24 bottom-0 h-[360px] w-[420px] rounded-full opacity-30 blur-[110px]"
                style={{ background: l.colors[1] }}
                aria-hidden
              />
              <span
                className="gx-display pointer-events-none absolute right-3 top-2 select-none text-[clamp(4.5rem,15vw,13rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] sm:right-8"
                aria-hidden
              >
                {l.year}
              </span>

              <p className="sr-only" aria-live="polite">
                {l.name}, {l.debut}, {l.year}
              </p>

              {/* Spotlight */}
              <div
                id={panelId}
                role="tabpanel"
                aria-labelledby={`${uid}-tab-${l.id}`}
                className="relative grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-x-4 gap-y-6 p-5 sm:grid-cols-[220px_minmax(0,1fr)] sm:grid-rows-[auto_1fr] sm:gap-x-8 sm:p-8 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-x-14 lg:p-10"
              >
                <div
                  ref={cardRef}
                  onPointerMove={onCardMove}
                  onPointerLeave={onCardLeave}
                  onPointerDown={onCardDown}
                  onPointerUp={onCardUp}
                  className="gx-legend touch-pan-y self-start sm:row-span-2"
                >
                  <div className="gx-frame gx-clip">
                    <div key={l.id} className="gx-clip gx-portrait-in relative aspect-[5/7] overflow-hidden">
                      <Art l={l} src={art[l.id]} size="lg" />
                      <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                        <span className="gx-mono whitespace-nowrap text-[10px] tracking-[0.2em] text-white/85">No. {no(sel)}</span>
                        {/* The phone card is too narrow for these; the details beside it carry the same facts. */}
                        <span className="gx-mono truncate rounded-sm bg-black/35 px-1.5 py-0.5 text-[9px] tracking-[0.16em] text-white/90 uppercase max-sm:hidden">{l.genre}</span>
                      </div>
                      <p className="gx-mono absolute inset-x-3 bottom-3 truncate text-[10px] tracking-[0.18em] text-white/70 uppercase max-sm:hidden">
                        {l.studio} · {l.year}
                      </p>
                      <div className="gx-legend-foil" />
                    </div>
                  </div>
                </div>

                <div key={`head-${l.id}`} className="gx-fade-up min-w-0 self-end lg:self-start">
                  <p className="gx-mono text-[10px] tracking-[0.26em] text-[#e3c4ff] uppercase">
                    {era.label} <span className="text-white/40">· {era.title}</span>
                  </p>
                  <h3 className="gx-display mt-3 text-[clamp(1.8rem,6.2vw,4.8rem)] uppercase leading-[0.9] [overflow-wrap:anywhere]">{l.name}</h3>
                  <p className="mt-2 text-[13px] text-white/70 sm:text-[15px]">{l.role}</p>
                </div>

                <div key={`body-${l.id}`} className="gx-fade-up col-span-2 flex min-w-0 flex-col [animation-delay:70ms] sm:col-span-1 sm:col-start-2">
                  <dl className="grid grid-cols-3 border-y border-white/10">
                    {[
                      ['First game', l.debut],
                      ['Debut', String(l.year)],
                      ['Studio', l.studio],
                    ].map(([k, v], i) => (
                      <div key={k} className={`py-3 ${i ? 'border-l border-white/10 pl-3 sm:pl-4' : 'pr-3'}`}>
                        <dt className="gx-mono text-[9px] tracking-[0.2em] text-white/45 uppercase">{k}</dt>
                        <dd className="mt-1 text-[13px] font-bold leading-snug text-white sm:text-[15px]">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="gx-mono mt-6 text-[10px] tracking-[0.26em] text-[#e3c4ff] uppercase">Why they&apos;re legendary</p>
                  <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:text-[17px]">{l.why}</p>

                  <div className="mt-6 inline-flex items-center gap-3 self-start border border-white/15 bg-white/[0.04] py-2 pl-2 pr-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center text-white" style={{ background: `linear-gradient(135deg, ${l.colors[0]}, ${l.colors[1]})` }}>
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span>
                      <span className="gx-mono block text-[9px] tracking-[0.2em] text-white/50 uppercase">Signature</span>
                      <span className="block text-[14px] font-bold">{l.signature}</span>
                    </span>
                  </div>
                  <div className="mt-auto flex items-center justify-end gap-2 pt-6">
                    <button type="button" onClick={() => step(-1)} aria-label="Previous legend" className="gx-btn-ghost !px-3 !py-2.5">
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <span className="gx-mono min-w-[4.5rem] text-center text-[10px] tracking-[0.2em] text-white/60 uppercase" aria-hidden>
                      {pos + 1} / {pool.length}
                    </span>
                    <button type="button" onClick={() => step(1)} aria-label="Next legend" className="gx-btn-ghost !px-3 !py-2.5">
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="relative border-t border-white/10 bg-black/25 px-5 pb-4 pt-5 sm:px-8 lg:px-10">
                <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
                  <p className="gx-mono text-[10px] tracking-[0.26em] text-white/60 uppercase">
                    Timeline · {LEGENDS[0].year}–{LEGENDS[LEGENDS.length - 1].year}
                  </p>
                  <div role="toolbar" aria-label="Filter legends by genre" className="gx-strip -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 max-xl:[mask-image:linear-gradient(90deg,#000_calc(100%-40px),transparent)] xl:flex-wrap xl:justify-end xl:overflow-visible">
                    {LEGEND_GENRES.map((g) => {
                      const on = g === genre;
                      return (
                        <button
                          key={g}
                          type="button"
                          aria-pressed={on}
                          onClick={() => chooseGenre(g)}
                          className={`inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase transition-colors ${
                            on ? 'border-transparent bg-[linear-gradient(135deg,#a020f0,#8000ff)] text-white' : 'border-white/15 text-white/65 hover:border-[#c000ff] hover:text-white'
                          }`}
                        >
                          {g}
                          <span className={`gx-mono text-[9px] ${on ? 'text-white/80' : 'text-white/40'}`}>{counts.get(g)}</span>
                        </button>
                      );
                    })}
                    <span className="w-6 shrink-0 xl:hidden" aria-hidden />
                  </div>
                </div>

                <div ref={railRef} role="tablist" aria-label="Legends by debut year" className="gx-strip relative mt-4 flex gap-6 overflow-x-auto pb-2 [mask-image:linear-gradient(90deg,#000_calc(100%-48px),transparent)]">
                  {BY_ERA.map(({ era: e, items }) => (
                    <div key={e.id} className="shrink-0">
                      <p className="flex items-baseline gap-2 whitespace-nowrap" aria-hidden>
                        <span className="gx-display text-[13px] text-white">{e.label}</span>
                        <span className="gx-mono text-[9px] tracking-[0.16em] text-white/35 uppercase max-sm:hidden">{e.title}</span>
                      </p>
                      <span className="mt-1.5 block h-px bg-gradient-to-r from-[#c000ff]/80 to-white/5" aria-hidden />
                      <div className="flex gap-1.5 pt-3">
                        {items.map((i) => {
                          const x = LEGENDS[i];
                          const on = i === sel;
                          const inPool = genre === 'All' || x.genre === genre;
                          return (
                            <button
                              key={x.id}
                              ref={(el) => {
                                tabRefs.current[i] = el;
                              }}
                              id={`${uid}-tab-${x.id}`}
                              type="button"
                              role="tab"
                              aria-selected={on}
                              aria-controls={panelId}
                              tabIndex={on ? 0 : -1}
                              aria-label={`No. ${i + 1}, ${x.name}, ${x.year}`}
                              onClick={() => pick(i)}
                              onKeyDown={onTabKey}
                              className={`group/tile flex w-[52px] shrink-0 flex-col items-center gap-1.5 transition-opacity duration-300 focus-visible:outline-none sm:w-[58px] ${inPool ? '' : 'opacity-25'}`}
                            >
                              <span
                                className={`relative block aspect-[5/7] w-full overflow-hidden transition-all duration-300 ${
                                  on
                                    ? '-translate-y-1 ring-2 ring-[#c000ff] shadow-[0_0_20px_rgba(192,0,255,0.65)]'
                                    : 'opacity-70 grayscale-[35%] ring-1 ring-white/10 group-hover/tile:-translate-y-0.5 group-hover/tile:opacity-100 group-hover/tile:grayscale-0 group-focus-visible/tile:ring-2 group-focus-visible/tile:ring-white'
                                }`}
                              >
                                <Art l={x} src={art[x.id]} size="sm" />
                              </span>
                              <span className={`gx-mono text-[9px] tracking-[0.1em] ${on ? 'text-white' : 'text-white/45'}`}>{x.year}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                  {/* Room to scroll the last legend clear of the edge fade */}
                  <span className="w-8 shrink-0" aria-hidden />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-8 max-w-3xl text-[11.5px] leading-relaxed text-(--gx-fg-3)">
          A fan tribute. Characters, character names and game titles are trademarks of their respective owners, and
          Vareweb is not affiliated with or endorsed by them.{' '}
          {hasArt ? 'Character images belong to their respective owners.' : 'The card art is original and uses no official artwork.'} The games
          on this page that we did build are in the reel above.
        </p>
      </div>
    </section>
  );
}
