// 'use client';
// import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type TouchEvent as ReactTouchEvent } from 'react';
// import Link from 'next/link';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { LucideIcon, TrendingUp, ArrowRight, ShoppingCart, Palette, Monitor, Smartphone, Globe, Layout } from 'lucide-react';
// gsap.registerPlugin(ScrollTrigger);

// function usePrefersReducedMotion() {
//   const [reducedMotion, setReducedMotion] = useState(false);

//   useEffect(() => {
//     const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
//     const update = () => setReducedMotion(mediaQuery.matches);
//     update();
//     mediaQuery.addEventListener?.('change', update);
//     return () => mediaQuery.removeEventListener?.('change', update);
//   }, []);

//   return reducedMotion;
// }

// const portfolioItems: Array<{
//   title: string;
//   category: string;
//   desc: string;
//   image: string;
//   slug?: string;
//   color: string;
//   icon: LucideIcon;
// }> = [
//   { 
//     title: 'E-Commerce Platform', 
//     category: 'Web Design', 
//     slug: 'e-commerce-platform',
//     desc: 'High-performance storefront with seamless checkout and inventory management.',
//     color: 'from-vare-purple to-violet-600', 
//     icon: ShoppingCart,
//     image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=1000&auto=format&fit=crop&q=80'
//   },
//   { 
//     title: 'Brand Identity System', 
//     category: 'Branding', 
//     slug: 'brand-identity-system',
//     desc: 'Cohesive visual language that tells a compelling brand story across all touchpoints.',
//     color: 'from-blue-600 to-cyan-500', 
//     icon: Palette,
//     image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=1000&fit=crop'
//   },
//   { 
//     title: 'SaaS Dashboard', 
//     category: 'UI/UX Design', 
//     slug: 'saas-dashboard',
//     desc: 'Complex data visualization simplified into an intuitive, user-centric dashboard.',
//     color: 'from-emerald-500 to-teal-500', 
//     icon: Monitor,
//     image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=1000&fit=crop'
//   },
//   { 
//     title: 'Mobile Banking App', 
//     category: 'App Design', 
//     slug: 'mobile-banking-app',
//     desc: 'Secure, fast, and user-friendly mobile banking experience for the modern age.',
//     color: 'from-orange-500 to-red-500', 
//     icon: Smartphone,
//     image: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775847315/tran-mau-tri-tam-QwAL909kTiY-unsplash_1_pwxsph.jpg'
//   },
//   { 
//     title: 'Restaurant Website', 
//     category: 'Development',
//     slug: 'restaurant-website',
//     desc: 'Immersive culinary experience with online booking and menu exploration.',
//     color: 'from-pink-500 to-rose-500', 
//     icon: Globe,
//     image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=1000&fit=crop'
//   },
//   { 
//     title: 'Real Estate Portal', 
//     category: 'Architecture',
//     slug: 'real-estate-portal',
//     desc: 'Elite property listings with VR tours and advanced search capabilities.',
//     color: 'from-indigo-500 to-purple-500', 
//     icon: Layout,
//     image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=1000&fit=crop'
//   },
// ];


// function PortfolioSection() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const scrollContainerRef = useRef<HTMLDivElement>(null);
//   const isDragging = useRef(false);
//   const startX = useRef(0);
//   const scrollStart = useRef(0);
//   const velocity = useRef(0);
//   const lastX = useRef(0);
//   const lastTime = useRef(0);
//   const parallaxLayersRef = useRef<(HTMLDivElement | null)[]>([]);
//   const docMoveHandler = useRef<((e: MouseEvent) => void) | null>(null);
//   const docUpHandler = useRef<(() => void) | null>(null);
//   const docTouchMoveHandler = useRef<((e: TouchEvent) => void) | null>(null);
//   const docTouchUpHandler = useRef<(() => void) | null>(null);
//   const reduced = usePrefersReducedMotion();

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // Premium Section Header Animation
//       const ph = sectionRef.current?.querySelector('.section-header');
//       if (ph) {
//         gsap.fromTo(
//           ph,
//           { y: 60, opacity: 0 },
//           { 
//             y: 0, opacity: 1, duration: 1, ease: 'power4.out',
//             scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
//           }
//         );
//       }

//       // Staggered Case Study Card Animation
//       const portfolioCards = sectionRef.current?.querySelectorAll('.portfolio-card');
//       const portfolioScroll = sectionRef.current?.querySelector('.portfolio-scroll');
//       if (portfolioCards && portfolioCards.length && portfolioScroll) {
//         gsap.fromTo(
//           portfolioCards,
//           { y: 100, opacity: 0, scale: 0.95 },
//           {
//             y: 0, opacity: 1, scale: 1,
//             duration: 0.8, stagger: 0.15, ease: 'power3.out',
//             scrollTrigger: { trigger: portfolioScroll, start: 'top 85%' },
//           }
//         );
//       }

//       if (reduced) return;

//       // Atmospheric Parallax Depth
//       parallaxLayersRef.current.forEach((layer, i) => {
//         if (!layer) return;
//         const speed = [0.02, 0.05, 0.03][i] || 0.02;
//         gsap.to(layer, {
//           y: () => -speed * 200,
//           ease: 'none',
//           scrollTrigger: {
//             trigger: sectionRef.current,
//             start: 'top bottom',
//             end: 'bottom top',
//             scrub: true,
//           },
//         });
//       });
//     });
//     return () => ctx.revert();
//   }, [reduced]);

//   const handlePointerDown = useCallback((e: ReactMouseEvent<HTMLDivElement> | ReactTouchEvent<HTMLDivElement>) => {
//     e.preventDefault();
//     isDragging.current = true;
//     const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
//     startX.current = clientX;
//     scrollStart.current = scrollContainerRef.current?.scrollLeft || 0;
//     lastX.current = clientX;
//     lastTime.current = Date.now();
//     velocity.current = 0;
//     if (scrollContainerRef.current) {
//       scrollContainerRef.current.style.cursor = 'grabbing';
//       scrollContainerRef.current.style.userSelect = 'none';
//     }

//     const handleDocMouseMove = (event: MouseEvent) => {
//       if (!isDragging.current || !scrollContainerRef.current) return;
//       const clientX = event.clientX;
//       const diff = startX.current - clientX;
//       scrollContainerRef.current.scrollLeft = scrollStart.current + diff;

//       const now = Date.now();
//       const dt = now - lastTime.current;
//       if (dt > 0) velocity.current = (lastX.current - clientX) / dt;
//       lastX.current = clientX;
//       lastTime.current = now;
//     };

//     const handleDocTouchMove = (event: TouchEvent) => {
//       if (!isDragging.current || !scrollContainerRef.current) return;
//       if (!event.touches.length) return;
//       const clientX = event.touches[0].clientX;
//       const diff = startX.current - clientX;
//       scrollContainerRef.current.scrollLeft = scrollStart.current + diff;

//       const now = Date.now();
//       const dt = now - lastTime.current;
//       if (dt > 0) velocity.current = (lastX.current - clientX) / dt;
//       lastX.current = clientX;
//       lastTime.current = now;
//     };

//     const handleDocMouseUp = () => {
//       if (!isDragging.current) return;
//       isDragging.current = false;
//       if (scrollContainerRef.current) {
//         scrollContainerRef.current.style.cursor = 'grab';
//         scrollContainerRef.current.style.userSelect = '';

//         const v = velocity.current;
//         if (Math.abs(v) > 0.1) {
//           const factor = Math.min(Math.abs(v) * 2000, 800);
//           gsap.to(scrollContainerRef.current, {
//             scrollLeft: scrollContainerRef.current.scrollLeft + (v * factor),
//             duration: 1.2,
//             ease: 'power3.out',
//             overwrite: true,
//           });
//         }
//       }
//       document.removeEventListener('mousemove', handleDocMouseMove);
//       document.removeEventListener('mouseup', handleDocMouseUp);
//       document.removeEventListener('mouseleave', handleDocMouseUp);
//       document.removeEventListener('touchmove', handleDocTouchMove);
//       document.removeEventListener('touchend', handleDocMouseUp);
//       document.removeEventListener('touchcancel', handleDocMouseUp);
//       docMoveHandler.current = null;
//       docUpHandler.current = null;
//       docTouchMoveHandler.current = null;
//       docTouchUpHandler.current = null;
//     };

//     docMoveHandler.current = handleDocMouseMove;
//     docUpHandler.current = handleDocMouseUp;
//     docTouchMoveHandler.current = handleDocTouchMove;
//     docTouchUpHandler.current = handleDocMouseUp;
//     document.addEventListener('mousemove', handleDocMouseMove);
//     document.addEventListener('mouseup', handleDocMouseUp);
//     document.addEventListener('touchmove', handleDocTouchMove, { passive: false });
//     document.addEventListener('touchend', handleDocMouseUp);
//     document.addEventListener('touchcancel', handleDocMouseUp);
//   }, []);

//   const handlePointerMove = useCallback((e: ReactMouseEvent<HTMLDivElement> | ReactTouchEvent<HTMLDivElement> | MouseEvent) => {
//     if (!isDragging.current || !scrollContainerRef.current) return;

//     const clientX = e instanceof MouseEvent 
//       ? e.clientX 
//       : 'touches' in e ? e.touches[0].clientX : e.clientX;

//     const diff = startX.current - clientX;
//     scrollContainerRef.current.scrollLeft = scrollStart.current + diff;

//     const now = Date.now();
//     const dt = now - lastTime.current;
//     if (dt > 0) velocity.current = (lastX.current - clientX) / dt;
//     lastX.current = clientX;
//     lastTime.current = now;
//   }, []);

//   const handlePointerUp = useCallback(() => {
//     if (!isDragging.current) return;
//     isDragging.current = false;
//     if (scrollContainerRef.current) {
//       scrollContainerRef.current.style.cursor = 'grab';
//       scrollContainerRef.current.style.userSelect = '';

//       const v = velocity.current;
//       if (Math.abs(v) > 0.1) {
//         const factor = Math.min(Math.abs(v) * 2000, 800);
//         gsap.to(scrollContainerRef.current, {
//           scrollLeft: scrollContainerRef.current.scrollLeft + (v * factor),
//           duration: 1.2,
//           ease: 'power3.out',
//           overwrite: true
//         });
//       }
//     }

//     if (docMoveHandler.current) {
//       document.removeEventListener('mousemove', docMoveHandler.current);
//       docMoveHandler.current = null;
//     }
//     if (docTouchMoveHandler.current) {
//       document.removeEventListener('touchmove', docTouchMoveHandler.current);
//       docTouchMoveHandler.current = null;
//     }
//     if (docUpHandler.current) {
//       document.removeEventListener('mouseup', docUpHandler.current);
//       docUpHandler.current = null;
//     }
//     if (docTouchUpHandler.current) {
//       document.removeEventListener('touchend', docTouchUpHandler.current);
//       document.removeEventListener('touchcancel', docTouchUpHandler.current);
//       docTouchUpHandler.current = null;
//     }
//   }, []);

//   const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
//     if (!scrollContainerRef.current) return;
//     // Allow natural vertical scroll, only handle horizontal wheel
//     if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
//       e.preventDefault();
//       scrollContainerRef.current.scrollLeft += e.deltaX > 0 ? 50 : -50;
//     }
//   }, []);

//   const scroll = (direction: 'left' | 'right') => {
//     if (scrollContainerRef.current) {
//       const amount = direction === 'left' ? -400 : 400;
//       gsap.to(scrollContainerRef.current, { scrollLeft: scrollContainerRef.current.scrollLeft + amount, duration: 0.8, ease: 'power4.out' });
//     }
//   };

//   return (
//     <section id="portfolio" ref={sectionRef} className="py-32 bg-gradient-to-br from-[#0a0612] via-[#1a0f2e] to-[#0d0820] relative overflow-hidden">
//       <div className="absolute inset-0 mesh-gradient-dark opacity-30" />
//       <div className="absolute inset-0 bg-[#0a0612]/60 backdrop-blur-md" />
      
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 md:gap-12 mb-16 md:mb-20">
//           <div className="section-header lg:w-1/2">
//             <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#FF48A5] text-xs font-bold uppercase tracking-widest mb-6 md:mb-8">
//                Success Matrix
//             </span>
//             <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-0 leading-[1.1] md:leading-tight">
//               Case <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#FF48A5]">Studies</span>
//             </h2>
//           </div>
//           <div className="lg:w-1/2">
//             <p className="text-white/40 text-lg md:text-xl font-medium leading-relaxed max-w-2xl">
//               Discover how we engineer technical dominance for industry leaders through innovative architecture and world-class design systems.
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="relative z-10 overflow-hidden">
//         <div
//           ref={scrollContainerRef}
//           className="portfolio-scroll flex gap-6 md:gap-8 overflow-x-scroll pb-12 cursor-grab select-none no-scrollbar px-4 sm:px-6 lg:px-[calc((100vw-1280px)/2+32px)]"
//           style={{ 
//             scrollbarWidth: 'none',
//             msOverflowStyle: 'none',
//             WebkitOverflowScrolling: 'touch',
//             touchAction: 'pan-y'
//           }}
//           onDragStart={(e) => e.preventDefault()}
//           onMouseDown={handlePointerDown}
//           onMouseMove={handlePointerMove}
//           onMouseUp={handlePointerUp}
//           onTouchStart={handlePointerDown}
//           onTouchMove={handlePointerMove}
//           onTouchEnd={handlePointerUp}
//           onTouchCancel={handlePointerUp}
//           onWheel={handleWheel}
//         >
//           {portfolioItems.map((item, i) => (
//             <div key={i} className="portfolio-card flex-shrink-0 w-[82vw] sm:w-[460px] md:w-[750px] min-h-[500px] md:h-[450px] group">
//                <div className="relative h-full flex flex-col glass-card-accent rounded-[2.5rem] md:rounded-[3rem] border border-white/5 overflow-hidden group-hover:border-white/10 transition-all duration-700">
//                   <div className="flex flex-col md:flex-row h-full">
//                     {/* Image Container - Responsive position */}
//                     <div className="w-full md:w-[45%] h-[220px] sm:h-[280px] md:h-auto relative overflow-hidden order-first md:order-last">
//                        <img
//                         src={item.image}
//                         alt={item.title}
//                         className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
//                         draggable={false}
//                         onDragStart={(e) => e.preventDefault()}
//                         onError={(e) => {
//                           (e.target as HTMLImageElement).src = '/social-3d.png';
//                         }}
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-[#0a0612] via-transparent to-transparent md:bg-gradient-to-r md:from-[#0a0612] md:via-transparent md:to-transparent" />
//                     </div>

//                     {/* Text Content - Responsive padding and font sizes */}
//                     <div className="w-full md:w-[45%] p-6 sm:p-8 md:p-12 flex flex-col justify-between relative z-10 flex-grow">
//                       <div>
//                         <span className={`inline-block px-3 py-1 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] mb-4 md:mb-6 bg-gradient-to-r ${item.color} text-white`}>
//                           {item.category}
//                         </span>
//                         <h3 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white leading-tight mb-3 md:mb-6">
//                           {item.title}
//                         </h3>
//                         <p className="text-white/50 text-sm md:text-lg leading-relaxed line-clamp-3 md:line-clamp-4">
//                           {item.desc}
//                         </p>
//                       </div>
                      
//                       <Link href={item.slug ? `/portfolio/${item.slug}` : '/portfolio'} className="mt-6 md:mt-8 flex items-center gap-4 group/btn">
//                         <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
//                           <item.icon className="w-5 h-5 md:w-6 md:h-6 text-vare-purple-light" />
//                         </div>
//                         <span className="text-white font-bold text-[9px] md:text-xs uppercase tracking-widest group-hover/btn:text-vare-purple-light transition-colors">
//                           Deep Dive <ArrowRight className="inline-block ml-2 w-3 h-3 md:w-4 md:h-4 transition-transform group-hover/btn:translate-x-1" />
//                         </span>
//                       </Link>
//                     </div>
//                   </div>
//                </div>
//             </div>
//           ))}
          
//           {/* Spacer at the end */}
//           <div className="flex-shrink-0 w-2" />
//         </div>

//         {/* View All Button - Placed after cards */}
//         <div className="text-center mt-12">
//           <Link
//             href="/portfolio"
//             className="inline-flex items-center gap-4 group relative px-10 py-4 glass-card-accent border border-white/10 rounded-2xl text-white font-black text-xs uppercase tracking-widest hover:bg-white/5 transition-all overflow-hidden"
//           >
//             <span className="relative z-10">Full Project Archive</span>
//             <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
//             <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default PortfolioSection;

