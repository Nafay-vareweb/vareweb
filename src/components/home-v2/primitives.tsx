'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';

/** True once the element has scrolled into view (stays true). */
export function useInView<T extends Element>(rootMargin = '0px 0px -12% 0px') {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return [ref, inView] as const;
}

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

/** The visitor's reduced-motion setting (false while server rendering). */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`hv-reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ ...style, '--hv-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/**
 * A station on the signal rail: lights up once the reader reaches it. The
 * label keeps the section's original eyebrow text (rendered as the heading
 * element the original used, when it was one).
 */
export function SectionNode({
  index,
  label,
  as: Tag = 'span',
  className = '',
}: {
  index: string;
  label?: ReactNode;
  as?: 'span' | 'h2';
  className?: string;
}) {
  const [ref, lit] = useInView<HTMLDivElement>('0px 0px -45% 0px');
  return (
    <div ref={ref} className={`hv-node ${lit ? 'is-lit' : ''} ${className}`}>
      <span className="hv-node-dot" aria-hidden />
      <span className="hv-mono hv-node-idx" aria-hidden>
        [{index}]
      </span>
      {label && (
        <>
          <span className="hv-node-bar" aria-hidden />
          <Tag className="hv-mono hv-node-label">{label}</Tag>
        </>
      )}
    </div>
  );
}

/** The signal line down the left of the page, drawn as the reader scrolls. */
export function SignalRail() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--hv-p', '1');
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - rect.top) / rect.height));
      el.style.setProperty('--hv-p', progress.toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="hv-rail pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[1360px] -translate-x-1/2 lg:block"
    >
      <div className="hv-rail-track" />
      <div className="hv-rail-fill" />
      <div className="hv-rail-head" />
    </div>
  );
}

/** Animated count-up; renders the real number first so the HTML is correct. */
export function CountUp({ target, prefix = '', suffix = '', className = '' }: { target: number; prefix?: string; suffix?: string; className?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>('0px 0px -15% 0px');
  const [value, setValue] = useState(target);
  const started = useRef(false);
  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    const duration = 1800;
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);
  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
