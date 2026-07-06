// 'use client';
// import { useState, useEffect, useRef, useCallback } from 'react';
// import { Star, Quote } from 'lucide-react';

// const testimonials = [
//   {
//     name: 'Lisa Jo Davis',
//     initial: 'L',
//     avatarBg: 'bg-vare-purple',
//     avatarText: 'text-white',
//     timeAgo: '6 months ago',
//     rating: 5,
//   },
//   {
//     name: 'Rachel Kennard',
//     initial: 'R',
//     avatarBg: 'bg-pink-500',
//     avatarText: 'text-white',
//     timeAgo: '8 months ago',
//     rating: 5,
//   },
//   {
//     name: 'Todd Garner',
//     initial: 'T',
//     avatarBg: 'bg-blue-600',
//     avatarText: 'text-white',
//     timeAgo: '10 months ago',
//     rating: 5,
//     text: 'The results speak for themselves. Our conversions increased by 300% after the redesign. Best investment we have made for our digital...',
//     fullText: 'The results speak for themselves. Our conversions increased by 300% after the redesign. Best investment we have made for our digital presence. The team was professional, responsive, and genuinely cared about our success throughout the entire process.',
//   },
// ];

// const SWIPE_THRESHOLD = 50;

<<<<<<< HEAD
// // export default function TestimonialsSection() {
// //   const [page, setPage] = useState(0);
// //   const [mobileIdx, setMobileIdx] = useState(0);
// //   const [expanded, setExpanded] = useState<Set<number>>(new Set());
// //   const [tipOpen, setTipOpen] = useState(false);

// //   const onExpand = (i: number) => setExpanded(prev => new Set([...prev, i]));

// //   const prevPage = () => setPage(p => (p - 1 + TOTAL_PAGES) % TOTAL_PAGES);
// //   const nextPage = () => setPage(p => (p + 1) % TOTAL_PAGES);

// //   const prevMobile = () => setMobileIdx(p => (p - 1 + reviews.length) % reviews.length);
// //   const nextMobile = () => setMobileIdx(p => (p + 1) % reviews.length);

// //   const pageReviews = reviews.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);
=======
// export default function TestimonialsSection() {
//   const [page, setPage] = useState(0);
//   const [mobileIdx, setMobileIdx] = useState(0);
//   const [expanded, setExpanded] = useState<Set<number>>(new Set());
//   const [tipOpen, setTipOpen] = useState(false);

//   const onExpand = (i: number) => setExpanded(prev => new Set([...prev, i]));

//   const prevPage = () => setPage(p => (p - 1 + TOTAL_PAGES) % TOTAL_PAGES);
//   const nextPage = () => setPage(p => (p + 1) % TOTAL_PAGES);

//   const prevMobile = () => setMobileIdx(p => (p - 1 + reviews.length) % reviews.length);
//   const nextMobile = () => setMobileIdx(p => (p + 1) % reviews.length);

//   const pageReviews = reviews.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);
>>>>>>> 965b2f7 (pushhhhh)

//   return (
//     <section className="py-24 sm:py-32 bg-white dark:bg-[#0a0612] relative overflow-hidden">
//       <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-vare-pink/5 rounded-full blur-[160px] pointer-events-none" />
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
//         <div className="text-center mb-12">
//           <div className="flex items-center justify-center gap-3 mb-6">
//             <div className="h-px w-8 bg-vare-purple/60" />
//             <span className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.25em]">Client Reviews</span>
//             <div className="h-px w-8 bg-vare-purple/60" />
//           </div>
//           <h2 className="text-3xl sm:text-4xl font-black text-black dark:text-white leading-tight">
//             What Our Clients Say
//           </h2>
//         </div>

//         <div
//           className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-8 sm:p-10 cursor-grab active:cursor-grabbing select-none"
//           onTouchStart={handleTouchStart}
//           onTouchEnd={handleTouchEnd}
//         >
//           <Quote className="w-8 h-8 text-vare-purple/20 mb-6 pointer-events-none" />
//           <div className="min-h-[140px]">
//             {testimonials.map((t, i) => (
//               <div
//                 key={i}
//                 className={`transition-all duration-500 ${active === i ? 'block opacity-100' : 'hidden opacity-0'}`}
//               >
//                 <p className="text-gray-700 dark:text-white/65 text-[16px] sm:text-[18px] leading-[1.8] italic mb-8">&quot;{t.quote}&quot;</p>
//                 <div className="flex flex-col sm:flex-row sm:items-center gap-4">
//                   <div className="w-11 h-11 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink flex items-center justify-center text-white font-black text-base flex-shrink-0">
//                     {t.name[0]}
//                   </div>
//                   <div>
//                     <p className="text-black dark:text-white font-bold text-[14px]">{t.name}</p>
//                     <p className="text-gray-500 dark:text-white/40 text-[12px]">{t.role}</p>
//                   </div>
//                   <div className="flex gap-1 sm:ml-auto">
//                     {Array.from({ length: t.rating }).map((_, j) => (
//                       <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Desktop prev / next arrows */}
//               <button
//                 onClick={prevPage}
//                 className="absolute left-0 top-[45%] -translate-y-1/2 -translate-x-5 w-9 h-9 rounded-full bg-white dark:bg-[#1a1028] border border-gray-200 dark:border-white/10 items-center justify-center shadow-md hover:shadow-lg hover:bg-gray-50 dark:hover:bg-white/10 transition-all hidden sm:flex"
//                 aria-label="Previous page"
//               >
//                 <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-white/60" />
//               </button>
//               <button
//                 onClick={nextPage}
//                 className="absolute right-0 top-[45%] -translate-y-1/2 translate-x-5 w-9 h-9 rounded-full bg-white dark:bg-[#1a1028] border border-gray-200 dark:border-white/10 items-center justify-center shadow-md hover:shadow-lg hover:bg-gray-50 dark:hover:bg-white/10 transition-all hidden sm:flex"
//                 aria-label="Next page"
//               >
//                 <ChevronRight className="w-5 h-5 text-gray-600 dark:text-white/60" />
//               </button>

//               {/* Mobile prev / next arrows */}
//               <div className="flex justify-between mt-4 sm:hidden">
//                 <button onClick={prevMobile} className="w-9 h-9 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center" aria-label="Previous">
//                   <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-white/60" />
//                 </button>
//                 <button onClick={nextMobile} className="w-9 h-9 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center" aria-label="Next">
//                   <ChevronRight className="w-5 h-5 text-gray-600 dark:text-white/60" />
<<<<<<< HEAD
//               </button>
//             </div>
//            </div>
//          </div>
//       </div>
=======
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
>>>>>>> 965b2f7 (pushhhhh)

//         <div className="flex items-center justify-center gap-2 mt-6">
//           <div className="flex gap-1">
//             {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
//           </div>
//         </div>

//       </div>
//     </section>
//   );
<<<<<<< HEAD
//  }
=======
// }
>>>>>>> 965b2f7 (pushhhhh)
