'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target, Users, Globe, TrendingUp } from 'lucide-react';
gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Target, num: 200, suffix: '+', label: 'Projects Completed' },
  { icon: Users, num: 98, suffix: '%', label: 'Client Satisfaction' },
  { icon: Globe, num: 15, suffix: '+', label: 'Countries Served' },
  { icon: TrendingUp, num: 5, suffix: 'M+', label: 'Revenue Generated', prefix: '$' },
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

function AnimatedCounter({ target, prefix = '', suffix = '' }: { target: number; prefix?: string; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          const obj = { v: 0 };
          gsap.to(obj, { v: target, duration: 2, ease: 'power2.out', onUpdate: () => setVal(Math.round(obj.v)) });
        },
      });
    });
    return () => ctx.revert();
  }, [target]);
  return <div ref={ref} className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">{prefix}{val}{suffix}</div>;
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.about-reveal').forEach((el) => {
        gsap.fromTo(el, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      });
    }, sectionRef.current!);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-24 sm:py-32 bg-white dark:bg-[#0a0612] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#633585]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#EC008C]/5 rounded-full blur-[120px]" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div>
            <div className="about-reveal">
              <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#EC008C]/10 border border-[#EC008C]/20 text-[#EC008C] text-xs font-bold uppercase tracking-widest mb-6">About VareWeb</span>
            </div>
            <h2 className="about-reveal text-3xl sm:text-4xl lg:text-5xl font-black text-black dark:text-white leading-tight mb-6">
              We Build Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">Experiences</span> That Drive Results
            </h2>
            <p className="about-reveal text-gray-700 dark:text-white/70 text-lg leading-relaxed mb-6">
              VareWeb was born from a simple belief: every business deserves a premium digital presence. We combine cutting-edge design with powerful automation to create websites and systems that don&apos;t just look stunning — they convert.
            </p>
            <p className="about-reveal text-gray-600 dark:text-white/70 text-lg leading-relaxed mb-8">
              From startups to established brands, we&apos;ve helped 200+ businesses across 15+ countries transform their online presence and achieve measurable growth through smart digital solutions.
            </p>
            {/* Timeline pills */}
            <div className="about-reveal flex flex-wrap gap-3">
              {['2020 • Founded', '2022 • 100+ Projects', '2024 • Global Reach', '2026 • AI-Powered'].map(t => (
                <span key={t} className="px-4 py-2 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] text-gray-500 dark:text-white/50 text-xs font-medium">{t}</span>
              ))}
            </div>
          </div>

          {/* Right - Stats + Floating Cards */}
          <div className="about-reveal">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="group p-6 rounded-2xl bg-white dark:bg-white/[0.04] shadow-sm dark:shadow-none border border-gray-100 dark:border-white/[0.08] backdrop-blur-sm hover:bg-gray-50 dark:hover:bg-white/[0.06] hover:border-[#EC008C]/20 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(236,0,140,0.1)]">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#EC008C]/20 to-[#633585]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-5 h-5 text-[#EC008C]" />
                    </div>
                    <AnimatedCounter target={s.num} prefix={s.prefix} suffix={s.suffix} />
                    <p className="text-gray-600 dark:text-white/50 text-xs font-medium uppercase tracking-wider mt-2">{s.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
         {/* Infinite Looping Text Section */}
        <div className="relative w-full mt-20 pt-12 border-t border-gray-200 dark:border-white/[0.08]">
          <div className="overflow-hidden py-6">
            <div className="looping-text flex gap-8 md:gap-16 whitespace-nowrap">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex gap-8 md:gap-16">
                  {skills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-4 text-gray-700 dark:text-white/80 font-semibold text-sm md:text-base flex-shrink-0 hover:text-[#EC008C] transition-all duration-300 hover:scale-105 cursor-pointer"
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
      <div className="text-center mt-20">
          <p className="text-gray-600 dark:text-white/50 text-sm font-medium uppercase tracking-widest">
            Continuously evolving. Always improving.
          </p>
        </div>
    </section>
  );
}
