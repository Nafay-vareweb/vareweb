'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const chartData = [
  {v:'1.1K',n:1100,h:12},{v:'1.2K',n:1200,h:14},{v:'1.1K',n:1100,h:12},{v:'1.3K',n:1300,h:16},
  {v:'1.6K',n:1600,h:20},{v:'2.4K',n:2400,h:30},{v:'3.3K',n:3300,h:42},{v:'4.2K',n:4200,h:52},
  {v:'5.0K',n:5000,h:62},{v:'5.9K',n:5900,h:72,g:true},{v:'6.5K',n:6500,h:80,g:true},{v:'6.8K',n:6800,h:85,g:true},
];

function TrafficChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (!barsRef.current) return;
    const bars = barsRef.current.querySelectorAll<HTMLElement>('.chart-bar');
    const ctx = gsap.context(() => {
      gsap.fromTo(bars, { height: '0%' }, {
        height: (i: number) => `${chartData[i].h}%`,
        duration: 1.2,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: barsRef.current, start: 'top 85%', once: true },
        onStart: () => setAnimated(true),
      });
      gsap.fromTo(barsRef.current!.querySelectorAll('.chart-label'), { opacity: 0, y: 10 }, {
        opacity: 1, y: 0, duration: 0.5, stagger: 0.06, delay: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: barsRef.current, start: 'top 85%', once: true },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div ref={chartRef} className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6 sm:p-8">
      <div className="flex items-center justify-between mb-8">
        <p className="text-black/40 dark:text-white/40 text-sm">Organic Search Traffic - Trailing 12 Months</p>
        <span className="text-emerald-500 text-sm font-bold">↑ 312% YoY</span>
      </div>
      <div ref={barsRef} className="flex items-end gap-1.5 sm:gap-3 h-[220px] sm:h-[280px] relative">
        {chartData.map((bar,i) => (
          <div
            key={i}
            className="flex-1 flex flex-col items-center justify-end h-full relative group cursor-pointer"
            onMouseEnter={() => setHoveredBar(i)}
            onMouseLeave={() => setHoveredBar(null)}
          >
            {/* Tooltip */}
            {hoveredBar === i && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-20 px-3 py-1.5 rounded-lg bg-black dark:bg-white text-white dark:text-black text-[11px] font-bold whitespace-nowrap shadow-lg">
                {bar.n.toLocaleString()} visits
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-black dark:bg-white rotate-45" />
              </div>
            )}
            {/* Label */}
            <span className={`chart-label text-[8px] sm:text-[10px] font-bold mb-1.5 transition-colors duration-200 opacity-0 ${hoveredBar === i ? 'text-black dark:text-white' : 'text-black/30 dark:text-white/30'}`}>{bar.v}</span>
            {/* Bar */}
            <div
              className={`chart-bar w-full rounded-t-md transition-all duration-300 ${
                bar.g
                  ? 'bg-gradient-to-t from-vare-purple via-vare-purple-light to-cyan-400'
                  : 'bg-gray-300 dark:bg-white/[0.08]'
              } ${hoveredBar === i ? 'opacity-100 scale-x-110 shadow-lg shadow-vare-purple/20' : hoveredBar !== null ? 'opacity-60' : 'opacity-100'}`}
              style={{ height: animated ? undefined : '0%' }}
            />
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-4 border-t border-gray-200 dark:border-white/[0.06] pt-3">
        <span className="text-[10px] text-black/25 dark:text-white/20">Month 1</span>
        <span className="text-[10px] text-black/25 dark:text-white/20">Month 4</span>
        <span className="text-[10px] text-black/25 dark:text-white/20">Month 8</span>
        <span className="text-[10px] text-black/25 dark:text-white/20">Month 12</span>
      </div>
      <div className="flex items-center gap-6 mt-4">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-gray-300 dark:bg-white/[0.08]" /><span className="text-[10px] text-black/30 dark:text-white/25">Strategy &amp; technical phase</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-gradient-to-t from-vare-purple to-cyan-400" /><span className="text-[10px] text-black/30 dark:text-white/25">Compounding growth phase</span></div>
      </div>
    </div>
  );
}

export default function SolsticeDentalCaseStudy() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.querySelectorAll('.hero-anim'),
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
          {/* Hero */}
          <section ref={heroRef} className="relative pt-36 pb-16 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]">
            <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-cyan-500/[0.04] dark:bg-cyan-500/[0.06] rounded-full blur-[150px]" />
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="hero-anim flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4 opacity-0">
                <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
                <span>SEO</span><span>/</span>
                <span className="text-black dark:text-white">Solstice Dental</span>
              </nav>
              <div className="hero-anim mb-8 opacity-0">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-vare-purple">Case Study · SEO</span>
                </span>
              </div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0 max-w-3xl">
                From Page 3 to{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">#1, in Eight Months</span>
              </h1>
              <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-12 opacity-0 max-w-2xl">
                Solstice Dental had a strong practice and an invisible website. Here&apos;s the technical audit, content strategy, and link program that took their highest-value keywords from page three to the top of page one - and what it did to new patient bookings.
              </p>
              <div className="hero-anim flex flex-wrap gap-8 sm:gap-12 pt-8 border-t border-gray-200 dark:border-white/[0.06] opacity-0">
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Client</p><p className="text-black dark:text-white text-sm font-bold">Solstice Dental</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Industry</p><p className="text-black dark:text-white text-sm font-bold">Healthcare · Dental</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Services</p><p className="text-black dark:text-white text-sm font-bold">Technical SEO, Content, Link Building</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Timeline</p><p className="text-black dark:text-white text-sm font-bold">8 Months</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Market</p><p className="text-black dark:text-white text-sm font-bold">Dallas–Fort Worth, TX</p></div>
              </div>
            </div>
          </section>

          {/* Traffic Chart - Interactive */}
          <section className="pb-20 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <TrafficChart />
            </div>
          </section>

          {/* 01 The Challenge */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-8"><span className="text-vare-purple text-sm font-black">01</span><span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">The Challenge</span></div>
              <div className="space-y-6 text-[15px] leading-[1.85]">
                <p className="text-black/60 dark:text-white/55">Solstice Dental ranked on page three or worse for nearly every keyword that actually drives new patients - &ldquo;dentist near me,&rdquo; &ldquo;emergency dental Dallas,&rdquo; &ldquo;Invisalign Fort Worth.&rdquo; Their competitors weren&apos;t better dentists. <strong className="text-black dark:text-white">They just had better-built websites and far more authoritative backlink profiles.</strong></p>
                <p className="text-black/50 dark:text-white/45">A technical audit surfaced the real blocker fast: duplicate service pages cannibalizing each other in search results, no structured data, and a site architecture that buried their highest-intent pages three clicks deep. No amount of content was going to fix rankings until the foundation was rebuilt first.</p>
              </div>
            </div>
          </section>

          {/* 02 The Rankings */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12"><span className="text-vare-purple text-sm font-black">02</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">The Rankings<br /><span className="text-black/60 dark:text-white/60">Where They Started,</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Where They Landed</span></h2>
              </div>
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                {/* Desktop table header */}
                <div className="hidden sm:grid grid-cols-[1fr_80px_80px_110px] md:grid-cols-[1fr_100px_100px_140px] gap-0 px-4 sm:px-6 py-4 border-b border-gray-200 dark:border-white/[0.06]">
                  <span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">Keyword</span>
                  <span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest text-center">Before</span>
                  <span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest text-center">After</span>
                  <span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest text-center">Result</span>
                </div>
                {[
                  {kw:'Emergency Dentist Dallas',vol:'1,900 monthly searches',b:'#34',a:'#1',r:'+33'},
                  {kw:'Invisalign Fort Worth',vol:'880 monthly searches',b:'#41',a:'#2',r:'+39'},
                  {kw:'Dentist Near Me (Dallas geo)',vol:'3,200 monthly searches',b:'#28',a:'#3',r:'+25'},
                  {kw:'Cosmetic Dentist Dallas TX',vol:'1,400 monthly searches',b:'#22',a:'#1',r:'+21'},
                  {kw:'Pediatric Dentist Near Me',vol:'2,100 monthly searches',b:'#37',a:'#4',r:'+33'},
                ].map((row,i) => (
                  <div key={i} className="border-b border-gray-100 dark:border-white/[0.04] last:border-0">
                    {/* Desktop row */}
                    <div className="hidden sm:grid grid-cols-[1fr_80px_80px_110px] md:grid-cols-[1fr_100px_100px_140px] gap-0 px-4 sm:px-6 py-5 items-center">
                      <div><p className="text-black dark:text-white text-sm font-bold">{row.kw}</p><p className="text-black/30 dark:text-white/20 text-[11px] mt-0.5">{row.vol}</p></div>
                      <p className="text-black/40 dark:text-white/30 text-sm text-center">{row.b}</p>
                      <p className="text-vare-purple text-lg font-black text-center">{row.a}</p>
                      <div className="flex justify-center"><span className="inline-flex px-3 md:px-4 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold">{row.r}</span></div>
                    </div>
                    {/* Mobile card */}
                    <div className="sm:hidden px-5 py-4">
                      <p className="text-black dark:text-white text-sm font-bold mb-0.5">{row.kw}</p>
                      <p className="text-black/30 dark:text-white/20 text-[11px] mb-3">{row.vol}</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2"><span className="text-[9px] font-bold text-black/25 dark:text-white/20 uppercase tracking-wider">Before</span><span className="text-black/50 dark:text-white/40 text-sm font-bold">{row.b}</span></div>
                        <span className="text-black/15 dark:text-white/10">→</span>
                        <div className="flex items-center gap-2"><span className="text-[9px] font-bold text-black/25 dark:text-white/20 uppercase tracking-wider">After</span><span className="text-vare-purple text-lg font-black">{row.a}</span></div>
                        <span className="inline-flex px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold ml-auto">{row.r}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 03 The Strategy */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-8"><span className="text-vare-purple text-sm font-black">03</span><span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">The Strategy</span></div>
              <p className="text-black/60 dark:text-white/55 text-[15px] leading-[1.85] mb-12">Rankings this competitive don&apos;t move from content volume alone. We built a topical authority map across every service Solstice offers, fixed the technical issues actively suppressing their existing pages, and ran a disciplined link-building program targeting genuine dental and local authority sites - not link farms that put the domain at risk.</p>
              <div className="flex flex-wrap gap-10 mb-14">
                {[{v:'47',l:'Keywords ranking page 1'},{v:'89',l:'Referring domains acquired'},{v:'312%',l:'Organic traffic growth'}].map((s,i)=>(
                  <div key={i}><div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {n:'01 / Technical',t:'Fixed the Foundation First',d:'Resolved keyword cannibalization across 14 service pages, implemented schema markup for every location and service, and cut average page load time from 4.1s to 1.4s.'},
                  {n:'02 / Content',t:'Built Topical Authority',d:'Restructured site architecture around topic clusters - general, cosmetic, pediatric, emergency - so Google could understand Solstice as a genuine authority on each, not a single flat page per service.'},
                  {n:'03 / Authority',t:'Earned Real Backlinks',d:'A targeted outreach program to dental associations, local Dallas publications, and healthcare directories - building the kind of link profile competitors couldn\'t easily replicate.'},
                ].map((c,i) => (
                  <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                    <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3 block">{c.n}</span>
                    <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">{c.t}</h3>
                    <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{c.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 04 How We Got There */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-16"><span className="text-vare-purple text-sm font-black">04</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">How We Got There<br /><span className="text-black/60 dark:text-white/60">An 8-Month</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Path to Page One</span></h2>
              </div>
              <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                {[
                  {w:'Month 1',t:'Technical & Competitive Audit',d:'Full-site crawl, keyword cannibalization mapping, and a competitor gap analysis against the top 5 ranking practices in the Dallas–Fort Worth market.'},
                  {w:'Months 2–3',t:'Technical Fixes & Site Restructure',d:'301 redirect mapping to resolve cannibalization, schema implementation, and a full site architecture rebuild around topic clusters.'},
                  {w:'Months 3–6',t:'Content Production & Internal Linking',d:'Service and location pages rewritten around real search intent, supported by a continuous internal linking pass connecting every cluster.'},
                  {w:'Months 4–8',t:'Link Building & Authority Growth',d:'Ongoing outreach campaign building 89 referring domains from genuinely relevant dental, healthcare, and local Dallas sources.'},
                  {w:'Month 8',t:'Compounding Results',d:'Rankings and traffic entered a compounding growth phase, climbing faster per month than the technical and content phases alone predicted.'},
                ].map((s,i)=>(
                  <div key={i} className="grid grid-cols-[120px_1fr] sm:grid-cols-[150px_1fr] gap-6 py-8">
                    <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.15em] pt-1">{s.w}</div>
                    <div><h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{s.t}</h3><p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{s.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 05 The Results */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-16"><span className="text-vare-purple text-sm font-black">05</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">The Results<br /><span className="text-black/60 dark:text-white/60">Eight Months</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">In</span></h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[{v:'312%',l:'Organic Traffic Growth'},{v:'47',l:'Page 1 Keyword Rankings'},{v:'+185%',l:'New Patient Inquiries'},{v:'89',l:'Referring Domains Earned'}].map((s,i)=>(
                  <div key={i} className="text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.l}</div></div>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonial */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="text-vare-purple text-4xl mb-8">&ldquo;&rdquo;</div>
              <p className="text-black/80 dark:text-white/80 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium mb-10">We&apos;d spent years assuming patients just weren&apos;t searching for dentists in our area. The truth was they were searching constantly - they just couldn&apos;t find us. Vareweb didn&apos;t just fix our rankings, they fixed a blind spot in how we understood our own business.</p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-sm font-bold">P</div>
                <div className="text-left"><p className="text-black dark:text-white font-bold text-sm">Dr. Priya Nair</p><p className="text-black/40 dark:text-white/40 text-xs">Owner, Solstice Dental</p></div>
              </div>
            </div>
          </section>

          {/* More Case Studies */}
          <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/40 border-t border-gray-200 dark:border-white/[0.06]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-4 mb-10">
                <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
                <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.25em]">More Case Studies</span>
                <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Link href="/portfolio/pulse-fit" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
                  <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
                  <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">Mobile App</span>
                  <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Pulse Fit</h3>
                  <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-4">120K Downloads</div>
                  <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A mobile app built from scratch that reached 120,000 downloads and a 4.8-star rating in six months.</p>
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                    View Case Study <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link href="/portfolio/aurelio-home" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
                  <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
                  <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">Web Design</span>
                  <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Aurelio Home</h3>
                  <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-pink to-vare-purple-light leading-none mb-4">+178% Conversions</div>
                  <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A web design overhaul that lifted conversion rate by 178% for a luxury furniture and interior design brand.</p>
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-pink to-vare-purple-light text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-pink/30 transition-all duration-300">
                    View Case Study <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
                <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Ranking</span></span>
                  <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">Ready to Find Out{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Where You&apos;re Losing Search Traffic?</span></h2>
                  <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">Get a free SEO audit and see exactly which keywords, pages, and technical issues are costing you rankings - and revenue.</p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free SEO Audit</Link>
                    <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">View More Case Studies</Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
    </>
  );
}
