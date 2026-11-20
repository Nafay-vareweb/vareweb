'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play, Star } from 'lucide-react';
import VideoPopup from '@/components/VideoPopup';
import { videoTestimonials } from '@/components/homepage/VideoReviewsSection';
import { Reveal, SectionNode } from './primitives';

type Video = (typeof videoTestimonials)[number];

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function Stars() {
  return (
    <span className="flex gap-0.5" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
      ))}
    </span>
  );
}

export default function VideoReviews() {
  const [selected, setSelected] = useState<Video | null>(null);
  const [open, setOpen] = useState(false);

  const play = (video: Video) => {
    setSelected(video);
    setOpen(true);
  };

  return (
    <>
      <section id="client-reviews" className="hv-section hv-alt">
        <div className="hv-container grid gap-14 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16">
          <div>
            <Reveal className="lg:sticky lg:top-32">
              <SectionNode index="08" label="Social Proof" />
              <h2 className="hv-display">
                <span className="hv-grad-text block text-[clamp(5rem,10vw,8.5rem)] leading-[0.85] tracking-[-0.05em]">500+</span>
                <span className="mt-3 block text-[clamp(2rem,3.4vw,2.9rem)] leading-none">Businesses Served</span>
              </h2>
              <ul className="mt-10 border-t border-[var(--hv-line-strong)]">
                <li className="flex items-center justify-between gap-4 border-b border-[var(--hv-line)] py-4">
                  <span className="text-sm font-bold">4.9 Google Rating</span>
                  <Stars />
                </li>
                <li className="flex items-center justify-between gap-4 border-b border-[var(--hv-line)] py-4">
                  <span className="text-sm font-bold">Trustpilot</span>
                  <Stars />
                </li>
                <li className="flex items-center justify-between gap-4 border-b border-[var(--hv-line)] py-4">
                  <span className="text-sm font-bold">100+ Testimonials</span>
                  <span className="hv-live-dot" aria-hidden />
                </li>
              </ul>
            </Reveal>
          </div>

          <div className="hv-reel -mx-4 scroll-px-4 px-4 sm:mx-0 sm:scroll-px-0 sm:px-0">
            {videoTestimonials.map((video, i) => (
              <Reveal key={video.name} delay={(i % 3) * 90}>
                <div
                  className="hv-vid group"
                  role="button"
                  tabIndex={0}
                  aria-label={`Play video review by ${video.name}`}
                  onClick={() => play(video)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      play(video);
                    }
                  }}
                >
                  <div className="relative aspect-[9/16] bg-gradient-to-br from-[#1a1128] to-[#0a0612]">
                    <Image
                      src={video.thumbnailImage}
                      alt={video.name}
                      fill
                      sizes="(max-width: 640px) 62vw, (max-width: 1024px) 38vw, 22vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0612] via-[#0a0612]/10 to-transparent" />
                    <span className="hv-vid-play">
                      <Play className="ml-1 h-6 w-6 fill-white text-white" />
                    </span>
                    <span className="hv-mono absolute right-3 top-3 rounded-full border border-white/15 bg-black/55 px-2 py-1 text-[9px] text-white backdrop-blur">
                      {formatDuration(video.durationSeconds)}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-4">
                      <span className="relative h-9 w-9 flex-none overflow-hidden rounded-full border border-white/25">
                        <Image src={video.profileImage} alt={video.name} fill sizes="36px" className="object-cover" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold text-white">{video.name}</span>
                        <span className="block truncate text-[10px] uppercase tracking-widest text-white/75">{video.role}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {selected && <VideoPopup isOpen={open} onClose={() => setOpen(false)} video={selected} />}
    </>
  );
}
