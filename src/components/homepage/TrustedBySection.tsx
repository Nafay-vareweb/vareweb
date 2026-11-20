'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Zap, Globe, Rocket, Layers, Cpu, Star, Target, Heart, Code, Database } from 'lucide-react';

export const companies = [
  { name: 'Google', icon: Globe, color: 'text-blue-400' },
  { name: 'Meta', icon: Layers, color: 'text-blue-500' },
  { name: 'Shopify', icon: Cpu, color: 'text-green-400' },
  { name: 'Upwork', icon: Target, color: 'text-emerald-400' },
  { name: 'Fiverr', icon: Star, color: 'text-green-500' },
  { name: 'Microsoft', icon: Code, color: 'text-cyan-400' },
  { name: 'Airbnb', icon: Heart, color: 'text-rose-400' },
  { name: 'Stripe', icon: Zap, color: 'text-purple-400' },
  { name: 'Vercel', icon: Rocket, color: 'text-black' },
  { name: 'AWS', icon: Database, color: 'text-amber-400' },
];

export default function TrustedBySection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const hovered = useRef(false);
  const visible = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    
    const cards = Array.from(track.children) as HTMLElement[];
    const gap = 24;
    const totalWidth = cards.reduce((acc, card) => acc + card.offsetWidth + gap, 0) / 4; // We have 4 sets

    const animation = gsap.to(track, {
      x: `-=${totalWidth}`,
      duration: 30,
      ease: "none",
      repeat: -1,
      onReverseComplete: () => {
        gsap.set(track, { x: 0 });
      }
    });

    const handleMouseEnter = () => animation.pause();
    const handleMouseLeave = () => animation.play();

    track.addEventListener('mouseenter', handleMouseEnter);
    track.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      animation.kill();
      track.removeEventListener('mouseenter', handleMouseEnter);
      track.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const allCo = [...companies, ...companies, ...companies, ...companies];

  return (
    <section ref={sectionRef} className="py-20 sm:py-20 bg-gray-50 dark:bg-[#0f0820] overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#633585]/10 rounded-full blur-[120px] opacity-50" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#EC008C]/5 rounded-full blur-[150px] opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12">
        <div className="flex flex-col items-center">
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#EC008C] to-transparent mb-6" />
          <h2 className="text-center text-sm font-black text-black dark:text-white/50 uppercase tracking-[0.4em] mb-3">Platforms We Build With</h2>
          <p className="text-2xl md:text-3xl font-black text-black dark:text-white text-center">
         Connected Technology for Modern Business <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">Growth</span>
          </p>
        </div>
      </div>

      <div className="overflow-hidden relative z-10 py-4" onMouseLeave={() => { hovered.current = false; }}>
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-gray-50 dark:from-[#0f0820] to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gray-50 dark:from-[#0f0820] to-transparent z-20 pointer-events-none" />

        <div ref={trackRef} className="flex gap-6 w-max" style={{ willChange: 'transform' }}>
          {allCo.map((co, i) => {
            const Icon = co.icon;
            return (
              <div key={i} onMouseEnter={() => { hovered.current = true; }} className="group flex-shrink-0 flex items-center gap-4 px-6 py-4 rounded-2xl bg-white dark:bg-white/[0.04] shadow-sm dark:shadow-none backdrop-blur-md border border-gray-200 dark:border-white/[0.08] cursor-default transition-all duration-500 hover:bg-gray-100 dark:hover:bg-white/[0.08] hover:border-[#EC008C]/20 hover:shadow-[0_20px_50px_rgba(236,0,140,0.1)]">
                <div className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-gray-100 dark:group-hover:bg-white/[0.08]">
                  <Icon className={`w-5 h-5 ${co.color} opacity-30 group-hover:opacity-100 transition-all duration-500`} />
                </div>
                <span className="text-base font-black text-black dark:text-white/50 group-hover:text-black dark:group-hover:text-white transition-all duration-500 tracking-tight">{co.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
