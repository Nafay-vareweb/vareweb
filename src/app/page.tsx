'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import Navigation from '@/components/Navigation';
import ParticleBackground from '@/components/ParticleBackground';
import VideoPopup from '@/components/VideoPopup';
import AnimatedDiscountModal from '@/components/AnimatedDiscountModal';
import {
  Smartphone, RefreshCw, Palette, Search, ShoppingCart,
  Star, MousePointer, Target, TrendingDown, ArrowRight, ChevronLeft, ChevronRight, ChevronDown, Quote,
  Code, Zap, Shield, Users, Clock, Award,
  CheckCircle2, Sparkles, TrendingUp, Layers,
  Layout, Monitor, Cpu, FileText,
  Briefcase, Heart, UserCircle, Globe, Play,
  Rocket, ShoppingBag, Lock, MoreHorizontal, X, MessageSquare, Bell, Send, Bookmark, Image,
  Route, ArrowDown, Mail, Phone, MapPin, User, Database, DollarSign,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

// ==================== REDUCED MOTION HOOK ====================
function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return prefersReduced;
}

// Small browser frame preview component used in the hero
function BrowserFrame({ width = 460, score = 98, active = false, index = 0 }: { width?: number; score?: number; active?: boolean; index?: number }) {
  return (
    <div
      className={`browser-frame ${active ? 'active' : ''}`}
      style={{ width: '100%', maxWidth: width }}
    >
      <div className="browser-bar">
        
        <div className="b-url">
          <Lock className="w-3 h-3 text-[#478ece]/40" />
          <span className="ml-2 text-white/30 text-[10px] font-bold font-mono">vareweb.com</span>
          <span className="ml-auto text-green-400/60 text-[9px] font-bold font-mono">● Live</span>
        </div>
        <div className="flex gap-4 ml-2">
          <RefreshCw className="text-white/15 text-xs w-4 h-4" />
          <MoreHorizontal className="text-white/15 text-xs w-4 h-4" />
        </div>
      </div>

      {index === 1 ? (
        <div className="bg-white/[.04] border border-white/10 rounded-[28px] overflow-hidden p-5">
          <div className="flex items-center gap-2 px-4 py-3 bg-white/[.06] rounded-t-xl border-b border-white/10 mb-4">
            <div className="g-logo w-4 h-4 flex items-center" aria-hidden="true" title="Google">
              <svg viewBox="0 0 48 48" width="16" height="16" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Google">
                <path fill="#4285F4" d="M24 9.5c3.6 0 6.6 1.3 8.8 2.6l6.5-6.5C35.5 3.6 30.1 1.5 24 1.5 14.8 1.5 6.9 6.9 3 14.8l7.9 6.1C12.2 15 17.7 9.5 24 9.5z"/>
                <path fill="#34A853" d="M46.5 24c0-1.5-.1-2.6-.4-3.8H24v7.2h12.9c-.6 3-2.8 5.2-5.9 6.7l9 7.1C43 39.5 46.5 32.4 46.5 24z"/>
                <path fill="#FBBC05" d="M10.9 28.9C9.8 26.6 9.2 24.2 9.2 21.7s.6-4.9 1.7-7.2L3 8.3C1 12.8 0 18.1 0 24s1 11.2 3 15.7l7.9-6.8z"/>
                <path fill="#EA4335" d="M24 46.5c6.1 0 11.5-2.1 15.8-5.7l-7.9-6.1c-2.2 1.5-4.9 2.4-7.9 2.4-6.3 0-11.7-4.5-13.1-10.6l-7.9 6.1C6.9 41.6 14.8 46.5 24 46.5z"/>
              </svg>
            </div>
            <div className="flex-1 mx-2 bg-white/[.08] rounded-full px-4 py-1.5 flex items-center gap-2 border border-white/10">
              <Search className="text-primary text-[10px] w-3 h-3" />
              <span className="text-white/60 text-[11px] font-medium" id="searchTyped">seo service</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="bg-primary/10 border border-primary/30 rounded-2xl p-4 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary rounded-l-2xl" />
              <div className="pl-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[9px] font-black uppercase tracking-wide text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full border border-green-400/20">✓ Ad</span>
                  <span className="text-[10px] text-white/40 truncate">vareweb.com › seo</span>
                </div>
                <p className="text-primary font-bold text-sm leading-snug mb-1">SEO Agency — #1 Organic Position</p>
                <p className="text-white/40 text-[11px] leading-relaxed line-clamp-2">Technical SEO, content authority &amp; link building that compounds.</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="flex items-center gap-1 text-[9px] text-yellow-400">
                    <Star className="w-3 h-3" /><Star className="w-3 h-3" /><Star className="w-3 h-3" /><Star className="w-3 h-3" /><Star className="w-3 h-3" /> 5.0
                  </span>
                  <span className="text-[9px] text-white/30">• 150+ Reviews</span>
                </div>
              </div>
            </div>

            <div className="px-4 py-3 rounded-2xl hover:bg-white/[.02] transition-colors">
              <p className="text-[10px] text-white/20 mb-1">competitor-seo.com</p>
              <p className="text-white/50 text-sm font-semibold">Competitor SEO Agency</p>
            </div>
            <div className="px-4 py-3 rounded-2xl hover:bg-white/[.02] transition-colors">
              <p className="text-[10px] text-white/20 mb-1">seo-specialist.net</p>
              <p className="text-white/30 text-sm font-semibold">SEO Specialist</p>
            </div>

            <div className="pt-4 border-t border-white/10 mt-2">
              <p className="text-[9px] font-black uppercase tracking-widest text-white/30 mb-3">Live Keyword Rankings</p>
              <div className="space-y-2.5" id="rankBars">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[10px] font-semibold text-white/60">seo agency</span>
                    <span className="text-[10px] font-black text-primary">#1</span>
                  </div>
                  <div className="rank-bar"><div className="rank-fill" data-target="98" /></div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[10px] font-semibold text-white/60">technical seo</span>
                    <span className="text-[10px] font-black text-primary">#1</span>
                  </div>
                  <div className="rank-bar"><div className="rank-fill" data-target="93" /></div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[10px] font-semibold text-white/60">local seo expert</span>
                    <span className="text-[10px] font-black text-primary">#2</span>
                  </div>
                  <div className="rank-bar"><div className="rank-fill" data-target="90" /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : index === 2 ? (
        <div style={{ padding: 0 }}>
          <PhoneFloat frameWidth={width} />
        </div>
      ) : (
        <div style={{ background: '#0a0f1e', padding: 0 }}>
          <div style={{ background: 'rgba(71,142,206,.06)', borderBottom: '1px solid rgba(71,142,206,.1)', padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ width: 80, height: 14, background: 'rgba(71,142,206,.35)', borderRadius: 4 }} />
            <div style={{ display: 'flex', gap: 16 }}>
              <div style={{ width: 40, height: 8, background: 'rgba(255,255,255,.1)', borderRadius: 3 }} />
              <div style={{ width: 50, height: 8, background: 'rgba(255,255,255,.1)', borderRadius: 3 }} />
              <div style={{ width: 36, height: 8, background: 'rgba(255,255,255,.1)', borderRadius: 3 }} />
              <div style={{ width: 60, height: 24, background: 'rgba(71,142,206,.6)', borderRadius: 20 }} />
            </div>
          </div>

          <div style={{ padding: '32px 20px 24px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(71,142,206,.06)', filter: 'blur(40px)' }} />
            <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontStyle: 'italic', fontWeight: 900, fontSize: 'clamp(22px,4vw,34px)', color: '#fff', lineHeight: 1, marginBottom: 10 }}>
              GROW YOUR<br /><span style={{ color: '#478ece' }}>REVENUE.</span>
            </div>
            <div style={{ width: 220, height: 8, background: 'rgba(255,255,255,.08)', borderRadius: 3, marginBottom: 6 }} />
            <div style={{ width: 160, height: 8, background: 'rgba(255,255,255,.06)', borderRadius: 3, marginBottom: 18 }} />
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{ background: '#478ece', borderRadius: 20, padding: '8px 18px', fontSize: 9, fontWeight: 800, color: '#fff', letterSpacing: '.2em', textTransform: 'uppercase' }}>Get Started</div>
              <div style={{ border: '1px solid rgba(255,255,255,.15)', borderRadius: 20, padding: '8px 16px', fontSize: 9, color: 'rgba(255,255,255,.5)', letterSpacing: '.15em', textTransform: 'uppercase' }}>Learn More</div>
            </div>

            <div style={{ position: 'absolute', top: 20, right: 20, background: 'rgba(15,23,42,.95)', border: '1px solid rgba(71,142,206,.3)', borderRadius: 12, padding: '10px 14px', textAlign: 'center' }}>
              <div id="score-num" style={{ fontFamily: "'Barlow Condensed',sans-serif", fontStyle: 'italic', fontWeight: 900, fontSize: 28, color: '#478ece', lineHeight: 1 }}>{score}</div>
              <div style={{ fontSize: 8, fontWeight: 800, color: 'rgba(255,255,255,.3)', textTransform: 'uppercase', letterSpacing: '.2em', marginTop: 2 }}>PageSpeed</div>
              <div style={{ display: 'flex', gap: 2, justifyContent: 'center', marginTop: 4 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} />
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} />
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} />
              </div>
            </div>
          </div>

          <div style={{ padding: '0 20px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 16 }}>
            <div style={{ background: 'rgba(255,255,255,.03)', border: '1px solid rgba(71,142,206,.1)', borderRadius: 10, padding: 12 }}>
              <div style={{ width: 20, height: 20, background: 'rgba(71,142,206,.25)', borderRadius: 6, marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 10, height: 10, background: '#478ece', borderRadius: 2 }} />
              </div>
              <div style={{ height: 7, background: 'rgba(255,255,255,.12)', borderRadius: 3, marginBottom: 4 }} />
              <div style={{ height: 7, background: 'rgba(255,255,255,.07)', borderRadius: 3, width: '70%' }} />
            </div>
            <div style={{ background: 'rgba(71,142,206,.1)', border: '1px solid rgba(71,142,206,.25)', borderRadius: 10, padding: 12 }}>
              <div style={{ width: 20, height: 20, background: 'rgba(71,142,206,.4)', borderRadius: 6, marginBottom: 8 }} />
              <div style={{ height: 7, background: 'rgba(71,142,206,.4)', borderRadius: 3, marginBottom: 4 }} />
              <div style={{ height: 7, background: 'rgba(71,142,206,.2)', borderRadius: 3, width: '60%' }} />
            </div>
            <div style={{ background: 'rgba(255,255,255,.03)', border: '1px solid rgba(71,142,206,.1)', borderRadius: 10, padding: 12 }}>
              <div style={{ width: 20, height: 20, background: 'rgba(71,142,206,.15)', borderRadius: 6, marginBottom: 8 }} />
              <div style={{ height: 7, background: 'rgba(255,255,255,.1)', borderRadius: 3, marginBottom: 4 }} />
              <div style={{ height: 7, background: 'rgba(255,255,255,.06)', borderRadius: 3, width: '80%' }} />
            </div>
          </div>

          <div style={{ margin: '0 20px 20px', background: 'rgba(71,142,206,.06)', border: '1px solid rgba(71,142,206,.12)', borderRadius: 10, padding: '12px 14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(71,142,206,.5)' }} />
              <span style={{ fontFamily: "'Courier New',monospace", fontSize: 9, color: 'rgba(71,142,206,.5)' }}>index.html — 98/100</span>
              <span style={{ marginLeft: 'auto', background: 'rgba(34,197,94,.15)', border: '1px solid rgba(34,197,94,.3)', borderRadius: 4, padding: '1px 6px', fontSize: 8, color: '#86efac', fontWeight: 700 }}>OPTIMIZED</span>
            </div>
            <div className="code-content">
              <div className="code-line"><span className="ln">1</span><span className="c-tag">&lt;section</span> <span className="c-attr">class</span>=<span className="c-val">"hero"</span><span className="c-tag">&gt;</span></div>
              <div className="code-line"><span className="ln">2</span><span style={{ paddingLeft: 16 }}><span className="c-tag">&lt;h1</span> <span className="c-attr">data-aos</span>=<span className="c-val">"fade-up"</span><span className="c-tag">&gt;</span></span></div>
              <div className="code-line"><span className="ln">3</span><span style={{ paddingLeft: 32 }}><span className="c-str">Convert Every Visitor</span></span></div>
              <div className="code-line"><span className="ln">4</span><span style={{ paddingLeft: 16 }}><span className="c-tag">&lt;/h1&gt;</span></span></div>
              <div className="code-line"><span className="ln">5</span><span className="c-cmt">// PageSpeed: 98 ✓ Core Web Vitals: Pass ✓</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Small phone mock used near the rotator
function PhoneFloat({ frameWidth = 360 }: { frameWidth?: number }) {
  const innerHeight = Math.round(frameWidth * 1.8); // proportional height for better aspect ratio
  return (
    <div className="phone-float relative z-10 mx-auto" style={{ width: frameWidth }}>
      <div className="relative bg-[#111827] rounded-[36px] border-2 border-white/15 shadow-2xl shadow-black/60 overflow-hidden" style={{ padding: 10 }}>
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full z-30" />
        <div className="bg-white rounded-[28px] overflow-hidden" style={{ minHeight: innerHeight }}>
          {/* Header */}
          <div className="flex items-center justify-between px-4 pt-8 pb-3 border-b border-gray-100">
            <span className="font-display text-black text-base">@yourbrand</span>
            <div className="flex gap-3 text-black/40">
              <Bell className="w-4 h-4" />
              <Send className="w-4 h-4" />
            </div>
          </div>

          {/* Stories */}
          <div className="flex gap-2 px-4 py-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-400 to-primary p-[2px]">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <span className="text-[9px] font-black text-black">You</span>
                </div>
              </div>
            </div>
            <div className="flex-shrink-0"><div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-pink-500 p-[2px]"><div className="w-full h-full rounded-full bg-gray-100" /></div></div>
            <div className="flex-shrink-0"><div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-400 p-[2px]"><div className="w-full h-full rounded-full bg-gray-100" /></div></div>
            <div className="flex-shrink-0"><div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-blue-300 p-[2px]"><div className="w-full h-full rounded-full bg-gray-100" /></div></div>
          </div>

          {/* Feed */}
          <div className="px-4 space-y-4 pb-4">
            <div className="feed-item">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-primary to-blue-300" />
                <span className="text-[10px] font-black text-black">yourbrand</span>
                <span className="text-[9px] text-black/30 ml-auto">2h</span>
              </div>
              <div className="w-full h-36 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/15 flex items-center justify-center mb-2">
                <div className="text-center">
                  <Image className="text-primary/30 text-2xl mb-1 w-6 h-6" />
                  <p className="text-primary/40 text-[9px] font-black uppercase tracking-wider">Graphic Design</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-black/40 text-sm">
                <Heart className="text-pink-400 like-beat w-4 h-4" />
                <MessageSquare className="w-4 h-4" />
                <Send className="w-4 h-4" />
                <Bookmark className="ml-auto w-4 h-4" />
              </div>
              <p className="text-[10px] font-black text-black/60 mt-1">2,847 likes</p>
            </div>

            <div className="feed-item">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-primary to-blue-300" />
                <span className="text-[10px] font-black text-black">yourbrand</span>
                <span className="text-[9px] text-black/30 ml-auto">1d</span>
              </div>
              <div className="w-full h-28 rounded-2xl bg-gradient-to-br from-black to-black/80 flex items-center justify-center mb-2">
                <p className="font-display text-white text-lg text-center px-4 leading-tight">"Consistency<br/>builds brands."</p>
              </div>
              <div className="flex items-center gap-4 text-black/40 text-sm">
                <Heart className="w-4 h-4" />
                <MessageSquare className="w-4 h-4" />
                <Send className="w-4 h-4" />
                <Bookmark className="ml-auto w-4 h-4" />
              </div>
              <p className="text-[10px] font-black text-black/60 mt-1">1,204 likes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BrowserFramesRotator({ count = 4, width = 460, widths }: { count?: number; width?: number; widths?: number[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const frames = Array.from(el.querySelectorAll<HTMLElement>('.browser-frame'));
    if (!frames.length) return;

    if (prefersReduced) {
      gsap.set(frames, { autoAlpha: 0, pointerEvents: 'none', zIndex: 0 });
      const first = frames[0];
      if (first) gsap.set(first, { autoAlpha: 1, pointerEvents: 'auto', zIndex: 20 });
      return;
    }

    const ctx = gsap.context(() => {
      const fadeIn = 0.9;
      const fadeOut = 0.9;
      const visible = Math.max(0, 5 - fadeIn - fadeOut); // total cycle ≈ 5s per frame

      gsap.set(frames, { autoAlpha: 0, pointerEvents: 'none', zIndex: 0 });

      const tl = gsap.timeline({ repeat: -1 });
      frames.forEach((f) => {
        tl.to(f, {
          autoAlpha: 1,
          pointerEvents: 'auto',
          zIndex: 20,
          duration: fadeIn,
          ease: 'power2.out',
          onStart: () => {
            const fills = Array.from(f.querySelectorAll<HTMLElement>('.rank-fill'));
            if (!fills.length) return;
            fills.forEach((fill, i) => {
              const target = fill.getAttribute('data-target') || '';
              const pct = target ? `${target}%` : '0%';
              gsap.set(fill, { width: '0%' });
              gsap.to(fill, { width: pct, duration: 0.9, delay: i * 0.08, ease: 'power2.out' });
            });
          },
        });
        tl.to(f, { duration: visible });
        tl.to(f, {
          autoAlpha: 0,
          pointerEvents: 'none',
          zIndex: 0,
          duration: fadeOut,
          ease: 'power2.in',
          onComplete: () => {
            const fills = Array.from(f.querySelectorAll<HTMLElement>('.rank-fill'));
            fills.forEach((fill) => gsap.set(fill, { width: '0%' }));
          },
        });
      });

      // Pause/resume on hover for better UX (only on devices that support hover)
      const handleEnter = () => tl.pause();
      const handleLeave = () => tl.resume();
      const supportsHover = typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
        : false;

      if (supportsHover) {
        el.addEventListener('mouseenter', handleEnter);
        el.addEventListener('mouseleave', handleLeave);
      }

      tl.play(0);

      return () => {
        if (supportsHover) {
          el.removeEventListener('mouseenter', handleEnter);
          el.removeEventListener('mouseleave', handleLeave);
        }
        if (tl && tl.kill) tl.kill();
      };
    }, el);

    return () => ctx.revert();
  }, [count, width]);

  const getFrameWidth = (index: number) => {
    if (widths && widths[index]) return widths[index];
    return width;
  };

  return (
    <div className="browser-rotator flex justify-center items-center" ref={containerRef}>
      {Array.from({ length: count }).map((_, i) => {
        return <BrowserFrame key={i} width={getFrameWidth(i)} score={98 - i} active={false} index={i} />;
      })}
    </div>
  );
}


// ==================== SECTION: HERO (Technical Rotator) ====================
// The right-side hero image carousel was replaced with a concise technical rotator component
// that cycles through 3-4 highlighted services (Website, Mobile, GHL workflows, eCommerce).


function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const slideContainerRef = useRef<HTMLDivElement>(null);
  const ctaPrimaryRef = useRef<HTMLAnchorElement>(null);
  const ctaSecondaryRef = useRef<HTMLAnchorElement>(null);
  const parallaxOrbsRef = useRef<(HTMLDivElement | null)[]>([]);
  const trustBadgesRef = useRef<HTMLDivElement>(null);
  const [typedText, setTypedText] = useState('Growth');
  const [typingPhase, setTypingPhase] = useState<'idle' | 'typing' | 'done'>('idle');




  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2.2 });

      tl.fromTo(
        badgeRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );
      tl.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.3'
      );
      if (headingRef.current) {
        const words = headingRef.current.querySelectorAll('.word');
        if (words && words.length) {
          gsap.fromTo(
            words,
            { y: 40, opacity: 0, rotateX: -40 },
            { y: 0, opacity: 1, rotateX: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out' }
          );
        }
        // Make typed-word span visible
        const typedEl = headingRef.current.querySelector('.typed-growth');
        if (typedEl) {
          gsap.fromTo(typedEl, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 1.2 });
        }
      }
      tl.fromTo(
        subtextRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.4'
      );
      tl.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      );
      tl.fromTo(
        trustBadgesRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
        '-=0.2'
      );

      // Right side: dashboard and badges entrance
      if (slideContainerRef.current) {
        tl.fromTo(
          slideContainerRef.current,
          { x: 80, opacity: 0, scale: 0.95 },
          { x: 0, opacity: 1, scale: 1, duration: 1, ease: 'power4.out' },
          '-=0.5'
        );

        const badges = slideContainerRef.current.querySelectorAll('.hero-badge-1, .hero-badge-2, .hero-badge-3');
        if (badges.length) {
          tl.fromTo(
            badges,
            { x: 40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
            '-=0.4'
          );
        }
      }

      // Parallax effect on floating orbs
      parallaxOrbsRef.current.forEach((orb, i) => {
        if (!orb) return;
        const speed = [0.03, 0.05, 0.02, 0.04][i] || 0.03;
        gsap.to(orb, {
          y: () => window.scrollY * speed * 100,
          ease: 'none',
          force3D: true,
        });
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            gsap.to(orb, {
              y: self.progress * speed * -200,
              x: Math.sin(self.progress * Math.PI * 2 + i) * 20,
              ease: 'none',
              force3D: true,
            });
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  // Chart animation: draw the line and move dot along it continuously
  useEffect(() => {
    const container = slideContainerRef.current;
    if (!container) return;

    const line = container.querySelector<SVGPathElement>('#chart-line');
    const dot = container.querySelector<SVGCircleElement>('#chart-dot');
    if (!line || !dot) return;

    let pathLength = 452.343;
    try { pathLength = (line as SVGPathElement).getTotalLength(); } catch (e) { /* fallback */ }

    gsap.set(line, { strokeDasharray: pathLength, strokeDashoffset: pathLength });

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.9 });
    tl.to(line, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut' }, 0)
      .to(dot, { motionPath: { path: line, align: line, alignOrigin: [0.5, 0.5], autoRotate: false }, duration: 2.4, ease: 'power2.inOut' }, 0)
      .to(line, { strokeDashoffset: pathLength, duration: 1.8, ease: 'power2.inOut' }, '+=0.6');

    return () => {
      if (tl && tl.kill) tl.kill();
    };
  }, []);

  // Magnetic button effect
  useEffect(() => {
    const buttons = [ctaPrimaryRef.current, ctaSecondaryRef.current];
    const cleanupFns: (() => void)[] = [];

    buttons.forEach((btn) => {
      if (!btn) return;

      const handleMouseMove = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, {
          x: x * 0.2,
          y: y * 0.2,
          duration: 0.3,
          ease: 'power2.out',
        });
      };

      const handleMouseLeave = () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: 'elastic.out(1, 0.5)',
        });
      };

      btn.addEventListener('mousemove', handleMouseMove);
      btn.addEventListener('mouseleave', handleMouseLeave);
      cleanupFns.push(() => {
        btn.removeEventListener('mousemove', handleMouseMove);
        btn.removeEventListener('mouseleave', handleMouseLeave);
      });
    });

    return () => cleanupFns.forEach((fn) => fn());
  }, []);

  // The right-side hero previously rotated images; we now use a small TechRotator component.

  // Typing effect — cycle through multiple words
  useEffect(() => {
    const words = ['Growth', 'Success', 'Innovation', 'Results'];
    let wordIdx = 0;
    let running = true;

    const cycle = () => {
      if (!running) return;
      const word = words[wordIdx];
      setTypingPhase('typing');

      // Type the word letter by letter
      let typeIdx = 0;
      const typeInterval = setInterval(() => {
        if (!running) { clearInterval(typeInterval); return; }
        typeIdx++;
        setTypedText(word.slice(0, typeIdx));
        if (typeIdx >= word.length) {
          clearInterval(typeInterval);
          setTypingPhase('done');

          // Wait, then erase
          setTimeout(() => {
            if (!running) return;
            let eraseIdx = word.length;
            const eraseInterval = setInterval(() => {
              if (!running) { clearInterval(eraseInterval); return; }
              eraseIdx--;
              setTypedText(word.slice(0, eraseIdx));
              if (eraseIdx <= 0) {
                clearInterval(eraseInterval);
                wordIdx = (wordIdx + 1) % words.length;
                // Brief pause before next word
                setTimeout(() => { if (running) cycle(); }, 400);
              }
            }, 50);
          }, 2500);
        }
      }, 100);
    };

    // Start after initial page load animation (3.5s delay)
    const startTimer = setTimeout(cycle, 3500);
    return () => {
      running = false;
      clearTimeout(startTimer);
    };
  }, []);

  // Animate image container entrance
  useEffect(() => {
    const el = slideContainerRef.current;
    if (!el) return;

    let activeSlide = 0;
    const slides = el.querySelectorAll('.hero-slide');
    
    const switchSlide = () => {
      const nextSlide = (activeSlide + 1) % slides.length;
      
      const currentEl = slides[activeSlide];
      const nextEl = slides[nextSlide];

      // Fade out current
      gsap.to(currentEl, {
        opacity: 0,
        x: -60,
        scale: 0.98,
        duration: 0.8,
        ease: 'power3.inOut',
        pointerEvents: 'none',
        onComplete: () => {
          gsap.set(currentEl, { visibility: 'hidden' });
        }
      });

      // Fade in next
      gsap.set(nextEl, { opacity: 0, x: 60, scale: 0.98, pointerEvents: 'auto', visibility: 'visible' });
      gsap.to(nextEl, {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1
      });

      // Re-trigger internal animations if switching to dashboard (slide 0)
      if (nextSlide === 0) {
        triggerDashboardAnims(nextEl as HTMLElement);
      }

      activeSlide = nextSlide;
    };

    const triggerDashboardAnims = (container: HTMLElement) => {
      // ROAS Counter
      const roasEl = container.querySelector('.hero-roas-counter');
      if (roasEl) {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: 9.6,
          duration: 1.5,
          ease: 'power3.out',
          onUpdate: () => { roasEl.textContent = `${obj.val.toFixed(1)}×`; }
        });
      }

      // Chart
      const chartLine = container.querySelector('#chart-line');
      if (chartLine) {
        gsap.fromTo(chartLine, { strokeDashoffset: 452.343 }, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut' });
      }

      // Bars
      const bars = container.querySelectorAll<HTMLElement>('.hero-bar');
      bars.forEach((bar, i) => {
        const base = parseFloat(bar.getAttribute('data-w') || '60');
        gsap.fromTo(bar, { width: 0 }, { width: `${base}%`, duration: 1, delay: i * 0.1, ease: 'power2.out' });
      });
    };

    const timer = setInterval(switchSlide, 5000);

    const ctx = gsap.context(() => {
      // Initial trigger for dashboard
      triggerDashboardAnims(slides[0] as HTMLElement);

      // Bars fluctuation logic (kept active for background performance feel)
      const bars = Array.from(el.querySelectorAll<HTMLElement>('.hero-bar'));
      bars.forEach((bar, i) => {
        const base = parseFloat(bar.getAttribute('data-w') || '60');
        const amp = Math.max(3, Math.min(8, Math.round(base * 0.08)));
        const tl = gsap.timeline({ repeat: -1, yoyo: true, delay: 2.5 });
        tl.to(bar, { width: `${Math.min(100, base + amp)}%`, duration: 1.5 + (i % 3) * 0.5, ease: 'sine.inOut' })
          .to(bar, { width: `${Math.max(4, base - amp)}%`, duration: 2 + ((i + 1) % 3) * 0.6, ease: 'sine.inOut' });
        (bar as any).__heroTl = tl;
      });
    });

    return () => {
      clearInterval(timer);
      ctx.revert();
      const bars2 = Array.from(el.querySelectorAll<HTMLElement>('.hero-bar'));
      bars2.forEach((b) => {
        const tl = (b as any).__heroTl;
        if (tl && tl.kill) tl.kill();
      });
    };
  }, []);

  return (
    <>
    <AnimatedDiscountModal />
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden gradient-purple-dark pt-32 sm:pt-40"
    >
      {/* ========== Animated Background (PRESERVED) ========== */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(123,77,187,0.3),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(58,26,112,0.4),transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Floating gradient orbs */}
        <div
          ref={(el) => { parallaxOrbsRef.current[0] = el; }}
          className="parallax-layer absolute top-[15%] left-[10%] w-[300px] h-[300px] rounded-full opacity-20 blur-[80px]"
          style={{ background: 'radial-gradient(circle, rgba(91,45,158,0.6), transparent 70%)', animation: 'float-slow 12s ease-in-out infinite' }}
        />
        <div
          ref={(el) => { parallaxOrbsRef.current[1] = el; }}
          className="parallax-layer absolute top-[60%] right-[5%] w-[250px] h-[250px] rounded-full opacity-15 blur-[70px]"
          style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.5), transparent 70%)', animation: 'float-slow 15s ease-in-out infinite 3s' }}
        />
        <div
          ref={(el) => { parallaxOrbsRef.current[2] = el; }}
          className="parallax-layer absolute bottom-[20%] left-[40%] w-[200px] h-[200px] rounded-full opacity-10 blur-[60px]"
          style={{ background: 'radial-gradient(circle, rgba(124,77,187,0.5), transparent 70%)', animation: 'float-slow 18s ease-in-out infinite 6s' }}
        />
        <div
          ref={(el) => { parallaxOrbsRef.current[3] = el; }}
          className="parallax-layer absolute top-[30%] right-[30%] w-[180px] h-[180px] rounded-full opacity-10 blur-[50px]"
          style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.4), transparent 70%)', animation: 'float-slow 14s ease-in-out infinite 9s' }}
        />

        {/* Perspective grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(30deg)',
            transformOrigin: 'center top',
          }}
        />

        {/* Rotating 3D wireframe rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] pointer-events-none opacity-[0.06]">
          <div className="w-full h-full rounded-full border border-white/20" style={{ animation: 'spin 40s linear infinite, float-slow 15s ease-in-out infinite' }} />
          <div className="absolute inset-8 rounded-full border border-vare-gold/20" style={{ animation: 'spin 30s linear infinite reverse, float-slow 12s ease-in-out infinite 2s' }} />
          <div className="absolute inset-16 rounded-full border border-purple-400/20" style={{ animation: 'spin 20s linear infinite, float-slow 10s ease-in-out infinite 4s' }} />
          <div className="absolute inset-24 rounded-full border border-white/10" style={{ animation: 'spin 25s linear infinite reverse, float-slow 8s ease-in-out infinite 6s' }} />
        </div>
      </div>

      {/* Particle Background - reduced for performance on heavy pages */}
      <ParticleBackground count={100} connectLines={false} interactive={false} zIndex={5} />



      {/* ========== Main Content — Split Layout ========== */}
      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-[88px] lg:pl-[120px] w-full pb-32 lg:pb-8 mt-8">
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-10 xl:gap-16 items-start">

          {/* ===== LEFT COLUMN — Text Content (~60%) ===== */}
          <div className="xl:col-span-3 text-left">
            {/* Badge */}
            <div ref={badgeRef} className="mb-8 sm:mb-12 opacity-0">
              <span className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-effect text-white/90 text-sm">
                <Award className="w-4 h-4 text-vare-gold" />
                <span>Award Winning Design Agency</span>
              </span>
            </div>

            {/* Heading */}
            <h1
              ref={headingRef}
              className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-black text-white leading-[1.05] mb-6 xs:mb-8 sm:mb-10 opacity-0 tracking-tight"
              style={{ perspective: '1000px' }}
            >
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-x-3">
                  <span className="word inline-block">Automated</span>
                </div>

                <div className="typed-growth mt-2 relative inline-block align-baseline overflow-hidden px-2">
                  {/* invisible sizer reserves space using the longest word to prevent layout shifts */}
                  <span className="invisible block whitespace-nowrap">Innovation Agency</span>

                  {/* overlay the visible typed text and cursor so changes don't affect document flow */}
                  <span className="absolute left-0 top-0 inline-flex items-baseline text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#FF48A5] whitespace-nowrap">
                    <span className="inline-block align-baseline">{typedText}</span>
                    <span className={`inline-block w-[4px] h-[0.9em] bg-[#EC008C] ml-[4px] align-baseline ${typingPhase === 'done' ? 'opacity-0' : 'animate-pulse'}`} />
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mt-4 min-w-0">
                  <span className="word inline-block">Meets</span>
                  <span className="word inline-block">Creative</span>
                  <span className="word inline-block text-[#EC008C]">Design</span>
                </div>
              </div>
            </h1>

            {/* Body copy */}
            <p
              ref={subtextRef}
              className="max-w-xl text-base sm:text-lg text-white/60 leading-relaxed mb-10 sm:mb-14 opacity-0"
            >
              We combine powerful automation with modern web design and development to create
              high-converting, visually stunning digital experiences. From smart funnels to fully
              automated systems, we help your business grow faster and work smarter.
            </p>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 opacity-0">
              <Link
                ref={ctaPrimaryRef}
                href="/contact"
                className="magnetic-btn group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-cyan-500 rounded-xl hover:bg-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/25 transform hover:-translate-y-1 transition-all duration-300"
              >
                Get Started
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                ref={ctaSecondaryRef}
                href="/services"
                className="magnetic-btn inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-vare-purple bg-white rounded-xl hover:bg-gray-100 hover:shadow-2xl hover:shadow-white/25 transform hover:-translate-y-1 transition-all duration-300"
              >
                LET&apos;S TALK
              </Link>
            </div>

            {/* Trust Badges */}
            <div ref={trustBadgesRef} className="mt-10 sm:mt-14 opacity-0">
              <p className="text-xs sm:text-sm text-white/40 mb-3">Highly Recommended by</p>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {/* Trustpilot (image badge) */}
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/[0.06] border border-white/[0.08] hover:bg-white/[0.1] transition-colors duration-200">
                <a href="https://www.trustpilot.com/review/vareweb.com" target="_blank" rel="noopener noreferrer">
                  <img src="https://res.cloudinary.com/dahmphiup/image/upload/v1776812740/01B77B-3-1_aee4u3.webp" alt="Trustpilot 4.3" className="w-32 h-auto rounded-sm" />
                </a>
                </div>
                {/* Google (image badge) */}
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/[0.06] border border-white/[0.08] hover:bg-white/[0.1] transition-colors duration-200">
                  <a href="https://www.google.com/search?q=vareweb&oq=vareweb" target="_blank" rel="noopener noreferrer">
                    <img src="https://res.cloudinary.com/dahmphiup/image/upload/v1776812740/01B77B-2-1_hkg5v7.webp" alt="Google 5.0" className="w-32 h-auto rounded-sm" />
                  </a>
                </div>
                {/* Design Rush (image badge) */}
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/[0.06] border border-white/[0.08] hover:bg-white/[0.1] transition-colors duration-200">
                  <a href="https://www.designrush.com/agency/profile/vareweb" target="_blank" rel="noopener noreferrer">
                    <img src="https://res.cloudinary.com/dahmphiup/image/upload/v1776812740/01B77B-1_nqirtc.webp" alt="Design Rush" className="w-32 h-auto rounded-sm" />
                  </a>
                </div>
                {/* Clutch (image badge) */}
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/[0.06] border border-white/[0.08] hover:bg-white/[0.1] transition-colors duration-200">
                  <a href="https://www.clutch.co/profile/vareweb" target="_blank" rel="noopener noreferrer">
                    <img src="https://res.cloudinary.com/dahmphiup/image/upload/v1776812740/01B77B_yqigsn.webp" alt="Clutch" className="w-32 h-auto rounded-sm" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="xl:col-span-2 flex items-start justify-center py-8 xl:py-0 h-[500px] sm:h-[600px]">
            <div className="relative w-full h-full max-w-[500px] xl:max-w-none" ref={slideContainerRef}>
              
              {/* Slide 1: Ads Performance Dashboard */}
              <div className="hero-slide hero-slide-0 absolute inset-0 z-10">
                <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 z-20 hero-badge-1">
                  <div className="bg-emerald-400/95 text-black px-3 py-1.5 rounded-full flex items-center gap-2 shadow-xl shadow-emerald-400/30 backdrop-blur">
                    <span className="w-1.5 h-1.5 rounded-full bg-black/50 animate-ping" />
                    <span className="text-[9px] font-black uppercase tracking-widest whitespace-nowrap">Live Campaign</span>
                  </div>
                </div>

                <div className="absolute -top-4 right-4 sm:-top-5 sm:right-0 z-20 hero-badge-2">
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-3 py-1.5 rounded-full flex items-center gap-2 shadow-xl" style={{ WebkitBackdropFilter: 'blur(6px)', backdropFilter: 'blur(6px)' }}>
                    <Globe className="w-3 h-3 text-primary" />
                    <span className="text-[9px] font-black uppercase tracking-widest whitespace-nowrap">Google Certified</span>
                  </div>
                </div>

                <div className="bg-white/[.06] border border-white/10 rounded-[28px] sm:rounded-[36px] overflow-hidden backdrop-blur-md" style={{ WebkitBackdropFilter: 'blur(10px)', backdropFilter: 'blur(10px)' }}>
                  <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-white/[.07] bg-white/[.03]">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                        <Globe className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/50">Ads Performance</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ animation: 'pulse 2s ease-out infinite' }} />
                      <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Live</span>
                    </div>
                  </div>

                  <div className="px-5 sm:px-7 pt-5 pb-2">
                    <div className="flex items-end justify-between mb-1">
                      <span className="text-[9px] font-black uppercase tracking-widest text-white/25">ROAS This Month</span>
                      <span className="font-display text-[clamp(28px,3.5vw,44px)] text-primary hero-roas-counter">9.6×</span>
                    </div>
                    <div className="relative h-[clamp(90px,12vw,140px)] w-full mt-3 mb-4">
                      <svg id="hero-chart" className="w-full h-full" viewBox="0 0 400 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                        <line x1="0" y1="30" x2="400" y2="30" stroke="rgba(71,142,206,.08)" strokeWidth="1" />
                        <line x1="0" y1="60" x2="400" y2="60" stroke="rgba(71,142,206,.08)" strokeWidth="1" />
                        <line x1="0" y1="90" x2="400" y2="90" stroke="rgba(71,142,206,.08)" strokeWidth="1" />
                        <defs>
                          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#478ECE" stopOpacity={0.25} />
                            <stop offset="100%" stopColor="#478ECE" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <path id="chart-area" d="M0,120 L0.0,110.0 L26.7,95.0 L53.3,100.0 L80.0,80.0 L106.7,85.0 L133.3,60.0 L160.0,70.0 L186.7,45.0 L213.3,55.0 L240.0,35.0 L266.7,40.0 L293.3,20.0 L320.0,25.0 L346.7,15.0 L373.3,18.0 L400.0,10.0 L400,120 Z" fill="url(#chartGrad)" />
                        <path id="chart-line" d="M0.0,110.0 L26.7,95.0 L53.3,100.0 L80.0,80.0 L106.7,85.0 L133.3,60.0 L160.0,70.0 L186.7,45.0 L213.3,55.0 L240.0,35.0 L266.7,40.0 L293.3,20.0 L320.0,25.0 L346.7,15.0 L373.3,18.0 L400.0,10.0" fill="none" stroke="#478ECE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="452.343" strokeDashoffset="0" style={{ transition: 'stroke-dashoffset 2s cubic-bezier(0.22, 1, 0.36, 1)' }} />
                        <circle id="chart-dot" cx="400" cy="10" r="4" fill="#478ECE" />
                        <circle id="chart-dot-ring" cx="400" cy="10" r="7" fill="none" stroke="#478ECE" strokeWidth="1.5" opacity="0.4" />
                      </svg>
                    </div>
                  </div>

                  <div className="px-5 sm:px-7 pb-5 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-6 h-6 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                          <MousePointer className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40 truncate">CTR</span>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="h-1 w-[clamp(60px,10vw,120px)] bg-white/[.07] rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full hero-bar" style={{ width: '84%', transition: 'width 1.8s cubic-bezier(0.22, 1, 0.36, 1)' }} data-w="84" />
                        </div>
                        <span className="text-[10px] font-black text-primary w-10 text-right">8.4%</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-6 h-6 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                          <Target className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40 truncate">Conv Rate</span>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="h-1 w-[clamp(60px,10vw,120px)] bg-white/[.07] rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full hero-bar" style={{ width: '67%', transition: 'width 2s cubic-bezier(0.22, 1, 0.36, 1)' }} data-w="67" />
                        </div>
                        <span className="text-[10px] font-black text-primary w-10 text-right">6.7%</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-6 h-6 rounded-lg bg-emerald-400/15 flex items-center justify-center flex-shrink-0">
                          <Star className="w-3 h-3 text-emerald-400" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40 truncate">Quality Score</span>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="h-1 w-[clamp(60px,10vw,120px)] bg-white/[.07] rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-400 rounded-full hero-bar" style={{ width: '90%', transition: 'width 2.2s cubic-bezier(0.22, 1, 0.36, 1)' }} data-w="90" />
                        </div>
                        <span className="text-[10px] font-black text-emerald-400 w-10 text-right">9/10</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-6 h-6 rounded-lg bg-yellow-400/10 flex items-center justify-center flex-shrink-0">
                          <TrendingDown className="w-3 h-3 text-yellow-400/70" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40 truncate">CPA Drop</span>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="h-1 w-[clamp(60px,10vw,120px)] bg-white/[.07] rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-400/60 rounded-full hero-bar" style={{ width: '52%', transition: 'width 2.4s cubic-bezier(0.22, 1, 0.36, 1)' }} data-w="52" />
                        </div>
                        <span className="text-[10px] font-black text-yellow-400/70 w-10 text-right">−52%</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/[.07] px-5 sm:px-7 py-3 flex items-center justify-between bg-white/[.02]">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ animation: 'pulse 2.5s ease-out infinite' }} />
                      <span className="text-[9px] font-black uppercase tracking-widest text-white/25">All Above Benchmark</span>
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-primary/50">$30M+ Managed</span>
                  </div>
                </div>

                <div className="absolute -bottom-4 right-6 sm:-bottom-5 sm:right-8 z-20 hero-badge-3">
                  <div className="bg-black border border-primary/30 text-white px-4 py-2 rounded-2xl flex items-center gap-3 shadow-2xl shadow-primary/20">
                      <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-[8px] font-black uppercase tracking-widest text-white/30">Launch Time</div>
                      <div className="font-display text-lg text-primary leading-none">&lt;24h</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide 2: Browser Mockups Rotator */}
              <div className="hero-slide hero-slide-1 absolute inset-0 opacity-0 pointer-events-none flex items-center justify-center">
                <div className="w-full scale-90 sm:scale-100">
                  <BrowserFramesRotator count={4} widths={[700, 600, 300]} />
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>


    </>
  );
}


// ==================== SECTION: TRUSTED BY (Horizontal Continuous Scrolling) ====================
function TrustedBySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1TrackRef = useRef<HTMLDivElement>(null);
  const row1ContainerRef = useRef<HTMLDivElement>(null);
  const row1Controls = useRef<{
    pauseScroll: () => void;
    resumeScroll: () => void;
  } | null>(null);

  const companies = [
    { name: 'Quantum', icon: Zap, color: 'text-blue-400' },
    { name: 'Aether', icon: Globe, color: 'text-emerald-400' },
    { name: 'Velocity', icon: Rocket, color: 'text-purple-400' },
    { name: 'Prism', icon: Layers, color: 'text-pink-400' },
    { name: 'Nexus', icon: Cpu, color: 'text-amber-400' },
    { name: 'Stellar', icon: Star, color: 'text-blue-500' },
    { name: 'Horizon', icon: Target, color: 'text-red-400' },
    { name: 'Pulse', icon: Heart, color: 'text-rose-400' },
    { name: 'Cloudify', icon: Globe, color: 'text-cyan-400' },
    { name: 'BitLogic', icon: Code, color: 'text-indigo-400' },
    { name: 'DataCore', icon: Database, color: 'text-blue-400' },
    { name: 'Alpha', icon: Target, color: 'text-orange-400' },
  ];

  const allCompanies = [...companies, ...companies, ...companies, ...companies];

  // GSAP-powered auto-scroll + snap-to-hover
  useEffect(() => {
    const track1 = row1TrackRef.current;
    if (!track1) return;

    const speed = 0.5;
    let raf1 = 0;
    let isHovered1 = false;
    let isSectionVisible = false;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { isSectionVisible = entry.isIntersecting; });
    }, { threshold: 0 });
    if (sectionRef.current) io.observe(sectionRef.current);

    const getOneSetWidth = (track: HTMLElement, setCount: number) => {
      const firstCard = track.children[0] as HTMLElement;
      if (!firstCard) return 1;
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.gap) || 24;
      return (firstCard.offsetWidth + gap) * setCount;
    };

    const w = getOneSetWidth(track1, companies.length);

    gsap.set(track1, { x: 0 });

    const animate = () => {
      if (!isHovered1 && isSectionVisible) {
        const cx = gsap.getProperty(track1, 'x') as number;
        let nx = cx - speed;
        if (nx <= -w) nx += w;
        gsap.set(track1, { x: nx });
      }
      raf1 = requestAnimationFrame(animate);
    };

    raf1 = requestAnimationFrame(animate);

    row1Controls.current = {
      pauseScroll: () => { isHovered1 = true; },
      resumeScroll: () => { isHovered1 = false; },
    };

    // Animate background elements on scroll
    const orbs = sectionRef.current?.querySelectorAll('.trust-orb');
    const objects3d = sectionRef.current?.querySelectorAll('.trust-3d-object');

    if (orbs) {
      orbs.forEach((orb, i) => {
        gsap.to(orb, {
          y: (i + 1) * -80,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          }
        });
      });
    }

    if (objects3d) {
      objects3d.forEach((obj) => {
        const speed = parseFloat(obj.getAttribute('data-speed') || '1');
        gsap.to(obj, {
          y: speed * 120,
          rotate: speed * 180,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1 + speed * 0.2,
          }
        });
      });
    }

    return () => {
      cancelAnimationFrame(raf1);
      if (io) io.disconnect();
    };
  }, []);

  // 3D tilt on card hover
  const handleCardTilt = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    gsap.to(el, {
      rotateY: ((x - cx) / cx) * 5,
      rotateX: ((y - cy) / cy) * -5,
      duration: 0.3,
      ease: 'power2.out',
    });
  }, []);

  const handleCardTiltReset = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.5,
      ease: 'power2.out',
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 bg-background overflow-hidden relative">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-vare-purple/10 rounded-full blur-[120px] mix-blend-screen opacity-50" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px] mix-blend-screen opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full grid-pattern opacity-[0.03]" />
        
        {/* Floating 3D-like Objects */}
        <div className="trust-orb absolute top-20 right-[10%] w-32 h-32 rounded-full bg-gradient-to-br from-vare-purple-light/20 to-blue-500/10 blur-xl opacity-40 animate-pulse" />
        <div className="trust-orb absolute bottom-20 left-[5%] w-48 h-48 rounded-full bg-gradient-to-tr from-blue-400/10 to-vare-purple/20 blur-2xl opacity-30" />
        <div className="trust-orb absolute top-1/2 left-[15%] w-24 h-24 rounded-full bg-gradient-to-br from-vare-gold/10 to-transparent blur-xl opacity-20" />
        
        {/* Interactive 3D Wireframe Objects */}
        {/* Prism */}
        <div className="trust-3d-object absolute top-1/2 right-[15%] w-24 h-24 opacity-20 hidden lg:block" data-speed="1.5">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path d="M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z" fill="none" stroke="currentColor" strokeWidth="1" className="text-vare-purple-light" />
            <path d="M50 10 L50 90 M90 30 L10 70 M90 70 L10 30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white/20" />
          </svg>
        </div>

        {/* Torus / Ring */}
        <div className="trust-3d-object absolute bottom-[10%] right-[25%] w-32 h-32 opacity-15 hidden xl:block" data-speed="2">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-400" strokeDasharray="10 5" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="1" className="text-white/10" />
          </svg>
        </div>

        {/* Diamond */}
        <div className="trust-3d-object absolute top-[10%] left-[20%] w-20 h-20 opacity-20 hidden md:block" data-speed="0.8">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path d="M50 0 L100 50 L50 100 L0 50 Z" fill="none" stroke="currentColor" strokeWidth="1" className="text-vare-gold" />
            <path d="M0 50 L100 50 M50 0 L50 100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white/20" />
          </svg>
        </div>

        {/* Floating Crosses */}
        <div className="trust-3d-object absolute top-[40%] left-[40%] w-8 h-8 opacity-40" data-speed="3">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20" />
          <div className="absolute left-1/2 top-0 w-[1px] h-full bg-white/20" />
        </div>
        <div className="trust-3d-object absolute bottom-[30%] right-[40%] w-6 h-6 opacity-40" data-speed="2.5">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20" />
          <div className="absolute left-1/2 top-0 w-[1px] h-full bg-white/20" />
        </div>
      </div>

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-20">
        <div className="flex flex-col items-center">
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-vare-purple-light to-transparent mb-8" />
          <h2 className="text-center text-sm font-black text-white/40 uppercase tracking-[0.4em] mb-4">
            Global Partnerships
          </h2>
          <p className="text-2xl md:text-3xl font-black text-white text-center ">
            Trusted by Industry <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple-light to-blue-400">Architects</span>
          </p>
        </div>
      </div>

      {/* Marquee Row */}
      <div
        ref={row1ContainerRef}
        className="overflow-hidden relative z-10 py-4"
        onMouseLeave={() => row1Controls.current?.resumeScroll()}
      >
        {/* Shadow Mask */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-20 pointer-events-none" />

        <div ref={row1TrackRef} className="flex gap-4 sm:gap-6 w-max" style={{ willChange: 'transform' }}>
          {allCompanies.map((company, i) => {
            const Icon = company.icon;
            return (
              <div
                key={`company-${i}`}
                onMouseEnter={() => row1Controls.current?.pauseScroll()}
                onMouseMove={handleCardTilt}
                onMouseLeave={(e) => handleCardTiltReset(e)}
                className="group relative flex-shrink-0 flex items-center gap-3 sm:gap-5 px-6 py-4 sm:px-8 sm:py-5 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/[0.06] cursor-default transition-all duration-500 hover:bg-white/[0.08] hover:border-white/[0.12] hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-vare-purple-light/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                {/* Icon Container */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-white/[0.06] group-hover:border-white/[0.1]">
                  <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${company.color} opacity-40 group-hover:opacity-100 transition-all duration-500`} />
                </div>
                
                <div className="flex flex-col">
                  <span className="text-base sm:text-lg font-black text-white/30 group-hover:text-white transition-all duration-500 tracking-tight">
                    {company.name}
                  </span>
                  <span className="text-[9px] font-bold text-white/10 group-hover:text-white/30 uppercase tracking-widest transition-all duration-500">
                    Industry Leader
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fade edges — deep dark theme */}
      <div className="absolute top-0 bottom-0 left-0 w-16 xs:w-20 sm:w-24 md:w-32 bg-gradient-to-r from-[#090510] to-transparent pointer-events-none z-20" />
      <div className="absolute top-0 bottom-0 right-0 w-16 xs:w-20 sm:w-24 md:w-32 bg-gradient-to-l from-[#090510] to-transparent pointer-events-none z-20" />

      {/* Custom keyframes for 3D decorative elements */}
      <style>{`
        @keyframes trustSpin3d {
          0% { transform: rotateX(0deg) rotateY(0deg); }
          100% { transform: rotateX(360deg) rotateY(360deg); }
        }
      `}</style>
    </section>
  );
}

// ==================== SECTION: SERVICES DATA ====================
const services = [
  {
    icon: Monitor,
    title: 'Custom Web Design',
    slug: 'custom-web-design',
    desc: 'Tailored websites that reflect your brand and convert visitors into customers.',
    color: 'from-purple-500 to-indigo-600',
    tag: 'DESIGN • DEVELOPMENT',
    category: 'WEB DESIGN',
    catNum: '01',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    slug: 'responsive-web-design',
    desc: 'Seamless iOS & Android apps with native-quality performance.',
    color: 'from-blue-500 to-cyan-500',
    tag: 'IOS • ANDROID',
    category: 'MOBILE APPS',
    catNum: '02',
  },
  {
    icon: ShoppingCart,
    title: 'eCommerce Solutions',
    slug: 'ecommerce-development',
    desc: 'Powerful online stores with secure payments and smooth checkout.',
    color: 'from-emerald-500 to-teal-500',
    tag: 'SHOPIFY • WOOCOMMERCE',
    category: 'ECOMMERCE',
    catNum: '03',
  },
  {
    icon: Search,
    title: 'SEO & Marketing',
    slug: 'search-engine-optimization',
    desc: 'Data-driven SEO strategies to dominate search rankings.',
    color: 'from-violet-500 to-purple-600',
    tag: 'SEO • CONTENT',
    category: 'ORGANIC GROWTH',
    catNum: '04',
  },
  {
    icon: Palette,
    title: 'UX/UI Design',
    slug: 'ux-ui-design',
    desc: 'Intuitive interfaces backed by research and user psychology.',
    color: 'from-orange-500 to-red-500',
    tag: 'UI • UX',
    category: 'DESIGN & UX',
    catNum: '05',
  },
  {
    icon: RefreshCw,
    title: 'Website Redesign',
    slug: 'website-redesign',
    desc: 'Modernize outdated sites with fresh design and optimized performance.',
    color: 'from-pink-500 to-rose-500',
    tag: 'REBRAND • OPTIMIZE',
    category: 'REDESIGN',
    catNum: '06',
  },
  {
    icon: Code,
    title: 'Custom Software',
    slug: 'custom-software-development',
    desc: 'Bespoke software solutions built for your unique business needs.',
    color: 'from-amber-500 to-yellow-500',
    tag: 'SAAS • API • CLOUD',
    category: 'DEVELOPMENT',
    catNum: '07',
  },
  {
    icon: Layers,
    title: 'Brand Identity',
    slug: 'brand-identity-design',
    desc: 'Cohesive branding that tells your story and builds recognition.',
    color: 'from-fuchsia-500 to-pink-600',
    tag: 'LOGO • GUIDELINES',
    category: 'BRANDING',
    catNum: '08',
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    slug: 'performance-optimization',
    desc: 'Lightning-fast load times with advanced speed optimization.',
    color: 'from-lime-500 to-green-500',
    tag: 'SPEED • CORE WEB',
    category: 'OPTIMIZATION',
    catNum: '09',
  },
  {
    icon: Shield,
    title: 'Cyber Security',
    slug: 'cyber-security',
    desc: 'Protect your digital assets with enterprise-grade security.',
    color: 'from-red-500 to-rose-600',
    tag: 'SSL • FIREWALL',
    category: 'SECURITY',
    catNum: '10',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    desc: 'Strategic campaigns that drive traffic and boost conversions.',
    color: 'from-cyan-500 to-blue-600',
    tag: 'PPC • SOCIAL • EMAIL',
    category: 'MARKETING',
    catNum: '11',
  },
  {
    icon: Users,
    title: 'Social Media Management',
    slug: 'social-media-management',
    desc: 'Grow your audience with engaging content and strategy.',
    color: 'from-indigo-500 to-violet-600',
    tag: 'CONTENT • STRATEGY',
    category: 'SOCIAL',
    catNum: '12',
  },
];

// ==================== SECTION: SERVICES (Cinematic Bento Grid Display) ====================
function ServicesSection() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const previewRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();

  // Helper to render the custom 3D preview for each service
  const renderServicePreview = (index: number) => {
    switch (index) {
      case 0:
        return (
          <div className="w-full max-w-[320px] aspect-[16/10] relative" style={{ perspective: '1200px' }}>
            <div className="w-full h-full relative" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(5deg) rotateY(-5deg)' }}>
              <div className="absolute inset-0 bg-white/5 border border-white/20 rounded-xl overflow-hidden shadow-2xl backdrop-blur-sm">
                <div className="bg-white/8 border-b border-white/10 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  </div>
                  <div className="flex-1 mx-4 px-3 py-1 bg-white/5 border border-white/10 rounded text-xs text-white/40 font-mono truncate">vareweb.com</div>
                </div>
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-gradient-to-r from-vare-purple/40 to-transparent rounded w-3/4" />
                  <div className="h-2 bg-gradient-to-r from-vare-purple/20 to-transparent rounded w-full" />
                  <div className="h-2 bg-gradient-to-r from-vare-purple/20 to-transparent rounded w-5/6" />
                  <div className="flex gap-2 pt-2">
                     <div className="w-12 h-6 rounded bg-vare-gold/30" />
                     <div className="w-12 h-6 rounded bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="relative" style={{ perspective: '1200px' }}>
            <div className="relative" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-8deg) rotateY(12deg)' }}>
              <div className="w-40 h-72 bg-[#050505] rounded-[2.5rem] border-[6px] border-[#1a1a1a] shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#1a1a1a] rounded-b-2xl z-10" />
                <div className="w-full h-full bg-gradient-to-b from-blue-900/20 via-black to-black pt-8 px-3">
                  <div className="flex justify-between items-center mb-4 px-1">
                     <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-500 shadow-lg" />
                     <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-white/20" />
                        <div className="w-2 h-2 rounded-full bg-white/20" />
                     </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 bg-white/20 rounded w-full" />
                    <div className="h-2 bg-white/10 rounded w-3/4" />
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <div className="h-16 rounded-xl bg-white/5 border border-white/10" />
                      <div className="h-16 rounded-xl bg-white/5 border border-white/10" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/20 rounded-full" />
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="w-72 h-64 relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-white/5 border border-white/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-10deg) rotateY(10deg)' }}>
              <div className="h-36 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 flex items-center justify-center p-6">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 shadow-2xl flex items-center justify-center" style={{ transform: 'rotateZ(-10deg)' }}>
                   <ShoppingBag className="w-10 h-10 text-white" />
                </div>
              </div>
              <div className="p-5 flex-1 bg-black/40">
                <div className="h-3 bg-white/20 rounded w-1/2 mb-3" />
                <div className="flex items-center justify-between mt-auto">
                  <div className="h-4 bg-emerald-400/30 rounded w-20" />
                  <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                     <div className="w-3 h-0.5 bg-white" />
                     <div className="w-3 h-0.5 bg-white rotate-90 absolute" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="w-full max-w-[320px] aspect-[16/10] relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-[#0a0a0a]/80 border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-5 flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(8deg) rotateY(-8deg)' }}>
              <div className="flex justify-between items-center mb-6">
                 <div className="h-3 bg-white/20 rounded w-24" />
                 <div className="flex gap-1">
                    <div className="w-4 h-1 bg-vare-purple rounded-full" />
                    <div className="w-4 h-1 bg-white/10 rounded-full" />
                 </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-10 rounded-lg bg-white/5 border border-white/5 p-2">
                     <div className="h-1.5 bg-white/10 rounded w-full mb-1.5" />
                     <div className={`h-1.5 rounded w-1/2 ${i === 2 ? 'bg-emerald-500/40' : 'bg-vare-purple/40'}`} />
                  </div>
                ))}
              </div>
              <div className="flex-1 flex items-end gap-1.5 px-2">
                {[40, 70, 50, 90, 60, 80, 100, 75].map((h, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-vare-purple to-vare-purple-light rounded-t-sm" style={{ height: `${h * 0.4}px`, opacity: 0.4 + i * 0.08 }} />
                ))}
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="relative w-72 h-64" style={{ perspective: '1200px' }}>
            <div className="w-full h-full relative" style={{ transformStyle: 'preserve-3d' }}>
              <div className="absolute inset-0 bg-orange-500/10 border border-orange-500/20 rounded-2xl shadow-xl" style={{ transform: 'translateZ(-40px) rotateX(15deg) rotateY(-15deg)' }} />
              <div className="absolute inset-4 border border-white/10 rounded-xl flex items-center justify-center" style={{ transform: 'translateZ(0px) rotateX(15deg) rotateY(-15deg)', background: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '10px 10px' }}>
                 <div className="w-20 h-20 rounded-full border border-white/20 animate-ping" />
              </div>
              <div className="absolute -top-6 left-8 w-full h-full bg-white/5 border border-white/30 rounded-2xl shadow-2xl p-4 backdrop-blur-md" style={{ transform: 'translateZ(40px) rotateX(15deg) rotateY(-15deg)' }}>
                 <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500" />
                    <div className="space-y-2">
                       <div className="h-2 bg-white/20 rounded w-20" />
                       <div className="h-1.5 bg-white/10 rounded w-12" />
                    </div>
                 </div>
                 <div className="h-2 bg-white/10 rounded w-full mb-2" />
                 <div className="h-2 bg-white/10 rounded w-2/3" />
              </div>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="w-full max-w-[320px] aspect-[16/11] relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(5deg) rotateY(5deg)' }}>
              <div className="w-1/2 h-full bg-gray-900/50 p-4 border-r border-white/10">
                 <div className="text-[10px] text-white/20 font-black uppercase tracking-widest mb-4">Before</div>
                 <div className="space-y-3 opacity-30">
                    <div className="h-2 bg-white/20 rounded w-full" />
                    <div className="h-2 bg-white/10 rounded w-full" />
                    <div className="h-10 bg-white/5 rounded w-full" />
                 </div>
              </div>
              <div className="w-1/2 h-full bg-gradient-to-br from-rose-500/20 to-pink-600/10 p-4">
                 <div className="text-[10px] text-rose-400 font-black uppercase tracking-widest mb-4">After</div>
                 <div className="space-y-3">
                    <div className="h-3 bg-rose-500/40 rounded w-full" />
                    <div className="h-2 bg-white/20 rounded w-full" />
                    <div className="h-10 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 shadow-lg shadow-rose-500/20" />
                 </div>
              </div>
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-white/30 z-10 flex items-center justify-center">
                 <div className="w-6 h-6 rounded-full bg-white border border-rose-500 flex items-center justify-center shadow-xl">
                    <div className="flex gap-0.5">
                       <div className="w-0.5 h-2 bg-rose-500" />
                       <div className="w-0.5 h-2 bg-rose-500" />
                    </div>
                 </div>
              </div>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="w-full max-w-[320px] aspect-[16/10] relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-[#0d1117] border border-white/20 rounded-xl overflow-hidden shadow-2xl flex" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(8deg) rotateY(-5deg)' }}>
              <div className="w-12 h-full bg-[#161b22] border-r border-white/10 flex flex-col items-center py-4 gap-4">
                 <div className="w-6 h-6 rounded bg-vare-gold/20 flex items-center justify-center"><Code className="w-3 h-3 text-vare-gold" /></div>
                 <div className="w-6 h-6 rounded bg-white/5" />
                 <div className="w-6 h-6 rounded bg-white/5" />
              </div>
              <div className="flex-1 p-4 font-mono text-[10px] leading-relaxed">
                <div className="flex gap-2 mb-2"><span className="text-pink-400">import</span><span className="text-blue-300">Software</span><span className="text-pink-400">from</span><span className="text-vare-gold">'@vare/core'</span></div>
                <div className="flex gap-2 mb-2"><span className="text-purple-400">const</span><span className="text-blue-300">engine</span><span className="text-white">=</span><span className="text-yellow-300">new</span><span className="text-blue-400">Engine</span>()</div>
                <div className="flex gap-2 mb-2"><span className="text-blue-300">engine</span>.<span className="text-yellow-400">deploy</span>({`{`}</div>
                <div className="pl-4 text-vare-gold">'scalable': true,</div>
                <div className="pl-4 text-vare-gold">'performance': 100</div>
                <div className="text-white">{`})`}</div>
                <div className="mt-4 h-1 w-2/3 bg-white/10 rounded animate-pulse" />
              </div>
            </div>
          </div>
        );
      case 7:
        return (
          <div className="w-72 h-64 relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl p-6 flex flex-col gap-6" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-5deg) rotateY(12deg)' }}>
               <div className="flex items-center justify-center p-8 bg-gradient-to-br from-fuchsia-500/20 to-pink-600/10 rounded-2xl border border-white/5">
                  <div className="relative">
                     <div className="w-16 h-16 border-2 border-fuchsia-500 rotate-45 flex items-center justify-center">
                        <div className="w-8 h-8 bg-fuchsia-500 -rotate-45 rounded-sm" />
                     </div>
                     <div className="absolute -top-2 -right-2 w-4 h-4 bg-vare-gold rounded-full" />
                  </div>
               </div>
               <div className="flex gap-3 justify-center">
                  {['#3a1a70', '#5b2d9e', '#EC008C', '#FF48A5', '#f59e0b'].map((c, i) => (
                    <div key={i} className="group relative">
                       <div className="w-10 h-10 rounded-xl border border-white/20 shadow-lg transition-transform hover:-translate-y-2" style={{ backgroundColor: c }} />
                    </div>
                  ))}
               </div>
            </div>
          </div>
        );
      case 8:
        return (
          <div className="w-72 h-56 relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-lime-500/10 to-green-600/5 border border-white/20 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col items-center justify-center p-8" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(10deg) rotateY(-10deg)' }}>
               <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90">
                     <circle cx="64" cy="64" r="56" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                     <circle cx="64" cy="64" r="56" fill="transparent" stroke="url(#speed-gradient-mobile)" strokeWidth="8" strokeDasharray="351" strokeDashoffset="35" strokeLinecap="round" />
                     <defs>
                        <linearGradient id="speed-gradient-mobile" x1="0%" y1="0%" x2="100%" y2="0%">
                           <stop offset="0%" stopColor="#84cc16" />
                           <stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                     </defs>
                  </svg>
                  <div className="absolute flex flex-col items-center">
                     <span className="text-4xl font-black text-white">100</span>
                     <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest">Score</span>
                  </div>
               </div>
               <div className="mt-6 flex gap-3">
                  <div className="px-3 py-1 bg-green-500/20 border border-green-500/40 rounded-full text-[9px] text-green-300 font-bold tracking-widest">0.4s LCP</div>
               </div>
            </div>
          </div>
        );
      case 9:
        return (
          <div className="w-72 h-64 relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-[#0a0a0a] border border-red-500/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center p-10" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-5deg) rotateY(15deg)' }}>
               <div className="relative">
                  <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center border border-red-500/30">
                     <Shield className="w-12 h-12 text-red-500" />
                  </div>
                  <div className="absolute inset-0 border border-red-500/40 rounded-full animate-[ping_3s_infinite]" />
               </div>
               <div className="mt-8 space-y-2 w-full">
                  <div className="h-1 bg-red-500/30 rounded-full w-full overflow-hidden">
                     <div className="h-full bg-red-500 w-2/3" />
                  </div>
                  <div className="flex justify-between">
                     <span className="text-[9px] text-red-500 font-bold uppercase">Threat Protection</span>
                     <span className="text-[9px] text-red-500 font-bold">ACTIVE</span>
                  </div>
               </div>
            </div>
          </div>
        );
      case 10:
        return (
          <div className="w-full max-w-[320px] aspect-[16/11] relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-white/5 border border-white/20 rounded-2xl overflow-hidden shadow-2xl p-5 flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(8deg) rotateY(-8deg)' }}>
               <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center text-white"><Target className="w-4 h-4" /></div>
                  <div className="h-3 bg-white/20 rounded w-32" />
               </div>
               <div className="grid grid-cols-2 gap-4 flex-1">
                  <div className="bg-white/5 rounded-xl border border-white/10 p-3 space-y-2">
                     <div className="text-xl font-bold text-white">4.2x</div>
                     <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">ROAS</div>
                  </div>
                  <div className="bg-white/5 rounded-xl border border-white/10 p-3 space-y-2">
                     <div className="text-xl font-bold text-white">12.5k</div>
                     <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Conversions</div>
                  </div>
               </div>
            </div>
          </div>
        );
      case 11:
        return (
          <div className="w-64 h-80 relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-white/5 border border-white/20 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-5deg) rotateY(15deg)' }}>
               <div className="p-3 flex items-center gap-2 border-b border-white/5">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-[1px]" />
                  <div className="h-2 bg-white/30 rounded w-16" />
               </div>
               <div className="flex-1 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 p-6 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center gap-3">
                     <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
                  </div>
               </div>
               <div className="p-4 bg-black/60 backdrop-blur-md">
                  <div className="flex gap-4 mb-3">
                     <Heart className="w-4 h-4 text-white/60" />
                     <MessageSquare className="w-4 h-4 text-white/60" />
                  </div>
                  <div className="h-2 bg-white/20 rounded w-3/4" />
               </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      const svcHeader = sectionRef.current?.querySelector('.svc-header');
      if (svcHeader) {
        gsap.fromTo(
          svcHeader,
          { y: 60, opacity: 0 },
          { 
            y: 0, opacity: 1, duration: 1, ease: 'power4.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
          }
        );
      }

      // Bars entrance animation
      const bars = sectionRef.current?.querySelectorAll('.service-bar');
      if (bars && bars.length) {
        gsap.fromTo(
          bars,
          { x: -60, opacity: 0 },
          {
            x: 0, opacity: 1,
            duration: 0.8, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          }
        );
      }

      // Preview entrance
      if (previewRef.current) {
        gsap.fromTo(
          previewRef.current,
          { x: 60, opacity: 0 },
          {
            x: 0, opacity: 1,
            duration: 1, delay: 0.2, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          }
        );
      }
    }, sectionRef.current!);
    return () => ctx.revert();
  }, []);

  const handleBarHover = (index: number) => {
    setActiveIndex(index);
    
    // Animate the preview image
    if (previewRef.current) {
      gsap.to(previewRef.current, {
        opacity: 0.7,
        duration: 0.3,
        ease: 'power2.out',
      });
      gsap.to(previewRef.current, {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out',
        delay: 0.1,
      });
    }

    // Highlight animation
    barsRef.current.forEach((bar, i) => {
      if (bar) {
        gsap.to(bar, {
          opacity: i === index ? 1 : 0.4,
          scale: i === index ? 1.02 : 1,
          duration: 0.4,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    });
  };

  const handleBarClick = (index: number) => {
    if (window.innerWidth < 1024) { // Mobile/Tablet check
      if (activeIndex === index) {
        setActiveIndex(-1); // Toggle off if already active
      } else {
        setActiveIndex(index);
      }
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section id="services" ref={sectionRef} className="py-32 bg-[#5B2C68]  relative">
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient-dark opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[#090510]/30 backdrop-blur-3xl pointer-events-none" />
      
      {/* Animated Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[700px] h-[700px] bg-vare-purple/15 rounded-full blur-[180px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-500/12 rounded-full blur-[160px] animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="svc-header text-center mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#FF48A5] text-xs font-bold uppercase tracking-widest mb-8">
            Core Infrastructure
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-tight">
            Innovative <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#FF48A5]">Solutions</span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg md:text-xl font-medium">
            Propelling brands into the future through elite technical architecture and visionary design.
          </p>
        </div>

        {/* Services Grid - Left Bars & Right Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Service Bars */}
          <div className="space-y-4 flex flex-col w-full">
            {services.map((service, i) => (
              <div
                key={i}
                ref={(el) => {
                  barsRef.current[i] = el;
                }}
                className="service-bar group cursor-pointer"
                onMouseEnter={() => handleBarHover(i)}
                onClick={() => handleBarClick(i)}
              >
                <div className="block relative overflow-hidden">
                  {/* Bar Background */}
                  <div
                    className={`relative p-6 rounded-2xl border transition-all duration-500 ${
                      activeIndex === i
                        ? 'bg-gradient-to-r from-white/10 to-white/5 border-white/30 shadow-[0_0_40px_rgba(124,77,187,0.3)]'
                        : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                    }`}
                    style={{
                      background: activeIndex === i 
                        ? 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)'
                        : 'rgba(255,255,255,0.02)'
                    }}
                  >
                    {/* Active Indicator Line */}
                    <div
                      className={`absolute left-0 top-0 bottom-0 w-1 rounded-full transition-all duration-500 ${
                        activeIndex === i
                          ? `bg-gradient-to-b ${service.color}`
                          : 'bg-white/10'
                      }`}
                    />

                    {/* Content */}
                    <div className="flex items-center justify-between gap-4 pl-4">
                      {/* Icon & Text */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-4 mb-3">
                          <div
                            className={`w-10 h-10 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-all duration-500 ${
                              activeIndex === i ? 'scale-110 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' : ''
                            }`}
                          >
                            <service.icon className="w-5 h-5 text-white" />
                          </div>
                          <h3 className={`font-black tracking-tight transition-colors duration-500 truncate ${
                            activeIndex === i ? 'text-vare-gold text-lg' : 'text-white text-base group-hover:text-vare-purple-light'
                          }`}>
                            {service.title}
                          </h3>
                        </div>
                        <p className={`text-sm font-medium leading-relaxed transition-all duration-500 ${
                          activeIndex === i ? 'text-white/70 line-clamp-none' : 'text-white/50 group-hover:text-white/60 line-clamp-2'
                        }`}>
                          {service.desc}
                        </p>
                      </div>

                      {/* Desktop Arrow / Mobile Toggle */}
                      <div className="flex items-center">
                        {/* Desktop Arrow */}
                        <ArrowRight className={`hidden lg:block w-5 h-5 flex-shrink-0 transition-all duration-500 ${
                          activeIndex === i
                            ? 'text-vare-gold translate-x-1 opacity-100'
                            : 'text-white/30 -translate-x-2 opacity-0 group-hover:opacity-60 group-hover:translate-x-0'
                        }`} onClick={(e) => {
                          e.stopPropagation();
                          router.push(`/services/${service.slug || ''}`);
                        }} />
                        
                        {/* Mobile Toggle Arrow */}
                        <div className="lg:hidden w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-500">
                          <ChevronDown className={`w-5 h-5 text-white/40 transition-transform duration-500 ${activeIndex === i ? 'rotate-180 text-vare-gold' : ''}`} />
                        </div>
                      </div>
                    </div>

                    {/* Mobile Expanded Content */}
                    <div className={`lg:hidden overflow-hidden transition-all duration-700 ease-in-out ${
                      activeIndex === i ? 'max-h-[800px] opacity-100 mt-8' : 'max-h-0 opacity-0'
                    }`}>
                      <div className="pt-6 border-t border-white/10 flex flex-col items-center">
                        {/* Interactive Preview for Mobile */}
                        <div 
                          className="w-full flex justify-center py-10 relative group/preview"
                          onClick={(e) => {
                            e.stopPropagation();
                            router.push(`/services/${service.slug || ''}`);
                          }}
                        >
                           {renderServicePreview(i)}
                           
                           {/* Floating Navigation Hint for Mobile */}
                           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-vare-gold/20 border border-vare-gold/40 text-vare-gold text-[10px] font-black uppercase tracking-widest backdrop-blur-sm opacity-0 group-hover/preview:opacity-100 transition-opacity">
                              Tap to View Service
                           </div>
                        </div>

                        {/* Tags for Mobile */}
                        <div className="flex flex-wrap gap-2 mt-12 justify-center">
                          {service.tag.split(' • ').map((tag, j) => (
                            <span key={j} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/40 text-[10px] font-bold uppercase tracking-wider">
                              {tag}
                            </span>
                          ))}
                        </div>
                        
                        <button 
                          className="mt-8 w-full py-4 rounded-xl bg-white/5 border border-white/10 text-white/60 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            router.push(`/services/${service.slug || ''}`);
                          }}
                        >
                          Learn More
                        </button>
                      </div>
                    </div>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Preview Image */}
          <div ref={previewRef} className="hidden lg:block sticky top-32 z-[50]" style={{ height: 'fit-content' }}>
            <div className="relative rounded-3xl overflow-hidden border border-white/10 h-[700px] bg-gradient-to-br from-white/5 to-white/[0.02]">
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-vare-purple/20 via-transparent to-blue-500/10" />

              {/* Service Preview */}
              <div className="relative w-full h-full flex flex-col items-center justify-center p-8" style={{ perspective: '1200px' }}>
                {renderServicePreview(activeIndex)}

                {activeIndex !== -1 && (
                  <>
                    {/* Service Info */}
                    <div className="mt-12">
                      <h3 className="text-3xl font-black text-white text-center mb-4 tracking-tight">
                        {services[activeIndex].title}
                      </h3>
                      <p className="text-white/60 text-center text-lg leading-relaxed mb-8 max-w-sm">
                        {services[activeIndex].desc}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-3 justify-center">
                        {services[activeIndex].tag.split(' • ').map((tag, i) => (
                          <span
                            key={i}
                            className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/70 text-xs font-bold uppercase tracking-wider hover:bg-white/15 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-gradient-to-r from-white/10 to-white/5 border border-white/20 backdrop-blur">
                      <span className={`text-xs font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r ${services[activeIndex].color}`}>
                        {services[activeIndex].category}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-20">
          <Link
            href="/services"
            className="group relative px-12 py-5 gradient-purple text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:shadow-[0_30px_60px_rgba(124,77,187,0.4)] transition-all transform hover:-translate-y-2 overflow-hidden inline-flex items-center gap-4"
          >
            <span className="relative z-10">Explore Full Suite</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ==================== SECTION: PORTFOLIO DATA ====================
const portfolioItems = [
  { 
    title: 'E-Commerce Platform', 
    category: 'Web Design', 
    slug: 'e-commerce-platform',
    desc: 'High-performance storefront with seamless checkout and inventory management.',
    color: 'from-vare-purple to-violet-600', 
    icon: ShoppingCart,
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=1000&auto=format&fit=crop&q=80'
  },
  { 
    title: 'Brand Identity System', 
    category: 'Branding', 
    slug: 'brand-identity-system',
    desc: 'Cohesive visual language that tells a compelling brand story across all touchpoints.',
    color: 'from-blue-600 to-cyan-500', 
    icon: Palette,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=1000&fit=crop'
  },
  { 
    title: 'SaaS Dashboard', 
    category: 'UI/UX Design', 
    slug: 'saas-dashboard',
    desc: 'Complex data visualization simplified into an intuitive, user-centric dashboard.',
    color: 'from-emerald-500 to-teal-500', 
    icon: Monitor,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=1000&fit=crop'
  },
  { 
    title: 'Mobile Banking App', 
    category: 'App Design', 
    slug: 'mobile-banking-app',
    desc: 'Secure, fast, and user-friendly mobile banking experience for the modern age.',
    color: 'from-orange-500 to-red-500', 
    icon: Smartphone,
    image: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775847315/tran-mau-tri-tam-QwAL909kTiY-unsplash_1_pwxsph.jpg'
  },
  { 
    title: 'Restaurant Website', 
    category: 'Development', 
    desc: 'Immersive culinary experience with online booking and menu exploration.',
    color: 'from-pink-500 to-rose-500', 
    icon: Globe,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=1000&fit=crop'
  },
  { 
    title: 'Real Estate Portal', 
    category: 'Architecture', 
    desc: 'Elite property listings with VR tours and advanced search capabilities.',
    color: 'from-indigo-500 to-purple-500', 
    icon: Layout,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=1000&fit=crop'
  },
];

// ==================== SECTION: PORTFOLIO (High-Impact Editorial Display) ====================
function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const velocity = useRef(0);
  const lastX = useRef(0);
  const lastTime = useRef(0);
  const parallaxLayersRef = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Premium Section Header Animation
      const ph = sectionRef.current?.querySelector('.section-header');
      if (ph) {
        gsap.fromTo(
          ph,
          { y: 60, opacity: 0 },
          { 
            y: 0, opacity: 1, duration: 1, ease: 'power4.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
          }
        );
      }

      // Staggered Case Study Card Animation
      const portfolioCards = sectionRef.current?.querySelectorAll('.portfolio-card');
      const portfolioScroll = sectionRef.current?.querySelector('.portfolio-scroll');
      if (portfolioCards && portfolioCards.length && portfolioScroll) {
        gsap.fromTo(
          portfolioCards,
          { y: 100, opacity: 0, scale: 0.95 },
          {
            y: 0, opacity: 1, scale: 1,
            duration: 0.8, stagger: 0.15, ease: 'power3.out',
            scrollTrigger: { trigger: portfolioScroll, start: 'top 85%' },
          }
        );
      }

      if (reduced) return;

      // Atmospheric Parallax Depth
      parallaxLayersRef.current.forEach((layer, i) => {
        if (!layer) return;
        const speed = [0.02, 0.05, 0.03][i] || 0.02;
        gsap.to(layer, {
          y: () => -speed * 200,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    });
    return () => ctx.revert();
  }, [reduced]);

  const handlePointerDown = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    isDragging.current = true;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    startX.current = clientX;
    scrollStart.current = scrollContainerRef.current?.scrollLeft || 0;
    lastX.current = clientX;
    lastTime.current = Date.now();
    velocity.current = 0;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grabbing';
      scrollContainerRef.current.style.userSelect = 'none';
    }
  }, []);

  const handlePointerMove = useCallback((e: React.MouseEvent | React.TouchEvent | MouseEvent) => {
    if (!isDragging.current || !scrollContainerRef.current) return;
    
    const clientX = e instanceof MouseEvent 
      ? e.clientX 
      : 'touches' in e ? e.touches[0].clientX : e.clientX;
    
    const diff = startX.current - clientX;
    scrollContainerRef.current.scrollLeft = scrollStart.current + diff;
    
    const now = Date.now();
    const dt = now - lastTime.current;
    if (dt > 0) velocity.current = (lastX.current - clientX) / dt;
    lastX.current = clientX;
    lastTime.current = now;
  }, []);

  const handlePointerUp = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grab';
      scrollContainerRef.current.style.userSelect = '';
      
      const v = velocity.current;
      if (Math.abs(v) > 0.1) {
        const factor = Math.min(Math.abs(v) * 2000, 800);
        gsap.to(scrollContainerRef.current, {
          scrollLeft: scrollContainerRef.current.scrollLeft + (v * factor),
          duration: 1.2,
          ease: 'power3.out',
          overwrite: true
        });
      }
    }
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;
    // Allow natural vertical scroll, only handle horizontal wheel
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      scrollContainerRef.current.scrollLeft += e.deltaX > 0 ? 50 : -50;
    }
  }, []);

  useEffect(() => {
    if (!isDragging.current) return;
    
    const handleDocMouseMove = (e: MouseEvent) => {
      handlePointerMove(e);
    };

    const handleDocMouseUp = () => {
      handlePointerUp();
      document.removeEventListener('mousemove', handleDocMouseMove);
      document.removeEventListener('mouseup', handleDocMouseUp);
    };

    document.addEventListener('mousemove', handleDocMouseMove);
    document.addEventListener('mouseup', handleDocMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleDocMouseMove);
      document.removeEventListener('mouseup', handleDocMouseUp);
    };
  }, [handlePointerMove, handlePointerUp]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const amount = direction === 'left' ? -400 : 400;
      gsap.to(scrollContainerRef.current, { scrollLeft: scrollContainerRef.current.scrollLeft + amount, duration: 0.8, ease: 'power4.out' });
    }
  };

  return (
    <section id="portfolio" ref={sectionRef} className="py-32 bg-gradient-to-br from-[#0a0612] via-[#1a0f2e] to-[#0d0820] relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient-dark opacity-30" />
      <div className="absolute inset-0 bg-[#0a0612]/60 backdrop-blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 md:gap-12 mb-16 md:mb-20">
          <div className="section-header lg:w-1/2">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#FF48A5] text-xs font-bold uppercase tracking-widest mb-6 md:mb-8">
               Success Matrix
            </span>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-0 leading-[1.1] md:leading-tight">
              Case <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#FF48A5]">Studies</span>
            </h2>
          </div>
          <div className="lg:w-1/2">
            <p className="text-white/40 text-lg md:text-xl font-medium leading-relaxed max-w-2xl">
              Discover how we engineer technical dominance for industry leaders through innovative architecture and world-class design systems.
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 overflow-hidden">
        <div
          ref={scrollContainerRef}
          className="portfolio-scroll flex gap-6 md:gap-8 overflow-x-scroll pb-12 cursor-grab select-none no-scrollbar px-4 sm:px-6 lg:px-[calc((100vw-1280px)/2+32px)]"
          style={{ 
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
          onMouseDown={handlePointerDown}
          onMouseMove={handlePointerMove}
          onMouseUp={handlePointerUp}
          onMouseLeave={handlePointerUp}
          onTouchStart={handlePointerDown}
          onTouchMove={handlePointerMove}
          onTouchEnd={handlePointerUp}
          onWheel={handleWheel}
        >
          {portfolioItems.map((item, i) => (
            <div key={i} className="portfolio-card flex-shrink-0 w-[82vw] sm:w-[460px] md:w-[750px] min-h-[500px] md:h-[450px] group">
               <div className="relative h-full flex flex-col glass-card-accent rounded-[2.5rem] md:rounded-[3rem] border border-white/5 overflow-hidden group-hover:border-white/10 transition-all duration-700">
                  <div className="flex flex-col md:flex-row h-full">
                    {/* Image Container - Responsive position */}
                    <div className="w-full md:w-[45%] h-[220px] sm:h-[280px] md:h-auto relative overflow-hidden order-first md:order-last">
                       <img
                        src={item.image}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/social-3d.png';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0612] via-transparent to-transparent md:bg-gradient-to-r md:from-[#0a0612] md:via-transparent md:to-transparent" />
                    </div>

                    {/* Text Content - Responsive padding and font sizes */}
                    <div className="w-full md:w-[45%] p-6 sm:p-8 md:p-12 flex flex-col justify-between relative z-10 flex-grow">
                      <div>
                        <span className={`inline-block px-3 py-1 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] mb-4 md:mb-6 bg-gradient-to-r ${item.color} text-white`}>
                          {item.category}
                        </span>
                        <h3 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white leading-tight mb-3 md:mb-6">
                          {item.title}
                        </h3>
                        <p className="text-white/50 text-sm md:text-lg leading-relaxed line-clamp-3 md:line-clamp-4">
                          {item.desc}
                        </p>
                      </div>
                      
                      <Link href={`/portfolio/${item.slug}`} className="mt-6 md:mt-8 flex items-center gap-4 group/btn">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                          <item.icon className="w-5 h-5 md:w-6 md:h-6 text-vare-purple-light" />
                        </div>
                        <span className="text-white font-bold text-[9px] md:text-xs uppercase tracking-widest group-hover/btn:text-vare-purple-light transition-colors">
                          Deep Dive <ArrowRight className="inline-block ml-2 w-3 h-3 md:w-4 md:h-4 transition-transform group-hover/btn:translate-x-1" />
                        </span>
                      </Link>
                    </div>
                  </div>
               </div>
            </div>
          ))}
          
          {/* Spacer at the end */}
          <div className="flex-shrink-0 w-2" />
        </div>

        {/* View All Button - Placed after cards */}
        <div className="text-center mt-12">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-4 group relative px-10 py-4 glass-card-accent border border-white/10 rounded-2xl text-white font-black text-xs uppercase tracking-widest hover:bg-white/5 transition-all overflow-hidden"
          >
            <span className="relative z-10">Full Project Archive</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ==================== SECTION: PROCESS (Cinematic Zig-Zag Narrative) ====================
function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  const steps = [
    { num: '01', title: 'Planning & Research', desc: 'We dive deep into your business goals, audience, and competition to create a strategic roadmap for success.', icon: Search, indicator: 'Technical Audit' },
    { num: '02', title: 'Design & Development', desc: 'Our creative team crafts pixel-perfect designs and builds robust, scalable solutions using cutting-edge technology.', icon: Code, indicator: 'Logic Mapping' },
    { num: '03', title: 'Testing & Launch', desc: 'Every element is rigorously tested across devices and browsers before we deploy your project to the world.', icon: Zap, indicator: 'Zero Latency' },
    { num: '04', title: 'Support & Growth', desc: 'We provide ongoing support and optimization to ensure your digital presence continues to evolve and succeed.', icon: TrendingUp, indicator: 'Strategic Scale' },
  ];

  useEffect(() => {
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Section header animation
      gsap.fromTo(
        '.section-header',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
        }
      );

      // Progress timeline animation
      gsap.fromTo(
        '.progress-timeline',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: '.progress-timeline', start: 'top 85%' }
        }
      );

      // Neural nodes sequential animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.neural-nodes-grid',
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      });

      // First node
      tl.fromTo('.neural-node:nth-child(1)',
        { y: 40, opacity: 0, scale: 0.9 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out'
        }
      )
      // Second node starts after first completes
      .fromTo('.neural-node:nth-child(2)',
        { y: 40, opacity: 0, scale: 0.9 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out'
        },
        '+=0.1'
      )
      // Third node starts after second completes
      .fromTo('.neural-node:nth-child(3)',
        { y: 40, opacity: 0, scale: 0.9 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out'
        },
        '+=0.1'
      )
      // Fourth node starts after third completes
      .fromTo('.neural-node:nth-child(4)',
        { y: 40, opacity: 0, scale: 0.9 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out'
        },
        '+=0.1'
      );

      // Connection lines animation - removed to prevent overlay issues
      // gsap.fromTo(
      //   '.connection-lines',
      //   { opacity: 0 },
      //   {
      //     opacity: 0.3, duration: 1, ease: 'power2.out',
      //     scrollTrigger: { trigger: '.neural-nodes-grid', start: 'top 80%' }
      //   }
      // );

    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="process" ref={sectionRef} className="py-20 md:py-32 lg:py-40 bg-[#0a0612] relative overflow-hidden">
      {/* Simple Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-vare-purple/5 to-blue-500/5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="section-header text-center mb-16 md:mb-24 lg:mb-32">
          <span className="inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-white/5 border border-white/10 text-[#FF48A5] text-xs font-bold uppercase tracking-widest mb-4">
            <Route className="w-3 h-3 md:w-4 md:h-4" />
            Project Roadmap
          </span>
          <div className="text-xs md:text-sm font-medium text-white/60 uppercase tracking-[0.2em] mb-6 md:mb-8">
            Neural Protocol
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-black text-white mb-6 md:mb-8 leading-tight">
            Intelligence <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#FF48A5]">Flow</span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-base md:text-lg lg:text-xl font-medium px-4">
            A synaptic roadmap where each phase connects and evolves through intelligent data pathways.
          </p>

          {/* Progress Timeline Visual - Responsive */}
          <div className="progress-timeline flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-8 md:mt-12 mb-6 md:mb-8">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-blue-500 border-2 border-blue-400/50"></div>
              <span className="text-xs font-bold text-white/60 uppercase tracking-widest">Planning</span>
            </div>
            <div className="hidden sm:block h-px w-6 sm:w-8 bg-gradient-to-r from-blue-500/50 to-purple-500/50"></div>
            <div className="sm:hidden w-px h-4 bg-gradient-to-b from-blue-500/50 to-purple-500/50"></div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-purple-500 border-2 border-purple-400/50"></div>
              <span className="text-xs font-bold text-white/60 uppercase tracking-widest">Design</span>
            </div>
            <div className="hidden sm:block h-px w-6 sm:w-8 bg-gradient-to-r from-purple-500/50 to-orange-500/50"></div>
            <div className="sm:hidden w-px h-4 bg-gradient-to-b from-purple-500/50 to-orange-500/50"></div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-orange-500 border-2 border-orange-400/50"></div>
              <span className="text-xs font-bold text-white/60 uppercase tracking-widest">Testing</span>
            </div>
            <div className="hidden sm:block h-px w-6 sm:w-8 bg-gradient-to-r from-orange-500/50 to-green-500/50"></div>
            <div className="sm:hidden w-px h-4 bg-gradient-to-b from-orange-500/50 to-green-500/50"></div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500 border-2 border-green-400/50"></div>
              <span className="text-xs font-bold text-white/60 uppercase tracking-widest">Launch</span>
            </div>
          </div>
        </div>

        {/* Neural Network Grid - With subtle grid and 3D elements */}
        <div className="relative">
          {/* Subtle Purple Grid Background */}
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <div className="w-full h-full" style={{
              backgroundImage: `
                linear-gradient(to right, rgba(139,92,246,0.3) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(139,92,246,0.3) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }} />
          </div>

          {/* 3D Side Elements - Left */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 w-16 lg:w-24 h-64 lg:h-80 opacity-40 pointer-events-none hidden md:block">
            <div className="w-full h-full bg-gradient-to-r from-vare-purple/20 to-transparent rounded-l-3xl transform perspective-lg rotate-y-12" />
            <div className="absolute top-1/4 -right-2 w-3 h-3 bg-vare-purple rounded-full animate-pulse" />
            <div className="absolute top-1/2 -right-2 w-2 h-2 bg-vare-purple-light rounded-full animate-pulse" style={{animationDelay:'0.5s'}} />
            <div className="absolute top-3/4 -right-2 w-3 h-3 bg-blue-500 rounded-full animate-pulse" style={{animationDelay:'1s'}} />
          </div>

          {/* 3D Side Elements - Right */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 w-16 lg:w-24 h-64 lg:h-80 opacity-40 pointer-events-none hidden md:block">
            <div className="w-full h-full bg-gradient-to-l from-blue-500/20 to-transparent rounded-r-3xl transform perspective-lg -rotate-y-12" />
            <div className="absolute top-1/4 -left-2 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <div className="absolute top-1/2 -left-2 w-2 h-2 bg-orange-500 rounded-full animate-pulse" style={{animationDelay:'0.5s'}} />
            <div className="absolute top-3/4 -left-2 w-3 h-3 bg-vare-purple rounded-full animate-pulse" style={{animationDelay:'1s'}} />
          </div>

          {/* Neural Nodes Grid */}
          <div className="neural-nodes-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
            {steps.map((step, i) => {
              const colors = [
                { node: 'bg-blue-500', glow: 'shadow-blue-500/30', border: 'border-blue-400/30' },
                { node: 'bg-purple-500', glow: 'shadow-purple-500/30', border: 'border-purple-400/30' },
                { node: 'bg-orange-500', glow: 'shadow-orange-500/30', border: 'border-orange-400/30' },
                { node: 'bg-green-500', glow: 'shadow-green-500/30', border: 'border-green-400/30' },
              ];
              const color = colors[i % 4];

              return (
                <div key={i} className="neural-node relative group">
                  {/* Neural Node */}
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full ${color.node} border-2 ${color.border} shadow-lg ${color.glow} flex items-center justify-center mx-auto mb-4 sm:mb-6 transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl`}>
                    <span className="text-sm sm:text-lg lg:text-xl font-black text-white">{step.num}</span>
                  </div>

                  {/* Directional Arrow - Responsive for all devices */}
                  {i < steps.length - 1 && (
                    <>
                      {/* Mobile: Vertical arrow below */}
                      <div className="block sm:hidden absolute -bottom-6 left-1/2 -translate-x-1/2 z-20">
                        <ArrowDown className="w-6 h-6 text-vare-purple drop-shadow-lg filter" style={{filter:'drop-shadow(0 0 6px #a78bfa)'}} />
                      </div>
                      {/* Tablet: Horizontal arrow */}
                      <div className="hidden sm:block lg:hidden absolute top-1/2 -right-5 -translate-y-1/2 z-20">
                        <ArrowRight className="w-6 h-6 text-vare-purple drop-shadow-lg filter" style={{filter:'drop-shadow(0 0 6px #a78bfa)'}} />
                      </div>
                      {/* Desktop: Larger horizontal arrow */}
                      <div className="hidden lg:block absolute top-1/2 -right-6 z-20">
                        <ArrowRight className="w-8 h-8 text-vare-purple drop-shadow-lg filter" style={{filter:'drop-shadow(0 0 8px #a78bfa)'}} />
                      </div>
                    </>
                  )}

                  {/* Card - Semi-transparent to show subtle grid behind */}
                  <div className="glass-card p-4 sm:p-6 lg:p-8 rounded-2xl border border-white/10 bg-[#0a0612]/60 backdrop-blur-md group-hover:border-white/20 transition-all duration-300 group-hover:bg-[#0d0820]/80 group-hover:transform group-hover:-translate-y-1">
                    {/* Icon */}
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${color.node}/20 border border-white/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-105 transition-transform duration-300`}>
                      <step.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white/70 group-hover:text-white transition-colors duration-300" />
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg lg:text-xl font-black text-white mb-2 sm:mb-3 tracking-tight group-hover:text-vare-purple-light transition-colors duration-300">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-white/50 text-xs sm:text-sm leading-relaxed font-medium group-hover:text-white/70 transition-colors duration-300 mb-3 sm:mb-4">
                      {step.desc}
                    </p>

                    {/* Indicator */}
                    <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-bold uppercase tracking-widest">
                      <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${color.node}`} />
                      <span className="text-white/40 group-hover:text-white/60 transition-colors duration-300">{step.indicator}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mt-32">
          <div className="inline-flex items-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-vare-purple" />
            <Link
              href="/about"
              className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-vare-purple-light hover:border-vare-purple/50 font-black text-xs uppercase tracking-[0.2em] transition-all duration-300"
            >
              Neural Architecture
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-vare-purple" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== SECTION: SKILLS & EXPERTISE (Unique Interactive) ====================
function SkillsExpertiseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const lineHRef = useRef<HTMLDivElement>(null);
  const lineVRef = useRef<HTMLDivElement>(null);
  const shapesRef = useRef<(HTMLDivElement | null)[]>([]);

  const stats = [
    { number: 8000, label: 'Brands Designed', icon: 'zap', position: 'top' },
    { number: 46, label: 'Conversion Rate', icon: 'trending', position: 'right', suffix: '%' },
    { number: 5300, label: 'Projects Delivered', icon: 'code', position: 'bottom' },
    { number: 100, label: 'Measurable Results', icon: 'search', position: 'left', suffix: '+' },
  ];

  const skills = [
    'Strategic Branding',
    'Senior Designer',
    'Years of experience',
    'UI/UX Design',
    'Digital Marketing',
    'Print Design',
    '500+ Customers',
    'Creative Excellence',
  ];

  const getIcon = (iconType: string) => {
    switch(iconType) {
      case 'zap': return <Zap className="w-8 h-8 text-vare-purple-light" />;
      case 'trending': return <TrendingUp className="w-8 h-8 text-blue-400" />;
      case 'code': return <Code className="w-8 h-8 text-vare-gold" />;
      case 'search': return <Search className="w-8 h-8 text-vare-purple-light" />;
      default: return null;
    }
  };

  // 3D Floating Shapes Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const rotations = [
        { x: 360, y: 180, z: 90 },
        { x: 180, y: 360, z: 180 },
        { x: 90, y: 90, z: 360 },
        { x: 270, y: 270, z: 180 },
        { x: 180, y: 90, z: 270 },
        { x: 360, y: 360, z: 360 },
        { x: 120, y: 240, z: 60 },
        { x: 240, y: 60, z: 300 },
      ];

      shapesRef.current.forEach((shape, i) => {
        if (!shape) return;

        gsap.to(shape, {
          rotationX: rotations[i]?.x || 360,
          rotationY: rotations[i]?.y || 180,
          rotationZ: rotations[i]?.z || 90,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        '.section-title',
        { x: -50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
        }
      );

      // Content animation
      gsap.fromTo(
        '.section-content',
        { x: 50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
        }
      );

      // Animated counter for stats
      const onEnter = () => {
        stats.forEach((stat, idx) => {
          const counter = { value: 0 };
          gsap.to(counter, {
            value: stat.number,
            duration: 2,
            ease: 'power3.out',
            onUpdate: function() {
              const statNum = document.querySelector(`.stat-number-${idx}`);
              if (statNum) {
                statNum.textContent = Math.floor(counter.value).toLocaleString() + (stat.suffix || '+');
              }
            }
          });
        });
      };

      ScrollTrigger.create({
        trigger: gridRef.current,
        onEnter: onEnter,
        once: true
      });

      // Glowing lines animation
      if (lineHRef.current) {
        gsap.to(lineHRef.current, {
          backgroundPosition: '200% center',
          duration: 3,
          repeat: -1,
          ease: 'none'
        });
      }

      if (lineVRef.current) {
        gsap.to(lineVRef.current, {
          backgroundPosition: 'center 200%',
          duration: 3,
          repeat: -1,
          ease: 'none'
        });
      }

      // Stat items with scale and glow on scroll
      gsap.fromTo(
        '.stat-item',
        { scale: 0.5, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.8, ease: 'elastic.out(1, 0.5)', stagger: 0.15,
          scrollTrigger: { trigger: gridRef.current, start: 'top 85%' }
        }
      );

      // Hover effects on stat items
      document.querySelectorAll('.stat-item').forEach((el) => {
        el.addEventListener('mouseenter', () => {
          gsap.to(el, { scale: 1.1, duration: 0.3, ease: 'power2.out' });
          gsap.to(el.querySelector('.stat-glow'), { opacity: 1, duration: 0.3 });
        });
        el.addEventListener('mouseleave', () => {
          gsap.to(el, { scale: 1, duration: 0.3, ease: 'power2.out' });
          gsap.to(el.querySelector('.stat-glow'), { opacity: 0.5, duration: 0.3 });
        });
      });

      // Infinite loop animation for text - seamless looping
      const loopingText = document.querySelector('.looping-text') as HTMLElement;
      if (loopingText) {
        const firstChild = loopingText.firstElementChild as HTMLElement;
        if (firstChild) {
          const childWidth = firstChild.offsetWidth;
          const totalWidth = loopingText.offsetWidth;
          // Calculate translate distance to create seamless loop
          const translateDistance = -(childWidth / totalWidth) * 100;
          
          gsap.to('.looping-text', {
            x: translateDistance + '%',
            duration: 25,
            ease: 'none',
            repeat: -1,
          });
        }
      }

      // Floating particles animation
      gsap.utils.toArray<HTMLElement>('.floating-particle').forEach((particle, idx) => {
        gsap.to(particle, {
          y: -30,
          opacity: 0,
          duration: 3 + idx * 0.5,
          repeat: -1,
          ease: 'power1.inOut',
          delay: idx * 0.3
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-40 relative overflow-hidden bg-gradient-to-t from-[#A300A3] to-[#020202]" style={{ perspective: '800px' }}>
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-vare-purple/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-vare-gold/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Floating 3D geometric shapes */}
      <>
        <div ref={(el) => { shapesRef.current[0] = el; }} className="absolute top-[8%] left-[3%] w-10 h-10 border-2 border-vare-purple/15 pointer-events-none" style={{ transformStyle: 'preserve-3d' }} />

        <div ref={(el) => { shapesRef.current[1] = el; }} className="absolute top-[20%] right-[5%] w-8 h-8 rounded-full border-2 border-vare-gold/15 pointer-events-none" style={{ transformStyle: 'preserve-3d' }} />

        <div ref={(el) => { shapesRef.current[2] = el; }} className="absolute top-[45%] left-[2%] w-0 h-0 pointer-events-none" style={{ borderLeft: '14px solid transparent', borderRight: '14px solid transparent', borderBottom: '24px solid rgba(124,77,187,0.1)', transformStyle: 'preserve-3d' }} />

        <div ref={(el) => { shapesRef.current[3] = el; }} className="absolute top-[60%] right-[4%] w-12 h-12 border-2 border-vare-purple/10 pointer-events-none" style={{ transformStyle: 'preserve-3d' }} />

        <div ref={(el) => { shapesRef.current[4] = el; }} className="absolute bottom-[12%] left-[8%] w-6 h-6 rounded-full border-2 border-vare-gold/12 pointer-events-none" style={{ transformStyle: 'preserve-3d' }} />

        <div ref={(el) => { shapesRef.current[5] = el; }} className="absolute bottom-[18%] right-[10%] w-0 h-0 pointer-events-none" style={{ borderLeft: '10px solid transparent', borderRight: '10px solid transparent', borderBottom: '18px solid rgba(124,77,187,0.08)', transformStyle: 'preserve-3d' }} />

        <div ref={(el) => { shapesRef.current[6] = el; }} className="absolute top-[30%] right-[18%] w-16 h-16 pointer-events-none" style={{ transformStyle: 'preserve-3d' }}>
          <div className="absolute inset-0 border-2 border-vare-purple/10 rotate-[30deg] rounded-sm" />
          <div className="absolute inset-2 border-2 border-vare-purple/[0.07] rotate-[60deg] rounded-sm" />
          <div className="absolute inset-4 border-2 border-vare-gold/[0.07] rotate-[90deg] rounded-sm" />
        </div>

        <div ref={(el) => { shapesRef.current[7] = el; }} className="absolute bottom-[28%] right-[22%] w-10 h-10 pointer-events-none" style={{ transformStyle: 'preserve-3d' }}>
          <div className="absolute inset-0 border-2 border-vare-purple/10 rotate-45" />
          <div className="absolute inset-2 border-2 border-vare-purple/[0.07]" />
        </div>
      </>

      <div className="relative z-10">
        {/* Main Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
            {/* Left Side - Heading */}
            <div className="section-title">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8 leading-tight">
                We're a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] via-pink-400 to-[#FF48A5] animate-pulse">creative agency</span> driven by design
              </h2>
            </div>

            {/* Right Side - Content and Stats */}
            <div className="section-content">
              {/* Description Text */}
              <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-12 font-medium">
                Strategy, and storytelling. Our mission is to help brands stand out through bold ideas, thoughtful design, and impactful digital experiences.
              </p>

              {/* Stats in Cross Pattern - UNIQUE DESIGN */}
              <div ref={gridRef} className="stats-grid relative w-full h-96 flex items-center justify-center">
                {/* Animated Horizontal Line */}
                <div
                  ref={lineHRef}
                  className="absolute w-full h-px top-1/2 -translate-y-1/2"
                  style={{
                    backgroundImage: 'linear-gradient(90deg, transparent, #7c4dbb, transparent)',
                    backgroundSize: '200% 100%',
                    filter: 'drop-shadow(0 0 10px rgba(124, 77, 187, 0.5))'
                  }}
                />

                {/* Animated Vertical Line */}
                <div
                  ref={lineVRef}
                  className="absolute h-full w-px left-1/2 -translate-x-1/2"
                  style={{
                    backgroundImage: 'linear-gradient(180deg, transparent, #7c4dbb, transparent)',
                    backgroundSize: '100% 200%',
                    filter: 'drop-shadow(0 0 10px rgba(124, 77, 187, 0.5))'
                  }}
                />

                {/* Stats positioned in cross */}
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Top - Stat 1 */}
                  <div className="stat-item group absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer">
                    <div className="relative mb-3">
                      <div className="stat-glow absolute -inset-4 bg-gradient-to-r from-vare-purple/50 to-blue-500/50 rounded-full blur-lg opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-vare-purple/30 to-blue-500/20 border border-vare-purple/50 group-hover:border-vare-purple transition-all">
                        {getIcon('zap')}
                      </div>
                    </div>
                    <div className="stat-number-0 text-3xl md:text-4xl font-black text-white mb-2">0+</div>
                    <div className="text-xs md:text-sm text-white/60 font-semibold uppercase tracking-widest whitespace-nowrap text-center">{stats[0].label}</div>
                  </div>

                  {/* Right - Stat 2 */}
                  <div className="stat-item group absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer pr-8">
                    <div className="relative mb-3">
                      <div className="stat-glow absolute -inset-4 bg-gradient-to-r from-blue-500/50 to-vare-gold/50 rounded-full blur-lg opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/30 to-vare-gold/20 border border-blue-500/50 group-hover:border-blue-400 transition-all">
                        {getIcon('trending')}
                      </div>
                    </div>
                    <div className="stat-number-1 text-3xl md:text-4xl font-black text-white mb-2">0%</div>
                    <div className="text-xs md:text-sm text-white/60 font-semibold uppercase tracking-widest whitespace-nowrap text-center">{stats[1].label}</div>
                  </div>

                  {/* Bottom - Stat 3 */}
                  <div className="stat-item group absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer">
                    <div className="relative mb-3">
                      <div className="stat-glow absolute -inset-4 bg-gradient-to-r from-vare-gold/50 to-vare-purple/50 rounded-full blur-lg opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-vare-gold/30 to-vare-purple/20 border border-vare-gold/50 group-hover:border-vare-gold transition-all">
                        {getIcon('code')}
                      </div>
                    </div>
                    <div className="stat-number-2 text-3xl md:text-4xl font-black text-white mb-2">0+</div>
                    <div className="text-xs md:text-sm text-white/60 font-semibold uppercase tracking-widest whitespace-nowrap text-center">{stats[2].label}</div>
                  </div>

                  {/* Left - Stat 4 */}
                  <div className="stat-item group absolute left-0 top-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer pl-8">
                    <div className="relative mb-3">
                      <div className="stat-glow absolute -inset-4 bg-gradient-to-r from-vare-purple/50 to-blue-500/50 rounded-full blur-lg opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-vare-purple/30 to-blue-500/20 border border-vare-purple/50 group-hover:border-vare-purple transition-all">
                        {getIcon('search')}
                      </div>
                    </div>
                    <div className="stat-number-3 text-3xl md:text-4xl font-black text-white mb-2">0+</div>
                    <div className="text-xs md:text-sm text-white/60 font-semibold uppercase tracking-widest whitespace-nowrap text-center">{stats[3].label}</div>
                  </div>

                  {/* Center - Pulsing Orb */}
                  <div className="absolute flex items-center justify-center">
                    <div className="absolute w-6 h-6 bg-vare-purple rounded-full animate-pulse" />
                    <div className="absolute w-6 h-6 bg-vare-purple rounded-full animate-pulse" style={{ animationDelay: '0.5s', opacity: 0.5 }} />
                    <div className="absolute w-2 h-2 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.8)]" />
                  </div>

                  {/* Floating Particles */}
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="floating-particle absolute w-1 h-1 bg-vare-purple rounded-full"
                      style={{
                        left: `${25 + i * 12}%`,
                        top: `${15 + (i % 3) * 20}%`,
                        opacity: 0.6
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Infinite Looping Text Section */}
        <div className="relative w-full mt-20 pt-12 border-t border-white/10">
          <div className="overflow-hidden py-6">
            <div className="looping-text flex gap-8 md:gap-16 whitespace-nowrap">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex gap-8 md:gap-16">
                  {skills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-4 text-white/80 font-semibold text-sm md:text-base flex-shrink-0 hover:text-[#EC008C] transition-all duration-300 hover:scale-105 cursor-pointer"
                    >
                      <span className="text-[#EC008C]/60 group-hover:text-[#FF48A5] transition-colors">●</span>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <br></br>
       <div className="text-center mt-20">
          <p className="text-white/30 text-sm font-medium uppercase tracking-widest">
            Continuously evolving. Always improving.
          </p>
        </div>
    </section>
  );
}


// ==================== SECTION: FAQ DATA ====================
const faqItems = [
  { q: 'How long does it take to design and develop a website?', a: 'Our typical website projects take 2-6 weeks depending on complexity. A simple brochure site can be delivered in as little as 1 week, while complex web applications with custom functionality may take 8-12 weeks. We always provide a detailed timeline before starting.' },
  { q: 'Do you offer ongoing maintenance and support?', a: 'Yes, we offer flexible maintenance plans to keep your website secure, fast, and up-to-date. Our plans include regular updates, security patches, performance monitoring, content updates, and priority support. We offer monthly and annual plans to suit every budget.' },
  { q: 'What is your design process like?', a: 'Our process starts with a discovery phase where we learn about your business goals and audience. We then move to wireframing, visual design, development, testing, and launch. You will receive regular updates and opportunities for feedback at every stage of the process.' },
  { q: 'Can you redesign my existing website?', a: 'Absolutely! We specialize in website redesigns that modernize your online presence while preserving your brand identity. We analyze your current site, identify areas for improvement, and create a fresh design that improves user experience, performance, and conversion rates.' },
  { q: 'Do you provide SEO services with web design?', a: 'Yes, every website we build includes foundational SEO setup including meta tags, schema markup, sitemap, and optimized page structure. We also offer advanced SEO packages with content strategy, keyword research, link building, and ongoing optimization to improve your search rankings.' },
  { q: 'What technologies do you use for development?', a: 'We use modern, industry-standard technologies including React, Next.js, Node.js, TypeScript, and Tailwind CSS for front-end development. For back-end, we work with various platforms including WordPress, Shopify, and custom solutions built with Prisma and PostgreSQL.' },
];


// ==================== SECTION: TESTIMONIALS DATA ====================
const testimonials = [
  { name: 'Lisa Jo Davis', role: 'Founder, Healing Light With Lisa Jo', text: 'VareWeb transformed our online presence completely. The team delivered beyond our expectations with a stunning website that drives real results for our business. Their attention to detail is unmatched.', rating: 5 },
  { name: 'Rachel Kennard', role: 'Co-Founder Exotic Dent Works', text: 'Working with VareWeb was an absolute pleasure. Their attention to detail and creative approach helped us stand out in a crowded market. Revenue increased by 200% within three months of launch.', rating: 5 },
  { name: 'Todd Garner', role: 'Co-Founder, Viara Journeys', text: 'The results speak for themselves. Our conversions increased by 300% after the redesign. Best investment we have made for our digital presence. The team was professional and responsive throughout.', rating: 5 },
];

// ==================== SECTION: TESTIMONIALS + FAQ (Split Layout) ====================
function TestimonialsAndFAQSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardContentRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const isDraggingCard = useRef(false);
  const dragStartX = useRef(0);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const dragThreshold = useRef(0);

  const goTo = useCallback((index: number, direction?: 'left' | 'right') => {
    if (index < 0) index = testimonials.length - 1;
    if (index >= testimonials.length) index = 0;
    const dir = direction || (index > active ? 'left' : 'right');
    const content = cardContentRef.current;
    if (!content) return;
    gsap.to(content, {
      x: dir === 'left' ? -60 : 60, opacity: 0, duration: 0.35, ease: 'power2.in',
      onComplete: () => {
        setActive(index);
        gsap.set(content, { x: dir === 'left' ? 60 : -60, opacity: 0 });
        gsap.to(content, { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' });
      },
    });
  }, [active]);

  useEffect(() => {
    autoPlayRef.current = setInterval(() => { goTo(active + 1, 'left'); }, 5000);
    return () => { if (autoPlayRef.current) clearInterval(autoPlayRef.current); };
  }, [active, goTo]);

  const resetAutoPlay = useCallback(() => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(() => { goTo(active + 1, 'left'); }, 5000);
  }, [active, goTo]);

  const prev = useCallback(() => { goTo(active - 1, 'right'); resetAutoPlay(); }, [active, goTo, resetAutoPlay]);
  const next = useCallback(() => { goTo(active + 1, 'left'); resetAutoPlay(); }, [active, goTo, resetAutoPlay]);

  const handleCardDragStart = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    isDraggingCard.current = true;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    dragStartX.current = clientX;
    dragThreshold.current = 0;
  }, []);

  const handleCardDragMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isDraggingCard.current) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    dragThreshold.current = clientX - dragStartX.current;
  }, []);

  const handleCardDragEnd = useCallback(() => {
    if (!isDraggingCard.current) return;
    isDraggingCard.current = false;
    if (Math.abs(dragThreshold.current) > 50) {
      if (dragThreshold.current < 0) next(); else prev();
    }
  }, [next, prev]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const faqHeader = sectionRef.current?.querySelector('.section-header');
      if (faqHeader) {
        gsap.fromTo(
          faqHeader,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
        );
      }

      const faqItems = sectionRef.current?.querySelectorAll('.faq-item');
      if (faqItems && faqItems.length) {
        gsap.fromTo(
          faqItems,
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' } }
        );
      }

      const testimonialWrapper = sectionRef.current?.querySelector('.testimonial-card-wrapper');
      if (testimonialWrapper) {
        gsap.fromTo(
          testimonialWrapper,
          { y: 50, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out', delay: 0.2, scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
        );
      }
    }, sectionRef.current!);
    return () => ctx.revert();
  }, []);

  const t = testimonials[active];

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 relative overflow-hidden bg-[#0a0612]">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 mesh-gradient-dark opacity-40" />
      <div className="absolute inset-0 bg-[#0a0612]/60 backdrop-blur-3xl" />

      {/* Floating translucent 3D shapes */}
      <div className="absolute top-[8%] left-[5%] w-20 h-20 rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(124,77,187,0.4), rgba(124,77,187,0.1))', animation: 'float-slow 18s ease-in-out infinite' }} />
      <div className="absolute top-[20%] right-[8%] w-16 h-16 opacity-10 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.3), rgba(245,158,11,0.05))', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', animation: 'floatShape3 22s ease-in-out infinite 2s' }} />
      <div className="absolute bottom-[15%] left-[12%] w-24 h-24 opacity-[0.06] pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(139,92,246,0.05))', borderRadius: '30%', animation: 'floatShape2 25s ease-in-out infinite 4s' }} />
      <div className="absolute top-[60%] right-[15%] w-14 h-14 rounded-full opacity-[0.08] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.4), rgba(16,185,129,0.1))', animation: 'float-slow 20s ease-in-out infinite reverse' }} />
      <div className="absolute bottom-[30%] right-[25%] w-10 h-10 opacity-[0.07] pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(124,77,187,0.3), rgba(124,77,187,0.05))', borderRadius: '4px', animation: 'floatShape1 16s ease-in-out infinite 3s' }} />
      <div className="absolute top-[40%] left-[20%] w-12 h-12 opacity-[0.05] pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.25), rgba(236,72,153,0.15))', borderRadius: '30%', animation: 'floatShape3 24s ease-in-out infinite 1s reverse' }} />

      {/* Keyframes for section shapes */}
      <style>{`
        @keyframes floatShape1 { 0%, 100% { transform: translateY(0) translateX(0) rotate(0deg); } 50% { transform: translateY(-25px) translateX(10px) rotate(180deg); } }
        @keyframes floatShape2 { 0%, 100% { transform: translateY(0) translateX(0) rotate(0deg); } 33% { transform: translateY(-18px) translateX(-12px) rotate(120deg); } 66% { transform: translateY(-30px) translateX(8px) rotate(240deg); } }
        @keyframes floatShape3 { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-35px) rotate(-90deg); } }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="section-header text-center mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/[0.03] text-[#FF48A5] text-xs font-bold uppercase tracking-widest mb-6 border border-white/[0.08]">
             Client Success
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            Trusted by Leaders <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#FF48A5]">& Creators</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
            Hear from our delighted customers and find answers to frequently asked questions.
          </p>
        </div>

        {/* Split layout: FAQ left, Testimonial right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* LEFT: FAQ Accordion with glass-morphism */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-vare-purple/20 flex items-center justify-center border border-white/10">
                <FileText className="w-5 h-5 text-vare-purple-light" />
              </div>
              General Inquiries
            </h3>
            {faqItems.map((faq, i) => (
              <div
                key={i}
                className="faq-item rounded-2xl overflow-hidden bg-white/[0.03] border border-white/5 hover:border-white/10 hover:bg-white/[0.05] transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-base font-bold text-white/80 pr-4 leading-relaxed">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-vare-purple-light flex-shrink-0 transition-transform duration-300 ${
                      openFaq === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{
                    maxHeight: openFaq === i ? '400px' : '0px',
                    opacity: openFaq === i ? 1 : 0,
                  }}
                >
                  <p className="px-6 pb-6 text-sm text-white/40 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Testimonial Card — clean glass design */}
          <div className="testimonial-card-wrapper">
            <div className="relative rounded-[32px] glass-card border-white/5 overflow-hidden">
              <div
                className="relative p-8 sm:p-10 cursor-grab select-none overflow-hidden"
                onMouseDown={handleCardDragStart}
                onMouseMove={handleCardDragMove}
                onMouseUp={handleCardDragEnd}
                onMouseLeave={handleCardDragEnd}
                onTouchStart={handleCardDragStart}
                onTouchMove={handleCardDragMove}
                onTouchEnd={handleCardDragEnd}
              >
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-36 h-36 bg-vare-gold/5 rounded-full blur-3xl" />

                <div className="relative">
                  {/* Section label */}
                  <h3 className="text-vare-purple/60 text-sm font-medium uppercase tracking-wider mb-6">Client Testimonial</h3>

                  <Quote className="w-8 h-8 text-vare-gold/40 mb-5" />

                  {/* Animated content */}
                  <div ref={cardContentRef}>
                    <div className="flex gap-1 mb-6">
                      {[...Array(t.rating)].map((_, j) => (
                        <Star key={j} className="w-5 h-5 text-vare-gold fill-vare-gold" />
                      ))}
                    </div>
                    <p className="text-white text-xl sm:text-2xl font-medium leading-relaxed mb-10 italic">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white font-bold text-xl shadow-2xl border border-white/20">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-bold text-lg">{t.name}</p>
                        <p className="text-vare-purple-light text-xs font-bold uppercase tracking-widest">{t.role}</p>
                      </div>
                    </div>
                  </div>

                  {/* Arrows */}
                  <div className="flex items-center gap-3 mt-8">
                    <button
                      onClick={prev}
                      className="w-10 h-10 rounded-full bg-vare-purple/[0.08] border border-vare-purple/15 flex items-center justify-center text-vare-purple hover:bg-vare-purple/15 hover:border-vare-purple/30 transition-all duration-300"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={next}
                      className="w-10 h-10 rounded-full bg-vare-purple/[0.08] border border-vare-purple/15 flex items-center justify-center text-vare-purple hover:bg-vare-purple/15 hover:border-vare-purple/30 transition-all duration-300"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    {/* Dots */}
                    <div className="flex items-center gap-1.5 ml-4">
                      {testimonials.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => { goTo(i); resetAutoPlay(); }}
                          className="h-1.5 rounded-full transition-all duration-500"
                          style={{
                            width: active === i ? '24px' : '8px',
                            backgroundColor: active === i ? '#3a1a70' : 'rgba(58,26,112,0.2)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== SECTION: CLIENT VIDEO REVIEWS ====================
const videoTestimonials = [
  {
    name: 'Lisa Jo Davis',
    role: 'Founder, Healing Light With Lisa Jo',
    quote: 'VareWeb transformed our online presence completely. Our conversion rates doubled within the first month of launching the new site.',
    gradient: 'from-purple-500 to-indigo-600',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840925/lisa-jo-davis-review_aey8d0.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/Untitled_2_b19sk4.webp',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/Untitled_2_b19sk4.webp',
  },
  {
    name: 'Rachel Kennard',
    role: 'Co-founder, Exotic Dent Works',
    quote: 'The team at VareWeb understood our vision perfectly. They delivered a website that exceeded all our expectations.',
    gradient: 'from-blue-500 to-teal-500',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840971/Webiste-Review-Vareweb_xpxdq4.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/Poster_t5l9wy.webp',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/Poster_t5l9wy.webp',
  },
  {
    name: 'Jarmaine Parris',
    role: 'Founder, StyleHub',
    quote: 'Working with VareWeb was the best investment we made for our brand. The ROI has been incredible.',
    gradient: 'from-teal-400 to-emerald-500',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840959/client-review_qkmuzs.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842369/frame-1-6_ppejbp.png',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842369/frame-1-6_ppejbp.png',
  },
  {
    name: 'Tony Kennard',
    role: 'Co-founder, Exotic Dent Works',
    quote: 'Their technical expertise combined with creative design skills makes VareWeb stand out from every other agency we\'ve worked with.',
    gradient: 'from-orange-500 to-red-500',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840962/uri_ifs___V_o8R7B_lFsXs6X-6wLepRp3U3oQR4Lb1mu2ndNiCCZyk_e5748p.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842370/tony_osxvwr.png',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842370/tony_osxvwr.png',
  },
  {
    name: 'Todd Garner',
    role: 'Co-founder, Viara Journeys',
    quote: 'From concept to launch, VareWeb was professional, responsive, and delivered beyond what we imagined possible.',
    gradient: 'from-pink-500 to-purple-500',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840936/Todd-Garner-Review_neylgu.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/Untitled-4_epbgn8.webp',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/Untitled-4_epbgn8.webp',
  },
  {
    name: 'Tiya Hopewell Cooper',
    role: 'Owner, Thompson Restaurants',
    quote: 'Our online orders increased by 300% after VareWeb redesigned our website. Absolutely phenomenal work.',
    gradient: 'from-indigo-500 to-blue-600',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840937/WhatsApp-Video-2025-11-22-at-01.11.35_567e97a3_ifyjnw.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/frame-1_7_ogum5g.png',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/frame-1_7_ogum5g.png',
  },
  {
    name: 'Bob Bowden',
    role: 'Founder Dino West Aventures',
    quote: 'Our online orders increased by 300% after VareWeb redesigned our website. Absolutely phenomenal work.',
    gradient: 'from-indigo-500 to-blue-600',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840924/dino-west-review_lf3byr.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/dino-west-review_q8gueu.jpg',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/dino-west-review_q8gueu.jpg',
  },
  {
    name: 'Peggie Smith',
    role: 'Founder ArtisticCreations',
    quote: 'Our online orders increased by 300% after VareWeb redesigned our website. Absolutely phenomenal work.',
    gradient: 'from-indigo-500 to-blue-600',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775843185/you_how_Vareweb_has_1_1_wdab1l.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842993/peggi_iqldfi.webp',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842993/peggi_iqldfi.webp',
  },
];

function ClientVideoReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<typeof videoTestimonials[0] | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Particle dots data (deterministic)
  const particles = [
    { id: 0, top: '8%', left: '12%', size: 3, opacity: 0.12, delay: '0s', duration: '18s' },
    { id: 1, top: '15%', left: '45%', size: 2, opacity: 0.08, delay: '1.5s', duration: '22s' },
    { id: 2, top: '25%', left: '78%', size: 4, opacity: 0.1, delay: '3s', duration: '20s' },
    { id: 3, top: '35%', left: '22%', size: 2, opacity: 0.06, delay: '0.5s', duration: '25s' },
    { id: 4, top: '45%', left: '65%', size: 3, opacity: 0.09, delay: '2s', duration: '19s' },
    { id: 5, top: '55%', left: '35%', size: 2, opacity: 0.07, delay: '4s', duration: '23s' },
    { id: 6, top: '65%', left: '88%', size: 3, opacity: 0.11, delay: '1s', duration: '21s' },
    { id: 7, top: '75%', left: '52%', size: 2, opacity: 0.05, delay: '3.5s', duration: '26s' },
    { id: 8, top: '85%', left: '15%', size: 4, opacity: 0.08, delay: '2.5s', duration: '17s' },
    { id: 9, top: '90%', left: '72%', size: 3, opacity: 0.06, delay: '0.8s', duration: '24s' },
    { id: 10, top: '20%', left: '92%', size: 2, opacity: 0.09, delay: '1.2s', duration: '20s' },
    { id: 11, top: '50%', left: '8%', size: 3, opacity: 0.07, delay: '2.8s', duration: '22s' },
    { id: 12, top: '70%', left: '42%', size: 2, opacity: 0.1, delay: '0.3s', duration: '18s' },
    { id: 13, top: '40%', left: '55%', size: 4, opacity: 0.05, delay: '3.2s', duration: '25s' },
    { id: 14, top: '10%', left: '30%', size: 2, opacity: 0.08, delay: '1.8s', duration: '21s' },
    { id: 15, top: '80%', left: '28%', size: 3, opacity: 0.06, delay: '4.2s', duration: '19s' },
    { id: 16, top: '5%', left: '60%', size: 2, opacity: 0.1, delay: '0.6s', duration: '23s' },
    { id: 17, top: '60%', left: '82%', size: 3, opacity: 0.07, delay: '2.2s', duration: '20s' },
    { id: 18, top: '30%', left: '5%', size: 2, opacity: 0.09, delay: '3.8s', duration: '24s' },
    { id: 19, top: '95%', left: '48%', size: 4, opacity: 0.05, delay: '1.5s', duration: '22s' },
  ];

  const handleVideoClick = (video: typeof videoTestimonials[0]) => {
    // Defensive: ensure click is not blocked by overlays
    setSelectedVideo(video);
    setIsPopupOpen(true);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header fades in from bottom on scroll
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          }
        );
      }

      // Video cards stagger in from bottom
      const videoCards = sectionRef.current?.querySelectorAll('.video-card');
      if (videoCards && videoCards.length) {
        gsap.fromTo(
          videoCards,
          { y: 40, opacity: 0, scale: 0.95 },
          {
            y: 0, opacity: 1, scale: 1,
            duration: 0.6, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
          }
        );
      }
    }, sectionRef.current!);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section ref={sectionRef} className="py-24 sm:py-32 relative overflow-hidden mesh-gradient-dark">
        <div className="absolute inset-0 bg-[#F5F5DC] backdrop-blur-3xl" />
        
        {/* Floating particle dots */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          {particles.map((p) => (
            <div
              key={p.id}
              className="absolute rounded-full"
              style={{
                top: p.top,
                left: p.left,
                width: p.size,
                height: p.size,
                opacity: p.opacity,
                background: 'radial-gradient(circle, rgba(124,77,187,0.5), rgba(124,77,187,0.2))',
                animation: `floatShape1 ${p.duration} ease-in-out infinite ${p.delay}`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div ref={headerRef} className="text-center mb-20 opacity-0">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-vare-purple/20 text-[#FF48A5] text-xs font-bold uppercase tracking-widest mb-6 border border-white/10">
              <Quote className="w-4 h-4 mr-2 text-vare-gold" />
              Social Proof
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-black mb-6">
              Client Video <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#FF48A5]">Reviews</span>
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
              Real stories from business leaders who scaled with VareWeb
            </p>
          </div>

          {/* Vertical Video Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
            {videoTestimonials.map((video, i) => (
              <div
                key={i}
                ref={(el) => { if(cardsRef.current) cardsRef.current[i] = el; }}
                className="video-card group cursor-pointer"
                tabIndex={0}
                role="button"
                aria-label={`Play video review by ${video.name}`}
                onClick={() => handleVideoClick(video)}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') handleVideoClick(video); }}
              >
                <div className="relative h-full glass-card rounded-[32px] overflow-hidden border border-white/10 transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20">
                  {/* Vertical Thumbnail Area (9:16) */}
                  <div className="relative aspect-[9/16] overflow-hidden bg-gradient-to-br from-[#1a1128] to-[#0a0612]">
                    {/* Thumbnail Image */}
                    <img 
                      src={video.thumbnailImage} 
                      alt={video.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0612] via-transparent to-transparent opacity-40" />
                    
                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-vare-purple group-hover:scale-110 group-hover:border-vare-purple-light transition-all duration-500 shadow-2xl">
                        <Play className="w-3 h-3 sm:w-6 sm:h-6 text-white ml-1 fill-white" />
                      </div>
                    </div>

                    {/* Bottom Info Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-6 bg-gradient-to-t from-[#0a0612] via-[#0a0612]/80 to-transparent">
                      <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-4">
                        <img
                          src={video.profileImage}
                          alt={video.name}
                          className="w-7 h-7 sm:w-10 sm:h-10 rounded-full object-cover border border-white/20 shadow-lg"
                        />
                        <div className="overflow-hidden">
                          <h4 className="text-white font-bold text-[10px] sm:text-sm truncate">{video.name}</h4>
                          <p className="text-white/50 text-[7px] sm:text-[10px] uppercase tracking-widest truncate">{video.role}</p>
                        </div>
                      </div>
                      <p className="text-white/70 text-[9px] sm:text-xs leading-relaxed line-clamp-2 sm:line-clamp-3 italic">
                        &ldquo;{video.quote}&rdquo;
                      </p>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute top-2 right-2 sm:top-4 sm:right-4 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[8px] sm:text-[10px] font-bold border border-white/10">
                      {String(2).padStart(2, '0')}:{String(30 + i * 7).padStart(2, '0')}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Popup */}
      {selectedVideo && (
        <VideoPopup
          isOpen={isPopupOpen}
          onClose={() => setIsPopupOpen(false)}
          video={selectedVideo}
        />
      )}
    </>
  );
}

// ==================== SECTION: WHY CHOOSE US (UNCHANGED) ====================
function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = usePrefersReducedMotion();

  const reasons = [
    { 
      icon: Shield, 
      title: 'Proven Results', 
      desc: 'We engineer digital dominance through data-driven strategies and elite architecture. Our portfolio spans 15,000+ successful projects that redefine industry standards.',
      image: '/proven_results_v2_1776982004092.png'
    },
    { 
      icon: Users, 
      title: 'Expert Team', 
      desc: 'Our collective of 50+ visionary designers and master developers work in perfect synchronicity to bring complex digital ecosystems to life.',
      image: '/expert_team_v2_1776982025234.png'
    },
    { 
      icon: Clock, 
      title: 'Fast Delivery', 
      desc: 'Speed is our competitive edge. We deploy high-performance, production-ready solutions in as little as 24 hours without ever sacrificing quality.',
      image: '/fast_delivery_bg_1776981179440.png'
    },
    { 
      icon: Zap, 
      title: 'Innovative Design', 
      desc: 'Pushing the boundaries of what is possible. We create futuristic, cinematic interfaces that capture attention and drive unmatched conversion rates.',
      image: '/innovative_design_bg_1776981258780.png'
    },
  ];

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.fromTo(
        '.reason-segment',
        { opacity: 0, x: 50 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 1, 
          stagger: 0.1, 
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%'
          }
        }
      );
    }, sectionRef.current!);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 bg-[#0a0612] relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 mesh-gradient-dark opacity-30" />
      <div className="absolute inset-0 bg-[#0a0612]/30 backdrop-blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-start mb-20">
          <div className="lg:w-1/2">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/[0.03] text-[#FF48A5] text-xs font-bold uppercase tracking-widest mb-6 border border-white/[0.08]">
               The Vare Difference
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-white leading-[1.1]">
              DIGITAL SOLUTIONS <br />
              BUILT FOR <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#FF48A5]">WHAT'S NEXT</span>
            </h2>
          </div>
          <div className="lg:w-1/2 lg:pt-12">
            <p className="text-white/40 text-lg md:text-xl font-medium max-w-xl leading-relaxed">
              VareWeb offers technical ecosystems tailored to the future demands of your industry — from high-performance web architecture to brand scaling — helping you optimize reach, reduce friction, and meet visionary goals.
            </p>
          </div>
        </div>

        {/* Accordion Layout */}
        <div className="flex flex-col md:flex-row gap-4 h-[600px] md:h-[500px]">
          {reasons.map((reason, i) => (
            <div
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`reason-segment relative group cursor-pointer overflow-hidden rounded-[2.5rem] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] 
                ${activeIndex === i ? 'flex-[4] md:flex-[5]' : 'flex-1 md:flex-[0.8] hover:flex-[1.2]'}`}
            >
              {/* Background Image */}
              <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-110">
                <img 
                  src={reason.image} 
                  alt={reason.title}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              </div>

              {/* Content Container */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                {/* Collapsed State: Vertical Text */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 
                  ${activeIndex === i ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                  <h3 className="text-white font-black uppercase tracking-[0.2em] whitespace-nowrap -rotate-90 text-sm md:text-base opacity-40 group-hover:opacity-100 transition-opacity">
                    {reason.title}
                  </h3>
                </div>

                {/* Expanded State Content */}
                <div className={`transition-all duration-700 delay-100 ${activeIndex === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6">
                    <reason.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-4 tracking-tight">
                    {reason.title}
                  </h3>
                  <p className="text-white/70 text-lg leading-relaxed max-w-md">
                    {reason.desc}
                  </p>
                </div>
              </div>

              {/* Active Indicator Bar */}
              <div className={`absolute bottom-0 left-0 h-1 bg-vare-purple-light transition-all duration-700 
                ${activeIndex === i ? 'w-full opacity-100' : 'w-0 opacity-0'}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== SECTION: LATEST FROM BLOG (UNCHANGED) ====================
function LatestBlogSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();
  const [blogs, setBlogs] = useState<{ id: string; title: string; excerpt: string; category: string; createdAt: string; slug?: string }[]>([]);

  useEffect(() => {
    fetch('/api/blogs?limit=3&status=PUBLISHED')
      .then((r) => r.json())
      .then((data) => setBlogs(data.data || data.posts || []))
      .catch(() => {
        setBlogs([
          { id: '1', title: 'How to Get Your Website Cited by AI Search Engines', excerpt: 'Learn the strategies to make your website visible in AI-powered search results.', category: 'SEO', createdAt: new Date().toISOString() },
          { id: '2', title: 'Why Modern Web Design Drives Business Growth', excerpt: 'Discover how investing in professional web design translates to measurable business results.', category: 'Web Design', createdAt: new Date().toISOString() },
          { id: '3', title: 'The Future of Digital Branding in 2025', excerpt: 'Explore emerging trends in branding and how to position your business for success.', category: 'Branding', createdAt: new Date().toISOString() },
        ]);
      });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const blogHeader = sectionRef.current?.querySelector('.blog-section-header');
      if (blogHeader) {
        gsap.fromTo(
          blogHeader,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
        );
      }

      // Staggered card animations
      const allCards = cardRefs.current.filter(Boolean);
      if (allCards.length) {
        gsap.fromTo(
          allCards,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }, stagger: 0.1 }
        );
      }

      if (reduced) return;

      // Hover effects for cards
      cardRefs.current.forEach((card) => {
        if (!card) return;

        card.addEventListener('mouseenter', () => {
          gsap.to(card.querySelector('.blog-image'), { y: -8, duration: 0.3, ease: 'power2.out' });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card.querySelector('.blog-image'), { y: 0, duration: 0.3, ease: 'power2.out' });
        });
      });
    });

    return () => ctx.revert();
  }, [reduced]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="blog-section-header mb-16">
          <span className="text-sm font-medium text-gray-500 uppercase tracking-wide block mb-4">Insights</span>
          <h2 className="text-5xl sm:text-6xl font-serif text-black mb-12" style={{ fontFamily: 'Georgia, serif' }}>
            Transform Your Digital Future
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {blogs.map((blog, i) => (
            <Link
              key={blog.id}
              ref={(el) => { if(cardRefs.current) cardRefs.current[i] = el; }}
              href={blog.slug ? `/blog/${blog.slug}` : '/blog'}
              className="blog-card group flex flex-col"
            >
              {/* Image Container */}
              <div className="blog-image mb-6 overflow-hidden rounded-sm bg-gray-200 aspect-[3/2] transition-all duration-300">
                <div className="w-full h-full bg-gradient-to-br from-gray-300 via-gray-200 to-gray-300 flex items-center justify-center">
                  <FileText className="w-12 h-12 text-gray-400" />
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow">
                {/* Meta information */}
                <p className="text-xs text-gray-500 mb-3 font-medium">
                  {formatDate(blog.createdAt)} · Author Name
                </p>

                {/* Title */}
                <h3 className="text-2xl font-serif text-black mb-3 leading-tight group-hover:text-gray-700 transition-colors duration-300" style={{ fontFamily: 'Georgia, serif' }}>
                  {blog.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                  {blog.excerpt}
                </p>

                {/* Read More Link */}
                <div className="inline-flex items-center text-black text-sm font-medium group-hover:translate-x-1 transition-transform duration-300">
                  Read more <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-start">
          <Link
            href="/blog"
            className="group inline-flex items-center px-6 py-3 text-sm font-medium border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
          >
            View more articles <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ==================== SECTION: NEXT LEVEL UNIQUE CONTACT FORM ====================
function NextLevelContactForm() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const formContainerRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const [captchaAnswer, setCaptchaAnswer] = useState<number>(0);
  const [captchaQuestion, setCaptchaQuestion] = useState<string>('');
  const [userCaptcha, setUserCaptcha] = useState<string>('');
  const [captchaError, setCaptchaError] = useState<boolean>(false);
  const router = useRouter();

  useEffect(() => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    setCaptchaQuestion(`${num1} + ${num2}`);
    setCaptchaAnswer(num1 + num2);
  }, []);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, ''); // keep only digits
    if (val.length <= 10) {
      setFormData({ ...formData, phone: val });
    }
  };

  const formatPhone = (val: string) => {
    if (!val) return '';
    const match = val.match(/^(\d{0,3})(\d{0,3})(\d{0,4})$/);
    if (!match) return val;
    if (match[2]) return `(${match[1]}) ${match[2]}${match[3] ? `-${match[3]}` : ''}`;
    if (match[1].length > 0) return `(${match[1]}`;
    return val;
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^a-zA-Z\s]/g, ''); // only alphabets and spaces
    setFormData({ ...formData, name: val });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        '.contact-title',
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      );

      // Form card 3D tilt on scroll
      const formCard = formContainerRef.current;
      if (formCard) {
        gsap.fromTo(
          formCard,
          { rotationY: -15, opacity: 0, z: -200 },
          {
            rotationY: 0,
            opacity: 1,
            z: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: { trigger: formCard, start: 'top 70%' },
          }
        );
      }

      // Animated grid lines
      gsap.to('.grid-line-h', {
        backgroundPosition: '200% center',
        duration: 6,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.grid-line-v', {
        backgroundPosition: 'center 200%',
        duration: 6,
        repeat: -1,
        ease: 'none',
      });

      // Floating orbs
      gsap.utils.toArray<HTMLElement>('.floating-orb').forEach((orb, idx) => {
        gsap.to(orb, {
          y: -60,
          x: Math.sin(idx) * 40,
          opacity: 0,
          duration: 5 + idx * 0.5,
          repeat: -1,
          ease: 'power1.inOut',
          delay: idx * 0.6,
        });
      });

      // Contact info cards hover animation
      document.querySelectorAll('.contact-info-card').forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -10,
            duration: 0.3,
            ease: 'power2.out',
          });
          gsap.to(card.querySelector('.info-icon'), {
            rotation: 360,
            duration: 0.6,
            ease: 'back.out',
          });
        });
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { y: 0, duration: 0.3 });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (parseInt(userCaptcha) !== captchaAnswer) {
      setCaptchaError(true);
      return;
    }
    setCaptchaError(false);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' });
        router.push('/thank-you');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <section ref={sectionRef} className="py-32 md:py-48 relative overflow-hidden" style={{ perspective: '1200px' }}>
      {/* Ultra Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0612] via-[#1a0f2e] to-[#0d0820]" />

      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid-line-h absolute w-full h-px top-1/3 bg-gradient-to-r from-transparent via-vare-purple to-transparent" style={{ backgroundSize: '200% 100%' }} />
        <div className="grid-line-v absolute h-full w-px left-1/3 bg-gradient-to-b from-transparent via-blue-500 to-transparent" style={{ backgroundSize: '100% 200%' }} />
      </div>

      {/* Animated Orbs with Multiple Layers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="floating-orb absolute rounded-full blur-[80px]"
            style={{
              width: `${100 + i * 40}px`,
              height: `${100 + i * 40}px`,
              left: `${20 + i * 12}%`,
              top: `${10 + (i % 3) * 30}%`,
              background: [
                'radial-gradient(circle, rgba(124,77,187,0.3), transparent)',
                'radial-gradient(circle, rgba(59,130,246,0.3), transparent)',
                'radial-gradient(circle, rgba(245,158,11,0.2), transparent)',
              ][i % 3],
              opacity: 0.4 + (i % 2) * 0.3,
            }}
          />
        ))}
      </div>

      {/* Glowing Accent Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-1/2 h-px bg-gradient-to-r from-vare-purple/50 to-transparent shadow-[0_0_20px_rgba(124,77,187,0.5)]" />
        <div className="absolute bottom-1/3 right-0 w-1/2 h-px bg-gradient-to-l from-blue-500/50 to-transparent shadow-[0_0_20px_rgba(59,130,246,0.5)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Title */}
        <div className="contact-title mb-20 text-center">
          <div className="inline-block mb-6">
            <span className="relative inline-flex items-center px-6 py-2 rounded-full bg-gradient-to-r from-vare-purple/20 to-blue-500/20 border border-vare-purple/50 text-[#FF48A5] text-xs font-black uppercase tracking-[0.2em] backdrop-blur-xl">
              <span className="absolute -left-2 w-2 h-2 bg-vare-gold rounded-full animate-pulse" />
              Let's Build Together
              <span className="absolute -right-2 w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[1.1]">
            Transform Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#FF48A5] animate-pulse">Vision Into Reality</span>
          </h2>
          <p className="text-white/70 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed font-medium">
            Every project starts with a conversation. Share your vision and let's create something extraordinary together that will captivate your audience.
          </p>
        </div>

        {/* Main Form Section */}
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Left Column - Contact Info with Animated Cards */}
          <div className="space-y-6 lg:col-span-1">
            {[
              { icon: Mail, title: 'Email Us', text: 'contact@vareweb.com', color: 'from-vare-purple-light to-blue-400', delay: '0s' },
              { icon: Phone, title: 'Call Us', text: '+1 (469) 466-6031', color: 'from-blue-400 to-vare-gold', delay: '0.1s' },
              { icon: MapPin, title: 'Visit Us', text: '163 Town Pl, Fairview, TX 75069, United States', color: 'from-vare-gold to-vare-purple-light', delay: '0.2s' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="contact-info-card p-6 rounded-2xl bg-white/[0.08] backdrop-blur-lg border border-white/10 hover:border-white/30 transition-all duration-500 group cursor-pointer relative overflow-hidden"
                style={{ transitionDelay: item.delay }}
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-all duration-500" style={{ backgroundImage: `linear-gradient(135deg, rgb(124,77,187), rgb(59,130,246))` }} />
                <div className="relative z-10">
                  <div className={`info-icon w-12 h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-white/60 group-hover:text-white/80 transition-colors duration-300 text-sm">{item.text}</p>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundImage: `linear-gradient(90deg, rgb(124,77,187), rgb(59,130,246))` }} />
              </div>
            ))}
          </div>

          {/* Right Column - Ultra Spicy Form */}
          <div className="lg:col-span-2">
            <div
              ref={formContainerRef}
              className="relative p-10 rounded-3xl bg-white/[0.08] backdrop-blur-2xl border border-white/20 shadow-2xl overflow-hidden group"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-vare-purple/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-all duration-500" />

              {/* Glowing border effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-vare-purple/50 to-blue-500/50 rounded-3xl opacity-0 group-hover:opacity-40 blur transition-all duration-500 -z-10" />

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 relative z-10">
                {/* Row 1: Name & Email */}
                <div className="grid md:grid-cols-2 gap-5">
                  {/* Name Input */}
                  <div className="form-input-wrapper group">
                    <label className="block text-xs font-black text-white/80 mb-3 uppercase tracking-[0.15em]">Full Name</label>
                    <div className="relative">
                      <div className={`absolute inset-0 bg-gradient-to-r from-vare-purple/20 to-blue-500/20 rounded-xl transition-all duration-300 blur ${
                        focusedField === 'name' ? 'opacity-100' : 'opacity-0'
                      }`} />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={handleNameChange}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="John Doe"
                        className="relative w-full px-5 py-4 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 focus:outline-none focus:border-vare-purple-light transition-all duration-300 font-medium text-sm focus:bg-white/10 focus:shadow-[0_0_20px_rgba(124,77,187,0.3)]"
                      />
                      <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-vare-purple-light to-blue-400 rounded-full transition-all duration-300 ${
                        focusedField === 'name' ? 'w-full' : 'w-0'
                      }`} />
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div className="form-input-wrapper group">
                    <label className="block text-xs font-black text-white/80 mb-3 uppercase tracking-[0.15em]">Phone Number</label>
                    <div className="relative">
                      <div className={`absolute inset-0 bg-gradient-to-r from-blue-500/20 to-vare-gold/20 rounded-xl transition-all duration-300 blur ${
                        focusedField === 'phone' ? 'opacity-100' : 'opacity-0'
                      }`} />
                      <input
                        type="text"
                        value={formatPhone(formData.phone)}
                        onChange={handlePhoneChange}
                        onFocus={() => setFocusedField('phone')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="(123) 456-7890"
                        className="relative w-full px-5 py-4 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 focus:outline-none focus:border-blue-400 transition-all duration-300 font-medium text-sm focus:bg-white/10 focus:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                      />
                      <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-400 to-vare-gold rounded-full transition-all duration-300 ${
                        focusedField === 'phone' ? 'w-full' : 'w-0'
                      }`} />
                    </div>
                  </div>
                </div>

                {/* Row 1.5: Email (Full Width or grouped) */}
                <div className="grid md:grid-cols-2 gap-5">
                  {/* Email Input */}
                  <div className="form-input-wrapper group md:col-span-2">
                    <label className="block text-xs font-black text-white/80 mb-3 uppercase tracking-[0.15em]">Email Address</label>
                    <div className="relative">
                      <div className={`absolute inset-0 bg-gradient-to-r from-blue-500/20 to-vare-gold/20 rounded-xl transition-all duration-300 blur ${
                        focusedField === 'email' ? 'opacity-100' : 'opacity-0'
                      }`} />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="john@example.com"
                        className="relative w-full px-5 py-4 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 focus:outline-none focus:border-blue-400 transition-all duration-300 font-medium text-sm focus:bg-white/10 focus:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                      />
                      <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-400 to-vare-gold rounded-full transition-all duration-300 ${
                        focusedField === 'email' ? 'w-full' : 'w-0'
                      }`} />
                    </div>
                  </div>
                </div>

                {/* Row 2: Company & Service */}
                <div className="grid md:grid-cols-2 gap-5">
                  {/* Company Input */}
                  <div className="form-input-wrapper group">
                    <label className="block text-xs font-black text-white/80 mb-3 uppercase tracking-[0.15em]">Company</label>
                    <div className="relative">
                      <div className={`absolute inset-0 bg-gradient-to-r from-vare-purple/20 to-vare-gold/20 rounded-xl transition-all duration-300 blur ${
                        focusedField === 'company' ? 'opacity-100' : 'opacity-0'
                      }`} />
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        onFocus={() => setFocusedField('company')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Your Company"
                        className="relative w-full px-5 py-4 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 focus:outline-none focus:border-vare-purple-light transition-all duration-300 font-medium text-sm focus:bg-white/10 focus:shadow-[0_0_20px_rgba(124,77,187,0.3)]"
                      />
                      <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-vare-purple-light to-vare-gold rounded-full transition-all duration-300 ${
                        focusedField === 'company' ? 'w-full' : 'w-0'
                      }`} />
                    </div>
                  </div>

                  {/* Service Dropdown */}
                  <div className="form-input-wrapper group">
                    <label className="block text-xs font-black text-white/80 mb-3 uppercase tracking-[0.15em]">Service Type</label>
                    <div className="relative">
                      <div className={`absolute inset-0 bg-gradient-to-r from-blue-500/20 to-vare-purple/20 rounded-xl transition-all duration-300 blur ${
                        focusedField === 'service' ? 'opacity-100' : 'opacity-0'
                      }`} />
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        onFocus={() => setFocusedField('service')}
                        onBlur={() => setFocusedField(null)}
                        className="relative w-full px-5 py-4 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-blue-400 transition-all duration-300 font-medium text-sm focus:bg-white/10 focus:shadow-[0_0_20px_rgba(59,130,246,0.3)] appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-[#0a0612]">Select service...</option>
                        <option value="web-design" className="bg-[#0a0612]">Web Design</option>
                        <option value="web-development" className="bg-[#0a0612]">Web Development</option>
                        <option value="branding" className="bg-[#0a0612]">Branding</option>
                        <option value="seo" className="bg-[#0a0612]">SEO Services</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
                      <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-400 to-vare-purple-light rounded-full transition-all duration-300 ${
                        focusedField === 'service' ? 'w-full' : 'w-0'
                      }`} />
                    </div>
                  </div>
                </div>

                {/* Message Field - Full Width */}
                <div className="form-input-wrapper group">
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-xs font-black text-white/80 uppercase tracking-[0.15em]">Message</label>
                    <span className="text-xs text-white/40">{formData.message.length}/500</span>
                  </div>
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-r from-vare-gold/20 to-blue-500/20 rounded-xl transition-all duration-300 blur ${
                      focusedField === 'message' ? 'opacity-100' : 'opacity-0'
                    }`} />
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value.slice(0, 500) })}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Tell us about your project goals and vision..."
                      rows={5}
                      className="relative w-full px-5 py-4 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 focus:outline-none focus:border-vare-gold transition-all duration-300 font-medium text-sm focus:bg-white/10 focus:shadow-[0_0_20px_rgba(245,158,11,0.3)] resize-none"
                    />
                    <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-vare-gold to-blue-400 rounded-full transition-all duration-300 ${
                      focusedField === 'message' ? 'w-full' : 'w-0'
                    }`} />
                  </div>
                </div>

                {/* CAPTCHA Field */}
                <div className="form-input-wrapper group">
                  <label className="block text-xs font-black text-white/80 mb-3 uppercase tracking-[0.15em]">Security Check: What is {captchaQuestion}?</label>
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-r from-vare-purple/20 to-blue-500/20 rounded-xl transition-all duration-300 blur ${
                      focusedField === 'captcha' ? 'opacity-100' : 'opacity-0'
                    }`} />
                    <input
                      type="text"
                      value={userCaptcha}
                      onChange={(e) => {
                        setUserCaptcha(e.target.value.replace(/\D/g, ''));
                        setCaptchaError(false);
                      }}
                      onFocus={() => setFocusedField('captcha')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Answer..."
                      className={`relative w-full px-5 py-4 rounded-xl bg-white/5 border ${captchaError ? 'border-red-500' : 'border-white/15'} text-white placeholder-white/30 focus:outline-none focus:border-vare-purple-light transition-all duration-300 font-medium text-sm focus:bg-white/10`}
                    />
                    {captchaError && <p className="text-red-400 text-xs mt-2">Incorrect answer. Please try again.</p>}
                  </div>
                </div>

                {/* Submit Button - Ultra Spicy */}
                <button
                  type="submit"
                  className="w-full mt-8 py-5 px-8 rounded-2xl font-black text-base uppercase tracking-[0.2em] text-white bg-gradient-to-r from-vare-purple-light via-blue-400 to-vare-gold hover:from-vare-purple hover:via-blue-500 hover:to-yellow-500 transition-all duration-300 shadow-xl hover:shadow-[0_0_60px_rgba(124,77,187,0.6)] transform hover:scale-110 hover:-rotate-1 group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <Rocket className="w-5 h-5 group-hover:rotate-45 transition-transform duration-500" />
                    Launch Your Project
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full animate-pulse" />
                </button>

                {/* Success Message */}
                {submitted && (
                  <div className="mt-6 p-6 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50 text-green-200 text-center font-bold flex items-center justify-center gap-3 animate-pulse">
                    <CheckCircle2 className="w-6 h-6" />
                    🎉 Message sent! We'll reach out shortly!
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== FLOATING 3D ELEMENTS (Global Page Decor) ====================
function FloatingElements() {
  const shapes = [
    { type: 'circle', size: 44, top: '3%', left: '7%', opacity: 0.08, duration: '20s', delay: '0s', bg: 'radial-gradient(circle, rgba(124,77,187,0.4), rgba(124,77,187,0.1))' },
    { type: 'square', size: 32, top: '12%', left: '92%', opacity: 0.06, duration: '25s', delay: '2s', bg: 'linear-gradient(135deg, rgba(124,77,187,0.3), rgba(124,77,187,0.1))' },
    { type: 'triangle', size: 38, top: '28%', left: '4%', opacity: 0.1, duration: '18s', delay: '4s', bg: 'linear-gradient(135deg, rgba(245,158,11,0.25), rgba(245,158,11,0.05))' },
    { type: 'circle', size: 52, top: '42%', left: '93%', opacity: 0.05, duration: '22s', delay: '1s', bg: 'radial-gradient(circle, rgba(139,92,246,0.4), rgba(139,92,246,0.1))' },
    { type: 'square', size: 26, top: '58%', left: '6%', opacity: 0.08, duration: '28s', delay: '3s', bg: 'linear-gradient(135deg, rgba(16,185,129,0.25), rgba(16,185,129,0.05))' },
    { type: 'triangle', size: 46, top: '72%', left: '90%', opacity: 0.07, duration: '24s', delay: '5s', bg: 'linear-gradient(135deg, rgba(236,72,153,0.25), rgba(236,72,153,0.05))' },
    { type: 'circle', size: 36, top: '85%', left: '11%', opacity: 0.06, duration: '19s', delay: '2s', bg: 'radial-gradient(circle, rgba(124,77,187,0.3), rgba(124,77,187,0.1))' },
    { type: 'hexagon', size: 30, top: '50%', left: '96%', opacity: 0.09, duration: '23s', delay: '4s', bg: 'linear-gradient(135deg, rgba(245,158,11,0.3), rgba(124,77,187,0.15))' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
      <style>{`
        @keyframes floatingShapeA {
          0%, 100% { transform: translateY(0) translateX(0) rotate(0deg); }
          25% { transform: translateY(-15px) translateX(8px) rotate(45deg); }
          50% { transform: translateY(-28px) translateX(-5px) rotate(180deg); }
          75% { transform: translateY(-10px) translateX(12px) rotate(270deg); }
        }
        @keyframes floatingShapeB {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-35px) rotate(-120deg); }
        }
        @keyframes floatingShapeC {
          0%, 100% { transform: translateY(0) translateX(0) rotate(0deg); }
          33% { transform: translateY(-22px) translateX(-10px) rotate(90deg); }
          66% { transform: translateY(-38px) translateX(6px) rotate(200deg); }
        }
      `}</style>
      {shapes.map((shape, i) => {
        const anim = i % 3 === 0 ? 'floatingShapeA' : i % 3 === 1 ? 'floatingShapeB' : 'floatingShapeC';
        const dir = i % 2 === 0 ? 'normal' : 'reverse';
        return (
          <div
            key={i}
            className="absolute"
            style={{
              top: shape.top,
              left: shape.left,
              width: shape.size,
              height: shape.size,
              opacity: shape.opacity,
              background: shape.bg,
              borderRadius: shape.type === 'circle' ? '50%' : shape.type === 'hexagon' ? '30%' : shape.type === 'triangle' ? '0' : '4px',
              clipPath: shape.type === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : undefined,
              animation: `${anim} ${shape.duration} ease-in-out infinite ${shape.delay}`,
              animationDirection: dir,
            }}
          />
        );
      })}
    </div>
  );
}

// ==================== CTA BANNER (3D Orbs + Mesh Gradient) ====================
function CTABannerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);
  const orb4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const orbs = [orb1Ref, orb2Ref, orb3Ref, orb4Ref];
      orbs.forEach((orbRef, i) => {
        if (!orbRef.current) return;
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            const speed = [0.15, -0.2, 0.1, -0.12][i] || 0.1;
            gsap.to(orbRef.current, {
              y: self.progress * speed * 300,
              x: Math.sin(self.progress * Math.PI * 2 + i) * 30,
              ease: 'none',
              force3D: true,
            });
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 overflow-hidden gradient-purple-dark">
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0" style={{
        background: `
          radial-gradient(at 30% 20%, rgba(139,92,246,0.3) 0%, transparent 50%),
          radial-gradient(at 70% 80%, rgba(245,158,11,0.15) 0%, transparent 50%),
          radial-gradient(at 50% 50%, rgba(124,77,187,0.2) 0%, transparent 60%),
          radial-gradient(at 80% 20%, rgba(16,185,129,0.1) 0%, transparent 40%),
          radial-gradient(at 20% 80%, rgba(236,72,153,0.08) 0%, transparent 40%),
          linear-gradient(135deg, #1a0533 0%, #2a1050 30%, #3a1a70 60%, #1a0533 100%)
        `
      }} />

      {/* 3D floating orbs with parallax */}
      <div ref={orb1Ref} className="absolute top-[10%] left-[5%] w-72 h-72 rounded-full opacity-20 blur-[60px] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.6), rgba(139,92,246,0.1), transparent 70%)' }} />
      <div ref={orb2Ref} className="absolute bottom-[5%] right-[10%] w-96 h-96 rounded-full opacity-15 blur-[80px] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.5), rgba(245,158,11,0.1), transparent 70%)' }} />
      <div ref={orb3Ref} className="absolute top-[40%] right-[20%] w-48 h-48 rounded-full opacity-20 blur-[50px] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.5), rgba(16,185,129,0.1), transparent 70%)' }} />
      <div ref={orb4Ref} className="absolute bottom-[30%] left-[25%] w-64 h-64 rounded-full opacity-15 blur-[70px] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.4), rgba(236,72,153,0.1), transparent 70%)' }} />

      {/* Spinning rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-white/[0.03] pointer-events-none" style={{ animation: 'spin 30s linear infinite' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-white/[0.04] pointer-events-none" style={{ animation: 'spin 20s linear infinite reverse' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-white/[0.05] pointer-events-none" style={{ animation: 'spin 15s linear infinite' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white/90 text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4 text-vare-gold" />
          Start Your Journey
        </div>
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight relative">
          <span className="absolute inset-0 -z-10 blur-3xl opacity-20 bg-gradient-to-r from-vare-gold via-yellow-300 to-vare-gold" />
          Ready to Build Something
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] via-pink-300 to-[#FF48A5] bg-[length:200%_auto]" style={{ animation: 'shimmer 3s linear infinite' }}>
            Extraordinary?
          </span>
        </h2>
        <p className="text-lg sm:text-xl text-white/50 mb-12 max-w-2xl mx-auto leading-relaxed">
          Join thousands of businesses that have transformed their digital presence with us. Your success story is just one conversation away.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/contact" className="group relative inline-flex items-center px-8 py-4 text-base font-semibold text-vare-purple-dark bg-white rounded-xl hover:shadow-2xl hover:shadow-white/30 transform hover:-translate-y-1.5 transition-all duration-300">
            <span className="relative z-10">Start Your Project</span>
            <ArrowRight className="ml-2 w-5 h-5 relative z-10 transform group-hover:translate-x-1 transition-transform duration-300" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-white to-yellow-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
          <Link href="/portfolio" className="inline-flex items-center px-8 py-4 text-base font-medium text-white border-2 border-white/20 rounded-xl hover:bg-white/10 hover:border-white/40 backdrop-blur-sm transition-all duration-300">
            View Our Work <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ==================== MAIN PAGE ====================
export default function HomePage() {
  return (
    <main className="relative w-full">
      <Navigation />
      <FloatingElements />
      <div className="relative w-full">
      <HeroSection />

      <SkillsExpertiseSection />

      <TrustedBySection />
      

      <ServicesSection />

      <PortfolioSection />

      <ProcessSection />

      <TestimonialsAndFAQSection />
      <ClientVideoReviewsSection />

      <WhyChooseUsSection />

      <LatestBlogSection />

      <NextLevelContactForm />

      {/* CTA Banner - Right Above Footer */}
      <CTABannerSection />

      </div>{/* end relative z-10 wrapper */}
    </main>
  );
}
