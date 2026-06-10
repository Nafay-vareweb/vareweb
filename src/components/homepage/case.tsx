// 'use client';
// import { useEffect, useRef, useState } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { TrendingUp, ArrowRight, ArrowLeft } from 'lucide-react';
// gsap.registerPlugin(ScrollTrigger);

// const cases = [
//   {
//     title: 'E-Commerce Revamp',
//     client: 'LuxeStyle',
//     before: '$12K/mo',
//     after: '$89K/mo',
//     growth: '+642%',
//     metric: 'Revenue',
//     tags: ['Shopify', 'SEO', 'UX Design'],
//     desc: 'Complete store redesign with conversion optimization that turned browsing into buying.',
//     image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=80',
//   },
//   {
//     title: 'SaaS Landing Page',
//     client: 'CloudSync',
//     before: '1.2% CTR',
//     after: '8.7% CTR',
//     growth: '+625%',
//     metric: 'Conversion',
//     tags: ['Next.js', 'A/B Testing', 'CRO'],
//     desc: 'High-converting landing page with A/B tested variants built for high-velocity signups.',
//     image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80',
//   },
//   {
//     title: 'SEO Domination',
//     client: 'HealthFirst',
//     before: 'Page 5',
//     after: '#1 Rank',
//     growth: '+3200%',
//     metric: 'Traffic',
//     tags: ['Technical SEO', 'Content', 'Link Building'],
//     desc: 'From invisible to #1 in 6 months with targeted organic content and technical velocity.',
//     image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1400&q=80',
//   },
//   {
//     title: 'Brand Identity',
//     client: 'NovaTech',
//     before: '0 Recognition',
//     after: 'Industry Leader',
//     growth: '+900%',
//     metric: 'Brand Awareness',
//     tags: ['Branding', 'Social Media', 'PR'],
//     desc: 'Complete brand transformation and market positioning to stand out in a crowded category.',
//     image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80',
//   },
// ];

// export default function CaseStudiesSection() {
//   const ref = useRef<HTMLElement>(null);
//   const slideRef = useRef<HTMLDivElement>(null);
//   const previewRef = useRef<HTMLDivElement>(null);
//   const intervalRef = useRef<number | null>(null);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [transitionDirection, setTransitionDirection] = useState<'next' | 'prev'>('next');

//   const prevCase = cases[(activeIndex - 1 + cases.length) % cases.length];
//   const nextCase = cases[(activeIndex + 1) % cases.length];
//   const previewCases = [prevCase, nextCase];

//   useEffect(() => {
//     if (!ref.current) return;

//     const ctx = gsap.context(() => {
//       gsap.fromTo(
//         '.case-studies-heading',
//         { y: 40, opacity: 0 },
//         { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } }
//       );
//       gsap.fromTo(
//         '.case-study-slide',
//         { opacity: 0, y: 40 },
//         { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } }
//       );
//     }, ref.current);

//     return () => ctx.revert();
//   }, []);



//   useEffect(() => {
//     if (slideRef.current) {
//       const slideX = transitionDirection === 'next' ? 40 : -40;
//       gsap.fromTo(slideRef.current, { opacity: 0, x: slideX }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' });
//     }

//     if (previewRef.current) {
//       const startX = transitionDirection === 'next' ? 32 : -32;
//       gsap.fromTo(
//         previewRef.current.querySelectorAll('.preview-box'),
//         { x: startX, opacity: 0, scale: 0.95 },
//         {
//           x: 0,
//           opacity: 1,
//           scale: 1,
//           duration: 0.75,
//           stagger: 0.1,
//           ease: 'power3.out',
//         }
//       );
//     }
//   }, [activeIndex, transitionDirection]);

//   const handlePrevious = () => {
//     setTransitionDirection('prev');
//     setActiveIndex((prev) => (prev === 0 ? cases.length - 1 : prev - 1));
//   };

//   const handleNext = () => {
//     setTransitionDirection('next');
//     setActiveIndex((prev) => (prev + 1) % cases.length);
//   };

//   const activeCase = cases[activeIndex];

//   return (
//     <section ref={ref} className="py-24 sm:py-32 bg-[#0a0612] relative overflow-hidden">
//       <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(circle_at_top,_rgba(236,0,140,0.16),transparent_40%)] pointer-events-none" />
//       <div className="absolute right-0 top-1/3 w-[420px] h-[420px] rounded-full bg-[#4f46e5]/10 blur-[140px] pointer-events-none" />

//       <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div className="text-center mb-16 case-studies-heading">
//           <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#EC008C] to-transparent mx-auto mb-6" />
//           <h2 className="text-sm font-black text-white/40 uppercase tracking-[0.4em] mb-4">Case Studies</h2>
//           <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
//             Real <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">Results</span>, Real Growth
//           </p>
//         </div>

//         <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-black/30 shadow-2xl shadow-black/20 min-h-[520px] sm:min-h-[700px]">
//           <div
//             ref={slideRef}
//             className="case-study-slide relative w-full h-[520px] sm:h-[700px] bg-cover bg-center transition-all duration-700"
//             style={{
//               backgroundImage: `linear-gradient(180deg, rgba(4, 7, 17, 0.88) 0%, rgba(4, 7, 17, 0.35) 38%, rgba(4, 7, 17, 0.85) 100%), url(${activeCase.image})`,
//             }}
//           >
//             <div className="absolute inset-0 bg-black/20" />
//             <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-between">
//               <div className="max-w-2xl">
//                 <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs uppercase tracking-[0.3em] text-white/70 mb-6">
//                   <TrendingUp className="w-4 h-4 text-[#EC008C]" />
//                   {activeCase.metric} Growth
//                 </span>
//                 <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-5">
//                   {activeCase.title}
//                 </h3>
//                 <p className="text-base sm:text-lg text-white/70 max-w-xl leading-relaxed">{activeCase.desc}</p>
//               </div>

//               <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
//                 <div className="space-y-4 max-w-xl">
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-white/70">
//                     <div className="rounded-3xl bg-white/5 border border-white/10 p-4">
//                       <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">Before</p>
//                       <p className="mt-2 text-xl font-bold text-white">{activeCase.before}</p>
//                     </div>
//                     <div className="rounded-3xl bg-[#EC008C]/10 border border-[#EC008C]/15 p-4">
//                       <p className="text-[10px] uppercase tracking-[0.3em] text-[#EC008C]/60">After</p>
//                       <p className="mt-2 text-xl font-bold text-[#EC008C]">{activeCase.after}</p>
//                     </div>
//                   </div>

//                   <div className="flex flex-wrap items-center gap-3">
//                     <button
//                       type="button"
//                       onClick={handlePrevious}
//                       className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
//                     >
//                       <ArrowLeft className="w-4 h-4" />
//                       Previous
//                     </button>
//                     <button
//                       type="button"
//                       onClick={handleNext}
//                       className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
//                     >
//                       Next
//                       <ArrowRight className="w-4 h-4" />
//                     </button>
//                   </div>
//                 </div>

//                 <div ref={previewRef} className="hidden lg:block lg:absolute lg:right-8 lg:bottom-8 w-80 space-y-4">
//                   {previewCases.map((item, idx) => (
//                     <div
//                       key={item.title}
//                       onClick={idx === 0 ? handlePrevious : handleNext}
//                       role="button"
//                       tabIndex={0}
//                       className={`preview-box rounded-[1.5rem] border border-white/10 overflow-hidden transition-all duration-500 cursor-pointer ${idx === 1 ? 'shadow-2xl shadow-[#EC008C]/25 border-[#EC008C]/20' : 'opacity-85'}`}
//                     >
//                       <div className="relative h-28 sm:h-32 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.4)), url(${item.image})` }}>
//                         <p className="absolute top-2 left-3 text-[8px] uppercase tracking-[0.3em] text-white/70 font-bold">
//                           {idx === 0 ? 'Previous' : 'Next'}
//                         </p>
//                       </div>
//                       <div className="p-4 bg-[#1f1027]/90 backdrop-blur-xl">
//                         <h4 className="text-sm font-bold text-white leading-snug">{item.title}</h4>
//                         <p className="text-xs text-white/60 mt-1">{item.client}</p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="lg:hidden mt-8">
//           <div className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Browse nearby cases</div>
//           <div className="grid gap-4 sm:grid-cols-2">
//             {previewCases.map((item, idx) => (
//               <div
//                 key={`${item.title}-mobile`}
//                 onClick={idx === 0 ? handlePrevious : handleNext}
//                 role="button"
//                 tabIndex={0}
//                 className={`rounded-[1.75rem] border border-white/10 overflow-hidden transition-all duration-500 cursor-pointer bg-[#0f0b18] ${idx === 1 ? 'shadow-2xl shadow-[#EC008C]/20 border-[#EC008C]/15' : ''}`}
//               >
//                 <div className="relative h-36 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.35)), url(${item.image})` }}>
//                   <p className="absolute top-3 left-4 text-[10px] uppercase tracking-[0.3em] text-white/70 font-bold">
//                     {idx === 0 ? 'Previous' : 'Next'}
//                   </p>
//                 </div>
//                 <div className="p-5">
//                   <h4 className="text-base font-bold text-white leading-snug">{item.title}</h4>
//                   <p className="text-sm text-white/60 mt-2">{item.client}</p>
//                   <p className="text-xs text-white/50 mt-3">Tap to view this case</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


