'use client';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AnimatedMockupPopup() {
  const popupRef = useRef<HTMLDivElement | null>(null);
  const bodyOverflowRef = useRef<string>('');
  const htmlOverflowRef = useRef<string>('');
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [isClosed, setIsClosed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (isClosed || hasShown) return;

      // Calculate scroll percentage
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrolled = window.scrollY;
      const scrollPercentage = (scrolled / (documentHeight - windowHeight)) * 100;

      // Show popup between 50-70% scroll
      if (scrollPercentage >= 50 && scrollPercentage <= 70 && !isVisible) {
        setIsVisible(true);
        setHasShown(true);
        // persist that we've shown the popup this session
        try { sessionStorage.setItem('mockup_popup:hasShown', 'true'); sessionStorage.setItem('mockup_popup:closed', 'false'); window.dispatchEvent(new Event('mockupPopupStateChanged')); } catch {}
        gsap.fromTo('.mockup-popup', { scale: 0.8, opacity: 0, y: 50 }, { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'back.out' });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isVisible, hasShown, isClosed]);

  // Disable scroll when popup is visible
  useEffect(() => {
    if (isVisible) {
      bodyOverflowRef.current = document.body.style.overflow || '';
      htmlOverflowRef.current = document.documentElement.style.overflow || '';
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = bodyOverflowRef.current;
      document.documentElement.style.overflow = htmlOverflowRef.current;
    }

    return () => {
      document.body.style.overflow = bodyOverflowRef.current;
      document.documentElement.style.overflow = htmlOverflowRef.current;
    };
  }, [isVisible]);

  // listen for external open events (reopen button)
  useEffect(() => {
    const openHandler = () => {
      // allow reopen only if popup has been shown before (or always if desired)
      setIsVisible(true);
      setIsClosed(false);
      try { sessionStorage.setItem('mockup_popup:closed', 'false'); window.dispatchEvent(new Event('mockupPopupStateChanged')); } catch {}
      gsap.fromTo('.mockup-popup', { scale: 0.8, opacity: 0, y: 50 }, { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: 'back.out' });
    };

    window.addEventListener('openMockupPopup', openHandler as EventListener);
    return () => window.removeEventListener('openMockupPopup', openHandler as EventListener);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setIsClosed(true);
    try { sessionStorage.setItem('mockup_popup:closed', 'true'); window.dispatchEvent(new Event('mockupPopupStateChanged')); } catch {}

    if (popupRef.current) {
      gsap.to(popupRef.current, { scale: 0.8, opacity: 0, y: 50, duration: 0.35, ease: 'back.in' });
    }
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-[20000] bg-black/30 backdrop-blur-sm" onClick={handleClose} />

      {/* Popup */}
      <div
        ref={popupRef}
        role="dialog"
        aria-modal="true"
        className="mockup-popup fixed inset-0 z-[20001] flex items-center justify-center px-4 py-6 overflow-x-hidden overflow-y-auto"
        onClick={handleClose}
      >
        <div
          onClick={e => e.stopPropagation()}
          className="relative w-full max-w-[min(640px,calc(100vw-3rem))] sm:max-w-[min(720px,calc(100vw-4rem))] max-h-[calc(100vh-80px)] overflow-auto overflow-x-hidden bg-white dark:bg-[#12081f] border border-gray-200 dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-2xl"
          style={{ boxShadow: '0 20px 60px rgba(236, 0, 140, 0.2), 0 0 60px rgba(99, 53, 133, 0.1)' }}
        >
          {/* Animated background gradient */}
          <div className="absolute inset-0 opacity-30 pointer-events-none overflow-hidden">
            <div className="absolute -top-1/2 -right-1/2 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-br from-[#EC008C] to-[#633585] rounded-full blur-3xl animate-pulse" />
          </div>

          {/* Close button */}
          <button
            type="button"
            aria-label="Close mockup popup"
            onClick={e => {
              e.stopPropagation();
              handleClose();
            }}
            className="absolute top-6 right-6 z-99 w-10 h-10 rounded-full bg-gray-100 dark:bg-white/[0.08] hover:bg-gray-200 dark:hover:bg-white/10 flex items-center justify-center transition-all duration-300"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-white/60" />
          </button>

          {/* Content */}
          <div className="relative z-10">
            {/* Icon */}
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#EC008C]/40 to-[#633585]/30 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-white animate-spin" style={{ animationDuration: '3s' }} />
              </div>
            </div>

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white text-center mb-3 leading-tight">
              Get Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">Mockup Design</span>
            </h2>

            {/* Description */}
            <p className="text-gray-600 dark:text-white/60 text-center mb-6 text-sm leading-relaxed">
              Tell us your vision and we'll create a stunning mockup design tailored to your business. Answer a few quick questions and watch your idea come to life.
            </p>

            {/* Features */}
            <div className="space-y-2 mb-8">
              <div className="flex items-center gap-2 text-gray-500 dark:text-white/50 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-[#EC008C]" />
                <span>Personalized Design Mockup</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 dark:text-white/50 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-[#EC008C]" />
                <span>24-48 Hour Turnaround</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 dark:text-white/50 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-[#EC008C]" />
                <span>Zero Obligation</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <Link href="/mockup" onClick={() => { try { sessionStorage.setItem('mockup_popup:visited', 'true'); window.dispatchEvent(new Event('mockupPopupStateChanged')); } catch {} }} className="block w-full py-3 px-6 rounded-xl bg-gradient-to-r from-[#EC008C] to-[#633585] text-white font-semibold text-center hover:shadow-lg hover:shadow-[#EC008C]/30 transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2">
                Let's Design <ArrowRight className="w-4 h-4" />
              </Link>
              <button type="button" onClick={handleClose} className="w-full py-3 px-6 rounded-xl bg-gray-100 dark:bg-white/[0.08] border border-gray-200 dark:border-white/[0.08] text-gray-700 dark:text-white/70 font-semibold hover:bg-gray-200 dark:hover:bg-white/10 hover:border-gray-300 dark:hover:border-white/10 transition-all duration-300">
                Maybe Later
              </button>
            </div>

            {/* Footer text */}
            <p className="text-gray-400 dark:text-white/40 text-xs text-center mt-4">
              🎨 Limited time offer - Get your mockup in 48 hours!
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
