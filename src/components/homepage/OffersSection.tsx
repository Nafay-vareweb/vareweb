'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Users, Clock, Zap } from 'lucide-react';
gsap.registerPlugin(ScrollTrigger);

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

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = false;

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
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
            start: 'top 70%',
          },
        }
      );
    }, sectionRef.current!);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 bg-white dark:bg-[#0a0612] relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 mesh-gradient-dark opacity-30" />
      <div className="absolute inset-0 bg-white/30 dark:bg-transparent backdrop-blur-md" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-start mb-20">
          <div className="lg:w-1/2">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-50 dark:bg-white/5 text-[#FF48A5] text-xs font-bold uppercase tracking-widest mb-6 border border-gray-200 dark:border-white/[0.08]">
              The Vare Difference
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-black dark:text-white leading-[1.1]">
              DIGITAL SOLUTIONS <br />
              BUILT FOR <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#FF48A5]">WHAT'S NEXT</span>
            </h2>
          </div>
          <div className="lg:w-1/2 lg:pt-12">
            <p className="text-gray-700 dark:text-white/60 text-lg md:text-xl font-medium max-w-xl leading-relaxed">
              VareWeb offers technical ecosystems tailored to the future demands of your industry — from high-performance web architecture to brand scaling — helping you optimize reach, reduce friction, and meet visionary goals.
            </p>
          </div>
        </div>

        {/* Accordion Layout */}
        <div className="flex flex-col md:flex-row gap-4 h-[800px] md:h-[500px]">
          {reasons.map((reason, i) => (
            <div
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`reason-segment relative group cursor-pointer overflow-hidden rounded-[2.5rem] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                activeIndex === i ? 'flex-[4] md:flex-[5]' : 'flex-1 md:flex-[0.8] hover:flex-[1.2]'
              }`}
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
                <div
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 ${
                    activeIndex === i ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                >
                  <h3 className="text-white dark:text-white font-black uppercase tracking-[0.2em] whitespace-nowrap md:rotate-90 text-sm md:text-base opacity-40 group-hover:opacity-100 transition-opacity">
                    {reason.title}
                  </h3>
                </div>

                {/* Expanded State Content */}
                <div className={`transition-all duration-700 delay-100 ${activeIndex === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  <div className="w-14 h-14 rounded-xl bg-gray-100 dark:bg-white/10 backdrop-blur-md border border-gray-200 dark:border-white/20 flex items-center justify-center mb-6">
                    <reason.icon className="w-6 h-6 text-black dark:text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-white dark:text-white mb-4 tracking-tight">{reason.title}</h3>
                  <p className="text-white/70 dark:text-white/70 text-lg leading-relaxed max-w-md">{reason.desc}</p>
                </div>
              </div>

              {/* Active Indicator Bar */}
              <div
                className={`absolute bottom-0 left-0 h-1 bg-vare-purple-light transition-all duration-700 ${
                  activeIndex === i ? 'w-full opacity-100' : 'w-0 opacity-0'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
