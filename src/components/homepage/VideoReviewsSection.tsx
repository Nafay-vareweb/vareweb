'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import VideoPopup from '../VideoPopup';
gsap.registerPlugin(ScrollTrigger);

export const videoTestimonials = [
  {
    name: 'Lisa Jo Davis',
    role: 'Founder, Healing Light With Lisa Jo',
    gradient: 'from-purple-500 to-indigo-600',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840925/lisa-jo-davis-review_aey8d0.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/Untitled_2_b19sk4.webp',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/Untitled_2_b19sk4.webp',
    durationSeconds: 85.22,
  },
  {
    name: 'Rachel Kennard',
    role: 'Co-founder, Exotic Dent Works',
    gradient: 'from-blue-500 to-teal-500',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840971/Webiste-Review-Vareweb_xpxdq4.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/Poster_t5l9wy.webp',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/Poster_t5l9wy.webp',
    durationSeconds: 77.25,
  },
  {
    name: 'Jarmaine Parris',
    role: 'Founder, StyleHub',
    gradient: 'from-teal-400 to-emerald-500',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840959/client-review_qkmuzs.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842369/frame-1-6_ppejbp.png',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842369/frame-1-6_ppejbp.png',
    durationSeconds: 48.39,
  },
  {
    name: 'Tony Kennard',
    role: 'Co-founder, Exotic Dent Works',

    gradient: 'from-orange-500 to-red-500',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840962/uri_ifs___V_o8R7B_lFsXs6X-6wLepRp3U3oQR4Lb1mu2ndNiCCZyk_e5748p.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842370/tony_osxvwr.png',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842370/tony_osxvwr.png',
    durationSeconds: 77.58,
  },
  {
    name: 'Todd Garner',
    role: 'Co-founder, Viara Journeys',
    gradient: 'from-pink-500 to-purple-500',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840936/Todd-Garner-Review_neylgu.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/Untitled-4_epbgn8.webp',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/Untitled-4_epbgn8.webp',
    durationSeconds: 54.72,
  },
  {
    name: 'Tiya Hopewell Cooper',
    role: 'Owner, Thompson Restaurants',

    gradient: 'from-indigo-500 to-blue-600',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840937/WhatsApp-Video-2025-11-22-at-01.11.35_567e97a3_ifyjnw.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/frame-1_7_ogum5g.png',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/frame-1_7_ogum5g.png',
    durationSeconds: 68.20,
  },
  {
    name: 'Bob Bowden',
    role: 'Founder Dino West Aventures',

    gradient: 'from-indigo-500 to-blue-600',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775840924/dino-west-review_lf3byr.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/dino-west-review_q8gueu.jpg',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842368/dino-west-review_q8gueu.jpg',
    durationSeconds: 25.53,
  },
  {
    name: 'Peggie Smith',
    role: 'Founder ArtisticCreations',
    gradient: 'from-indigo-500 to-blue-600',
    videoUrl: 'https://res.cloudinary.com/dahmphiup/video/upload/v1775843185/you_how_Vareweb_has_1_1_wdab1l.mp4',
    thumbnailImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842993/peggi_iqldfi.webp',
    profileImage: 'https://res.cloudinary.com/dahmphiup/image/upload/v1775842993/peggi_iqldfi.webp',
    durationSeconds: 119.54,
  },
];

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function VideoReviewsSection() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<typeof videoTestimonials[0] | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleVideoClick = (video: typeof videoTestimonials[0]) => {
    setSelectedVideo(video);
    setIsPopupOpen(true);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header fades in from bottom on scroll
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          }
        );
      }

      // Video cards stagger in from bottom
      const videoCards = sectionRef.current?.querySelectorAll('.video-card');
      if (videoCards && videoCards.length) {
        gsap.fromTo(
          videoCards,
          { y: 40, opacity: 0, scale: 0.95 },
          {
            y: 0, opacity: 1, scale: 1,
            duration: 0.6, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
          }
        );
      }
    }, sectionRef.current!);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section ref={sectionRef} id='client-reviews' className="py-24 sm:py-20 relative overflow-hidden bg-gray-100 dark:bg-[#1E103D]">
        <div className="absolute inset-0 bg-gray-50/80 dark:bg-[#1E103D]/80" />
        

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div ref={headerRef} className="text-center mb-20 opacity-0">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-vare-purple/10 text-[#FF48A5] text-xs font-bold uppercase tracking-widest mb-6 border border-gray-200 dark:border-white/[0.08]">
              <Quote className="w-4 h-4 mr-2 text-vare-purple" />
              Social Proof
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-black dark:text-white mb-6">
             <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#FF48A5]">500+</span> Businesses Served
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-10">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <span className="text-black dark:text-white font-bold text-sm">4.9 Google Rating</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-gray-300 dark:bg-white/10" />
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <span className="text-black dark:text-white font-bold text-sm">Trustpilot</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-gray-300 dark:bg-white/10" />
              <div className="flex items-center gap-2">
                <span className="text-black dark:text-white font-bold text-sm">100+ Testimonials</span>
              </div>
            </div>
          </div>

          {/* Vertical Video Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
            {videoTestimonials.map((video, i) => (
              <div
                key={i}
                ref={(el) => { if(cardsRef.current) cardsRef.current[i] = el; }}
                className="video-card group cursor-pointer"
                tabIndex={0}
                role="button"
                aria-label={`Play video review by ${video.name}`}
                onClick={() => handleVideoClick(video)}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') handleVideoClick(video); }}
              >
                <div className="relative h-full rounded-[22px] overflow-hidden border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] transition-all duration-500 hover:border-gray-300 dark:hover:border-white/10 hover:shadow-2xl hover:shadow-purple-500/10">
                  {/* Vertical Thumbnail Area (9:16) */}
                  <div className="relative aspect-[9/16] overflow-hidden bg-gradient-to-br from-[#1a1128] to-[#0a0612]">
                    {/* Thumbnail Image */}
                    <Image
                      src={video.thumbnailImage}
                      alt={video.name}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover"
                    />
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0612] via-transparent to-transparent opacity-40" />
                    
                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-vare-purple group-hover:scale-110 group-hover:border-vare-purple-light transition-all duration-500 shadow-2xl">
                        <Play className="w-3 h-3 sm:w-6 sm:h-6 text-white ml-1 fill-white" />
                      </div>
                    </div>

                    {/* Bottom Info Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-6 bg-gradient-to-t from-[#0a0612] via-[#0a0612]/80 to-transparent">
                      <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-4">
                        <div className="relative w-7 h-7 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-white/20 shadow-lg flex-shrink-0">
                          <Image
                            src={video.profileImage}
                            alt={video.name}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <div className="overflow-hidden">
                          <h4 className="text-white font-bold text-[11px] sm:text-sm truncate">{video.name}</h4>
                          <p className="text-white/80 text-[8px] sm:text-[11px] uppercase tracking-widest truncate">{video.role}</p>
                        </div>
                      </div>
                    </div>

                    {/* Duration Badge — matches the actual video's runtime */}
                    <div className="absolute top-2 right-2 sm:top-4 sm:right-4 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[8px] sm:text-[10px] font-bold border border-white/10">
                      {formatDuration(video.durationSeconds)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Popup */}
      {selectedVideo && (
        <VideoPopup
          isOpen={isPopupOpen}
          onClose={() => setIsPopupOpen(false)}
          video={selectedVideo}
        />
      )}
    </>
  );
}