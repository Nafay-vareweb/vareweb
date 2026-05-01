'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Rocket, X, ArrowRight, Tag } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function AnimatedDiscountModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showRocketAnim, setShowRocketAnim] = useState(false);
  const router = useRouter();

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    // Cleanup when component unmounts
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate processing, then launch rocket
    setTimeout(() => {
      setIsOpen(false);
      setShowRocketAnim(true);
      
      // Rocket flies for ~3 seconds, then boom/redirect
      setTimeout(() => {
        router.push('/congratulations');
        setTimeout(() => {
            setShowRocketAnim(false);
            setIsSubmitting(false);
        }, 500);
      }, 3000);
    }, 800);
  };

  return (
    <>
      {/* Desktop Left-aligned vertical bar */}
      <div 
        className="hidden md:flex fixed left-0 top-[40%] -translate-y-1/2 z-[45] h-auto py-8 w-14 bg-gradient-to-t from-[#EC008C] to-purple-600 cursor-pointer items-center justify-center rounded-r-2xl border-r border-y border-white/20 shadow-[0_0_20px_rgba(236,0,140,0.5)] transition-all hover:w-16 hover:bg-gradient-to-t hover:from-[#EC008C] hover:to-cyan-500 group"
        onClick={() => setIsOpen(true)}
      >
        <div className="flex flex-col items-center gap-4 text-white -rotate-180" style={{ writingMode: 'vertical-rl' }}>
          <span className="font-black tracking-[0.15em] text-lg uppercase whitespace-nowrap group-hover:text-amber-300 transition-colors drop-shadow-md">
            Avail 30% Off
          </span>
          <Tag className="w-5 h-5 animate-pulse drop-shadow-md mt-2" />
        </div>
      </div>

      {/* Mobile/Tablet button floating on the right */}
      <div 
        className="md:hidden fixed bottom-6 right-6 z-[50]"
      >
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#EC008C] to-purple-600 text-white px-6 py-3 rounded-full font-black tracking-wider shadow-[0_0_20px_rgba(236,0,140,0.6)] border border-white/30 animate-bounce"
        >
          <Tag className="w-5 h-5" />
          <span>30% OFF</span>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/70 backdrop-blur-lg p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotateY: -30 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              exit={{ scale: 0.9, opacity: 0, rotateY: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl bg-[#0a0f1e] rounded-2xl sm:rounded-[2rem] overflow-x-hidden overflow-y-auto max-h-[calc(100vh-1.5rem)] sm:max-h-[calc(100vh-3rem)] border border-white/10 shadow-[0_0_50px_rgba(236,0,140,0.2)] flex flex-col lg:flex-row"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-50 w-10 h-10 sm:w-12 sm:h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all border border-white/10"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Left Side: Image / Visuals */}
              <div className="relative w-full lg:w-1/2 h-56 sm:h-64 lg:h-auto min-h-[220px] lg:min-h-0 bg-black overflow-hidden shrink-0">
                <Image 
                  src="/modal-discount.png"
                  alt="30% OFF Special Promotion"
                  fill
                  className="object-cover opacity-90 scale-105 hover:scale-100 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] lg:from-transparent lg:bg-gradient-to-r lg:to-[#0a0f1e] via-[#0a0f1e]/20 to-transparent" />
                <div className="absolute inset-0 bg-[#EC008C]/10 mix-blend-overlay" />
                
                <div className="absolute bottom-8 left-8 lg:bottom-16 lg:left-12 z-10 pr-8">
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold tracking-widest uppercase mb-4"
                  >
                    <Tag className="w-3 h-3 text-cyan-400" />
                    Limited Time Offer
                  </motion.div>
                  <motion.h2 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-4xl lg:text-6xl font-black text-white mb-4 leading-[1.1]"
                  >
                    MIND <br className="hidden lg:block"/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-[#EC008C]">BLOWING</span> <br className="hidden lg:block"/>
                    RESULTS
                  </motion.h2>
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-white/70 max-w-sm text-sm lg:text-base"
                  >
                    Unlock a massive <strong className="text-white">30% discount</strong> on our premium services and launch your business into the stratosphere.
                  </motion.p>
                </div>
              </div>

              {/* Right Side: Form */}
              <div className="w-full lg:w-1/2 p-6 sm:p-8 lg:p-14 flex flex-col justify-center bg-gradient-to-b from-[#0a0f1e] to-[#0f152a]">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8">Claim Your Discount</h3>
                
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/50 uppercase tracking-widest pl-1">Full Name</label>
                    <input required type="text" className="w-full bg-[#151b2e] border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#EC008C] focus:ring-1 focus:ring-[#EC008C] transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/50 uppercase tracking-widest pl-1">Email Address</label>
                    <input required type="email" className="w-full bg-[#151b2e] border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all" placeholder="john@company.com" />
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-white/50 uppercase tracking-widest pl-1">Phone</label>
                      <input required type="tel" className="w-full bg-[#151b2e] border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#EC008C] focus:ring-1 focus:ring-[#EC008C] transition-all" placeholder="+1 (555) 000-0000" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-white/50 uppercase tracking-widest pl-1">Company</label>
                      <input type="text" className="w-full bg-[#151b2e] border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all" placeholder="Your Brand" />
                    </div>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className={`w-full mt-6 text-white font-black text-lg py-5 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 relative overflow-hidden ${
                      isSubmitting 
                        ? 'bg-[#151b2e] border border-[#EC008C]/30 text-white/50 scale-95' 
                        : 'bg-gradient-to-r from-cyan-500 to-[#EC008C] hover:opacity-90 hover:scale-[1.02] shadow-[0_10px_30px_rgba(236,0,140,0.3)]'
                    }`}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      {isSubmitting ? (
                        <>
                          <Rocket className="w-6 h-6 animate-pulse text-[#EC008C]" />
                          Preparing Launch...
                        </>
                      ) : (
                        <>
                          <Rocket className="w-6 h-6 drop-shadow-md" />
                          LAUNCH PROJECT (30% OFF)
                          <ArrowRight className="w-5 h-5 ml-1" />
                        </>
                      )}
                    </span>
                  </button>
                </form>
                <p className="text-xs text-white/30 text-center mt-8 px-4 leading-relaxed">
                  By submitting, you agree to our Terms of Service and Privacy Policy. Your data is strictly confidential.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Epic Rocket Fly Animation Overlay */}
      <AnimatePresence>
        {showRocketAnim && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] pointer-events-none flex items-center justify-center bg-black/40 backdrop-blur-sm"
          >
            {/* The Rocket Container */}
            <motion.div
              initial={{ x: '-60vw', y: '60vh', rotate: 45, scale: 0.5 }}
              animate={{ 
                x: ['-60vw', '-20vw', '15vw', '30vw', '80vw', '130vw'], 
                y: ['60vh', '-10vh', '40vh', '-30vh', '10vh', '-80vh'],
                rotate: [45, 10, 65, 5, 55, 45],
                scale: [0.5, 1.2, 1.5, 1.3, 2, 3]
              }}
              transition={{ duration: 3, ease: "easeInOut" }}
              className="relative"
            >
              <Rocket className="w-32 h-32 text-white drop-shadow-[0_0_40px_rgba(0,255,255,0.8)] fill-cyan-400" />
              
              {/* Epic Exhaust Smoke & Fire Particles */}
              <div className="absolute top-[80%] left-1/2 -translate-x-1/2 flex flex-col items-center">
                {/* Fire core */}
                <motion.div 
                  animate={{ scale: [1, 1.5, 1], opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 0.2, repeat: Infinity }}
                  className="w-12 h-16 bg-gradient-to-t from-yellow-400 to-orange-500 rounded-full blur-[8px] mb-[-30px] origin-top"
                />
                <motion.div 
                  initial={{ opacity: 1, scale: 0.5 }}
                  animate={{ opacity: 0, scale: 4, y: 100 }}
                  transition={{ duration: 0.4, repeat: Infinity }}
                  className="w-16 h-16 bg-white/60 rounded-full blur-md mb-[-40px]"
                />
                <motion.div 
                  initial={{ opacity: 1, scale: 0.5 }}
                  animate={{ opacity: 0, scale: 6, y: 150 }}
                  transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }}
                  className="w-24 h-24 bg-gray-300/40 rounded-full blur-xl mb-[-50px]"
                />
                <motion.div 
                  initial={{ opacity: 1, scale: 0.5 }}
                  animate={{ opacity: 0, scale: 8, y: 250 }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                  className="w-32 h-32 bg-cyan-400/20 rounded-full blur-2xl"
                />
              </div>
            </motion.div>

            {/* Boom Effect at the end */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 10, 20] }}
              transition={{ delay: 2.7, duration: 0.5 }}
              className="absolute top-0 right-0 w-[20vw] h-[20vw] bg-cyan-400 rounded-full mix-blend-screen blur-[100px]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
