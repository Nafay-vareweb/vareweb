// 'use client';
// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { Rocket } from 'lucide-react';

// export default function FloatingCTA() {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setVisible(window.scrollY > 400);
//     window.addEventListener('scroll', handleScroll, { passive: true });
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <Link
//       href="/contact"
//       className={`fixed bottom-6 right-6 z-[999] group flex items-center gap-2 px-5 py-3.5 rounded-full text-white text-sm font-bold shadow-2xl transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(236,0,140,0.4)] ${visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}
//       style={{ background: 'linear-gradient(135deg, #EC008C, #633585)' }}
//     >
//       <Rocket className="w-4 h-4 group-hover:rotate-12 transition-transform" />
//       <span className="hidden sm:inline">Let&apos;s Build Your Brand</span>
//       <span className="sm:hidden">Get Started</span>
//       {/* Pulse ring */}
//       <span className="absolute inset-0 rounded-full border-2 border-[#EC008C]/40 animate-ping pointer-events-none" />
//     </Link>
//   );
// }
