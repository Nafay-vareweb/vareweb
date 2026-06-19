'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Rocket, X, ArrowRight, Tag } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface AnimatedDiscountModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  showDefaultTriggers?: boolean;
}

export default function AnimatedDiscountModal({ 
  isOpen: externalOpen, 
  onClose: externalClose, 
  showDefaultTriggers = true 
}: AnimatedDiscountModalProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = externalOpen !== undefined ? externalOpen : internalOpen;
  
  const setIsOpen = (val: boolean) => {
    if (externalClose && !val) externalClose();
    setInternalOpen(val);
  };
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showRocketAnim, setShowRocketAnim] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '' });
  const router = useRouter();

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    if (val.length <= 10) setFormData({ ...formData, phone: val });
  };

  const formatPhone = (val: string) => {
    if (!val) return '';
    const match = val.match(/^(\d{0,3})(\d{0,3})(\d{0,4})$/);
    if (!match) return val;
    if (match[2]) return `(${match[1]}) ${match[2]}${match[3] ? `-${match[3]}` : ''}`;
    if (match[1].length > 0) return `(${match[1]}`;
    return val;
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^a-zA-Z\s]/g, '');
    setFormData({ ...formData, name: val });
  };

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Send to internal API
      const internalSubmit = fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          serviceType: '30% OFF Modal Discount',
          message: 'Claiming 30% Off Promotion',
        }),
      });

      // Send to GHL Webhook
      const ghlSubmit = fetch('https://services.leadconnectorhq.com/hooks/rx99tBGBqZ4vdz7759JW/webhook-trigger/02be28b2-2526-46fd-9d71-e1cbfd36f657', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          serviceType: '30% OFF Modal Discount',
          message: 'Claiming 30% Off Promotion',
        }),
      });

      await Promise.allSettled([internalSubmit, ghlSubmit]);
    } catch (error) {
      console.error('Error submitting discount form:', error);
    }
    
    // Simulate processing, then launch rocket
    setTimeout(() => {
      setIsOpen(false);
      setShowRocketAnim(true);
      
      // Rocket flies for ~4 seconds, then boom/redirect
      setTimeout(() => {
        router.push('/congratulations');
        setTimeout(() => {
            setShowRocketAnim(false);
            setIsSubmitting(false);
        }, 100);
      }, 4000);
    }, 800);
  };

  return (
    <>
      {showDefaultTriggers && (
        <div 
          className="hidden md:flex fixed left-0 top-[40%] -translate-y-1/2 z-[45] h-auto py-8 w-[4.5rem] pl-2 bg-gradient-to-t from-[#EC008C] to-purple-600 cursor-pointer items-center justify-center rounded-r-2xl border-r border-y border-white/20 shadow-[0_0_20px_rgba(236,0,140,0.5)] transition-all hover:w-[5rem] hover:bg-gradient-to-t hover:from-[#EC008C] hover:to-cyan-500 group"
          onClick={() => setIsOpen(true)}
        >
          <div className="flex flex-col items-center gap-4 text-white -rotate-180" style={{ writingMode: 'vertical-rl' }}>
            <span className="font-black tracking-[0.15em] text-lg uppercase whitespace-nowrap group-hover:text-amber-300 transition-colors drop-shadow-md">
              Avail 30% Off
            </span>
            <Tag className="w-5 h-5 animate-pulse drop-shadow-md mt-2" />
          </div>
        </div>
      )}

      {showDefaultTriggers && (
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
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[20000] flex items-center justify-center bg-black/40 backdrop-blur-xl p-4 sm:p-6"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8, opacity: 0, rotateY: -30 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              exit={{ scale: 0.9, opacity: 0, rotateY: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl bg-white dark:bg-[#12081f] rounded-2xl sm:rounded-[2rem] overflow-x-hidden overflow-y-auto max-h-[90vh] sm:max-h-[calc(100vh-4rem)] border border-gray-200 dark:border-white/[0.08] shadow-2xl flex flex-col lg:flex-row"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 z-[60] w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 dark:bg-white/[0.08] backdrop-blur-md rounded-full flex items-center justify-center text-gray-500 dark:text-white/50 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/10 transition-all border border-gray-200 dark:border-white/[0.08]"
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#000] lg:from-transparent lg:bg-gradient-to-r lg:to-[#000] via-[#000]/40 to-transparent" />
                <div className="absolute inset-0 bg-[#EC008C]/30 mix-blend-overlay" />
                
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
              <div className="w-full lg:w-1/2 p-6 sm:p-8 lg:p-14 flex flex-col justify-center bg-gradient-to-b from-white to-gray-50 dark:from-[#12081f] dark:to-[#0a0612]">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6 sm:mb-8">Claim Your Discount</h3>
                
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 dark:text-white/50 uppercase tracking-widest pl-1">Full Name</label>
                    <input required type="text" value={formData.name} onChange={handleNameChange} className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] rounded-2xl px-5 py-4 text-gray-900 dark:text-white caret-[#EC008C] placeholder:text-gray-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#EC008C] focus:ring-1 focus:ring-[#EC008C] transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 dark:text-white/50 uppercase tracking-widest pl-1">Email Address</label>
                    <input required type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] rounded-2xl px-5 py-4 text-gray-900 dark:text-white caret-cyan-400 placeholder:text-gray-400 dark:placeholder:text-white/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all" placeholder="john@company.com" />
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-500 dark:text-white/50 uppercase tracking-widest pl-1">Phone</label>
                      <input required type="tel" value={formatPhone(formData.phone)} onChange={handlePhoneChange} className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] rounded-2xl px-5 py-4 text-gray-900 dark:text-white caret-[#EC008C] placeholder:text-gray-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#EC008C] focus:ring-1 focus:ring-[#EC008C] transition-all" placeholder="(555) 000-0000" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-500 dark:text-white/50 uppercase tracking-widest pl-1">Company</label>
                      <input type="text" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] rounded-2xl px-5 py-4 text-gray-900 dark:text-white caret-cyan-400 placeholder:text-gray-400 dark:placeholder:text-white/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all" placeholder="Your Brand" />
                    </div>
                  </div>
                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className={`w-full mt-6 text-white font-black text-lg py-5 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 relative overflow-hidden ${
                      isSubmitting 
                        ? 'bg-gray-100 border border-[#EC008C]/30 text-gray-400 scale-95'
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
                <p className="text-xs text-gray-400 dark:text-white/40 text-center mt-8 px-4 leading-relaxed">
                  By submitting, you agree to our Terms of Service and Privacy Policy. Your data is strictly confidential.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Epic Rocket Fly Animation Overlay (Pure Inline SVG) */}
      <AnimatePresence>
        {showRocketAnim && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] pointer-events-none flex items-center justify-center bg-black/60 backdrop-blur-md"
          >
            <svg 
              viewBox="0 0 1000 1000" 
              className="w-full h-full max-w-full max-h-full absolute inset-0" 
              preserveAspectRatio="xMidYMid slice"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="rocketBody" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#d1d5db" />
                  <stop offset="25%" stopColor="#ffffff" />
                  <stop offset="50%" stopColor="#9ca3af" />
                  <stop offset="80%" stopColor="#4b5563" />
                  <stop offset="100%" stopColor="#1f2937" />
                </linearGradient>
                <linearGradient id="rocketNose" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#4b5563" />
                  <stop offset="25%" stopColor="#6b7280" />
                  <stop offset="60%" stopColor="#1f2937" />
                  <stop offset="100%" stopColor="#030712" />
                </linearGradient>
                <linearGradient id="rocketWindow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
                <linearGradient id="rocketFin" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#4b5563" />
                  <stop offset="50%" stopColor="#1f2937" />
                  <stop offset="100%" stopColor="#030712" />
                </linearGradient>
                <radialGradient id="fireGrad">
                  <stop offset="0%" stopColor="#ffffff"/>
                  <stop offset="30%" stopColor="#fef08a"/>
                  <stop offset="70%" stopColor="#ea580c"/>
                  <stop offset="100%" stopColor="#dc2626" stopOpacity="0"/>
                </radialGradient>
                <radialGradient id="boomGrad">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="1" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Launchpad Glow */}
              <ellipse cx="200" cy="960" rx="100" ry="20" fill="rgba(236,0,140,0.3)">
                <animate attributeName="opacity" values="0; 1; 0" keyTimes="0; 0.2; 1" dur="3s" fill="freeze" />
              </ellipse>
              <ellipse cx="200" cy="960" rx="60" ry="12" fill="rgba(34,211,238,0.5)">
                <animate attributeName="opacity" values="0; 1; 0" keyTimes="0; 0.2; 1" dur="3s" fill="freeze" />
              </ellipse>

              {/* Launchpad Smoke */}
              <g transform="translate(200, 950)">
                <circle cx="-50" cy="10" r="0" fill="#4b5563" opacity="0.8">
                  <animate attributeName="r" values="0; 100; 150" dur="3s" begin="0.2s" fill="freeze" />
                  <animate attributeName="opacity" values="0.8; 0.5; 0" dur="3s" begin="0.2s" fill="freeze" />
                </circle>
                <circle cx="50" cy="10" r="0" fill="#6b7280" opacity="0.8">
                  <animate attributeName="r" values="0; 110; 170" dur="3s" begin="0.25s" fill="freeze" />
                  <animate attributeName="opacity" values="0.8; 0.5; 0" dur="3s" begin="0.25s" fill="freeze" />
                </circle>
                <circle cx="0" cy="20" r="0" fill="#d1d5db" opacity="0.8">
                  <animate attributeName="r" values="0; 130; 200" dur="3s" begin="0.1s" fill="freeze" />
                  <animate attributeName="opacity" values="0.8; 0.6; 0" dur="3s" begin="0.1s" fill="freeze" />
                </circle>
              </g>

              {/* Smoke Trail */}
              {[
                { cx: 204, cy: 850, begin: 0.6 },
                { cx: 212, cy: 765, begin: 0.8 },
                { cx: 225, cy: 680, begin: 0.95 },
                { cx: 246, cy: 600, begin: 1.15 },
                { cx: 270, cy: 520, begin: 1.35 },
                { cx: 303, cy: 453, begin: 1.55 },
                { cx: 340, cy: 385, begin: 1.7 },
                { cx: 379, cy: 322, begin: 1.9 },
                { cx: 425, cy: 260, begin: 2.1 },
                { cx: 475, cy: 206, begin: 2.3 },
                { cx: 530, cy: 155, begin: 2.5 },
                { cx: 589, cy: 104, begin: 2.7 },
                { cx: 650, cy: 55, begin: 2.9 },
                { cx: 719, cy: 14, begin: 3.1 },
                { cx: 790, cy: -25, begin: 3.3 },
                { cx: 866, cy: -66, begin: 3.5 },
                { cx: 945, cy: -100, begin: 3.7 },
                { cx: 1026, cy: -137, begin: 3.9 },
              ].map((smoke, i) => (
                <g key={i} transform={`translate(${smoke.cx}, ${smoke.cy})`}>
                  <circle cx="0" cy="0" r="0" fill="#cbd5e1">
                    <animate attributeName="r" values="0; 40; 70" dur="2.5s" begin={`${smoke.begin}s`} fill="freeze" />
                    <animate attributeName="opacity" values="0; 0.5; 0" dur="2.5s" begin={`${smoke.begin}s`} fill="freeze" />
                  </circle>
                  <circle cx="-15" cy="15" r="0" fill="#94a3b8">
                    <animate attributeName="r" values="0; 30; 60" dur="2.5s" begin={`${smoke.begin + 0.15}s`} fill="freeze" />
                    <animate attributeName="opacity" values="0; 0.4; 0" dur="2.5s" begin={`${smoke.begin + 0.15}s`} fill="freeze" />
                  </circle>
                </g>
              ))}

              {/* Rocket Group */}
              <g>
                <animateMotion
                  dur="4s"
                  keyPoints="0;0;1"
                  keyTimes="0;0.1;1"
                  calcMode="spline"
                  keySplines="0 0 1 1; 0.4 0 0.2 1"
                  rotate="auto"
                  fill="freeze"
                  path="M 200,950 C 200,300 600,0 1200,-200"
                />

                {/* Realistic Rocket Scale and Alignment */}
                <g>
                  <animateTransform attributeName="transform" type="scale" values="1.2; 0.2" dur="4s" fill="freeze" />
                  
                  {/* Fire / Flame (Moved inside scale group) */}
                  <g transform="translate(-62, 0)">
                    {/* Outer wide plume */}
                    <path d="M 0,-14 C -30,-18 -60,-10 -90,0 C -60,10 -30,18 0,14 Z" fill="url(#fireGrad)">
                      <animateTransform attributeName="transform" type="scale" values="1 1; 1.2 0.9; 0.9 1.1; 1.15 0.95; 1 1" dur="0.08s" repeatCount="indefinite" />
                    </path>
                    {/* Inner intense core */}
                    <path d="M 0,-6 C -15,-8 -30,-4 -45,0 C -30,4 -15,8 0,6 Z" fill="#fef08a">
                      <animateTransform attributeName="transform" type="scale" values="1 1; 1.3 0.8; 0.9 1.1; 1.2 0.9; 1 1" dur="0.05s" repeatCount="indefinite" />
                    </path>
                    {/* Mach diamonds */}
                    <path d="M -10,0 L -15,-3 L -20,0 L -15,3 Z M -25,0 L -30,-2 L -35,0 L -30,2 Z M -40,0 L -45,-1 L -50,0 L -45,1 Z" fill="#ffffff" opacity="0.8">
                      <animate attributeName="opacity" values="0.8; 0.3; 0.9; 0.4; 0.8" dur="0.06s" repeatCount="indefinite" />
                    </path>
                    <animate attributeName="opacity" values="0; 0; 1; 1" keyTimes="0; 0.05; 0.1; 1" dur="4s" fill="freeze" />
                  </g>

                  {/* Stage/Engine Housing */}
                  <path d="M -50,-10 L -40,-10 L -40,10 L -50,10 Z" fill="#111827" />

                  {/* Fins */}
                  <path d="M -42,-10 L -52,-28 L -35,-28 L -28,-10 Z" fill="url(#rocketFin)" />
                  <path d="M -42,10 L -52,28 L -35,28 L -28,10 Z" fill="url(#rocketFin)" />
                  {/* Center fin for 3D depth */}
                  <path d="M -45,-1.5 L -50,-3 L -50,3 L -45,1.5 Z" fill="#030712" />

                  {/* Engine Nozzles */}
                  <path d="M -50,-7 L -60,-10 L -60,-4 L -50,-4 Z" fill="#1f2937" />
                  <path d="M -50,7 L -60,10 L -60,4 L -50,4 Z" fill="#1f2937" />
                  <path d="M -50,-3 L -62,-5 L -62,5 L -50,3 Z" fill="#111827" />
                  
                  {/* Nozzle Inner Glows */}
                  <path d="M -58,-9 L -60,-10 L -60,-4 L -58,-4 Z" fill="#f59e0b" />
                  <path d="M -58,9 L -60,10 L -60,4 L -58,4 Z" fill="#f59e0b" />
                  <path d="M -60,-4 L -62,-5 L -62,5 L -60,4 Z" fill="#fef08a" />

                  {/* Main Body */}
                  <path d="M -40,-10 L 30,-10 L 30,10 L -40,10 Z" fill="url(#rocketBody)" />

                  {/* Panel Lines / Decals */}
                  <line x1="-20" y1="-10" x2="-20" y2="10" stroke="#6b7280" strokeWidth="0.5" />
                  <line x1="-19" y1="-10" x2="-19" y2="10" stroke="#ffffff" strokeWidth="0.5" opacity="0.3" />
                  <line x1="10" y1="-10" x2="10" y2="10" stroke="#6b7280" strokeWidth="0.5" />
                  <line x1="11" y1="-10" x2="11" y2="10" stroke="#ffffff" strokeWidth="0.5" opacity="0.3" />

                  {/* Subtle Brand Stripes */}
                  <path d="M -10,-4 L 15,-4 L 15,-2 L -10,-2 Z" fill="#ec008c" opacity="0.8" />
                  <path d="M -10,2 L 15,2 L 15,4 L -10,4 Z" fill="#22d3ee" opacity="0.8" />

                  {/* Grid Fins (Aerodynamic stabilizers) */}
                  <path d="M 22,-10 L 19,-14 L 25,-14 Z" fill="#374151" />
                  <path d="M 22,10 L 19,14 L 25,14 Z" fill="#374151" />

                  {/* Nose Cone */}
                  <path d="M 30,-10 C 55,-10 65,-3 70,0 C 65,3 55,10 30,10 Z" fill="url(#rocketNose)" />
                  {/* Nose Cone highlight */}
                  <path d="M 30,-10 C 55,-10 65,-3 70,0 C 62,-1 45,-6 30,-6 Z" fill="#ffffff" opacity="0.15" />

                  {/* Windows / Sensors */}
                  <circle cx="45" cy="0" r="2" fill="#030712" />
                  <circle cx="45" cy="0" r="1" fill="#22d3ee" />
                  <circle cx="52" cy="0" r="1.5" fill="#030712" />
                  <circle cx="52" cy="0" r="0.5" fill="#22d3ee" />
                </g>
              </g>

              {/* Boom Effect at the end */}
              <circle cx="1200" cy="-200" r="800" fill="url(#boomGrad)" opacity="0">
                <animate attributeName="opacity" values="0; 1; 0" begin="3.6s" dur="0.4s" fill="freeze" />
              </circle>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
