'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const isVisible = useRef(false);
  const isHovering = useRef(false);
  const isViewMode = useRef(false);
  const prevRingSize = useRef(40);
  const rafId = useRef<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    // Disable on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (dot && ring) {
        // Dot snaps directly — no CSS transition on transform, no lag
        dot.style.transform = `translate3d(${mouse.current.x - 5}px, ${mouse.current.y - 5}px, 0)`;

        // Ring follows with a smooth lerp
        ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.18);
        ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.18);

        const targetSize = isHovering.current ? 60 : isViewMode.current ? 56 : 40;
        ring.style.transform = `translate3d(${ringPos.current.x - targetSize / 2}px, ${ringPos.current.y - targetSize / 2}px, 0)`;

        // Only write width/height when the state actually changes — avoids layout thrash every frame
        if (targetSize !== prevRingSize.current) {
          prevRingSize.current = targetSize;
          ring.style.width = `${targetSize}px`;
          ring.style.height = `${targetSize}px`;
        }
      }
      rafId.current = requestAnimationFrame(animate);
    };

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (!isVisible.current) {
        isVisible.current = true;
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (ringRef.current) ringRef.current.style.opacity = '1';
      }
    };

    const onLeave = () => {
      isVisible.current = false;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = !!target.closest('a, button, input, textarea, select, [role="button"], .cursor-pointer, summary');
      const isPortfolio = !!target.closest('.portfolio-card, .video-card, .summary-icon');
      isViewMode.current = isPortfolio;
      isHovering.current = !isPortfolio && isInteractive;
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseover', onOver, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <>
      {/* Dot — snaps to cursor position via JS, no CSS transform transition */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[30001] opacity-0"
        style={{
          width: '10px',
          height: '10px',
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          mixBlendMode: 'difference',
          transition: 'opacity 0.25s ease',
          willChange: 'transform',
        }}
        aria-hidden="true"
      />

      {/* Ring — follows with lerp, size transitions via CSS when hover state changes */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[30000] opacity-0"
        style={{
          width: '30px',
          height: '30px',
          borderRadius: '50%',
          border: '1.5px solid rgba(99,53,133,0.65)',
          boxShadow: '0 0 12px rgba(124,77,187,0.15)',
          transition: 'width 0.22s cubic-bezier(0.25, 0.46, 0.45, 0.94), height 0.22s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.25s ease',
          willChange: 'transform',
        }}
        aria-hidden="true"
      />
    </>
  );
}
