'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function PulseFitCaseStudy() {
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
            <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-blue-500/[0.04] dark:bg-blue-500/[0.06] rounded-full blur-[150px]" />
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="hero-anim flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4 opacity-0">
                <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
                <span>Mobile App</span><span>/</span>
                <span className="text-black dark:text-white">Pulse Fit</span>
              </nav>
              <div className="hero-anim mb-8 opacity-0">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-vare-purple">Case Study · Mobile App Development</span>
                </span>
              </div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0 max-w-3xl">
                From a Sketch on a Napkin to{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">120,000 Downloads</span>
              </h1>
              <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-12 opacity-0 max-w-2xl">
                Pulse Fit came to us with a business plan and a vision for a smarter way to track strength training - but no app, no backend, and no existing user base. Here&apos;s how we built it from a blank screen to a top-rated fitness app.
              </p>
              <div className="hero-anim flex flex-wrap gap-8 sm:gap-12 pt-8 border-t border-gray-200 dark:border-white/[0.06] opacity-0">
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Client</p><p className="text-black dark:text-white text-sm font-bold">Pulse Fit</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Industry</p><p className="text-black dark:text-white text-sm font-bold">Fitness &amp; Wellness</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Services</p><p className="text-black dark:text-white text-sm font-bold">Mobile App Development</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Timeline</p><p className="text-black dark:text-white text-sm font-bold">16 Weeks</p></div>
                <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Platform</p><p className="text-black dark:text-white text-sm font-bold">iOS + Android, React Native</p></div>
              </div>
            </div>
          </section>

          {/* App Mockup - 3 phones */}
          <section className="pb-20 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative flex items-end justify-center gap-4 sm:gap-6">
                <div className="absolute -left-10 top-4 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#0d1225] shadow-md text-[10px]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /><span className="text-black dark:text-white font-bold">4.8★ on App Store</span>
                </div>
                {/* Side phone - Progress */}
                <div className="hidden sm:block w-[160px] h-[300px] rounded-[2rem] border-2 border-gray-300 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225] overflow-hidden shadow-lg opacity-70">
                  <div className="flex items-center justify-between px-4 pt-2 pb-1"><span className="text-[7px] text-black/30 dark:text-white/25">9:41</span><span className="text-[7px] text-black/25 dark:text-white/20">••• 100%</span></div>
                  <div className="px-3 pt-3 pb-4 space-y-2">
                    <div className="flex items-center justify-between"><span className="text-black dark:text-white text-[11px] font-black">Progress</span><div className="w-5 h-5 rounded-full bg-blue-500" /></div>
                    {[1,2,3].map(n => <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2 flex items-center gap-2"><div className="w-5 h-5 rounded bg-vare-purple/15" /><div className="flex-1 space-y-1"><div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" /><div className="h-1 bg-black/4 dark:bg-white/6 rounded w-2/3" /></div></div>)}
                    <div className="flex gap-1.5 pt-2">{[1,2,3,4].map(n => <div key={n} className={`w-4 h-4 rounded ${n===2 ? 'bg-blue-500' : 'bg-gray-200 dark:bg-white/[0.06]'}`} />)}</div>
                  </div>
                </div>
                {/* Center phone - Today's Workout */}
                <div className="w-[200px]  sm:w-[220px] h-[400px] rounded-[2.5rem] border-[3px] border-gray-300 dark:border-white/[0.1] bg-gray-50 dark:bg-[#0d1225] overflow-hidden shadow-2xl z-10">
                  <div className="relative flex items-center justify-between px-5 pt-2.5 pb-1"><span className="text-[8px] text-black/30 dark:text-white/25">9:41</span><div className="absolute left-1/2 -translate-x-1/2 top-1 w-20 h-[18px] bg-black dark:bg-white/10 rounded-full" /><span className="text-[8px] text-black/25 dark:text-white/20">••• 100%</span></div>
                  <div className="px-4 pt-4 pb-5 space-y-3">
                    <div className="flex items-center justify-between"><span className="text-black dark:text-white text-sm font-black">Today&apos;s Workout</span><div className="w-6 h-6 rounded-full bg-blue-500" /></div>
                    <div className="grid grid-cols-3 gap-2">{[{v:'42',l:'MIN'},{v:'310',l:'CAL'},{v:'6/6',l:'SETS'}].map((s,i) => <div key={i} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2 text-center"><div className="text-sm font-black text-vare-purple">{s.v}</div><div className="text-[6px] text-black/25 dark:text-white/20">{s.l}</div></div>)}</div>
                    {[1,2].map(n => <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2.5 flex items-center gap-2"><div className="w-5 h-5 rounded bg-vare-purple/15" /><div className="flex-1 space-y-1"><div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" /><div className="h-1 bg-black/4 dark:bg-white/6 rounded w-2/3" /></div></div>)}
                    <div className="flex gap-2 pt-1">{[1,2,3,4].map(n => <div key={n} className={`w-5 h-5 rounded-md ${n===1 ? 'bg-blue-500' : 'bg-gray-200 dark:bg-white/[0.06]'}`} />)}</div>
                  </div>
                </div>
                {/* Side phone - Community */}
                <div className="hidden sm:block w-[160px] h-[300px] rounded-[2rem] border-2 border-gray-300 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225] overflow-hidden shadow-lg opacity-70">
                  <div className="flex items-center justify-between px-4 pt-2 pb-1"><span className="text-[7px] text-black/30 dark:text-white/25">9:41</span><span className="text-[7px] text-black/25 dark:text-white/20">••• 100%</span></div>
                  <div className="px-3 pt-3 pb-4 space-y-2">
                    <div className="flex items-center justify-between"><span className="text-black dark:text-white text-[11px] font-black">Community</span><div className="w-5 h-5 rounded-full bg-emerald-500" /></div>
                    {[1,2,3].map(n => <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2 flex items-center gap-2"><div className="w-5 h-5 rounded bg-vare-purple/15" /><div className="flex-1 space-y-1"><div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" /><div className="h-1 bg-black/4 dark:bg-white/6 rounded w-2/3" /></div></div>)}
                    <div className="flex gap-1.5 pt-2">{[1,2,3,4].map(n => <div key={n} className={`w-4 h-4 rounded ${n===3 ? 'bg-blue-500' : 'bg-gray-200 dark:bg-white/[0.06]'}`} />)}</div>
                  </div>
                </div>
                <div className="absolute -right-10 bottom-4 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#0d1225] shadow-md text-[10px]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-black dark:text-white font-bold">120K+ downloads</span>
                </div>
              </div>
            </div>
          </section>

          {/* 01 The Challenge */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-8"><span className="text-vare-purple text-sm font-black">01</span><span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">The Challenge</span></div>
              <div className="space-y-6 text-[15px] leading-[1.85]">
                <p className="text-black/60 dark:text-white/55">Pulse Fit&apos;s founders had spent a year coaching strength training clients in person before deciding to build an app - but they were starting from genuinely nothing. No backend, no designs, no existing codebase, and no in-house technical team to build one. What they did have was a clear, well-validated idea: most fitness apps either oversimplify strength training into generic templates, or overwhelm beginners with spreadsheet-style logging that nobody actually keeps up with.</p>
                <p className="text-black/50 dark:text-white/45">The brief wasn&apos;t to copy an existing app&apos;s UI. It was to design a logging experience fast enough to use mid-set at the gym, smart enough to auto-suggest weight progression based on past performance, and social enough that users would actually want to share their progress - without it feeling like a vanity-metrics treadmill.</p>
                <p className="text-black/50 dark:text-white/45">And because this was a brand-new product with no existing users, <strong className="text-black dark:text-white">everything had to be validated through real user testing before a single line of production code was written</strong> - there was no existing app to learn from, and no room to guess wrong on the core workout-logging flow.</p>
              </div>
            </div>
          </section>

          {/* 02 Brief vs Build */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12"><span className="text-vare-purple text-sm font-black">02</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">The Brief vs. The Build<br /><span className="text-black/60 dark:text-white/60">What Pulse Fit Needed,</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">and What We Shipped</span></h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {/* THE BRIEF card */}
                <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200 dark:border-white/[0.06]">
                    <p className="text-[10px] font-bold text-black/40 dark:text-white/30 uppercase tracking-[0.15em]">The Brief</p>
                  </div>
                  <div className="px-6 py-8 flex justify-center">
                    <div className="w-[180px] h-[300px]">
                      <div className="rounded-[1.25rem] border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden">
                        <div className="relative flex items-center justify-between px-4 pt-2 pb-1">
                          <span className="text-[7px] font-medium text-black/30 dark:text-white/25">9:41</span>
                          <div className="absolute left-1/2 -translate-x-1/2 top-1 w-16 h-[14px] bg-black dark:bg-white/10 rounded-full" />
                          <span className="text-[7px] text-black/20 dark:text-white/15">•••</span>
                        </div>
                        <div className="px-4 pt-3 pb-5">
                          <p className="text-[11px] text-black dark:text-white font-black mb-4">Log Workout</p>
                          {[1,2,3].map(n => (
                            <div key={n} className="rounded-lg bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-3 mb-2.5">
                              <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-3/4 mb-1" />
                              <div className="h-1 bg-black/5 dark:bg-white/6 rounded w-1/2" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* THE BUILD - Vareweb card */}
                <div className="rounded-2xl border-2 border-vare-purple/30 dark:border-vare-purple/20 bg-white dark:bg-white/[0.02] overflow-hidden">
                  <div className="px-6 py-4 border-b border-vare-purple/15 dark:border-vare-purple/10 bg-gradient-to-r from-vare-purple/5 to-transparent dark:from-vare-purple/10">
                    <p className="text-[10px] font-bold text-vare-purple uppercase tracking-[0.15em]">The Build - Vareweb</p>
                  </div>
                  <div className="px-6 py-8 flex justify-center">
                    <div className="w-[180px]">
                      <div className="rounded-[1.25rem] border border-vare-purple/15 dark:border-vare-purple/20 bg-gray-50 dark:bg-white/[0.03] overflow-hidden">
                        <div className="relative flex items-center justify-between px-4 pt-2 pb-1">
                          <span className="text-[7px] font-medium text-black/30 dark:text-white/25">9:41</span>
                          <div className="absolute left-1/2 -translate-x-1/2 top-1 w-16 h-[14px] bg-black dark:bg-white/10 rounded-full" />
                          <span className="text-[7px] text-black/20 dark:text-white/15">•••</span>
                        </div>
                        <div className="px-4 pt-3 pb-5">
                          <div className="flex items-center justify-between mb-4">
                            <p className="text-[11px] text-black dark:text-white font-black">Log Workout</p>
                            <div className="w-5 h-5 rounded-full bg-blue-500" />
                          </div>
                          <div className="rounded-lg bg-vare-purple/10 border border-vare-purple/20 p-3 text-center mb-3">
                            <span className="text-vare-purple text-sm font-black">+5lb</span>
                            <div className="text-[7px] text-black/25 dark:text-white/20 mt-0.5 uppercase tracking-wider">Suggested</div>
                          </div>
                          {[1,2].map(n => (
                            <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-3 mb-2.5 flex items-center gap-2.5">
                              <div className="w-5 h-5 rounded bg-vare-purple/15 flex-shrink-0" />
                              <div className="flex-1 space-y-1">
                                <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" />
                                <div className="h-1 bg-black/5 dark:bg-white/6 rounded w-2/3" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200 dark:border-white/[0.06]">
                {[{l:'Onboarding Completion Goal',g:'Goal: 60%+',v:'78%'},{l:'Day-30 Retention Goal',g:'Goal: 25%+',v:'41%'},{l:'App Store Rating Goal',g:'Goal: 4.3+',v:'4.8★'}].map((k,i)=>(
                  <div key={i} className="text-center"><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-2">{k.l}</p><p className="text-black/40 dark:text-white/30 text-xs">{k.g} <span className="mx-1">→</span> <span className="text-vare-purple text-xl font-black">{k.v}</span></p></div>
                ))}
              </div>
            </div>
          </section>

          {/* 03 The Solution */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-8"><span className="text-vare-purple text-sm font-black">03</span><span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">The Solution</span></div>
              <div className="space-y-6 text-[15px] leading-[1.85]">
                <p className="text-black/60 dark:text-white/55">We started with clickable prototypes, not code - testing the core logging flow with real lifters before committing to a single screen of production work. The breakthrough came from a small detail: auto-suggesting the next set&apos;s weight based on the user&apos;s last few sessions, so logging a set became a single tap instead of typing in numbers between reps.</p>
                <p className="text-black/50 dark:text-white/45">We built Pulse Fit in React Native, sharing one codebase across iOS and Android while still hitting native performance on the screens that mattered most - the live workout logger needed to feel instant, with zero input lag between sets. The backend was built on Firebase, giving Pulse Fit real-time sync across devices and a foundation that scaled cleanly as the user base grew from zero.</p>
                <p className="text-black/50 dark:text-white/45">Social features - progress sharing, friend leaderboards, community challenges - were deliberately built as an opt-in layer rather than a core requirement, so the app stayed usable for people who just wanted a fast, smart logging tool and nothing else.</p>
              </div>
              <div className="flex flex-wrap gap-10 mt-12 pt-8 border-t border-gray-200 dark:border-white/[0.06]">
                {[{v:'120K+',l:'Downloads in 6 months'},{v:'4.8★',l:'Average App Store rating'},{v:'41%',l:'Day-30 user retention'}].map((s,i)=>(
                  <div key={i}><div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
          </section>

          {/* 04 A Closer Look */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12"><span className="text-vare-purple text-sm font-black">04</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">A Closer Look<br /><span className="text-black/60 dark:text-white/60">Built for the Gym Floor,</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Not Just the App Store Screenshot</span></h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6">
                {/* Left - Bench Press phone */}
                <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                  <div className="px-6 sm:px-10 py-8 sm:py-10 flex justify-center">
                    <div className="w-[200px] h-[400px]">
                      <div className="rounded-[2rem] border-[3px] border-gray-300 dark:border-white/[0.1] bg-gray-50 dark:bg-[#0d1225] overflow-hidden shadow-lg">
                        <div className="relative flex items-center justify-between px-5 pt-2.5 pb-1">
                          <span className="text-[7px] font-medium text-black/30 dark:text-white/25">9:41</span>
                          <div className="absolute left-1/2 -translate-x-1/2 top-1 w-20 h-[18px] bg-black dark:bg-white/10 rounded-full" />
                          <span className="text-[7px] text-black/20 dark:text-white/15">••• 100%</span>
                        </div>
                        <div className="px-4 pt-3 pb-5">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-black dark:text-white text-[12px] font-black">Bench Press</span>
                            <div className="w-5 h-5 rounded-full bg-blue-500" />
                          </div>
                          <div className="grid grid-cols-3 gap-2 mb-4">
                            {[{v:'185',l:'LBS'},{v:'5',l:'REPS'},{v:'+5',l:'VS LAST'}].map((s,i)=>(
                              <div key={i} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2.5 text-center">
                                <div className="text-sm font-black text-vare-purple leading-none">{s.v}</div>
                                <div className="text-[6px] text-black/25 dark:text-white/20 mt-1 uppercase">{s.l}</div>
                              </div>
                            ))}
                          </div>
                          {[1,2].map(n=>(
                            <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-3 mb-2.5 flex items-center gap-2.5">
                              <div className="w-5 h-5 rounded bg-vare-purple/15 flex-shrink-0" />
                              <div className="flex-1 space-y-1">
                                <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" />
                                <div className="h-1 bg-black/5 dark:bg-white/6 rounded w-2/3" />
                              </div>
                            </div>
                          ))}
                          <div className="flex gap-2 pt-3">
                            {[1,2,3,4].map(n=><div key={n} className={`w-5 h-5 rounded-md ${n===1?'bg-blue-500':'bg-gray-200 dark:bg-white/[0.06]'}`} />)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-6 pb-5 -mt-2">
                    <p className="text-[11px] text-black/30 dark:text-white/25">Live workout logger - one-tap set entry</p>
                  </div>
                </div>
                {/* Right - Progress + Friends */}
                <div className="space-y-6">
                  <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                    <div className="px-5 py-6 flex justify-center">
                      <div className="w-full max-w-[160px]">
                        <div className="rounded-[1.25rem] border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden">
                          <div className="relative flex items-center justify-between px-4 pt-2 pb-1">
                            <span className="text-[7px] font-medium text-black/30 dark:text-white/25">9:41</span>
                            <div className="absolute left-1/2 -translate-x-1/2 top-0.5 w-14 h-[12px] bg-black dark:bg-white/10 rounded-full" />
                            <span className="text-[6px] text-black/20 dark:text-white/15">•••</span>
                          </div>
                          <div className="px-3.5 pt-2 pb-4">
                            <p className="text-black dark:text-white text-[11px] font-black mb-3">Progress</p>
                            {[1,2].map(n=>(
                              <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2.5 mb-2 flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-vare-purple/15 flex-shrink-0" />
                                <div className="flex-1 space-y-1">
                                  <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" />
                                  <div className="h-1 bg-black/5 dark:bg-white/6 rounded w-2/3" />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="px-5 pb-4 -mt-1">
                      <p className="text-[11px] text-black/30 dark:text-white/25">Progress &amp; strength trend charts</p>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                    <div className="px-5 py-6 flex justify-center">
                      <div className="w-full max-w-[160px]">
                        <div className="rounded-[1.25rem] border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden">
                          <div className="relative flex items-center justify-between px-4 pt-2 pb-1">
                            <span className="text-[7px] font-medium text-black/30 dark:text-white/25">9:41</span>
                            <div className="absolute left-1/2 -translate-x-1/2 top-0.5 w-14 h-[12px] bg-black dark:bg-white/10 rounded-full" />
                            <span className="text-[6px] text-black/20 dark:text-white/15">•••</span>
                          </div>
                          <div className="px-3.5 pt-2 pb-4">
                            <p className="text-vare-pink text-[11px] font-black mb-3">Friends</p>
                            {[1,2].map(n=>(
                              <div key={n} className="rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] p-2.5 mb-2 flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-vare-purple/15 flex-shrink-0" />
                                <div className="flex-1 space-y-1">
                                  <div className="h-1.5 bg-black/8 dark:bg-white/10 rounded w-full" />
                                  <div className="h-1 bg-black/5 dark:bg-white/6 rounded w-2/3" />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="px-5 pb-4 -mt-1">
                      <p className="text-[11px] text-black/30 dark:text-white/25">Opt-in friend leaderboard</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 05 How We Got There */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-16"><span className="text-vare-purple text-sm font-black">05</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">How We Got There<br /><span className="text-black/60 dark:text-white/60">A 16-Week</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Path From Idea to App Store</span></h2>
              </div>
              <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                {[
                  {w:'Weeks 1–2',t:'Discovery & Product Strategy',d:'Founder workshops, competitor teardown, and technical feasibility scoping landed on React Native as the right platform call for budget and timeline.'},
                  {w:'Weeks 3–5',t:'Prototyping & User Testing',d:'Clickable prototypes tested with real gym-goers, refining the core logging flow three times before any production code was written.'},
                  {w:'Weeks 5–8',t:'UI Design & Design System',d:'A full design system built for both platforms, with the live workout logger getting disproportionate design attention since it\'s used most.'},
                  {w:'Weeks 8–14',t:'Development & Backend Build',d:'React Native build alongside a Firebase backend, with weekly TestFlight and Play Console beta builds for founder and early-tester feedback.'},
                  {w:'Weeks 14–16',t:'QA, Submission & Launch',d:'Device testing across a wide range of iOS and Android hardware, App Store and Play Store submission, and a coordinated public launch.'},
                ].map((s,i)=>(
                  <div key={i} className="grid grid-cols-[120px_1fr] sm:grid-cols-[150px_1fr] gap-6 py-8">
                    <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.15em] pt-1">{s.w}</div>
                    <div><h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{s.t}</h3><p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{s.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 06 The Results */}
          <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-16"><span className="text-vare-purple text-sm font-black">06</span>
                <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">The Results<br /><span className="text-black/60 dark:text-white/60">Six Months</span>{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Post-Launch</span></h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[{v:'120K+',l:'Total Downloads'},{v:'4.8★',l:'App Store Rating'},{v:'41%',l:'Day-30 Retention'},{v:'99.8%',l:'Crash-Free Sessions'}].map((s,i)=>(
                  <div key={i} className="text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.l}</div></div>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonial */}
          <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="text-vare-purple text-4xl mb-8">&ldquo;&rdquo;</div>
              <p className="text-black/80 dark:text-white/80 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium mb-10">We came to Vareweb with a notebook full of ideas and no app at all. Six months later we had something that felt genuinely better than the apps we used to recommend to our own clients.</p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vare-purple to-vare-purple-light flex items-center justify-center text-white text-sm font-bold">M</div>
                <div className="text-left"><p className="text-black dark:text-white font-bold text-sm">Marcus Webb</p><p className="text-black/40 dark:text-white/40 text-xs">Co-Founder, Pulse Fit</p></div>
              </div>
            </div>
          </section>

          {/* Prev/Next */}
          {/* More Case Studies */}
          <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/40 border-t border-gray-200 dark:border-white/[0.06]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-4 mb-10">
                <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
                <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.25em]">More Case Studies</span>
                <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Link href="/portfolio/healthcare-platform" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
                  <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
                  <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">Healthcare</span>
                  <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">CareSync Medical</h3>
                  <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-4">85K+ Users</div>
                  <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A HIPAA-aware patient portal app that grew active monthly patients past 85,000.</p>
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
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Your Project</span></span>
                  <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">Have an App Idea{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Worth Building Properly?</span></h2>
                  <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">Get a free app consultation and find out what your product would actually take to build - platform, timeline, and a realistic budget.</p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free App Consultation</Link>
                    <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">View More Case Studies</Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
    </>
  );
}
