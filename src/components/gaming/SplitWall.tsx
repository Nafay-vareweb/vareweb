'use client';

import { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import { PROJECTS, REEL_SRC, watchInReel, type GameProject } from './data';
import { cld } from './media';
import Reveal from './Reveal';
import { deferred } from './defer';

function WallTile({ project, cam }: { project: GameProject; cam: number }) {
  const ref = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    const v = videoRef.current;
    if (!el || !v) return;
    const [from, to] = project.preview;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const toStart = () => {
      if (v.currentTime < from || v.currentTime > to) v.currentTime = from;
    };
    const onTime = () => {
      if (v.currentTime >= to) v.currentTime = from;
    };
    v.addEventListener('loadedmetadata', toStart);
    v.addEventListener('timeupdate', onTime);

    // The wall sits far below the hero: fetch each poster (a 768px copy) only as it nears the screen.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        v.poster = cld(project.poster, 'w_768');
        near.disconnect();
      },
      { rootMargin: '100% 0px' },
    );
    near.observe(el);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return;
        if (entry.isIntersecting) {
          // Attach the source only once the tile is actually on screen.
          if (!v.getAttribute('src')) {
            v.src = `${REEL_SRC}#t=${from}`;
          } else {
            toStart();
          }
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      near.disconnect();
      io.disconnect();
      v.removeEventListener('loadedmetadata', toStart);
      v.removeEventListener('timeupdate', onTime);
    };
  }, [project]);

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => watchInReel(project.start)}
      className="group relative block w-full text-left focus-visible:outline-none"
      aria-label={`Watch ${project.title}, ${project.genre}, in the reel`}
    >
      <div className="gx-frame gx-clip transition-[filter] duration-300 group-hover:drop-shadow-[0_0_28px_rgba(192,0,255,0.55)] group-focus-visible:drop-shadow-[0_0_28px_rgba(192,0,255,0.9)]">
        <div className="gx-clip gx-on-media relative aspect-video overflow-hidden bg-[#0d0716]">
          <video
            ref={videoRef}
            // Same CORS mode as the other players of the reel, so they share one cached copy.
            crossOrigin="anonymous"
            muted
            playsInline
            loop={false}
            preload="none"
            aria-hidden
            className="absolute inset-0 h-full w-full scale-[1.02] object-cover transition-transform duration-700 group-hover:scale-[1.08]"
          />
          <div className="gx-scanlines opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-[#080808]/40" />

          {/* HUD */}
          <div className="absolute left-3 top-3 flex items-center gap-2">
            <span className="gx-mono rounded-sm bg-black/55 px-1.5 py-0.5 text-[9px] tracking-[0.2em] text-white/80 uppercase">
              Cam {String(cam).padStart(2, '0')}
            </span>
            <span className="gx-mono flex items-center gap-1.5 rounded-sm bg-black/55 px-1.5 py-0.5 text-[9px] tracking-[0.2em] text-[#e3c4ff] uppercase">
              <span className="gx-pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[#c000ff] text-[#c000ff]" />
              Live
            </span>
          </div>
          <span className="gx-mono absolute right-3 top-3 rounded-sm border border-white/15 bg-black/45 px-1.5 py-0.5 text-[9px] tracking-[0.18em] text-white/75 uppercase">
            {project.tags[0]}
          </span>

          {/* Corner brackets */}
          <span className="absolute left-2 bottom-2 h-4 w-4 border-b-2 border-l-2 border-[#c000ff]/70" />
          <span className="absolute right-2 bottom-2 h-4 w-4 border-b-2 border-r-2 border-[#c000ff]/70" />

          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="gx-mono text-[10px] tracking-[0.25em] text-[#c9a6ff]">{project.index} / 06</p>
                <h3 className="gx-display truncate text-2xl uppercase leading-tight sm:text-[1.7rem]">
                  {project.title}
                </h3>
                <p className="text-[13px] text-white/70">{project.genre}</p>
              </div>
              <span className="grid h-10 w-10 shrink-0 translate-y-1 place-items-center border border-[#c000ff]/60 bg-[#1a0633]/80 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Play className="h-4 w-4 fill-current" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}

export default function SplitWall() {
  return (
    <section id="worlds" className="gx-defer gx-section scroll-mt-24 overflow-hidden py-24 sm:py-32" style={deferred(1760, 1171, 968)}>
      <div className="gx-glow-blob left-[-10%] top-10 h-[420px] w-[420px] bg-[#4b0082]" />
      <div className="gx-glow-blob right-[-8%] bottom-0 h-[380px] w-[380px] bg-[#8000ff]/40" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="gx-eyebrow mb-4">01 · The split</p>
            <h2 className="gx-display text-[clamp(2.3rem,5.5vw,4.6rem)] uppercase leading-[0.92]">
              <span className="gx-text-silver">Every world,</span>
              <br />
              <span className="gx-text-neon">live at once.</span>
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-md text-(--gx-fg-2)">
              One reel, split into the six games inside it. Stealth, shooters, fighters, toy cars, casino nights and a
              whole city you can buy land in. Pick a screen to watch its full chapter.
            </p>
            <div className="gx-mono mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[11px] tracking-[0.22em] text-(--gx-fg-3) uppercase">
              <span>
                <b className="text-(--gx-fg)">6</b> games
              </span>
              <span>
                <b className="text-(--gx-fg)">6</b> genres
              </span>
              <span>
                <b className="text-(--gx-fg)">1</b> studio
              </span>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 70}>
              <WallTile project={p} cam={i + 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
