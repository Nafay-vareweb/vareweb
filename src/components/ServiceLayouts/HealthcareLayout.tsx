'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, Search, Shield, Users, Star, Heart, Activity } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HealthcareLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeSpecialty, setActiveSpecialty] = useState(0);
  const [scanStep, setScanStep] = useState(0);
  const [scanning, setScanning] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.hc-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  const scanIssues = [
    { label: 'Checking provider bio E-E-A-T signals...', status: '4 providers missing credentials', color: 'text-red-400' },
    { label: 'Scanning department page cannibalization...', status: '3 overlapping pages', color: 'text-amber-400' },
    { label: 'Medical content YMYL compliance...', status: '12 pages need provider review', color: 'text-amber-400' },
    { label: 'Multi-location page coverage...', status: '2 locations missing dedicated pages', color: 'text-red-400' },
    { label: 'Review platform consolidation...', status: 'Scattered across 5 platforms', color: 'text-amber-400' },
    { label: 'MedicalOrganization schema...', status: 'Not implemented', color: 'text-red-400' },
  ];

  const runScan = () => {
    if (scanning) return;
    setScanning(true); setScanStep(0);
    let step = 0;
    const interval = setInterval(() => { step++; setScanStep(step); if (step >= 6) { clearInterval(interval); setScanning(false); } }, 800);
  };

  const specialties = [
    { name: 'Dermatology', providers: 8, topCondition: 'Acne treatment', gap: 'No symptom-level content' },
    { name: 'Cardiology', providers: 12, topCondition: 'Heart palpitations', gap: 'Department pages cannibalizing' },
    { name: 'Family Medicine', providers: 15, topCondition: 'Annual physicals', gap: 'Provider bios lack credentials' },
    { name: 'Orthopedics', providers: 6, topCondition: 'Knee pain', gap: 'No procedure comparison content' },
  ];

  return (
    <div ref={sectionRef} className="bg-white dark:bg-[#0a0e1a]">

      {/* ─── Hero ─── */}
      <section className="relative pt-40 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]" />
        <div className="absolute top-1/4 left-1/6 w-[600px] h-[600px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.05] rounded-full blur-[150px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <nav className="hc-fade flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span><span>SEO</span><span>/</span>
                <span className="text-black dark:text-white">Healthcare &amp; Clinics</span>
              </nav>
              <div className="hc-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">SEO for Healthcare &amp; Clinics</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/40 dark:text-white/40">2026</span>
                </span>
              </div>
              <h1 className="hc-fade text-[clamp(2.2rem,5vw,4rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                SEO Built for<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">How Patients Actually Search</span>
              </h1>
              <p className="hc-fade text-black/60 dark:text-white/45 text-[16px] leading-[1.75] mb-10 max-w-[520px]">
                Thin provider bios Google won&apos;t trust. Department pages competing with each other. Reviews scattered across five platforms. We fix the healthcare-specific problems generic SEO agencies don&apos;t know to look for — for solo practices, specialty clinics, and hospital systems alike.
              </p>
              <div className="hc-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Practice SEO Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">See Case Studies</Link>
              </div>
              <div className="hc-fade flex items-end gap-12">
                {[{v:'160%',l:'Avg. patient inquiry growth'},{v:'45+',l:'Practices & clinics ranked'},{v:'92%',l:'Pass medical E-E-A-T review'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/30 dark:text-white/30 text-[11px] mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            {/* Provider Authority Score Mockup */}
            <div className="hc-fade hidden lg:block">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
                <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
                  <span className="text-[11px] text-black/30 dark:text-white/25 ml-2">Provider Authority Score</span>
                </div>
                <div className="p-5 space-y-4">
                  {[
                    {name:'Dr. Sarah Kim, MD',spec:'Board Certified · Dermatology',tags:['NPI Verified','12 yrs experience','4.9★ · 340 reviews']},
                    {name:'Dr. James Whitfield, DDS',spec:'Board Certified · General Dentistry',tags:['NPI Verified','18 yrs experience','4.8★ · 512 reviews']},
                    {name:'Dr. Amara Osei, MD',spec:'Board Certified · Family Medicine',tags:['NPI Verified','9 yrs experience','4.9★ · 268 reviews']},
                  ].map((doc,i) => (
                    <div key={i} className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex-shrink-0" />
                        <div><p className="text-black dark:text-white text-sm font-bold">{doc.name}</p><p className="text-vare-purple text-[11px] font-medium">{doc.spec}</p></div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {doc.tags.map((t,j) => <span key={j} className="px-2.5 py-1 rounded-full bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black/50 dark:text-white/40 text-[10px]">{t}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform bar */}
      <section className="py-5 sm:py-6 border-y border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 sm:justify-between">
          <span className="text-[10px] font-bold text-black/30 dark:text-white/20 uppercase tracking-[0.15em] flex-shrink-0">Built for</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['Solo Physicians','Dental & Specialty Clinics','Dermatology & Skincare','Hospital Systems','Telehealth'].map(p => (
              <span key={p} className="text-black/60 dark:text-white/50 text-[11px] sm:text-xs lg:text-sm font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Practice Authority Scanner ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hc-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">See What a Practice Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Actually Finds</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4 max-w-xl mx-auto">Click to simulate a real healthcare SEO audit. These are the issues we find on nearly every practice we analyze.</p>
          </div>
          <div className="hc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
              <div className="flex items-center gap-3"><Shield className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">Healthcare E-E-A-T Scanner</span></div>
              <button onClick={runScan} disabled={scanning} className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${scanning ? 'bg-gray-200 dark:bg-white/[0.06] text-black/30 dark:text-white/20 cursor-wait' : 'bg-gradient-to-r from-vare-purple to-vare-pink text-white hover:shadow-lg hover:-translate-y-0.5'}`}>
                {scanning ? 'Scanning...' : scanStep > 0 ? 'Run Again' : 'Run Audit'}
              </button>
            </div>
            <div className="p-6 min-h-[320px]">
              {scanStep === 0 && !scanning && (
                <div className="flex flex-col items-center justify-center h-[280px] text-center">
                  <div className="w-16 h-16 rounded-2xl bg-vare-purple/10 flex items-center justify-center mb-4"><Shield className="w-7 h-7 text-vare-purple" /></div>
                  <p className="text-black/40 dark:text-white/30 text-sm">Click &ldquo;Run Audit&rdquo; to see the most common healthcare SEO issues we find</p>
                </div>
              )}
              {(scanning || scanStep > 0) && (
                <div className="space-y-3">
                  {scanIssues.map((issue, i) => {
                    const visible = i < scanStep;
                    const isActive = i === scanStep - 1 && scanning;
                    return (
                      <div key={i} className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-500 ${visible ? 'opacity-100 translate-y-0 border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02]' : 'opacity-0 translate-y-4 border-transparent'}`}>
                        <div className="flex items-center gap-3">
                          {isActive ? <div className="w-5 h-5 rounded-full border-2 border-vare-purple border-t-transparent animate-spin" /> : visible ? <Activity className={`w-5 h-5 ${issue.color}`} /> : null}
                          <span className="text-black/70 dark:text-white/60 text-sm">{issue.label}</span>
                        </div>
                        {visible && !isActive && <span className={`text-xs font-bold ${issue.color}`}>{issue.status}</span>}
                      </div>
                    );
                  })}
                  {scanStep >= 6 && (
                    <div className="mt-6 p-5 rounded-xl bg-gradient-to-r from-vare-purple/5 to-vare-pink/5 dark:from-vare-purple/10 dark:to-vare-pink/10 border border-vare-purple/15 text-center">
                      <p className="text-black dark:text-white font-bold text-sm mb-1">6 issues found across 3 categories</p>
                      <p className="text-black/40 dark:text-white/35 text-xs mb-4">E-E-A-T · Architecture · Reputation</p>
                      <Link href="/contact" className="inline-flex px-6 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-xs font-bold rounded-full hover:shadow-lg transition-all">Get Your Real Audit — Free</Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── The Six Ways ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hc-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Healthcare Providers Lose Search Visibility</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Not generic SEO advice — the specific, recurring problems we find across solo practices, specialty clinics, and hospital systems alike.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'Thin Content Failing Medical Quality Standards',d:'Google holds health content (YMYL) to a higher bar than almost any other category. A generic "Our Services" paragraph with no real medical depth gets quietly filtered out of rankings.',fix:'Write genuinely authoritative content',fixd:'reviewed by licensed providers, not generic copy written to hit a word count.'},
              {n:'Pain Point 02',t:'Provider Bios With No Real Authority Signal',d:'A headshot, a med school name, and a sentence about "passion for patient care" — nothing that actually demonstrates the credentials Google\'s medical content standards look for.',fix:'Build real E-E-A-T into every bio',fixd:'— board certifications, NPI verification, specializations, and publication history where relevant.'},
              {n:'Pain Point 03',t:'Department Pages Competing With Each Other',d:'"Cardiology," "Heart Center," and "Cardiac Care" all targeting the same patient intent inside one hospital site, splitting ranking signal across three weak pages.',fix:'Consolidate overlapping department pages',fixd:'into a clear, single-intent structure that Google and patients can both navigate.'},
              {n:'Pain Point 04',t:'Multi-Location Practices Invisible Outside HQ',d:'A practice with twelve locations ranks only for the flagship address, leaving every satellite clinic invisible in its own local search results.',fix:'Build a dedicated, locally-optimized page',fixd:'for every location, each with its own Google Business Profile and local signals.'},
              {n:'Pain Point 05',t:'Content Mismatched to How Patients Actually Search',d:'Clinical, textbook-style copy when real patients are searching "why does my skin itch after the sun" — the symptom-level language clinical pages rarely speak.',fix:'Write for real symptom and concern searches',fixd:', then route that content toward booking — not just clinical accuracy alone.'},
              {n:'Pain Point 06',t:'Reviews Scattered Across Five Unmanaged Platforms',d:'Ratings split across Google, Healthgrades, Vitals, and ZocDoc with no consolidated strategy — and a handful of old negative reviews quietly dragging down trust signals everywhere.',fix:'Run a consolidated reputation strategy',fixd:'across every platform patients actually check before booking.'},
            ].map((p,i) => (
              <div key={i} className="hc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="inline-flex px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider mb-4">{p.n}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{p.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7] mb-5">{p.d}</p>
                <div className="flex items-start gap-2.5 pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                  <div className="w-6 h-6 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0 mt-0.5"><span className="text-[8px] font-black text-vare-purple">FIX</span></div>
                  <p className="text-black/50 dark:text-white/40 text-[12px] leading-[1.6]"><strong className="text-vare-purple">{p.fix}</strong> {p.fixd}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Approach ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="hc-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Google Holds Medical Content{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">to a Different Standard — On Purpose</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-4">Health content sits in Google&apos;s &ldquo;Your Money or Your Life&rdquo; category, meaning it&apos;s evaluated more strictly than almost any other type of content. That&apos;s a feature, not a bug — it exists because bad medical information online has real consequences. But it means SEO tactics that work for a retail store or a local restaurant simply don&apos;t transfer to healthcare.</p>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75]">Ranking well as a healthcare provider means demonstrating genuine expertise, authoritativeness, and trust — not just keyword density. We build content with real provider input, structure credentials so Google can actually verify them, and treat reputation management as core SEO infrastructure, not an afterthought.</p>
            </div>
            <div className="hc-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest">Generic SEO Agency</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">VareWeb Healthcare SEO</span></div>
                </div>
                {[
                  ['Treats medical content like any other','Built around medical E-E-A-T standards'],
                  ['No provider credential structuring','Credentials structured & verifiable'],
                  ['Ignores multi-location complexity','Dedicated pages per location'],
                  ['Reviews left unmanaged','Consolidated reputation strategy'],
                ].map(([gen,vw],i) => (
                  <div key={i} className="grid grid-cols-2 border-b border-gray-100 dark:border-white/[0.04] last:border-0">
                    <div className="px-5 py-4 border-r border-gray-200 dark:border-white/[0.06]"><p className="text-black/40 dark:text-white/30 text-[12px] leading-[1.6]">{gen}</p></div>
                    <div className="px-5 py-4"><p className="text-black/60 dark:text-white/50 text-[12px] leading-[1.6]">{vw}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Medical E-E-A-T ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="hc-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Medical E-E-A-T</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">In Healthcare, Authority{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Isn&apos;t Optional — It&apos;s the Algorithm</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">Google&apos;s quality guidelines explicitly call out medical content as needing higher Experience, Expertise, Authoritativeness, and Trust signals than almost any other category. Pages that can&apos;t demonstrate this clearly and verifiably get suppressed, regardless of how well-written they are.</p>
              <div className="space-y-5">
                {[
                  {code:'NPI',t:'Provider Credential Verification',d:'Board certifications and NPI numbers structured so both patients and Google can verify them.'},
                  {code:'REV',t:'Medical Review & Authorship',d:'Clinical content reviewed and attributed to a named, credentialed provider — not an anonymous content team.'},
                  {code:'SCH',t:'MedicalOrganization Schema',d:'Structured data marking up providers, specialties, and locations so search engines understand your practice correctly.'},
                  {code:'RPT',t:'Reputation & Review Signals',d:'Consistent, current review volume across platforms, since rating recency directly affects trust signals.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/40 dark:text-white/35 text-[12px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hc-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-[10px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-5">Practice Authority Health Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Provider credentials verified',v:'100%',c:'text-emerald-500'},
                    {l:'Medical content review process',v:'Active ✓',c:'text-emerald-500'},
                    {l:'MedicalOrganization schema',v:'Implemented ✓',c:'text-emerald-500'},
                    {l:'Avg. review rating',v:'4.8★',c:'text-emerald-500'},
                    {l:'Review platform coverage',v:'5 platforms',c:'text-vare-purple'},
                  ].map((row,i) => (
                    <div key={i} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                      <span className="text-black/60 dark:text-white/50 text-sm">{row.l}</span>
                      <span className={`text-sm font-bold ${row.c}`}>{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── What's Included ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hc-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Healthcare SEO Engagement</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">Technical fixes, medical authority, and patient-focused content — the three pillars that actually move rankings and bookings.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {code:'BIO',t:'Provider Bio & Credential Pages',d:'Bios rebuilt around verifiable credentials, board certifications, and specializations — built to satisfy both patients and medical E-E-A-T standards.'},
              {code:'DEP',t:'Service & Department Architecture',d:'Cannibalization fixes and a clear content hierarchy across specialties, departments, and conditions treated.'},
              {code:'LOC',t:'Multi-Location SEO',d:'Dedicated, locally-optimized pages and Google Business Profiles for every location — not just the flagship address.'},
              {code:'CNT',t:'Patient-Intent Content',d:'Symptom and condition content written in the language patients actually search, reviewed by licensed providers for accuracy.'},
              {code:'RVW',t:'Reputation & Review Management',d:'A consolidated strategy across Google, Healthgrades, Vitals, and ZocDoc, with monitoring for new reviews requiring a response.'},
              {code:'RPT',t:'Patient-Tied Reporting',d:'Monthly reporting connecting rankings and traffic to actual appointment requests and call volume, not just impressions.'},
            ].map((c,i) => (
              <div key={i} className="hc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{c.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Practice ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hc-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Practice</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Strategy{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">For How You Practice</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A solo physician, a dermatology clinic, and a hospital system have completely different SEO priorities. We scope around your actual practice type.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {tag:'Solo & Small Practice',t:'Individual Physicians',d:'Personal credibility and hyperlocal authority matter most when the practice is built around one provider.',bullets:['Personal credential & E-E-A-T building','Local symptom & condition content','Google Business Profile optimization','Patient review generation'],stat:'+160%',statl:'avg. patient inquiry growth'},
              {tag:'Elective & Cosmetic',t:'Dermatology & Skincare Clinics',d:'Aesthetic and elective care has comparison-driven search behavior closer to retail than traditional medical search.',bullets:['Before/after & treatment-page SEO','Procedure comparison content','Aesthetic provider credential building','Local + comparison-intent targeting'],stat:'+195%',statl:'avg. consult booking growth'},
              {tag:'Multi-Location',t:'Clinics & Group Practices',d:'Coordinating SEO across multiple locations and providers without them cannibalizing each other\'s rankings.',bullets:['Per-location landing page architecture','Provider directory & specialty mapping','Cross-location cannibalization audits','Centralized reputation management'],stat:'+175%',statl:'avg. organic appointment volume'},
              {tag:'Enterprise',t:'Hospitals & Health Systems',d:'Large-scale department and specialty architecture requires enterprise-level technical and content coordination.',bullets:['Department & service line architecture','Hundreds-of-provider directory SEO','Enterprise schema implementation','System-wide reputation strategy'],stat:'+120%',statl:'avg. organic appointment requests'},
            ].map((c,i) => (
              <div key={i} className="hc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 flex flex-col">
                <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3">{c.tag}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{c.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6] mb-5">{c.d}</p>
                <ul className="space-y-2 mb-6 flex-1">{c.bullets.map((b,j) => <li key={j} className="flex items-start gap-2 text-[11px] text-black/45 dark:text-white/35"><span className="mt-1 text-black/20 dark:text-white/15">—</span>{b}</li>)}</ul>
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/[0.04]"><span className="text-vare-purple text-lg font-black">{c.stat}</span><span className="text-black/30 dark:text-white/20 text-[10px] ml-1.5">{c.statl}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Process + Stats ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hc-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">to Patient Bookings</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Audit',t:'Technical & E-E-A-T Audit',d:'Full-site crawl, cannibalization mapping, and a review of every provider page against medical E-E-A-T standards.'},
              {n:'02 / Structure',t:'Architecture & Credentials',d:'Department and location page hierarchy rebuilt, provider credentials structured, and schema implemented.'},
              {n:'03 / Build',t:'Content & Reputation',d:'Patient-intent content built with provider review, supported by a consolidated reputation management strategy.'},
              {n:'04 / Grow',t:'Monitor & Scale',d:'Monthly reporting tied to appointment requests and call volume, with strategy refined every cycle.'},
            ].map((s,i) => (
              <div key={i} className="hc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-2">{s.t}</h3>
                <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'45+',l:'Practices & Clinics Ranked'},{v:'160%',l:'Avg. Patient Inquiry Growth'},{v:'92%',l:'Pass Medical E-E-A-T Review'},{v:'4.8/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="hc-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/30 dark:text-white/25 text-[10px] mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hc-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Practices,{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Real Patient Growth</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-4">A sample of healthcare SEO engagements across dental, telehealth, and medical spa clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{name:'Bright Smile Dental',sub:'Was unranked locally'},tag:'Dental · Multi-Location',client:'Bright Smile Dental Group',s1:'+185%',s1l:'New Patient Inquiries',s2:'-38%',s2l:'No-Show Rate',q:'"We didn\'t know how much of our content was failing to rank until the audit showed us."',qa:'Bright Smile Dental Group'},
              {mock:{name:'Sehat Door',sub:'Telehealth platform'},tag:'Telehealth · Home Doctor',client:'Sehat Door',s1:'+140%',s1l:'Organic Bookings',s2:'+96',s2l:'Page 1 Keywords',q:'"Patients now find us before they ever think to search a hospital\'s website."',qa:'Sehat Door'},
              {mock:{name:'Spoken Med Spa',sub:'Aesthetic & skincare'},tag:'Med Spa · Aesthetic',client:'Spoken Med Spa',s1:'+195%',s1l:'Consult Bookings',s2:'4.9★',s2l:'Avg. Review Rating',q:'"Our treatment pages finally rank above the directory listings that used to outrank us."',qa:'Spoken Med Spa'},
            ].map((cs,i) => (
              <div key={i} className="hc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-br from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent">
                  <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex-shrink-0" />
                    <div><p className="text-black dark:text-white text-sm font-bold">{cs.mock.name}</p><p className="text-black/25 dark:text-white/20 text-[10px]">{cs.mock.sub}</p></div>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em]">{cs.tag}</span>
                  <h3 className="text-black dark:text-white font-bold text-[15px] mt-1 mb-4">{cs.client}</h3>
                  <div className="flex gap-6 mb-4">
                    <div><span className="text-vare-purple text-xl font-black">{cs.s1}</span><p className="text-black/25 dark:text-white/20 text-[10px] mt-0.5">{cs.s1l}</p></div>
                    <div><span className="text-vare-purple text-xl font-black">{cs.s2}</span><p className="text-black/25 dark:text-white/20 text-[10px] mt-0.5">{cs.s2l}</p></div>
                  </div>
                  <div className="pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                    <p className="text-black/40 dark:text-white/30 text-[12px]  leading-[1.6]">{cs.q}</p>
                    <p className="text-black/25 dark:text-white/15 text-[10px] mt-2">— {cs.qa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center"><Link href="/portfolio" className="inline-flex px-8 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">View All Case Studies</Link></div>
        </div>
      </section>

      {/* ─── Optimized for Search & AI ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="hc-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for 2026</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Optimized for Search{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">and AI Health Assistants</span></h2>
              <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] mb-8">Patients increasingly ask AI tools health questions before searching Google directly. AI systems are especially cautious about which medical sources they cite — favoring providers with strong, verifiable E-E-A-T signals. The same credential structuring and content review process that satisfies Google&apos;s medical standards is what makes a practice eligible for AI citation too.</p>
              <div className="space-y-3">
                {['Verifiable provider credentials for AI citation','Medically reviewed, attributed content','Structured data AI systems can parse confidently','Coordinated with our web design & social teams'].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/50 dark:text-white/40 text-sm">{item}</span></div>
                ))}
              </div>
            </div>
            <div className="hc-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Provider schema coverage',v:'100%',c:'text-emerald-500'},
                    {l:'Medical content review process',v:'Active ✓',c:'text-emerald-500'},
                    {l:'E-E-A-T signal strength',v:'Strong ✓',c:'text-emerald-500'},
                    {l:'AI health citation readiness',v:'Ready ✓',c:'text-emerald-500'},
                    {l:'Reporting cadence',v:'Monthly',c:'text-vare-purple'},
                  ].map((row,i) => (
                    <div key={i} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                      <span className="text-black/60 dark:text-white/50 text-sm">{row.l}</span>
                      <span className={`text-sm font-bold ${row.c}`}>{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hc-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">Healthcare SEO{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">FAQ</span></h2>
            <p className="text-black/40 dark:text-white/40 mt-3 text-sm">Straight answers to the questions we hear most often from providers and practice administrators.</p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'What makes healthcare SEO different from other industries?',a:'Health content falls under Google\'s "Your Money or Your Life" classification, which means it\'s evaluated against stricter Experience, Expertise, Authoritativeness, and Trust standards than almost any other content category. Tactics that work for retail or local services often don\'t transfer.'},
              {q:'Do you write the medical content, or does our clinical staff need to?',a:'We write the content and structure it correctly for SEO, but it\'s reviewed and attributed to a licensed provider on your team — that named, credentialed review is part of what satisfies medical E-E-A-T standards, and it\'s not something we can substitute with generic content writing alone.'},
              {q:'Can you help with HIPAA-compliant content and marketing?',a:'We build content and site structure with HIPAA-aware practices in mind — no patient-identifying information, careful handling of any forms or intake tools. For organization-wide HIPAA compliance policy, we\'d recommend pairing our work with your compliance officer\'s review.'},
              {q:'We have providers across multiple specialties — can you handle that complexity?',a:'Yes. Multi-specialty and multi-location practices are exactly where cannibalization and architecture problems tend to be worst, and where a clear content hierarchy makes the biggest difference.'},
              {q:'How do you handle negative reviews as part of SEO?',a:'We don\'t remove legitimate reviews — that\'s neither possible nor appropriate. Instead, we build a steady, current review generation strategy so a handful of older negative reviews don\'t dominate your overall rating, and flag any reviews that may violate platform policies for formal dispute.'},
              {q:'How long before we see ranking improvements?',a:'Provider bio and credential fixes can show local ranking movement within 4 to 8 weeks. Content authority and review-based gains typically compound over 3 to 6 months, depending on your specialty\'s competition level.'},
            ].map((faq,i) => (
              <div key={i} className="hc-fade">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-6 text-left">
                  <span className={`text-sm font-bold transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{faq.q}</span>
                  <span className={`text-vare-purple transition-transform duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openFaq === i ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.7]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Ranking</span></span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What&apos;s Actually{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Costing You Patient Inquiries</span></h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">Get a free healthcare SEO audit and see exactly which pages, credentials, and technical issues are holding your rankings back.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Practice SEO Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Audit','Specialty-Specific Strategy','No Long-Term Lock-In'].map((t,i) => (
                  <span key={i} className="text-black/25 dark:text-white/20 text-[11px]">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
