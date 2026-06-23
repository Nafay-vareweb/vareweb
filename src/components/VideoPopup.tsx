'use client';

import { useEffect, useRef, memo } from 'react';
import { X } from 'lucide-react';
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
  const contentRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    if (backdropRef.current) gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    if (contentRef.current) gsap.fromTo(contentRef.current, { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: 'power2.out' });
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 md:p-8" role="dialog" aria-modal="true">
      <div ref={backdropRef} className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div
        ref={contentRef}
        className="relative z-10 w-full max-w-lg rounded-2xl overflow-hidden border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#0f0820] shadow-2xl grid grid-cols-1 sm:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button onClick={onClose} className="absolute top-3 right-3 z-20 p-1.5 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors" aria-label="Close">
          <X className="w-4 h-4" />
        </button>

        {/* Video */}
        <div className="bg-gray-50 dark:bg-black/30 flex items-center justify-center p-5 sm:p-6 min-h-[560px] sm:min-h-[300px]">
          <div className="w-[340px] sm:w-[350px] aspect-[9/16] rounded-2xl overflow-hidden border-2 border-gray-200 dark:border-white/10 shadow-lg">
            <video ref={videoRef} src={video.videoUrl} controls autoPlay preload="auto" className="w-full h-full object-cover" controlsList="nodownload" />
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center p-5 sm:p-6 gap-4">
          <div className="flex items-center gap-2.5">
            <img src={video.profileImage} alt={video.name} className="w-9 h-9 rounded-lg object-cover border border-gray-200 dark:border-white/10" />
            <div>
              <p className="text-black dark:text-white font-bold text-[13px] leading-tight">{video.name}</p>
              <p className="text-vare-purple text-[8px] font-bold uppercase tracking-[0.1em] mt-0.5">{video.role}</p>
            </div>
          </div>

          <div className="border-l-2 border-vare-purple/25 pl-3">
            <p className="text-black/50 dark:text-white/50 text-[11px] leading-[1.6] italic">&ldquo;{video.quote}&rdquo;</p>
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-gray-100 dark:border-white/[0.06]">
            <div className="flex">{[1,2,3,4,5].map(i => <span key={i} className="text-amber-400 text-[9px]">★</span>)}</div>
            <span className="text-vare-purple text-[8px] font-bold uppercase tracking-wider">Verified Client</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(VideoPopup);
