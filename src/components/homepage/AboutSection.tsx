'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target, Users, Globe, TrendingUp } from 'lucide-react';
gsap.registerPlugin(ScrollTrigger);

export const stats = [
  { icon: Target, num: 200, suffix: '+', label: 'Projects Completed' },
  { icon: Users, num: 98, suffix: '%', label: 'Client Satisfaction' },
  { icon: Globe, num: 15, suffix: '+', label: 'Countries Served' },
  { icon: TrendingUp, num: 12, suffix: 'M+', label: 'Revenue Generated', prefix: '$' },
];
export const skills = [
    'Strategic Branding',
    'Senior Designer',
    'Years of experience',
    'UI/UX Design',
    'Digital Marketing',
    'Print Design',
    '500+ Customers',
    'Creative Excellence',
  ];

function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  // Render the real number in the initial HTML
  const [val, setVal] = useState(target);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    // Keep the final value for users who prefer reduced animation
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setVal(target);
      return;
    }

    const counter = { value: 0 };
    let tween: gsap.core.Tween | undefined;

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: 'top 85%',
      once: true,

      onEnter: () => {
        setVal(0);

        tween = gsap.to(counter, {
          value: target,
          duration: 2,
          ease: 'power2.out',

          onUpdate: () => {
            setVal(Math.round(counter.value));
          },

          onComplete: () => {
            // Ensure it always finishes on the exact target
            setVal(target);
          },
        });
      },
    });

    return () => {
      trigger.kill();
      tween?.kill();
    };
  }, [target]);

  return (
    <div
      ref={ref}
      className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]"
    >
      {prefix}
      {val}
      {suffix}
    </div>
  );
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
    <section ref={sectionRef} id="about" className="py-18 sm:py-20 bg-white dark:bg-[#0a0612] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#633585]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#EC008C]/5 rounded-full blur-[120px]" />
      </div>
      <div className="max-w-7xl mx-auto px-1 sm:px-6 lg:px-0 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left - Content */}
          <div>
            <div className="about-reveal">
              <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#EC008C]/10 border border-[#EC008C]/20 text-[#EC008C] text-xs font-bold uppercase tracking-widest mb-6">About Vareweb</span>
            </div>
            <h2 className="about-reveal text-3xl sm:text-4xl lg:text-5xl font-black text-black dark:text-white leading-tight mb-6">
           A Growth Partner, Not Just Another <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">Web Shop</span>
            </h2>
            <p className="about-reveal text-black dark:text-white/70 text-lg leading-relaxed mb-6">
              Vareweb started in Dallas in 2022 with a problem we kept seeing: businesses would pay for a beautiful website, launch it, and then watch the leads it generated sit unanswered in an inbox for days. A website that doesn't convert, and a lead that doesn't get followed up on, are the same lost sale. So instead of building just websites, we built the system around them.
            </p>
            <p className="about-reveal text-black dark:text-white/70 text-lg leading-relaxed mb-8">
             That means one team designs the site, writes the copy, handles the SEO, runs the campaigns, and wires up the GoHighLevel automation underneath it, so a new lead gets an instant reply, a nurture sequence, and a spot on your calendar without anyone on your staff lifting a finger.
            </p>
             <p className="about-reveal text-black dark:text-white/70 text-lg leading-relaxed mb-8">
           Since then, we've worked with 200+ businesses across 15+ countries, from med spas and dental clinics to restaurants, real estate teams, travel agencies, nonprofits, and eCommerce brands, and generated $12M+ in tracked client revenue along the way. We measure our own performance the same way we measure yours: by what actually gets booked.
            </p>
            {/* Timeline pills */}
            <div className="about-reveal flex flex-wrap gap-3">
              {['2022 • Founded in Dallas, TX', '2023 • 100+ Projects Shipped', '2024 • Global Client Base, 15+ Countries', '2025 • Web, Marketing & GHL Under One Roof'].map(t => (
                <span key={t} className="px-4 py-2 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] text-black/80 dark:text-white/50 text-xs font-medium">{t}</span>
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
                    <p className="text-black dark:text-white/50 text-xs font-medium uppercase tracking-wider mt-2">{s.label}</p>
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
                      className="flex items-center gap-4 text-black dark:text-white/80 font-semibold text-sm md:text-base flex-shrink-0 hover:text-[#EC008C] transition-all duration-300 hover:scale-105 cursor-pointer"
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
          <p className="text-black dark:text-white text-sm font-bold uppercase tracking-widest">
            Continuously evolving. Always improving.
          </p>
        </div>
    </section>
  );
}
