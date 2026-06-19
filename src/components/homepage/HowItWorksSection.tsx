'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Lightbulb, Code, Rocket } from 'lucide-react';
gsap.registerPlugin(ScrollTrigger);

const steps = [
  { icon: Phone, num: '01', title: 'Discovery Call', desc: 'We learn about your business goals, challenges, and vision in a free consultation.' },
  { icon: Lightbulb, num: '02', title: 'Strategy & Design', desc: 'Our team crafts a tailored strategy with wireframes, mockups, and a clear roadmap.' },
  { icon: Code, num: '03', title: 'Development Process', desc: 'We build your solution with clean code, regular updates, and collaborative feedback loops.' },
  { icon: Rocket, num: '04', title: 'Launch & Growth', desc: 'We deploy, optimize, and provide ongoing support to ensure continued growth.' },
];

export default function HowItWorksSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.step-card').forEach((el, i) => {
        gsap.fromTo(el, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: i * 0.15, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
      // Animate connecting line
      const line = ref.current?.querySelector('.connect-line') as HTMLElement;
      if (line) {
        gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: 'power2.out', scrollTrigger: { trigger: line, start: 'top 85%', once: true } });
      }
    }, ref.current!);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-24 sm:py-32 bg-gray-50 dark:bg-[#0f0820] relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#633585]/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#EC008C] to-transparent mx-auto mb-6" />
          <h2 className="text-sm font-black text-gray-400 dark:text-white/40 uppercase tracking-[0.4em] mb-4">Our Process</h2>
          <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white">
            How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">Works</span>
          </p>
        </div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="connect-line hidden lg:block absolute top-1/2 left-[8%] right-[8%] h-[2px] bg-gradient-to-r from-[#EC008C]/30 via-[#633585]/30 to-[#EC008C]/30 origin-left" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className={`step-card group relative overflow-hidden rounded-[2rem] border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] shadow-sm dark:shadow-none p-8 text-center transition-transform duration-500 hover:-translate-y-3 hover:border-[#EC008C]/20 ${index % 2 === 0 ? 'lg:-mt-8' : 'lg:mt-8'}`}
                >
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#EC008C]/10 blur-2xl pointer-events-none" />
                  <div className="relative mx-auto mb-6 flex h-[112px] w-[112px] items-center justify-center rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] shadow-lg shadow-[#EC008C]/5 transition-all duration-500 group-hover:border-[#EC008C]/30">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#EC008C]/20 to-[#633585]/20 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="w-7 h-7 text-[#EC008C]" />
                    </div>
                  </div>

                  <div className="inline-flex items-center justify-center rounded-full border border-[#EC008C]/20 bg-gray-50 dark:bg-white/5 px-3 py-2 text-[11px] uppercase tracking-[0.35em] text-[#EC008C] font-black mb-6">
                    {step.num}
                  </div>

                  <h3 className="text-xl font-black text-gray-900 dark:text-white mb-3 transition-colors duration-300 group-hover:text-[#EC008C]">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-500 dark:text-white/50 mx-auto max-w-[270px]">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
