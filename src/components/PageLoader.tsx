// 'use client';

// import { useEffect, useRef } from 'react';
// import gsap from 'gsap';

// export default function PageLoader({ onComplete }: { onComplete?: () => void }) {
//   const loaderRef = useRef<HTMLDivElement>(null);
//   const containerRef = useRef<HTMLDivElement>(null);
//   const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);

//   const text = "VAREWEB";
//   const letters = text.split("");

//   useEffect(() => {
//     document.body.style.overflow = 'hidden';
//     document.documentElement.style.overflow = 'hidden';

//     const ctx = gsap.context(() => {
//       const tl = gsap.timeline({
//         onComplete: () => {
//           // Slide out to the left
//           gsap.to(loaderRef.current, {
//             xPercent: -100,
//             duration: 0.6,
//             ease: "expo.inOut",
//             onComplete: () => {
//               document.body.style.overflow = '';
//               document.documentElement.style.overflow = '';
//               onComplete?.();
//             }
//           });
//         }
//       });

//       // 1. Writing Animation (Typing)
//       tl.fromTo(lettersRef.current,
//         { opacity: 0, y: 30, rotateX: -90 },
//         { 
//           opacity: 1, 
//           y: 0, 
//           rotateX: 0,
//           duration: 0.3, 
//           stagger: 0.03, 
//           ease: "back.out(1.7)",
//         }
//       );

//       // 2. Color Fill Animation
//       tl.to(lettersRef.current, {
//         color: "#7c4dbb", // Vare Purple
//         textShadow: "0 0 30px rgba(124, 77, 187, 0.5)",
//         duration: 0.3,
//         stagger: 0.03,
//         ease: "power2.inOut"
//       }, "+=0.05");

//       // Extra flare: Scale up slightly during the fill
//       tl.to(containerRef.current, {
//         scale: 1.1,
//         duration: 0.3,
//         ease: "power2.inOut"
//       }, "-=0.3");

//     }, loaderRef);

//     return () => {
//       document.body.style.overflow = '';
//       document.documentElement.style.overflow = '';
//       ctx.revert();
//     };
//   }, [onComplete]);

//   return (
//     <div
//       ref={loaderRef}
//       className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0a0612] select-none overflow-hidden"
//     >
//       {/* Background Decor */}
//       <div className="absolute inset-0 pointer-events-none">
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-vare-purple/10 rounded-full blur-[120px]" />
//       </div>

//       <div ref={containerRef} className="flex gap-1 md:gap-3 perspective-1000">
//         {letters.map((char, i) => (
//           <span
//             key={i}
//             ref={(el) => { lettersRef.current[i] = el; }}
//             className="text-6xl md:text-9xl font-black  text-white inline-block transition-colors duration-300"
//             style={{ transformStyle: 'preserve-3d' }}
//           >
//             {char}
//           </span>
//         ))}
//       </div>
//     </div>
//   );
// }
