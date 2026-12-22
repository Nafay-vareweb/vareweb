'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { PROJECTS, REEL_EVENT, REEL_LOOP_END, REEL_SRC, formatTime, type ReelEventDetail } from './data';
import Reveal from './Reveal';
import SharpVideo from './SharpVideo';
import { cld } from './media';
import { unlock } from './achievements';
import { deferred } from './defer';

const TOTAL = PROJECTS[PROJECTS.length - 1].end - PROJECTS[0].start;
/** While the reel plays, the title and controls fade out after this long without input. */
const IDLE_MS = 2500;

function chapterAt(t: number) {
  if (t < PROJECTS[0].start) return 0;
  const i = PROJECTS.findIndex((p) => t >= p.start && t < p.end);
  return i === -1 ? PROJECTS.length - 1 : i;
}

export default function ReelTheater() {
  const sectionRef = useRef<HTMLElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const segFillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const listFillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const timeRef = useRef<HTMLSpanElement>(null);
  const reelBarRef = useRef<HTMLSpanElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const idleRef = useRef(0);
  const tapRef = useRef(false);
  const activeRef = useRef(0);
  const userPausedRef = useRef(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  // The player sits several screens down: load the reel's metadata only once it is about a
  // screen away (a play or chapter click loads it at any time).
  const [near, setNear] = useState(false);
  const [sharpOk, setSharpOk] = useState(true);
  const [awake, setAwake] = useState(true);

  // The HUD, title and controls show while paused, and while playing only after recent input:
  // mouse movement, a tap, a key press or keyboard focus. They stay while the mouse is over
  // the controls or a control has keyboard focus.
  const wake = useCallback(() => {
    setAwake(true);
    window.clearTimeout(idleRef.current);
    idleRef.current = window.setTimeout(function rest() {
      const bar = controlsRef.current;
      const focused = document.activeElement;
      // Touch browsers leave :hover on the last tapped element, so hover only counts for a mouse.
      const hovered = !tapRef.current && bar?.matches(':hover');
      const busy = hovered || (focused instanceof HTMLElement && bar?.contains(focused) && focused.matches(':focus-visible'));
      if (busy) idleRef.current = window.setTimeout(rest, IDLE_MS);
      else setAwake(false);
    }, IDLE_MS);
  }, []);
  const rest = useCallback(() => {
    window.clearTimeout(idleRef.current);
    setAwake(false);
  }, []);
  useEffect(() => () => window.clearTimeout(idleRef.current), []);
  useEffect(() => {
    if (playing) wake();
  }, [playing, wake]);
  const chrome = !playing || awake;

  const paint = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    const t = v.currentTime;
    const idx = chapterAt(t);
    if (idx !== activeRef.current) {
      activeRef.current = idx;
      setActive(idx);
    }
    PROJECTS.forEach((p, i) => {
      const f = Math.min(1, Math.max(0, (t - p.start) / (p.end - p.start)));
      const seg = segFillRefs.current[i];
      if (seg) seg.style.transform = `scaleX(${f})`;
      const li = listFillRefs.current[i];
      if (li) li.style.transform = `scaleX(${i === idx ? f : 0})`;
    });
    if (reelBarRef.current) reelBarRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, (t - PROJECTS[0].start) / TOTAL))})`;
    const p = PROJECTS[idx];
    if (timeRef.current) {
      timeRef.current.textContent = `${formatTime(Math.max(0, t - p.start))} / ${formatTime(p.end - p.start)}`;
    }
  }, []);

  // Smooth progress while playing; loop the reel between its first and last chapter.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (v.currentTime >= REEL_LOOP_END - 0.04) v.currentTime = PROJECTS[0].start;
      paint();
    };
    if (playing) raf = requestAnimationFrame(tick);
    else paint();
    return () => cancelAnimationFrame(raf);
  }, [playing, paint]);

  const play = useCallback(() => {
    videoRef.current?.play().catch(() => {});
  }, []);

  const jump = useCallback(
    (time: number, opts: { scroll?: boolean; auto?: boolean } = {}) => {
      const v = videoRef.current;
      if (!v) return;
      if (!opts.auto) unlock('director');
      userPausedRef.current = false;
      v.currentTime = time + 0.02;
      paint();
      play();
      if (opts.scroll) sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [paint, play],
  );

  // Video element events
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onMeta = () => {
      if (v.currentTime < PROJECTS[0].start) v.currentTime = PROJECTS[0].start;
      paint();
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => jump(PROJECTS[0].start, { auto: true });
    const onVolume = () => setMuted(v.muted);
    v.addEventListener('loadedmetadata', onMeta);
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    v.addEventListener('ended', onEnded);
    v.addEventListener('volumechange', onVolume);
    if (v.readyState >= 1) onMeta();
    return () => {
      v.removeEventListener('loadedmetadata', onMeta);
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
      v.removeEventListener('ended', onEnded);
      v.removeEventListener('volumechange', onVolume);
    };
  }, [jump, paint]);

  useEffect(() => {
    const el = playerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: '100% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Autoplay (muted) while on screen, unless the visitor paused it.
  useEffect(() => {
    const el = playerRef.current;
    const v = videoRef.current;
    if (!el || !v) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          if (!userPausedRef.current && !reduced) play();
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  // "Watch in reel" buttons elsewhere on the page
  useEffect(() => {
    const onReel = (e: Event) => {
      const { time } = (e as CustomEvent<ReelEventDetail>).detail;
      jump(time, { scroll: true });
    };
    window.addEventListener(REEL_EVENT, onReel);
    return () => window.removeEventListener(REEL_EVENT, onReel);
  }, [jump]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPausedRef.current = false;
      play();
    } else {
      userPausedRef.current = true;
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted && v.paused) play();
  };

  const fullscreen = () => {
    const el = playerRef.current as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | null;
    const v = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el?.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (v?.webkitEnterFullscreen) {
      v.webkitEnterFullscreen();
    }
  };

  const go = (dir: 1 | -1) => {
    const next = (activeRef.current + dir + PROJECTS.length) % PROJECTS.length;
    jump(PROJECTS[next].start);
  };

  // A click on the video plays or pauses it. A tap shows or hides the controls instead (play
  // and pause are on the buttons), the way phone video players work.
  const onVideoClick = () => {
    if (tapRef.current && playing) {
      if (chrome) rest();
      else wake();
      return;
    }
    togglePlay();
    wake();
  };

  const onPlayerKey = (e: React.KeyboardEvent) => {
    wake();
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    } else if (e.key === 'm' || e.key === 'M') {
      toggleMute();
    }
  };

  const project = PROJECTS[active];

  return (
    <section ref={sectionRef} id="reel" className="gx-defer gx-section-alt scroll-mt-20 py-20 sm:py-28" style={deferred(1097, 1144, 1193)}>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#a020f0]/60 to-transparent" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="gx-eyebrow mb-4">02 · The reel, chapter by chapter</p>
            <h2 className="gx-display text-[clamp(2.2rem,5vw,4.2rem)] uppercase leading-[0.92]">
              <span className="gx-text-silver">Pick a world.</span> <span className="gx-text-neon">Press play.</span>
            </h2>
          </div>
          <p className="max-w-sm text-(--gx-fg-2)">
            Jump straight to any game, or let the reel run. Arrow keys skip chapters and <kbd className="gx-mono text-(--gx-fg)">M</kbd>{' '}
            toggles sound.
          </p>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Player */}
          <div>
            <div
              ref={playerRef}
              tabIndex={0}
              onKeyDown={onPlayerKey}
              onPointerDown={(e) => {
                tapRef.current = e.pointerType !== 'mouse';
              }}
              onPointerMove={(e) => {
                if (e.pointerType !== 'mouse') return;
                tapRef.current = false;
                wake();
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse' && playing) rest();
              }}
              onFocus={(e) => {
                if (e.target.matches(':focus-visible')) wake();
              }}
              role="region"
              aria-label="Showreel player"
              className="gx-frame gx-clip group/player focus-visible:outline-none focus-visible:drop-shadow-[0_0_24px_rgba(192,0,255,0.8)]"
            >
              <div className="gx-clip gx-on-media relative aspect-video overflow-hidden bg-black">
                <video
                  ref={videoRef}
                  src={REEL_SRC}
                  // Served by Cloudinary; CORS lets SharpVideo draw it with WebGL.
                  crossOrigin="anonymous"
                  poster={PROJECTS[0].poster}
                  muted
                  playsInline
                  preload={near ? 'metadata' : 'none'}
                  onClick={onVideoClick}
                  className={`absolute inset-0 h-full w-full object-cover ${chrome ? 'cursor-pointer' : 'cursor-none'}`}
                />
                {/* Sharpened HD redraw of the same video; the element below still handles sound and clicks */}
                {sharpOk && (
                  <SharpVideo
                    videoRef={videoRef}
                    active={inView}
                    fit="cover"
                    sharpen={0.55}
                    onSupport={setSharpOk}
                    className="absolute inset-0 h-full w-full transition-opacity duration-300 data-[ready=false]:opacity-0"
                  />
                )}
                <div
                  className={`pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.18)_30%,transparent_55%,rgba(0,0,0,0.28)_100%)] transition-opacity duration-500 ${chrome ? '' : 'opacity-0'}`}
                />

                {/* Top HUD */}
                <div className={`pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 transition-opacity duration-500 sm:p-5 ${chrome ? '' : 'opacity-0'}`}>
                  <span className="gx-mono flex items-center gap-2 text-[10px] tracking-[0.25em] text-white/80 uppercase">
                    <span className={`inline-block h-1.5 w-1.5 rounded-full ${playing ? 'gx-pulse-dot bg-[#c000ff] text-[#c000ff]' : 'bg-white/40'}`} />
                    {playing ? 'Now playing' : 'Paused'}
                  </span>
                  <span className="gx-mono text-[10px] tracking-[0.25em] text-white/70 uppercase">
                    Chapter <span className="text-white">{project.index}</span> / 06
                  </span>
                </div>

                {/* Lower third (left out on phones: the chapter card under the player names the game) */}
                <div
                  className={`pointer-events-none absolute bottom-24 left-6 max-w-[80%] transition-opacity duration-500 max-sm:hidden ${chrome ? '' : 'opacity-0'}`}
                >
                  <div key={project.id} className="gx-lower-third">
                    <p className="gx-mono mb-1 text-[10px] tracking-[0.3em] text-[#d6b3ff] uppercase">{project.genre}</p>
                    <p className="gx-display text-3xl uppercase leading-none sm:text-5xl">{project.title}</p>
                  </div>
                </div>

                {/* Reel progress, shown while the controls are hidden */}
                <span
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/15 transition-opacity duration-500 ${chrome ? 'opacity-0' : ''}`}
                  aria-hidden
                >
                  <span ref={reelBarRef} className="gx-seg-fill absolute inset-0 bg-gradient-to-r from-[#8000ff] to-[#c000ff]" style={{ transform: 'scaleX(0)' }} />
                </span>

                {/* Big play */}
                {!playing && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play reel"
                    className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#c000ff]/70 bg-[#1a0633]/70 text-white shadow-[0_0_40px_rgba(192,0,255,0.55)] backdrop-blur transition-transform hover:scale-105"
                  >
                    <Play className="ml-1 h-8 w-8 fill-current" />
                  </button>
                )}

                {/* Controls */}
                <div
                  ref={controlsRef}
                  onClickCapture={wake}
                  className={`absolute inset-x-0 bottom-0 p-3 transition-opacity duration-500 sm:p-4 ${chrome ? '' : 'pointer-events-none opacity-0'}`}
                >
                  <div className="mb-3 flex gap-1" role="group" aria-label="Chapters">
                    {PROJECTS.map((p, i) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => jump(p.start)}
                        style={{ flexGrow: (p.end - p.start) / TOTAL }}
                        className="group/seg relative h-6 min-w-[18px] basis-0"
                        aria-label={`Chapter ${p.index}: ${p.title}`}
                        aria-current={i === active ? 'true' : undefined}
                      >
                        <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden bg-white/20 transition-[height] group-hover/seg:h-1.5">
                          <span
                            ref={(el) => {
                              segFillRefs.current[i] = el;
                            }}
                            className="gx-seg-fill absolute inset-0 bg-gradient-to-r from-[#8000ff] to-[#c000ff]"
                            style={{ transform: 'scaleX(0)' }}
                          />
                        </span>
                        <span className="gx-mono pointer-events-none absolute -top-5 left-0 whitespace-nowrap text-[9px] tracking-[0.15em] text-white/0 transition-colors group-hover/seg:text-white/90 max-sm:hidden">
                          {p.title}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <button type="button" onClick={togglePlay} className="grid h-9 w-9 place-items-center text-white hover:text-[#d6b3ff]" aria-label={playing ? 'Pause' : 'Play'}>
                      {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}
                    </button>
                    <button type="button" onClick={() => go(-1)} className="grid h-9 w-9 place-items-center text-white/80 hover:text-white" aria-label="Previous chapter">
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button type="button" onClick={() => go(1)} className="grid h-9 w-9 place-items-center text-white/80 hover:text-white" aria-label="Next chapter">
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <span ref={timeRef} className="gx-mono ml-1 text-[11px] tabular-nums text-white/75">
                      0:00 / 0:00
                    </span>
                    <div className="ml-auto flex items-center gap-1">
                      <button
                        type="button"
                        onClick={toggleMute}
                        className={`gx-mono flex h-9 items-center gap-2 px-2 text-[10px] tracking-[0.2em] uppercase ${muted ? 'text-[#e3c4ff]' : 'text-white'}`}
                        aria-label={muted ? 'Turn sound on' : 'Mute'}
                      >
                        {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                        <span className="max-sm:hidden">{muted ? 'Sound on' : 'Mute'}</span>
                      </button>
                      <button type="button" onClick={fullscreen} className="grid h-9 w-9 place-items-center text-white/80 hover:text-white" aria-label="Fullscreen">
                        <Maximize2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* About this chapter */}
            <div key={`info-${project.id}`} className="gx-rise gx-card mt-5 grid gap-5 p-5 sm:grid-cols-[1fr_1.2fr] sm:p-6">
              <div>
                <p className="gx-mono mb-2 text-[10px] tracking-[0.28em] text-(--gx-ink) uppercase">Inside {project.title}</p>
                <p className="text-lg leading-snug text-(--gx-fg)">&ldquo;{project.tagline}&rdquo;</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span key={t} className="gx-mono border border-(--gx-line-strong) bg-(--gx-chip) px-2 py-1 text-[10px] tracking-[0.15em] text-(--gx-ink) uppercase">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <ul className="space-y-2.5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[15px] text-(--gx-fg-2)">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#c000ff] shadow-[0_0_8px_#c000ff]" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Chapter list */}
          <ol className="gx-strip flex snap-x gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {PROJECTS.map((p, i) => {
              const on = i === active;
              return (
                <li key={p.id} className="w-[250px] shrink-0 snap-start lg:w-auto">
                  <button
                    type="button"
                    onClick={() => jump(p.start)}
                    aria-current={on ? 'true' : undefined}
                    className={`group relative flex w-full items-center gap-3 overflow-hidden border p-2 text-left transition-all duration-300 ${
                      on
                        ? 'border-[#a020f0]/80 bg-(--gx-chip) shadow-[0_0_24px_rgba(160,32,240,0.3),inset_0_0_20px_rgba(160,32,240,0.12)]'
                        : 'border-(--gx-line) bg-(--gx-surface) hover:border-[#a020f0]/50 hover:bg-(--gx-chip)'
                    }`}
                  >
                    <span className="relative aspect-video w-[104px] shrink-0 overflow-hidden bg-black">
                      <img src={cld(p.poster, 'w_240')} alt="" loading="lazy" decoding="async" width={240} height={135} className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 ${on ? '' : 'opacity-70 grayscale-[40%]'}`} />
                      {on && playing && (
                        <span className="absolute bottom-1 left-1 flex h-3 items-end gap-[2px]" aria-hidden>
                          {[0, 1, 2].map((b) => (
                            <span key={b} className="w-[3px] animate-pulse bg-[#e3c4ff]" style={{ height: `${6 + b * 3}px`, animationDelay: `${b * 0.15}s` }} />
                          ))}
                        </span>
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="gx-mono block text-[10px] tracking-[0.25em] text-(--gx-ink)">
                        {p.index} · {formatTime(p.end - p.start)}
                      </span>
                      <span className="gx-display block truncate text-[17px] uppercase">{p.title}</span>
                      <span className="block truncate text-[12px] text-(--gx-fg-3)">{p.genre}</span>
                    </span>
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-(--gx-line)">
                      <span
                        ref={(el) => {
                          listFillRefs.current[i] = el;
                        }}
                        className="gx-seg-fill absolute inset-0 bg-[#c000ff]"
                        style={{ transform: 'scaleX(0)' }}
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
