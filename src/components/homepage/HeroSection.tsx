"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useIsClient } from "@/hooks/useStoredValue";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Award, Sparkles, Tag } from "lucide-react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
const PhoneMockup = dynamic(() => import("./PhoneMockup"), { ssr: true });
const AnimatedDiscountModal = dynamic(
  () => import("../AnimatedDiscountModal"),
  { ssr: true },
);

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "typing" | "done">("idle");
  const [modalOpen, setModalOpen] = useState(false);
  const mounted = useIsClient();
  const { resolvedTheme } = useTheme();
  const discountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The text column (badge, heading, intro, buttons, trust row) animates in
    // with CSS (.vw-rise) from the first paint, so it never waits for this
    // script — it's the page's Largest Contentful Paint. Only the decorative
    // pieces below are animated here.
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 });
      tl.fromTo(
        discountRef.current,
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "back.out(1.7)" },
      );
      tl.fromTo(
        phoneRef.current,
        { x: 80, opacity: 0, scale: 0.95 },
        { x: 0, opacity: 1, scale: 1, duration: 1, ease: "power4.out" },
        "-=0.5",
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20 sm:pt-30"
      style={{
        background:
          mounted && resolvedTheme === "dark"
            ? "linear-gradient(135deg, #1a0a2e 0%, #2d1252 40%, #633585 100%)"
            : "linear-gradient(135deg, #f8f6ff 0%, #ede5ff 40%, #e0d4f5 100%)",
      }}
    >
      <div
        ref={discountRef}
        className="hidden xl:flex absolute left-0 top-1/2 -translate-y-1/2 opacity-0"
      >
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="group relative flex h-[350px] w-12 flex-col items-center justify-center gap-3 rounded-r-2xl rounded-l-none bg-gradient-to-b from-[#EC008C] to-[#633585] text-white font-black cursor-pointer shadow-[0_0_40px_rgba(236,0,140,0.3)] overflow-hidden transition-all hover:shadow-[0_0_60px_rgba(236,0,140,0.45)]"
        >
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
          <span
            className="relative z-10 text-[11px] sm:text-[11px] uppercase tracking-[0.2em] font-black text-white text-center"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Limited Offer
          </span>
          <span
            className="relative z-10 text-[11px] sm:text-[11px] font-black uppercase tracking-[0.2em] text-white text-center"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Claim 15% OFF
          </span>
          <Sparkles className="relative z-10 w-4 h-4 text-amber-300 animate-pulse" />
        </button>
      </div>
      {/* With the two-column layout (xl) the offer is a 48px tab pinned to the
          left edge: keep the text clear of it until the centered layout's own
          margin does (≥1730px). Below xl the offer stacks above the heading. */}
      <div className="relative z-10 max-w-[100rem] mx-auto px-4 sm:px-6 xl:pl-[4.5rem] min-[1730px]:pl-6 mt-6 w-full pb-20 lg:pb-10">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 xl:gap-16 items-center">
          {/* Left Column */}
          <div className="text-left">
            <div className="vw-rise mb-8 flex flex-wrap gap-4 items-center">
              <span className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-black/[0.05] dark:bg-white/[0.08] backdrop-blur-sm border border-black/[0.08] dark:border-white/[0.12] text-black dark:text-white text-[0.7em] sm:text-[0.8em]">
                <Award className="w-4 h-4 text-[#EC008C]" />
                <span>
                  Web Design • Digital Marketing • GoHighLevel Automation -
                  Dallas, TX
                </span>
                <Sparkles className="w-3 h-3 text-[#EC008C]" />
              </span>
            </div>

            {/* Discount Bar */}
            <div className="mb-6">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="group relative inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#EC008C] to-[#633585] text-white font-black cursor-pointer overflow-hidden border border-white/20 shadow-[0_0_30px_rgba(236,0,140,0.3)] transition-all hover:shadow-[0_0_50px_rgba(236,0,140,0.5)] hover:-translate-y-1 active:scale-95 xl:hidden"
              >
                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-gradient-to-r from-[#EC008C] to-[#633585] -z-10" />
                <Tag className="w-5 h-5 text-white" />
                <span className="relative z-10 text-[12px] sm:text-sm tracking-[0.1em] uppercase">
                  Limited Offer: Claim 30% OFF
                </span>
                <div className="relative z-10 flex items-center bg-white/10 px-2 py-0.5 rounded-md border border-white/20 ml-2">
                  <Sparkles className="w-3 h-3 text-yellow animate-pulse" />
                </div>
              </button>
            </div>

            <h1
              className="vw-rise text-[2.4rem] sm:text-5xl md:text-[3.5rem] lg:text-[3rem] xl:text-[clamp(2.75rem,3.55vw,3.2rem)] font-black text-black dark:text-white leading-[1.1] mb-8 tracking-tight"
              style={{ '--vw-rise-delay': '80ms' } as React.CSSProperties}
            >
              <span className="block">Websites That Convert.</span>
              <span className="block">Marketing That Ranks.</span>
              <span className="block">
                Automation That{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">
                  Never Sleeps.
                </span>
              </span>
            </h1>

            <p
              className="vw-rise max-w-xl text-base sm:text-lg text-black/60 dark:text-white/60 leading-relaxed mb-10"
              style={{ '--vw-rise-delay': '160ms' } as React.CSSProperties}
            >
              Vareweb is a Dallas based agency that designs websites people
              trust, runs SEO and digital marketing that actually moves
              rankings, and installs GoHighLevel automation so every lead gets
              answered in minutes, not days. One team, accountable for the whole
              result, not just one piece of it.
            </p>

            <div
              className="vw-rise flex flex-col sm:flex-row gap-4"
              style={{ '--vw-rise-delay': '240ms' } as React.CSSProperties}
            >
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white rounded-xl hover:shadow-2xl hover:shadow-[#EC008C]/25 transform hover:-translate-y-1 transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #EC008C, #633585)",
                }}
              >
                Book a Call{" "}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-black dark:text-white bg-black/5 dark:bg-white/10 backdrop-blur-sm border border-black/10 dark:border-white/20 rounded-xl hover:bg-black/10 dark:hover:bg-white/20 transform hover:-translate-y-1 transition-all duration-300"
              >
                View Work
              </Link>
            </div>

            {/* Trust badges */}
            <div className="vw-rise mt-12" style={{ '--vw-rise-delay': '320ms' } as React.CSSProperties}>
              <p className="text-xs text-black/60 dark:text-white/50 mb-3">
                Trusted & Recommended
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {[
                  {
                    url: "https://res.cloudinary.com/dahmphiup/image/upload/v1776812740/01B77B-3-1_aee4u3.webp",
                    alt: "Trustpilot",
                    href: "https://www.trustpilot.com/review/vareweb.com",
                  },
                  {
                    url: "https://res.cloudinary.com/dahmphiup/image/upload/v1776812740/01B77B-2-1_hkg5v7.webp",
                    alt: "Google",
                    href: "https://www.google.com/search?q=vareweb",
                  },
                  {
                    url: "https://res.cloudinary.com/dahmphiup/image/upload/v1776812740/01B77B-1_nqirtc.webp",
                    alt: "DesignRush",
                    href: "https://www.designrush.com/agency/profile/vareweb",
                  },
                  {
                    url: "https://res.cloudinary.com/dahmphiup/image/upload/v1776812740/01B77B_yqigsn.webp",
                    alt: "Clutch",
                    href: "https://www.clutch.co/profile/vareweb",
                  },
                ].map((b) => (
                  <a
                    key={b.alt}
                    href={b.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-lg bg-black/[0.03] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] hover:bg-black/[0.06] dark:hover:bg-white/[0.1] transition-colors"
                  >
                    <img
                      src={b.url}
                      alt={b.alt}
                      className="w-28 h-auto rounded-sm"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Phone Mockup */}
          <div
            ref={phoneRef}
            className="flex items-center justify-center opacity-0"
          >
            <PhoneMockup />
          </div>
        </div>
      </div>
      <AnimatedDiscountModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        showDefaultTriggers={false}
      />
    </section>
  );
}
