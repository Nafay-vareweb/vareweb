'use client';

import { useEffect, useRef, memo } from 'react';
import { X, Quote } from 'lucide-react';
import gsap from 'gsap';

interface VideoPopupProps {
  isOpen: boolean;
  onClose: () => void;
  video: {
    name: string;
    role: string;
    quote: string;
    videoUrl: string;
    gradient: string;
    profileImage: string;
  };
}

function VideoPopup({ isOpen, onClose, video }: VideoPopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    // Prevent scrolling
    document.body.style.overflow = 'hidden';

    // Animate in
    if (backdropRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3 }
      );
    }

    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { scale: 0.85, opacity: 0, y: 50 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.4)' }
      );
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] overflow-y-auto overflow-x-hidden hide-scrollbar"
      role="dialog"
      aria-modal="true"
      aria-label="Video Player review"
    >
      {/* Backdrop - now fixed so it doesn't scroll with content */}
      <div
        ref={backdropRef}
        className="fixed inset-0 bg-black/95 backdrop-blur-xl transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Close Button - Viewport Top-Right */}
      <button
        onClick={onClose}
        className="fixed top-4 right-4 md:top-10 md:right-10 p-3 md:p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all duration-300 z-[10100] border border-white/20 shadow-2xl hover:scale-110 active:scale-95"
        aria-label="Close popup"
      >
        <X className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Scrollable Container */}
      <div className="min-h-full w-full flex items-center justify-center p-4 sm:p-6 md:p-10 pointer-events-none">
        {/* Content Container */}
        <div
          ref={contentRef}
          className="relative w-full max-w-3xl z-10 glass-card rounded-[2rem] md:rounded-[3rem] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 items-stretch h-full">
            {/* LEFT: Video Player - Vertical Format (9:16) */}
            <div className="relative bg-black/40 flex items-center justify-center p-6 sm:p-8 md:p-12 min-h-[350px] md:min-h-0">
              <div className="relative w-full max-w-[180px] sm:max-w-[220px] md:max-w-[260px] aspect-[9/16] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-[0_0_40px_rgba(124,77,187,0.3)] border border-white/10 ring-1 ring-white/5">
                <video
                  ref={videoRef}
                  src={video.videoUrl}
                  controls
                  autoPlay
                  preload="auto"
                  className="w-full h-full object-cover"
                  controlsList="nodownload"
                />
              </div>
            </div>

            {/* RIGHT: Text Content */}
            <div className="flex flex-col justify-center p-6 sm:p-8 md:p-10 lg:p-12 gap-6 md:gap-10 bg-gradient-to-br from-gray-50 dark:from-[#12081f]/80 to-white dark:to-background/90 backdrop-blur-sm">
              {/* Client Avatar and Info */}
              <div className="flex items-center gap-5 md:gap-6">
                <div className="relative">
                   <div className="absolute -inset-1 bg-gradient-to-r from-vare-purple to-vare-gold rounded-xl blur opacity-30" />
                   <img
                     src={video.profileImage}
                     alt={video.name}
                     className="relative w-14 h-14 md:w-24 md:h-24 rounded-xl md:rounded-2xl object-cover border border-gray-200 dark:border-white/10 shadow-2xl"
                   />
                </div>
                <div>
                  <h3 className="text-black dark:text-white font-bold text-lg md:text-2xl tracking-tight">{video.name}</h3>
                  <p className="text-vare-purple-light font-bold text-[10px] md:text-sm uppercase tracking-[0.3em] mt-1 md:mt-3">{video.role}</p>
                </div>
              </div>

              {/* Quote with giant icon */}
              <div className="relative">
                <Quote className="absolute -top-6 -left-6 md:-top-10 md:-left-10 w-12 h-12 md:w-20 md:h-20 text-white/[0.04] rotate-12" />
                <div className="relative space-y-4 md:space-y-6 border-l-2 md:border-l-4 border-vare-purple/40 pl-5 md:pl-8">
                  <p className="text-black/80 dark:text-white/90 text-sm md:text-lg leading-relaxed italic font-medium">
                    &ldquo;{video.quote}&rdquo;
                  </p>
                </div>
              </div>

              {/* Brands / Recognition placeholder or additional info */}
              <div className="pt-6 md:pt-8 border-t border-gray-200 dark:border-white/10 flex flex-wrap gap-4 md:gap-6 items-center">
                 <div className="flex items-center gap-2">
                   <span className="text-black/40 dark:text-white/40 text-[10px] font-black uppercase tracking-widest">Trust Score</span>
                   <div className="flex gap-0.5 md:gap-1">
                     {[1,2,3,4,5].map(i => <span key={i} className="text-vare-gold text-[10px] md:text-sm">★</span>)}
                   </div>
                 </div>
                 <div className="h-3 w-px bg-gray-200 dark:bg-white/10 hidden sm:block" />
                 <span className="text-vare-purple-light text-[9px] md:text-xs font-bold uppercase tracking-widest">Verified Partner</span>
              </div>

              {/* Action Button */}
              <div className="mt-4 md:mt-6">
                <button
                  onClick={onClose}
                  className="group relative w-full md:w-auto px-8 py-3.5 md:py-4.5 rounded-xl md:rounded-2xl bg-white text-black font-black text-[10px] md:text-sm uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] overflow-hidden flex items-center justify-center"
                >
                  <span className="relative z-10">Back to Case Studies</span>
                  <div className="absolute inset-0 bg-gray-100 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(VideoPopup);
