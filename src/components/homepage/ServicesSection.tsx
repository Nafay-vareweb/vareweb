// 'use client';
// import { useEffect, useRef, useState } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { Monitor, Palette, Search, Layers, Users, ShoppingCart, ArrowRight, Smartphone, RefreshCw, ShoppingBag, Heart, MessageSquare, Target, ChevronDown, Settings } from 'lucide-react';
// gsap.registerPlugin(ScrollTrigger);

// const services = [
  
//   {
//     icon: Monitor,
//     title: 'Custom Web Design',
//     slug: 'custom-web-design',
//     desc: 'Tailored websites that reflect your brand and convert visitors into customers.',
//     color: 'from-purple-500 to-indigo-600',
//     tag: 'DESIGN • DEVELOPMENT',
//     category: 'WEB DESIGN',
//     catNum: '01',
//   },
//   {
//     icon: Smartphone,
//     title: 'Mobile App Development',
//     slug: 'mobile-app-development',
//     desc: 'Seamless iOS & Android apps with native-quality performance.',
//     color: 'from-blue-500 to-cyan-500',
//     tag: 'IOS • ANDROID',
//     category: 'MOBILE APPS',
//     catNum: '02',
//   },
//   {
//     icon: ShoppingCart,
//     title: 'eCommerce Solutions',
//     slug: 'ecommerce-development',
//     desc: 'Powerful online stores with secure payments and smooth checkout.',
//     color: 'from-emerald-500 to-teal-500',
//     tag: 'SHOPIFY • WOOCOMMERCE',
//     category: 'ECOMMERCE',
//     catNum: '03',
//   },
//   {
//     icon: Search,
//     title: 'SEO & Marketing',
//     slug: 'search-engine-optimization',
//     desc: 'Data-driven SEO strategies to dominate search rankings.',
//     color: 'from-violet-500 to-purple-600',
//     tag: 'SEO • CONTENT',
//     category: 'ORGANIC GROWTH',
//     catNum: '04',
//   },
//   {
//     icon: Palette,
//     title: 'UX/UI Design',
//     slug: 'ux-ui-design',
//     desc: 'Intuitive interfaces backed by research and user psychology.',
//     color: 'from-orange-500 to-red-500',
//     tag: 'UI • UX',
//     category: 'DESIGN & UX',
//     catNum: '05',
//   },
//   {
//     icon: RefreshCw,
//     title: 'Website Redesign',
//     slug: 'website-redesign',
//     desc: 'Modernize outdated sites with fresh design and optimized performance.',
//     color: 'from-pink-500 to-rose-500',
//     tag: 'REBRAND • OPTIMIZE',
//     category: 'REDESIGN',
//     catNum: '06',
//   },
//   {
//     icon: Layers,
//     title: 'Brand Identity',
//     slug: 'brand-identity-design',
//     desc: 'Cohesive branding that tells your story and builds recognition.',
//     color: 'from-fuchsia-500 to-pink-600',
//     tag: 'LOGO • GUIDELINES',
//     category: 'BRANDING',
//     catNum: '07',
//   },
//   {
//     icon: Users,
//     title: 'Social Media Management',
//     slug: 'social-media-management',
//     desc: 'Grow your audience with engaging content and strategy.',
//     color: 'from-indigo-500 to-violet-600',
//     tag: 'CONTENT • STRATEGY',
//     category: 'SOCIAL',
//     catNum: '08',
//   },
//   {
//     icon: Target,
//     title: 'GHL Implementation',
//     slug: 'ghl-development',
//     desc: 'Set up and optimize GoHighLevel systems for client acquisition, lead nurturing, and automated follow-up.',
//     color: 'from-blue-500 to-cyan-500',
//     tag: 'CRM • WORKFLOWS',
//     category: 'AUTOMATION',
//     catNum: '09',
//   },
// ];

// export default function ServicesSection() {
//   const router = useRouter();
//   const sectionRef = useRef<HTMLElement>(null);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const previewRef = useRef<HTMLDivElement>(null);
//   const barsRef = useRef<(HTMLDivElement | null)[]>([]);

//   // Helper to render the custom 3D preview for each service
//   const renderServicePreview = (index: number) => {
//     switch (index) {
//       case 0:
//         return (
//           <div className="w-full max-w-[320px] aspect-[16/10] relative" style={{ perspective: '1200px' }}>
//             <div className="w-full h-full relative" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(5deg) rotateY(-5deg)' }}>
//               <div className="absolute inset-0 bg-[#0f0820] border border-white/10 rounded-xl overflow-hidden shadow-2xl">
//                 <div className="bg-white/8 border-b border-white/10 px-4 py-3 flex items-center gap-2">
//                   <div className="flex gap-2">
//                     <div className="w-3 h-3 rounded-full bg-red-500/60" />
//                     <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
//                     <div className="w-3 h-3 rounded-full bg-green-500/60" />
//                   </div>
//                   <div className="flex-1 mx-4 px-3 py-1 bg-white/5 border border-white/10 rounded text-xs text-white/40 font-mono truncate">Vareweb.com</div>
//                 </div>
//                 <div className="p-4 space-y-2">
//                   <div className="h-3 bg-gradient-to-r from-vare-purple/40 to-transparent rounded w-3/4" />
//                   <div className="h-2 bg-gradient-to-r from-vare-purple/20 to-transparent rounded w-full" />
//                   <div className="h-2 bg-gradient-to-r from-vare-purple/20 to-transparent rounded w-5/6" />
//                   <div className="flex gap-2 pt-2">
//                      <div className="w-12 h-6 rounded bg-vare-gold/30" />
//                      <div className="w-12 h-6 rounded bg-white/10" />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         );
//       case 1:
//         return (
//           <div className="relative" style={{ perspective: '1200px' }}>
//             <div className="relative" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-8deg) rotateY(12deg)' }}>
//               <div className="w-40 h-72 bg-[#050505] rounded-[2.5rem] border-[6px] border-[#1a1a1a] shadow-2xl overflow-hidden relative">
//                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#1a1a1a] rounded-b-2xl z-10" />
//                 <div className="w-full h-full bg-gradient-to-b from-blue-900/20 via-black to-black pt-8 px-3">
//                   <div className="flex justify-between items-center mb-4 px-1">
//                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-500 shadow-lg" />
//                      <div className="flex gap-1">
//                         <div className="w-2 h-2 rounded-full bg-white/20" />
//                         <div className="w-2 h-2 rounded-full bg-white/20" />
//                      </div>
//                   </div>
//                   <div className="space-y-3">
//                     <div className="h-2 bg-white/20 rounded w-full" />
//                     <div className="h-2 bg-white/10 rounded w-3/4" />
//                     <div className="grid grid-cols-2 gap-2 pt-2">
//                       <div className="h-16 rounded-xl bg-white/5 border border-white/10" />
//                       <div className="h-16 rounded-xl bg-white/5 border border-white/10" />
//                     </div>
//                   </div>
//                 </div>
//                 <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/20 rounded-full" />
//               </div>
//             </div>
//           </div>
//         );
//       case 2:
//         return (
//           <div className="w-72 h-64 relative" style={{ perspective: '1200px' }}>
//             <div className="absolute inset-0 bg-[#0f0820] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-10deg) rotateY(10deg)' }}>
//               <div className="h-36 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 flex items-center justify-center p-6">
//                 <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 shadow-2xl flex items-center justify-center" style={{ transform: 'rotateZ(-10deg)' }}>
//                    <ShoppingBag className="w-10 h-10 text-white" />
//                 </div>
//               </div>
//               <div className="p-5 flex-1 bg-black/40">
//                 <div className="h-3 bg-white/20 rounded w-1/2 mb-3" />
//                 <div className="flex items-center justify-between mt-auto">
//                   <div className="h-4 bg-emerald-400/30 rounded w-20" />
//                   <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
//                      <div className="w-3 h-0.5 bg-white" />
//                      <div className="w-3 h-0.5 bg-white rotate-90 absolute" />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         );
//       case 3:
//         return (
//           <div className="w-full max-w-[320px] aspect-[16/10] relative" style={{ perspective: '1200px' }}>
//             <div className="absolute inset-0 bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-5 flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(8deg) rotateY(-8deg)' }}>
//               <div className="flex justify-between items-center mb-6">
//                  <div className="h-3 bg-white/20 rounded w-24" />
//                  <div className="flex gap-1">
//                     <div className="w-4 h-1 bg-vare-purple rounded-full" />
//                     <div className="w-4 h-1 bg-white/10 rounded-full" />
//                  </div>
//               </div>
//               <div className="grid grid-cols-3 gap-3 mb-6">
//                 {[1, 2, 3].map(i => (
//                   <div key={i} className="h-10 rounded-lg bg-white/5 border border-white/5 p-2">
//                      <div className="h-1.5 bg-white/10 rounded w-full mb-1.5" />
//                      <div className={`h-1.5 rounded w-1/2 ${i === 2 ? 'bg-emerald-500/40' : 'bg-vare-purple/40'}`} />
//                   </div>
//                 ))}
//               </div>
//               <div className="flex-1 flex items-end gap-1.5 px-2">
//                 {[40, 70, 50, 90, 60, 80, 100, 75].map((h, i) => (
//                   <div key={i} className="flex-1 bg-gradient-to-t from-vare-purple to-vare-purple-light rounded-t-sm" style={{ height: `${h * 0.4}px`, opacity: 0.4 + i * 0.08 }} />
//                 ))}
//               </div>
//             </div>
//           </div>
//         );
//       case 4:
//         return (
//           <div className="relative w-72 h-64" style={{ perspective: '1200px' }}>
//             <div className="w-full h-full relative" style={{ transformStyle: 'preserve-3d' }}>
//               <div className="absolute inset-0 bg-orange-500/10 border border-orange-500/20 rounded-2xl shadow-xl" style={{ transform: 'translateZ(-40px) rotateX(15deg) rotateY(-15deg)' }} />
//               <div className="absolute inset-4 border border-white/10 rounded-xl flex items-center justify-center" style={{ transform: 'translateZ(0px) rotateX(15deg) rotateY(-15deg)', background: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '10px 10px' }}>
//                  <div className="w-20 h-20 rounded-full border border-white/20 animate-ping" />
//               </div>
//               <div className="absolute -top-6 left-8 w-full h-full bg-[#0f0820] border border-white/20 rounded-2xl shadow-2xl p-4" style={{ transform: 'translateZ(40px) rotateX(15deg) rotateY(-15deg)' }}>
//                  <div className="flex items-center gap-3 mb-4">
//                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500" />
//                     <div className="space-y-2">
//                        <div className="h-2 bg-white/20 rounded w-20" />
//                        <div className="h-1.5 bg-white/10 rounded w-12" />
//                     </div>
//                  </div>
//                  <div className="h-2 bg-white/10 rounded w-full mb-2" />
//                  <div className="h-2 bg-white/10 rounded w-2/3" />
//               </div>
//             </div>
//           </div>
//         );
//       case 5:
//         return (
//           <div className="w-full max-w-[320px] aspect-[16/11] relative" style={{ perspective: '1200px' }}>
//             <div className="absolute inset-0 bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(5deg) rotateY(5deg)' }}>
//               <div className="w-1/2 h-full bg-gray-900/50 p-4 border-r border-white/10">
//                  <div className="text-[10px] text-white/20 font-black uppercase tracking-widest mb-4">Before</div>
//                  <div className="space-y-3 opacity-30">
//                     <div className="h-2 bg-white/20 rounded w-full" />
//                     <div className="h-2 bg-white/10 rounded w-full" />
//                     <div className="h-10 bg-white/5 rounded w-full" />
//                  </div>
//               </div>
//               <div className="w-1/2 h-full bg-gradient-to-br from-rose-500/20 to-pink-600/10 p-4">
//                  <div className="text-[10px] text-rose-400 font-black uppercase tracking-widest mb-4">After</div>
//                  <div className="space-y-3">
//                     <div className="h-3 bg-rose-500/40 rounded w-full" />
//                     <div className="h-2 bg-white/20 rounded w-full" />
//                     <div className="h-10 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 shadow-lg shadow-rose-500/20" />
//                  </div>
//               </div>
//               <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-white/30 z-10 flex items-center justify-center">
//                  <div className="w-6 h-6 rounded-full bg-white border border-rose-500 flex items-center justify-center shadow-xl">
//                     <div className="flex gap-0.5">
//                        <div className="w-0.5 h-2 bg-rose-500" />
//                        <div className="w-0.5 h-2 bg-rose-500" />
//                     </div>
//                  </div>
//               </div>
//             </div>
//           </div>
//         );
//       case 6:
//         return (
//           <div className="w-72 h-64 relative" style={{ perspective: '1200px' }}>
//             <div className="absolute inset-0 bg-[#0f0820] border border-white/10 rounded-3xl overflow-hidden shadow-2xl p-6 flex flex-col gap-6" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-5deg) rotateY(12deg)' }}>
//                <div className="flex items-center justify-center p-8 bg-gradient-to-br from-fuchsia-500/20 to-pink-600/10 rounded-2xl border border-white/5">
//                   <div className="relative">
//                      <div className="w-16 h-16 border-2 border-fuchsia-500 rotate-45 flex items-center justify-center">
//                         <div className="w-8 h-8 bg-fuchsia-500 -rotate-45 rounded-sm" />
//                      </div>
//                      <div className="absolute -top-2 -right-2 w-4 h-4 bg-vare-gold rounded-full" />
//                   </div>
//                </div>
//                <div className="flex gap-3 justify-center">
//                   {['#3a1a70', '#5b2d9e', '#EC008C', '#FF48A5', '#f59e0b'].map((c, i) => (
//                     <div key={i} className="group relative">
//                        <div className="w-10 h-10 rounded-xl border border-white/20 shadow-lg transition-transform hover:-translate-y-2" style={{ backgroundColor: c }} />
//                     </div>
//                   ))}
//                </div>
//             </div>
//           </div>
//         );
//       case 7:
//         return (
//           <div className="w-64 h-80 relative" style={{ perspective: '1200px' }}>
//             <div className="absolute inset-0 bg-[#0f0820] border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-5deg) rotateY(15deg)' }}>
//                <div className="p-3 flex items-center gap-2 border-b border-white/5">
//                   <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-[1px]" />
//                   <div className="h-2 bg-white/30 rounded w-16" />
//                </div>
//                <div className="flex-1 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 p-6 flex items-center justify-center">
//                   <div className="w-32 h-32 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center gap-3">
//                      <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
//                   </div>
//                </div>
//                <div className="p-4 bg-black/60 backdrop-blur-md">
//                   <div className="flex gap-4 mb-3">
//                      <Heart className="w-4 h-4 text-white/60" />
//                      <MessageSquare className="w-4 h-4 text-white/60" />
//                   </div>
//                   <div className="h-2 bg-white/20 rounded w-3/4" />
//                </div>
//             </div>
//           </div>
//         );
//       case 8:
//         return (
//           <div className="w-full max-w-[320px] aspect-[16/11] relative" style={{ perspective: '1200px' }}>
//             <div className="absolute inset-0 bg-[#05070c] border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(8deg) rotateY(-6deg)' }}>
//               <div className="p-6 border-b border-white/10 flex items-center justify-between">
//                 <div className="flex items-center gap-3">
//                   <div className="w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center">
//                     <Target className="w-5 h-5 text-blue-300" />
//                   </div>
//                   <div>
//                     <p className="text-white/70 text-sm uppercase tracking-[0.2em]">GHL</p>
//                     <p className="text-white font-black text-xl">Lead Automation</p>
//                   </div>
//                 </div>
//                 <div className="text-[10px] text-white/40 uppercase tracking-widest">CRM</div>
//               </div>

//               <div className="p-6 flex-1 grid grid-cols-2 gap-4">
//                 <div className="rounded-3xl bg-white/5 border border-white/10 p-4 space-y-4">
//                   <div className="h-3 bg-gradient-to-r from-blue-400 to-cyan-400 rounded w-3/4" />
//                   <div className="h-3 bg-white/10 rounded w-full" />
//                   <div className="h-3 bg-white/10 rounded w-5/6" />
//                   <div className="flex items-center gap-2 pt-2">
//                      <div className="w-2 h-2 rounded-full bg-cyan-400" />
//                      <span className="text-white/50 text-xs">Pipeline Trigger</span>
//                   </div>
//                 </div>
//                 <div className="rounded-3xl bg-[#07101a] border border-white/10 p-4 relative overflow-hidden">
//                   <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-blue-500/10 to-transparent" />
//                   <div className="flex items-center justify-between mb-4">
//                     <span className="text-white/70 text-[10px] uppercase tracking-[0.3em]">Campaign</span>
//                     <span className="text-cyan-300 text-xs font-bold">Active</span>
//                   </div>
//                   <div className="space-y-3">
//                     {[70, 55, 40].map((w, idx) => (
//                       <div key={idx} className="h-2 rounded-full bg-white/10 overflow-hidden">
//                         <div className="h-full bg-gradient-to-r from-blue-400 to-cyan-400" style={{ width: `${w}%` }} />
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <div className="p-6 border-t border-white/10 flex items-center justify-between">
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white shadow-lg">
//                     <Settings className="w-5 h-5" />
//                   </div>
//                   <div>
//                     <p className="text-white/60 text-sm">Automate follow-ups</p>
//                     <div className="h-2 bg-white/10 rounded-full w-24 mt-2" />
//                   </div>
//                 </div>
//                 <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-[0.3em] text-white/70">Sync</div>
//               </div>
//             </div>
//           </div>
//         );
//       default:
//         return null;
//     }
//   };

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // Header animation
//       const svcHeader = sectionRef.current?.querySelector('.svc-header');
//       if (svcHeader) {
//         gsap.fromTo(
//           svcHeader,
//           { y: 60, opacity: 0 },
//           { 
//             y: 0, opacity: 1, duration: 1, ease: 'power4.out',
//             scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
//           }
//         );
//       }

//       // Bars entrance animation
//       const bars = sectionRef.current?.querySelectorAll('.service-bar');
//       if (bars && bars.length) {
//         gsap.fromTo(
//           bars,
//           { x: -60, opacity: 0 },
//           {
//             x: 0, opacity: 1,
//             duration: 0.8, stagger: 0.1, ease: 'power3.out',
//             scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
//           }
//         );
//       }

//       // Preview entrance
//       if (previewRef.current) {
//         gsap.fromTo(
//           previewRef.current,
//           { x: 60, opacity: 0 },
//           {
//             x: 0, opacity: 1,
//             duration: 1, delay: 0.2, ease: 'power3.out',
//             scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
//           }
//         );
//       }
//     }, sectionRef.current!);
//     return () => ctx.revert();
//   }, []);

//   const handleBarHover = (index: number) => {
//     setActiveIndex(index);
    
//     // Animate the preview image
//     if (previewRef.current) {
//       gsap.to(previewRef.current, {
//         opacity: 0.7,
//         duration: 0.3,
//         ease: 'power2.out',
//       });
//       gsap.to(previewRef.current, {
//         opacity: 1,
//         duration: 0.5,
//         ease: 'power2.out',
//         delay: 0.1,
//       });
//     }

//     // Highlight animation
//     barsRef.current.forEach((bar, i) => {
//       if (bar) {
//         gsap.to(bar, {
//           opacity: i === index ? 1 : 0.4,
//           scale: i === index ? 1.02 : 1,
//           duration: 0.4,
//           ease: 'power2.out',
//           overwrite: 'auto',
//         });
//       }
//     });
//   };

//   const handleBarClick = (index: number) => {
//     if (window.innerWidth < 1024) { // Mobile/Tablet check
//       if (activeIndex === index) {
//         setActiveIndex(-1); // Toggle off if already active
//       } else {
//         setActiveIndex(index);
//       }
//     } else {
//       setActiveIndex(index);
//     }
//   };

//   return (
//     <section id="services" ref={sectionRef} className="py-32 bg-gray-50 dark:bg-[#0f0820] relative">
//       {/* Background */}
//       <div className="absolute inset-0 mesh-gradient-dark opacity-20 pointer-events-none" />
//       <div className="absolute inset-0 bg-white/30 dark:bg-transparent backdrop-blur-md pointer-events-none" />
      
//       {/* Animated Orbs - reduced size for performance */}
//       <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-vare-purple/15 rounded-full blur-[120px] animate-pulse" />
//       <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/12 rounded-full blur-[100px] animate-pulse" />

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
//         {/* Header */}
//         <div className="svc-header text-center mb-20">
//           <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] text-[#FF48A5] text-xs font-bold uppercase tracking-widest mb-8">
//             Core Infrastructure
//           </span>
//           <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-black dark:text-white mb-8 leading-tight">
//             Innovative <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#FF48A5]">Solutions</span>
//           </h2>
//           <p className="text-gray-600 dark:text-white/40 max-w-2xl mx-auto text-lg md:text-xl font-medium">
//             Propelling brands into the future through elite technical architecture and visionary design.
//           </p>
//         </div>

//         {/* Services Grid - Left Bars & Right Preview */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
//           {/* Left: Service Bars */}
//           <div className="space-y-4 flex flex-col w-full">
//             {services.map((service, i) => (
//               <div
//                 key={i}
//                 ref={(el) => {
//                   barsRef.current[i] = el;
//                 }}
//                 className="service-bar group cursor-pointer"
//                 onMouseEnter={() => handleBarHover(i)}
//                 onClick={() => handleBarClick(i)}
//               >
//                 <div className="block relative overflow-hidden">
//                   {/* Bar Background */}
//                   <div
//                     className={`relative p-6 rounded-2xl border transition-all duration-500 ${
//                       activeIndex === i
//                         ? 'bg-white dark:bg-white/[0.04] border-gray-300 dark:border-white/10 shadow-[0_0_40px_rgba(124,77,187,0.15)]'
//                         : 'bg-white dark:bg-white/[0.04] border-gray-200 dark:border-white/[0.08] hover:border-gray-300 dark:hover:border-white/10'
//                     }`}
//                   >
//                     {/* Active Indicator Line */}
//                     <div
//                       className={`absolute left-0 top-0 bottom-0 w-1 rounded-full transition-all duration-500 ${
//                         activeIndex === i
//                           ? `bg-gradient-to-b ${service.color}`
//                           : 'bg-gray-200 dark:bg-white/[0.08]'
//                       }`}
//                     />

//                     {/* Content */}
//                     <div className="flex items-center justify-between gap-4 pl-4">
//                       {/* Icon & Text */}
//                       <div className="flex-1 min-w-0">
//                         <div className="flex items-center gap-4 mb-3">
//                           <div
//                             className={`w-10 h-10 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-all duration-500 ${
//                               activeIndex === i ? 'scale-110 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' : ''
//                             }`}
//                           >
//                             <service.icon className="w-5 h-5 text-white" />
//                           </div>
//                           <h3 className={`font-black tracking-tight transition-colors duration-500 truncate ${
//                             activeIndex === i ? 'text-vare-gold text-lg' : 'text-black dark:text-white text-base group-hover:text-vare-purple-light'
//                           }`}>
//                             {service.title}
//                           </h3>
//                         </div>
//                         <p className={`text-base font-medium leading-relaxed transition-all duration-500 ${
//                           activeIndex === i ? 'text-gray-700 dark:text-white/70 line-clamp-none' : 'text-gray-700 dark:text-white/60 group-hover:text-gray-700 dark:group-hover:text-white/70 line-clamp-2'
//                         }`}>
//                           {service.desc}
//                         </p>
//                       </div>

//                       {/* Desktop Arrow / Mobile Toggle */}
//                       <div className="flex items-center">
//                         {/* Desktop Arrow */}
//                         <ArrowRight className={`hidden lg:block w-5 h-5 flex-shrink-0 transition-all duration-500 ${
//                           activeIndex === i
//                             ? 'text-vare-gold translate-x-1 opacity-100'
//                             : 'text-gray-600 dark:text-white/40 -translate-x-2 opacity-0 group-hover:opacity-60 group-hover:translate-x-0'
//                         }`} onClick={(e) => {
//                           e.stopPropagation();
//                           router.push(`/services/${service.slug || ''}`);
//                         }} />
                        
//                         {/* Mobile Toggle Arrow */}
//                         <div className="lg:hidden w-8 h-8 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] flex items-center justify-center transition-all duration-500">
//                           <ChevronDown className={`w-5 h-5 text-gray-600 dark:text-white/40 transition-transform duration-500 ${activeIndex === i ? 'rotate-180 text-vare-gold' : ''}`} />
//                         </div>
//                       </div>
//                     </div>

//                     {/* Mobile Expanded Content */}
//                     <div className={`lg:hidden overflow-hidden transition-all duration-700 ease-in-out ${
//                       activeIndex === i ? 'max-h-[800px] opacity-100 mt-8' : 'max-h-0 opacity-0'
//                     }`}>
//                       <div className="pt-6 border-t border-gray-200 dark:border-white/[0.08] flex flex-col items-center">
//                         {/* Interactive Preview for Mobile */}
//                         <div 
//                           className="w-full flex justify-center py-10 relative group/preview"
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             router.push(`/services/${service.slug || ''}`);
//                           }}
//                         >
//                            {renderServicePreview(i)}
                           
//                            {/* Floating Navigation Hint for Mobile */}
//                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-vare-gold/20 border border-vare-gold/40 text-vare-gold text-[10px] font-black uppercase tracking-widest backdrop-blur-sm opacity-0 group-hover/preview:opacity-100 transition-opacity">
//                               Tap to View Service
//                            </div>
//                         </div>

//                         {/* Tags for Mobile */}
//                         <div className="flex flex-wrap gap-2 mt-12 justify-center">
//                           {service.tag.split(' • ').map((tag, j) => (
//                             <span key={j} className="px-3 py-1.5 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] text-gray-600 dark:text-white/40 text-[10px] font-bold uppercase tracking-wider">
//                               {tag}
//                             </span>
//                           ))}
//                         </div>
                        
//                         <button
//                           className="mt-8 w-full py-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] text-gray-600 dark:text-white/50 text-xs font-black uppercase tracking-widest hover:bg-gray-100 dark:hover:bg-white/[0.08] transition-colors"
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             router.push(`/services/${service.slug || ''}`);
//                           }}
//                         >
//                           Learn More
//                         </button>
//                       </div>
//                     </div>

//                     {/* Shine Effect */}
//                     <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200/30 dark:via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Right: Preview Image */}
//           <div ref={previewRef} className="hidden lg:block sticky top-24 z-[50]" style={{ height: 'fit-content' }}>
//             <div className="relative rounded-3xl overflow-hidden border border-gray-200 dark:border-white/[0.08] h-[700px] bg-gradient-to-br from-gray-50 dark:from-[#0f0820] to-white dark:to-[#0a0612]">
//               {/* Animated Background */}
//               <div className="absolute inset-0 bg-gradient-to-br from-vare-purple/20 via-transparent to-blue-500/10" />

//               {/* Service Preview */}
//               <div className="relative w-full h-full flex flex-col items-center justify-center p-8" style={{ perspective: '1200px' }}>
//                 {renderServicePreview(activeIndex)}

//                 {activeIndex !== -1 && (
//                   <>
//                     {/* Service Info */}
//                     <div className="mt-12">
//                       <h3 className="text-3xl font-black text-black dark:text-white text-center mb-4 tracking-tight">
//                         {services[activeIndex].title}
//                       </h3>
//                       <p className="text-gray-700 dark:text-white/65 text-center text-lg leading-relaxed mb-8 max-w-sm">
//                         {services[activeIndex].desc}
//                       </p>

//                       {/* Tags */}
//                       <div className="flex flex-wrap gap-3 justify-center">
//                         {services[activeIndex].tag.split(' • ').map((tag, i) => (
//                           <span
//                             key={i}
//                             className="px-4 py-2 rounded-full bg-gray-100 dark:bg-white/[0.08] border border-gray-200 dark:border-white/[0.08] text-gray-600 dark:text-white/60 text-xs font-bold uppercase tracking-wider hover:bg-gray-200 dark:hover:bg-white/[0.12] transition-colors"
//                           >
//                             {tag}
//                           </span>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Category Badge */}
//                     <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-gradient-to-r from-gray-100 dark:from-white/[0.08] to-gray-50 dark:to-white/5 border border-gray-200 dark:border-white/[0.08] backdrop-blur">
//                       <span className={`text-xs font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r ${services[activeIndex].color}`}>
//                         {services[activeIndex].category}
//                       </span>
//                     </div>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* View All Button */}
//         <div className="text-center mt-20">
//           <Link
//             href="/services"
//             className="group relative px-12 py-5 gradient-purple text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:shadow-[0_30px_60px_rgba(124,77,187,0.4)] transition-all transform hover:-translate-y-2 overflow-hidden inline-flex items-center gap-4"
//           >
//             <span className="relative z-10">Explore Full Suite</span>
//             <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
//             <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }

import Link from 'next/link';

const automationSteps = [
  { label: 'New lead captured → Instant SMS reply', status: 'SENT', color: 'text-emerald-400' },
  { label: 'Day 1 email: welcome + booking link', status: 'SENT', color: 'text-emerald-400' },
  { label: 'No response → AI follow up call task', status: 'QUEUED', color: 'text-amber-400' },
  { label: 'Appointment booked → pipeline moved', status: 'FIRED', color: 'text-vare-purple-light' },
  { label: 'Job complete → review request fired', status: 'ACTIVE', color: 'text-emerald-400' },
];

const ghlBullets = [
  'Pipelines, calendars, and sub account setup done for you',
  'Email and SMS nurture sequences that revive cold leads',
  'Missed call text back and AI booking bots',
  'Automated review requests that grow your Google rating',
  'Full reporting so you see every dollar in the pipeline',
];

const services = [
  {
    icon: '🖥️',
    title: 'Custom Web Design',
    slug: 'custom-web-design',
    desc: 'Conversion focused websites built around your brand, your customers, and your sales process. Fast, mobile first, and structured to rank on Google and get cited by AI search.',
    tags: ['DESIGN', 'DEVELOPMENT', 'NEXT.JS'],
  },
  {
    icon: '📈',
    title: 'SEO & Digital Marketing',
    slug: 'search-engine-optimization',
    desc: 'Technical SEO, local SEO, content strategy, and answer engine optimization that put you in front of buyers on Google, in Maps, and inside AI answers from ChatGPT, Gemini, and Perplexity.',
    tags: ['SEO', 'MARKETING', 'PPC', 'CONTENT'],
  },
  {
    icon: '🛒',
    title: 'eCommerce Solutions',
    slug: 'ecommerce-development',
    desc: 'Shopify and WooCommerce stores with clean product architecture, secure checkout, and abandoned cart automation that recovers lost revenue.',
    tags: ['SHOPIFY', 'WOOCOMMERCE'],
  },
  {
    icon: '🎨',
    title: 'Brand Identity & UX/UI',
    slug: 'brand-identity-design',
    desc: 'Logos, guidelines, and research backed interface design that make your brand recognizable and your product effortless to use.',
    tags: ['BRANDING', 'UI', 'UX'],
  },
  {
    icon: '🔄',
    title: 'Website Redesign',
    slug: 'website-redesign',
    desc: 'Modernize an outdated site without losing your rankings. We migrate content, preserve SEO equity, and rebuild for speed and conversion.',
    tags: ['MIGRATE', 'OPTIMIZE'],
  },
  {
    icon: '💬',
    title: 'Social Media & Content',
    slug: 'social-media-management',
    desc: 'Consistent, on brand content and campaign management that grows your audience and feeds warm leads into your automated pipeline.',
    tags: ['CONTENT', 'STRATEGY'],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-white dark:bg-[#0a0612] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-vare-purple/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-vare-purple/60" />
              <span className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.25em]">What We Do</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-black dark:text-white leading-[1.1] mb-4">
              Three Pillars.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">One Growth System.</span>
            </h2>
            <p className="text-gray-600 dark:text-white/50 text-[15px] leading-[1.75] max-w-lg">
              Vareweb&apos;s work sits on three pillars: web design, digital marketing, and GoHighLevel automation. Every service below feeds one goal, more qualified leads, converted faster, at a lower cost per sale.
            </p>
          </div>
          <Link
            href="/services"
            className="flex-shrink-0 px-6 py-3 rounded-xl border border-gray-200 dark:border-white/[0.1] bg-gray-50 dark:bg-white/[0.04] text-black dark:text-white text-[13px] font-bold hover:border-vare-purple/40 dark:hover:border-vare-purple/40 transition-all duration-300 whitespace-nowrap"
          >
            Explore the Full Suite
          </Link>
        </div>

        {/* Featured GHL card */}
        <div className="rounded-2xl border border-vare-purple/20 dark:border-vare-purple/25 bg-gray-50 dark:bg-[#0d1020] p-8 mb-5">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_460px] gap-5 items-stretch">
            {/* Left: content */}
            <div className="flex flex-col">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-vare-purple/15 dark:bg-vare-purple/20 border border-vare-purple/25 flex items-center justify-center text-lg">⚡</div>
              </div>
              <h3 className="text-black dark:text-white font-black text-[22px] sm:text-[26px] mb-4 leading-snug">GoHighLevel CRM & Automation</h3>
              <p className="text-gray-600 dark:text-white/50 text-[16px] leading-[1.8] mb-6 max-w-xl">
                Our flagship service. GoHighLevel is the CRM we run every automation build on. We configure it to auto reply to new leads within minutes, nurture them by email and SMS, and get them onto your calendar without anyone on your team lifting a finger. Speed to lead wins deals, and automation is how you win every time.
              </p>
              <ul className="space-y-2.5 mb-7">
                {ghlBullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-gray-700 dark:text-white/65 text-[15px]">
                    <span className="text-vare-purple mt-0.5 flex-shrink-0">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                href="/services/ghl-development"
                className="inline-flex items-center px-6 py-3 rounded-xl bg-gradient-to-r from-vare-purple to-vare-pink text-white text-[13px] font-bold hover:opacity-90 transition-opacity mt-auto self-start"
              >
                Automate My Follow Up
              </Link>
            </div>

            {/* Right: automation workflow + pipeline stats */}
            <div className="rounded-xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#080d16] p-5 flex flex-col">
              {/* Live indicator */}
              <div className="flex items-center gap-2 mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 dark:text-white/30">Live Workflow</span>
              </div>

              {/* Automation steps */}
              <div className="divide-y divide-gray-100 dark:divide-white/[0.06]">
                {automationSteps.map((step, i) => (
                  <div key={i} className="flex items-center justify-between py-3 first:pt-0">
                    <span className="text-black dark:text-white/70 text-[12px] leading-snug pr-3">{step.label}</span>
                    <span className={`text-[10px] font-black uppercase tracking-[0.15em] flex-shrink-0 ${step.color}`}>{step.status}</span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100 dark:border-white/[0.06] mt-4 mb-4" />

              {/* Pipeline performance metrics */}
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 dark:text-white/30 mb-3">Pipeline Performance</p>
              <div className="grid grid-cols-3 gap-2 mb-5">
                {[
                  { value: '&lt;3m', label: 'Response', color: 'text-emerald-500' },
                  { value: '84%', label: 'Lead Rate', color: 'text-vare-purple-light' },
                  { value: '2×', label: 'Close Rate', color: 'text-amber-400' },
                ].map((stat, i) => (
                  <div key={i} className="text-center p-3 rounded-lg bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/[0.05]">
                    <p className={`text-[20px] font-black leading-none ${stat.color}`} dangerouslySetInnerHTML={{ __html: stat.value }} />
                    <p className="text-[9px] text-gray-400 dark:text-white/30 uppercase tracking-wide mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Funnel bars */}
              <div className="space-y-2.5 mt-auto">
                {[
                  { label: 'Leads Captured', pct: 100, cls: 'from-vare-purple to-vare-purple-light' },
                  { label: 'Auto-Responded', pct: 97, cls: 'from-emerald-500 to-teal-400' },
                  { label: 'Appointments Booked', pct: 68, cls: 'from-amber-500 to-yellow-400' },
                  { label: 'Deals Closed', pct: 42, cls: 'from-vare-pink to-rose-400' },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-1">
                      <span className="text-[10px] text-gray-500 dark:text-white/35">{item.label}</span>
                      <span className="text-[10px] font-bold text-gray-600 dark:text-white/50">{item.pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-gray-100 dark:bg-white/[0.06] overflow-hidden">
                      <div className={`h-full rounded-full bg-gradient-to-r ${item.cls}`} style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 6 service cards — 3x2 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <Link key={i} href={`/services/${svc.slug}`} className="group rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.03] p-6 hover:border-vare-purple/30 dark:hover:border-vare-purple/30 hover:bg-white dark:hover:bg-white/[0.05] transition-all duration-300 flex flex-col">
              <div className="text-2xl mb-4">{svc.icon}</div>
              <h3 className="text-black dark:text-white font-bold text-[16px] mb-3 group-hover:text-vare-purple dark:group-hover:text-vare-purple-light transition-colors">{svc.title}</h3>
              <p className="text-gray-600 dark:text-white/45 text-[15px] leading-[1.72] mb-4 flex-1">{svc.desc}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {svc.tags.map((tag, j) => (
                  <span key={j} className="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-white/[0.05] border border-gray-200 dark:border-white/[0.06] text-gray-500 dark:text-white/35 text-[10px] font-bold uppercase tracking-wide">{tag}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
