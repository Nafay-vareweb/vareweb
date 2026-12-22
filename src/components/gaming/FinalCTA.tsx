'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, CalendarDays, Lock, RotateCcw, Trophy } from 'lucide-react';
import Reveal from './Reveal';
import { ACHIEVEMENTS, resetTrophies, unlock } from './achievements';
import { useTrophies } from './Trophies';
import { deferred } from './defer';

function TrophyCase() {
  const got = useTrophies();
  const xp = ACHIEVEMENTS.reduce((sum, a) => sum + (got.has(a.id) ? a.xp : 0), 0);
  const maxXp = ACHIEVEMENTS.reduce((sum, a) => sum + a.xp, 0);
  const next = ACHIEVEMENTS.find((a) => !got.has(a.id));

  return (
    <div className="gx-frame gx-clip mx-auto mt-16 max-w-4xl text-left">
      <div className="gx-clip bg-(--gx-surface) p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="gx-eyebrow">Your run on this page</p>
            <p className="gx-display mt-1 text-2xl uppercase sm:text-3xl">
              {got.size} / {ACHIEVEMENTS.length} trophies <span className="gx-text-neon">· {xp} XP</span>
            </p>
          </div>
          {got.size > 0 && (
            <button
              type="button"
              onClick={resetTrophies}
              className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] text-(--gx-fg-3) uppercase transition hover:text-(--gx-ink)"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          )}
        </div>
        <div className="mt-4 h-1.5 overflow-hidden bg-(--gx-line)">
          <div
            className="h-full bg-gradient-to-r from-[#c000ff] to-[#8000ff] shadow-[0_0_12px_#c000ff] transition-[width] duration-700"
            style={{ width: `${(xp / maxXp) * 100}%` }}
          />
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {ACHIEVEMENTS.map((a) => {
            const on = got.has(a.id);
            return (
              <li
                key={a.id}
                className={`relative border p-3 transition-colors max-sm:last:odd:col-span-2 ${on ? 'border-[#a020f0]/60 bg-(--gx-chip)' : 'border-(--gx-line) bg-transparent'}`}
              >
                <span
                  className={`mb-2 grid h-8 w-8 place-items-center rounded-full ${
                    on
                      ? 'bg-[linear-gradient(135deg,#c000ff,#8000ff)] text-white shadow-[0_0_14px_rgba(192,0,255,0.55)]'
                      : 'bg-(--gx-line) text-(--gx-fg-3)'
                  }`}
                >
                  {on ? <Trophy className="h-4 w-4" /> : <Lock className="h-3.5 w-3.5" />}
                </span>
                <p className={`text-[13px] font-extrabold leading-tight ${on ? 'text-(--gx-fg)' : 'text-(--gx-fg-2)'}`}>{a.title}</p>
                <p className="mt-0.5 text-[11.5px] leading-snug text-(--gx-fg-3)">{a.desc}</p>
                <span className="gx-mono absolute right-2.5 top-2.5 text-[9px] tracking-[0.15em] text-(--gx-fg-3)">+{a.xp}</span>
              </li>
            );
          })}
        </ul>
        {next && (
          <p className="mt-5 text-[12px] text-(--gx-fg-3)">
            Next up: <b className="text-(--gx-fg-2)">{next.title}</b>. {next.desc}
          </p>
        )}
      </div>
    </div>
  );
}

export default function FinalCTA() {
  const router = useRouter();
  const endRef = useRef<HTMLDivElement>(null);

  // Reaching the end of the page earns the last trophy.
  useEffect(() => {
    const el = endRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && unlock('explorer'), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Same hand-off the site navigation uses: /contact scrolls to its booking
  // widget when it finds this key.
  const bookCall = () => {
    sessionStorage.setItem('scrollTarget', 'book');
    router.push('/contact');
  };

  return (
    <section id="start" className="gx-defer gx-section-alt relative overflow-hidden pb-24 pt-24 sm:pb-32 sm:pt-32" style={deferred(1565, 1276, 1339)}>
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(160,32,240,0.2),transparent_62%)] dark:bg-[radial-gradient(ellipse_at_50%_30%,rgba(160,32,240,0.4),rgba(26,6,51,0.5)_35%,transparent_70%)]" />
        <div className="gx-grid-floor !opacity-25 dark:!opacity-45" />
        <div className="absolute left-1/2 top-[24%] h-[min(78vw,640px)] w-[min(78vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#a020f0]/40 shadow-[0_0_80px_rgba(192,0,255,0.22),inset_0_0_80px_rgba(192,0,255,0.16)] dark:border-[#c000ff]/50 dark:shadow-[0_0_80px_rgba(192,0,255,0.45),inset_0_0_80px_rgba(192,0,255,0.35)]" />
        <div className="absolute left-1/2 top-[24%] h-[min(62vw,500px)] w-[min(62vw,500px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#9b30ff]/30" />
        {[
          ['12%', '8%', 26, 0],
          ['82%', '12%', 18, 1.2],
          ['20%', '36%', 14, 2.1],
          ['76%', '34%', 22, 0.6],
          ['50%', '3%', 12, 1.7],
        ].map(([x, y, s, d], i) => (
          <span key={i} className="gx-float absolute" style={{ left: x as string, top: y as string, animationDelay: `${d}s` }}>
            <span
              className="block rotate-45 border border-[#a020f0]/60 bg-(--gx-chip) shadow-[0_0_20px_rgba(192,0,255,0.35)]"
              style={{ width: s as number, height: s as number }}
            />
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 text-center sm:px-8">
        <Reveal className="mx-auto max-w-4xl">
          <p className="gx-mono gx-blink mb-6 text-[11px] tracking-[0.45em] text-(--gx-ink) uppercase">Insert coin to continue</p>
          <h2 className="gx-display text-[clamp(2.8rem,8vw,7rem)] uppercase leading-[0.9]">
            <span className="gx-text-silver block">Press start</span>
            <span className="gx-text-neon block pb-[0.06em]">on your game.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-(--gx-fg-2) sm:text-lg">
            Got a world in your head? Tell us about it. We&apos;ll help you scope it, plan it and build it, from first
            prototype to launch day.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="gx-btn !px-7 !py-4">
              Start your game <ArrowRight className="h-4 w-4" />
            </Link>
            <button type="button" onClick={bookCall} className="gx-btn-ghost !px-7 !py-4">
              <CalendarDays className="h-4 w-4" /> Book a call
            </button>
          </div>
          <p className="gx-mono mt-8 text-[10px] tracking-[0.35em] text-(--gx-fg-3) uppercase">Credits 01 · Player 1 ready</p>
        </Reveal>
        <div ref={endRef}>
          <TrophyCase />
        </div>
      </div>
    </section>
  );
}
