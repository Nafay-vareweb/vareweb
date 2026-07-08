'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { CheckCircle, Shield, Activity } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceBlogSection from '../ServiceBlogSection';

gsap.registerPlugin(ScrollTrigger);

export default function HealthcareLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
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
    { label: 'Checking provider bio NPI verification...', status: 'CRITICAL · 8 of 12 pages failing E-E-A-T', color: 'text-red-400' },
    { label: 'Scanning medical content authorship...', status: 'CRITICAL · 14 pages with no named provider', color: 'text-red-400' },
    { label: 'Analyzing department page structure...', status: 'HIGH · Cannibalization detected', color: 'text-amber-400' },
    { label: 'Checking MedicalOrganization schema...', status: 'HIGH · Schema not implemented', color: 'text-amber-400' },
    { label: 'Scanning location page coverage...', status: 'MEDIUM · 3 locations have no dedicated pages', color: 'text-amber-400' },
    { label: 'Auditing review platform coverage...', status: 'MEDIUM · Healthgrades & Vitals unclaimed', color: 'text-amber-400' },
  ];

  const runScan = () => {
    if (scanning) return;
    setScanning(true); setScanStep(0);
    let step = 0;
    const interval = setInterval(() => { step++; setScanStep(step); if (step >= 6) { clearInterval(interval); setScanning(false); } }, 800);
  };

  return (
    <div ref={sectionRef} className="bg-white dark:bg-[#0a0e1a]">

      {/* ─── Hero ─── */}
      <section className="relative pt-40 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]" />
        <div className="absolute top-1/4 left-1/6 w-[600px] h-[600px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.05] rounded-full blur-[150px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <nav className="hc-fade flex items-center gap-2 text-[13px] text-black/60 dark:text-white/60 mb-4">
                <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link><span>/</span><span>SEO</span><span>/</span>
                <span className="text-black dark:text-white">Healthcare &amp; Clinics</span>
              </nav>
              <div className="hc-fade mb-8">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple animate-pulse" />
                  <span className="text-black/60 dark:text-white/60">Healthcare SEO Services · Dallas, TX · 2026</span>
                </span>
              </div>
              <h1 className="hc-fade text-[clamp(2rem,4vw,3rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Healthcare SEO Services Built for{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">How Patients Search and How Google Evaluates Medical Content</span>
              </h1>
              <p className="hc-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[520px]">
                Thin provider bios Google won&apos;t trust. Department pages competing with each other. Reviews scattered across Healthgrades, Vitals, and ZocDoc with no strategy behind any of them. Vareweb delivers seo services for healthcare providers across Texas and the USA - fixing the YMYL-specific structural problems that generic agencies apply a standard local SEO checklist to and miss entirely.
              </p>
              <div className="hc-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Practice SEO Audit</Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">See Case Studies</Link>
              </div>
              <div className="hc-fade flex items-end gap-12">
                {[{v:'160%',l:'Avg. patient inquiry growth'},{v:'45+',l:'Practices and clinics ranked'},{v:'92%',l:'Pass medical E-E-A-T review'}].map((s,i) => (
                  <div key={i}><div className="text-[1.4rem] md:text-[2rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light leading-none">{s.v}</div><div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.l}</div></div>
                ))}
              </div>
            </div>
            {/* Provider Authority Score Mockup */}
            <div className="hc-fade hidden lg:block">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden shadow-xl">
                <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" /></div>
                    <span className="text-xs text-black/55 dark:text-white/50 ml-2">Provider Authority Score</span>
                  </div>
                  <span className="text-xs font-bold text-emerald-500">E-E-A-T Verified</span>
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
                        {doc.tags.map((t,j) => <span key={j} className="px-2.5 py-1 rounded-full bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black/65 dark:text-white/55 text-[10px]">{t}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-5 py-4 border-t border-gray-200 dark:border-white/[0.06]">
                  <p className="text-xs font-bold text-black/40 dark:text-white/30 uppercase tracking-widest mb-3">Built For</p>
                  <div className="flex flex-wrap gap-2">
                    {['Solo Physicians','Dental and Specialty Clinics','Dermatology and Skincare','Hospital Systems','Telehealth'].map(p => (
                      <span key={p} className="px-2.5 py-1 rounded-full border border-gray-200 dark:border-white/[0.06] text-black/55 dark:text-white/45 text-[10px]">{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform bar */}
      <section className="py-5 sm:py-6 border-y border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 sm:justify-between">
          <span className="text-xs font-bold text-black/75 dark:text-white/75 uppercase tracking-[0.15em] flex-shrink-0">Built for</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {['Solo Physicians','Dental & Specialty Clinics','Dermatology & Skincare','Hospital Systems','Telehealth'].map(p => (
              <span key={p} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive: Practice Authority Scanner ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hc-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Interactive Demo</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">See What a Practice Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Actually Finds</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4 max-w-xl mx-auto">Click to simulate a real healthcare SEO audit. These are the specific issues our medical seo services team finds on nearly every practice we analyze - not a generic checklist, but the YMYL-specific problems that actually determine whether a provider ranks or gets filtered.</p>
          </div>
          <div className="hc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
              <div className="flex items-center gap-3"><Shield className="w-4 h-4 text-vare-purple" /><span className="text-sm font-bold text-black dark:text-white">Healthcare E-E-A-T Scanner</span></div>
              <button onClick={runScan} disabled={scanning} className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${scanning ? 'bg-gray-200 dark:bg-white/[0.06] text-black/30 dark:text-white/20 cursor-wait' : 'bg-gradient-to-r from-vare-purple to-vare-pink text-white hover:shadow-lg hover:-translate-y-0.5'}`}>
                {scanning ? 'Scanning...' : scanStep > 0 ? 'Audit Complete' : 'Run Audit'}
              </button>
            </div>
            <div className="p-6 min-h-[320px]">
              {scanStep === 0 && !scanning && (
                <div className="flex flex-col items-center justify-center h-[280px] text-center">
                  <div className="w-16 h-16 rounded-2xl bg-vare-purple/10 flex items-center justify-center mb-4"><Shield className="w-7 h-7 text-vare-purple" /></div>
                  <p className="text-black/60 dark:text-white/55 text-sm">Click &ldquo;Run Audit&rdquo; to see the most common healthcare SEO issues we find</p>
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
                      <p className="text-black/60 dark:text-white/55 text-xs mb-4">E-E-A-T · Architecture · Reputation</p>
                      <Link href="/contact" className="inline-flex px-6 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-xs font-bold rounded-full hover:shadow-lg transition-all">Get Your Real Audit - Free</Link>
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">The Real Problems</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Six Ways{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Healthcare Providers Lose Search Visibility</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Not generic SEO advice repackaged for medical sites - the specific, recurring problems our healthcare seo service team finds across solo practices, specialty clinics, and hospital systems. Every one of these is a patient inquiry leak that compounds the longer it runs undiagnosed.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {n:'Pain Point 01',t:'Thin Content Failing Medical Quality Standards',d:'Google holds YMYL health content to a significantly higher evaluation standard than almost any other content category. Human quality raters review medical pages against Google\'s Search Quality Evaluator Guidelines specifically - and a generic "Our Services" paragraph written to hit a word count fails that review before a ranking algorithm ever sees it.',fix:'Write genuinely authoritative content with real medical depth',fixd:', reviewed and attributed to a named, licensed provider. Not longer content - credible content. There\'s a difference Google\'s quality reviewers are specifically trained to identify.'},
              {n:'Pain Point 02',t:'Provider Bios With No Real Authority Signal',d:'A headshot, a medical school name, and a sentence about "passion for patient care" - nothing that demonstrates the credentials Google\'s YMYL standards actually look for. No NPI verification, no board certification specifics, no published research where relevant, no condition specializations. Google can\'t verify what it can\'t find structured on the page.',fix:'Rebuild provider bios around verifiable E-E-A-T signals',fixd:' - board certifications marked up with MedicalSpecialty schema, NPI numbers that can be cross-referenced, specific specializations and conditions treated, and publication history where it exists. This is what both patients and Google\'s quality guidelines are looking for.'},
              {n:'Pain Point 03',t:'Department Pages Competing With Each Other',d:'"Cardiology," "Heart Center," and "Cardiac Care" all targeting the same patient search intent inside one hospital system - three underpowered pages splitting the ranking signal that one authoritative, well-structured page should be capturing. This is the most common architecture problem we find at hospital and large group practice level.',fix:'Consolidate overlapping department and specialty pages',fixd:' into a clear, single-intent architecture that both Google and patients can navigate without encountering the same content under three different labels. One strong page outranks three thin variations of itself every time.'},
              {n:'Pain Point 04',t:'Multi-Location Practices Invisible Outside Headquarters',d:'A practice with eight satellite clinics ranks locally only for the flagship address, leaving every other location effectively invisible to patients searching within a mile of it. This is a structural problem, not a content quality problem - no amount of good writing on a central page fixes the absence of location-specific pages and Google Business Profiles.',fix:'Build a dedicated, independently optimized page and Google Business Profile for every location',fixd:' - each with unique local signals, location-specific providers, and citation data that exactly matches that address. As a healthcare local seo company serving multi-location practices, this is a core part of our engagement scope.'},
              {n:'Pain Point 05',t:'Content Mismatched to How Patients Actually Search',d:'Clinical, textbook-style copy optimized around ICD-10 terminology when real patients are searching "why does my chest hurt when I breathe" or "rash that won\'t go away after two weeks." The symptom-and-concern language that drives the highest-volume patient searches almost never appears on clinical service pages, because those pages were written for insurance forms, not search queries.',fix:'Write at the intersection of patient language and clinical accuracy',fixd:' - content structured around real symptom and concern searches, reviewed by a licensed provider for medical accuracy, and built with a clear path from the informational query to a booking action. This is what both patients and YMYL reviewers want to see.'},
              {n:'Pain Point 06',t:'Reviews Scattered Across Five Unmanaged Platforms',d:'Patient ratings split across Google, Healthgrades, Vitals, ZocDoc, and WebMD with no strategy across any of them - some platforms showing ratings from three years ago with no recent activity. Review recency and volume are direct local ranking signals in healthcare search. An unmanaged review profile isn\'t just a trust problem; it\'s an active SEO problem with quantifiable ranking consequences.',fix:'Run a consolidated reputation strategy across every platform patients check before booking',fixd:' - systematic review generation to build recency and volume, response handling to show engagement, and monitoring for platform policy violations that can be formally disputed. This runs as a continuous program, not a one-time cleanup.'},
            ].map((p,i) => (
              <div key={i} className="hc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <span className="inline-flex px-3 py-1 rounded-full bg-vare-purple/10 text-vare-purple text-[10px] font-bold uppercase tracking-wider mb-4">{p.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{p.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7] mb-5">{p.d}</p>
                <div className="flex items-start gap-2.5 pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                  <div className="w-6 h-6 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0 mt-0.5"><span className="text-[8px] font-black text-vare-purple">FIX</span></div>
                  <p className="text-black/65 dark:text-white/55 text-[13px] leading-[1.6]"><strong className="text-vare-purple">{p.fix}</strong>{p.fixd}</p>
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
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Google Holds Medical Content to a{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Different Standard - On Purpose</span></h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-4">Health content sits in Google&apos;s &ldquo;Your Money or Your Life&rdquo; category - evaluated more strictly than almost any other content type by both algorithmic quality systems and human raters. That standard exists because bad medical information online has real consequences. What it means practically for seo services for healthcare providers is that the tactics a general digital agency uses for a local restaurant or retail store don&apos;t carry over. Higher authority requirements, stricter content quality standards, and more demanding trust signals are part of the baseline, not optional enhancements.</p>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75]">As a healthcare seo agency with experience across solo practices, multi-specialty groups, and hospital systems, we build content with real provider input, structure credentials in ways Google can actually parse and verify against external records, and treat reputation management as core SEO infrastructure rather than a marketing extra. A healthcare seo company that applies a generic local SEO playbook to medical sites is producing work that Google&apos;s YMYL quality system will quietly suppress regardless of technical correctness.</p>
            </div>
            <div className="hc-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="px-5 py-4 border-b border-r border-gray-200 dark:border-white/[0.06]"><span className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest">Generic SEO Agency</span></div>
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]"><span className="text-[10px] font-bold text-vare-purple uppercase tracking-widest">Vareweb Healthcare SEO</span></div>
                </div>
                {[
                  ['Treats medical content like any other local business','Built around YMYL and medical E-E-A-T standards from the start'],
                  ['No provider credential structuring in the SEO scope','Credentials structured and verifiable against NPI and board records'],
                  ['Multi-location practices handled with one central page','Dedicated, independently optimized pages per location'],
                  ['Reviews left unmanaged or treated as reputation, not SEO','Consolidated review strategy across all patient-facing platforms'],
                ].map(([gen,vw],i) => (
                  <div key={i} className="grid grid-cols-2 border-b border-gray-100 dark:border-white/[0.04] last:border-0">
                    <div className="px-5 py-4 border-r border-gray-200 dark:border-white/[0.06]"><p className="text-black/60 dark:text-white/55 text-[13px] leading-[1.6]">{gen}</p></div>
                    <div className="px-5 py-4"><p className="text-black/60 dark:text-white/50 text-[13px] leading-[1.6]">{vw}</p></div>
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
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Medical E-E-A-T</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">In Healthcare, Authority Is Not Optional{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">- It&apos;s the Algorithm</span></h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-8">Google&apos;s Search Quality Evaluator Guidelines explicitly call out medical content as requiring higher Experience, Expertise, Authoritativeness, and Trust signals than almost any other category. Pages that can&apos;t demonstrate these signals clearly and verifiably get filtered out of rankings, regardless of how technically clean or keyword-optimized they are. Our medical seo services build E-E-A-T into the architecture of every page, not as a content checklist item but as the foundational layer everything else sits on.</p>
              <div className="space-y-5">
                {[
                  {code:'NPI',t:'Provider Credential Verification',d:'Board certifications and NPI numbers structured on-page and in MedicalSpecialty schema so both patients researching a provider and Google\'s quality systems can verify credentials against authoritative external records, not just trust what the bio claims.'},
                  {code:'REV',t:'Medical Review and Authorship',d:'Clinical content reviewed and attributed to a named, credentialed provider - not an anonymous content team. The named medical review is a non-negotiable E-E-A-T signal that content farms and general agencies can\'t substitute, and that Google\'s human raters are specifically trained to look for.'},
                  {code:'SCH',t:'MedicalOrganization Schema',d:'Structured data marking up the practice, individual providers, medical specialties, and locations so search engines understand the organization\'s structure correctly - and so the rich results, knowledge panels, and provider cards that dominate healthcare SERPs are actually available to claim.'},
                  {code:'RPT',t:'Reputation and Review Signals',d:'Consistent, current review volume across platforms, because rating recency and volume are direct local ranking signals in healthcare search - not just trust indicators for patients reading profiles. A practice with 500 reviews from 2019 and nothing since then is actively losing ground to practices generating 15 current reviews per month.'},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0"><span className="text-[8px] font-black text-vare-purple">{item.code}</span></div>
                    <div><p className="text-black dark:text-white text-sm font-bold">{item.t}</p><p className="text-black/60 dark:text-white/55 text-[13px] leading-[1.6] mt-0.5">{item.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hc-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <p className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest mb-5">Practice Authority Health Check</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Provider credentials verified',v:'100%',c:'text-emerald-500'},
                    {l:'Medical content review process',v:'Active',c:'text-emerald-500'},
                    {l:'MedicalOrganization schema',v:'Implemented',c:'text-emerald-500'},
                    {l:'Avg. review rating',v:'4.8 stars',c:'text-emerald-500'},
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">What&apos;s Included</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">A Complete{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Healthcare SEO Engagement</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">Technical fixes, medical authority, and patient-focused content - the three pillars that move rankings and appointment bookings for healthcare providers. Every engagement runs as a single coordinated program, not a fragmented series of deliverables that don&apos;t connect to patient inquiry outcomes.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {code:'SEO',t:'Provider Bio and Credential Pages',d:'Provider pages rebuilt around verifiable credentials, board certifications, NPI data, and condition specializations - structured to satisfy both patients making trust decisions and Google\'s YMYL quality standards. Every bio page needs to answer "why should I trust this provider?" before ranking for any medical search term.'},
              {code:'DEP',t:'Service and Department Architecture',d:'Department cannibalization resolved and a clear content hierarchy built across specialties, conditions treated, and procedure pages - so every clinical area has one strong, authoritative page instead of three thin variations of the same content competing against each other for the same patient searches.'},
              {code:'LOC',t:'Multi-Location SEO',d:'Dedicated, locally-optimized pages and Google Business Profiles for every clinic location - each with location-specific providers, local citation data matching that address exactly, and independent local signals so every satellite location ranks in its own search market. Healthcare local seo services built around how patients actually search near each clinic.'},
              {code:'CNT',t:'Patient-Intent Content',d:'Symptom and condition content written in the language patients actually use when they\'re scared or uncertain about a health concern - reviewed by a licensed provider for medical accuracy, structured for YMYL compliance, and built with a clear path from the informational search to a booking action.'},
              {code:'RVW',t:'Reputation and Review Management',d:'A consolidated patient review strategy running across Google, Healthgrades, Vitals, and ZocDoc - systematic generation, response handling, and monitoring for platform policy violations. Review recency and volume are direct local ranking signals in healthcare, not just trust indicators for patients reading profiles.'},
              {code:'RPT',t:'Patient-Tied Reporting',d:'Monthly reporting that connects ranking improvements and traffic growth to actual appointment requests and call volume - not an impressions dashboard that looks active while generating no traceable patient leads. If the SEO is working, the report should show patients, not just clicks.'},
            ].map((c,i) => (
              <div key={i} className="hc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center mb-4"><span className="text-[7px] font-black text-vare-purple">{c.code}</span></div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Built For Your Practice ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hc-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for Your Practice</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">The Right Strategy{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">for How You Practice</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">A solo physician, a dermatology clinic, and a hospital system have completely different SEO priorities, different E-E-A-T requirements, and different patient acquisition patterns. Every healthcare seo service engagement is scoped specifically around your practice type and competitive market - not a standard package built for the average client.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {tag:'Solo and Small Practice',t:'Individual Physicians',d:'Personal credibility and hyperlocal authority matter most when the practice is built around one provider. Patients searching for a solo physician are evaluating a person, not an institution - and the SEO architecture needs to reflect that difference from the first page they land on.',bullets:['Personal credential and E-E-A-T building','Local symptom and condition content','Google Business Profile optimization','Systematic past-patient review generation'],stat:'+160%',statl:'avg. patient inquiry growth'},
              {tag:'Elective and Cosmetic',t:'Dermatology and Skincare Clinics',d:'Aesthetic and elective care has comparison-driven search behavior much closer to retail than traditional medical search. Patients compare providers before they\'ve decided on a provider - which means the content strategy needs to win at the research and consideration stage, not just the "find a doctor near me" stage.',bullets:['Before/after and treatment page SEO','Procedure comparison content strategy','Aesthetic provider credential building','Local and comparison-intent targeting'],stat:'+195%',statl:'avg. consult booking growth'},
              {tag:'Multi Location',t:'Clinics and Group Practices',d:'Coordinating SEO across multiple locations and providers without them cannibalizing each other\'s rankings requires a different architecture than a single-location practice - and getting it wrong means satellite clinics actively compete with each other rather than each winning their own local market independently.',bullets:['Per-location landing page architecture','Provider directory and specialty mapping','Cross-location cannibalization audits','Centralized reputation management'],stat:'+175%',statl:'avg. organic appointment volume'},
              {tag:'Enterprise',t:'Hospitals and Health Systems',d:'Large-scale department, service line, and provider directory architecture requires healthcare seo services scoped at enterprise level - where technical coordination, schema implementation at volume, and content quality management across hundreds of provider pages all need to run simultaneously.',bullets:['Department and service line architecture','Hundreds-of-provider directory SEO','Enterprise schema implementation at scale','System-wide reputation strategy'],stat:'+120%',statl:'avg. organic appointment requests'},
            ].map((c,i) => (
              <div key={i} className="hc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 flex flex-col">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3">{c.tag}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{c.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6] mb-5">{c.d}</p>
                <ul className="space-y-2 mb-6 flex-1">{c.bullets.map((b,j) => <li key={j} className="flex items-start gap-2 text-xs text-black/70 dark:text-white/60"><span className="mt-1 text-black/20 dark:text-white/15">-</span>{b}</li>)}</ul>
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/[0.04]"><span className="text-vare-purple text-lg font-black">{c.stat}</span><span className="text-black/55 dark:text-white/50 text-xs ml-1.5">{c.statl}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Process + Stats ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hc-fade text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">From Audit{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">to Patient Bookings</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {n:'01 / Audit',t:'Technical and E-E-A-T Audit',d:'Full-site crawl, department cannibalization mapping, and a review of every provider page against YMYL and medical E-E-A-T standards. For Texas-based practices, we also benchmark against your local competitive landscape by specialty - because the ranking gap for "dermatologist Dallas" looks very different from "family physician Frisco."'},
              {n:'02 / Structure',t:'Architecture and Credentials',d:'Department and service page hierarchy rebuilt, provider credentials structured in MedicalSpecialty and MedicalOrganization schema, NPI data integrated where applicable, and per-location pages and Google Business Profiles built for every clinic address. This is the phase most practices have never had done correctly.'},
              {n:'03 / Build',t:'Content and Reputation',d:'Patient-intent content written at the symptom and concern level, reviewed by a named licensed provider, and built with clear booking conversion paths. Reputation management activated across all relevant patient platforms simultaneously - not Google only, because patients check all of them before booking.'},
              {n:'04 / Grow',t:'Monitor and Scale',d:'Monthly reporting tied to appointment request volume and call tracking - not impressions or average position charts that don\'t connect to the business outcome. Strategy adjusted every cycle as rankings improve and new content or location priorities emerge.'},
            ].map((s,i) => (
              <div key={i} className="hc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-6">
                <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em] mb-3 block">{s.n}</span>
                <h3 className="text-black dark:text-white font-bold text-base mb-2">{s.t}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.6]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{v:'45+',l:'Practices and Clinics Ranked'},{v:'160%',l:'Avg. Patient Inquiry Growth'},{v:'92%',l:'Pass Medical E-E-A-T Review'},{v:'4.8/5',l:'Average Client Rating'}].map((s,i) => (
              <div key={i} className="hc-fade text-center"><div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.v}</div><div className="text-black/55 dark:text-white/50 text-xs mt-2">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hc-fade mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Results In The Wild</span>
            </span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15]">Real Practices,{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Real Patient Growth</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-4">A sample of healthcare SEO engagements across dental, telehealth, and medical spa clients. All numbers are post-engagement, measured against verified baselines before the work started.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {mock:{name:'Bright Smile Dental Group',sub:'Was unranked locally'},tag:'Dental · Multi-Location',client:'Bright Smile Dental Group',s1:'+185%',s1l:'New Patient Inquiries',s2:'-38%',s2l:'No-Show Rate',q:'"We didn\'t know how much of our content was failing the quality bar until the audit showed us."',qa:'Bright Smile Dental Group'},
              {mock:{name:'Sehat Door',sub:'Telehealth platform'},tag:'Telehealth · Home Doctor',client:'Sehat Door',s1:'+140%',s1l:'Organic Bookings',s2:'+96',s2l:'Page 1 Keywords',q:'"Patients now find us before they ever think to search a hospital\'s website."',qa:'Sehat Door'},
              {mock:{name:'Spoken Med Spa',sub:'Aesthetic and skincare'},tag:'Med Spa · Aesthetic',client:'Spoken Med Spa',s1:'+195%',s1l:'Consult Bookings',s2:'4.9 stars',s2l:'Avg. Review Rating',q:'"Our treatment pages finally rank above the directory listings that used to outrank us."',qa:'Spoken Med Spa'},
            ].map((cs,i) => (
              <div key={i} className="hc-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-white/[0.06] bg-gradient-to-br from-gray-100 to-gray-50 dark:from-white/[0.03] dark:to-transparent">
                  <div className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex-shrink-0" />
                    <div><p className="text-black dark:text-white text-sm font-bold">{cs.mock.name}</p><p className="text-black/55 dark:text-white/50 text-xs">{cs.mock.sub}</p></div>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-vare-purple text-xs font-bold uppercase tracking-[0.15em]">{cs.tag}</span>
                  <h3 className="text-black dark:text-white font-bold text-base mt-1 mb-4">{cs.client}</h3>
                  <div className="flex gap-6 mb-4">
                    <div><span className="text-vare-purple text-xl font-black">{cs.s1}</span><p className="text-black/55 dark:text-white/50 text-xs mt-0.5">{cs.s1l}</p></div>
                    <div><span className="text-vare-purple text-xl font-black">{cs.s2}</span><p className="text-black/55 dark:text-white/50 text-xs mt-0.5">{cs.s2l}</p></div>
                  </div>
                  <div className="pt-4 border-t border-gray-100 dark:border-white/[0.04]">
                    <p className="text-black/60 dark:text-white/55 text-[13px] leading-[1.6]">{cs.q}</p>
                    <p className="text-black/55 dark:text-white/45 text-xs mt-2">- {cs.qa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center"><Link href="/portfolio" className="inline-flex px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">View All Case Studies</Link></div>
        </div>
      </section>

      {/* ─── Optimized for Search & AI ─── */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="hc-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Built for 2026</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-6">Optimized for Search{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">and AI Health Assistants</span></h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.75] mb-8">Patients increasingly ask AI tools health questions before searching Google directly - and AI systems are especially cautious about which medical sources they cite. AI tools favor providers with strong, verifiable E-E-A-T signals precisely because unverifiable medical content is a trust and safety risk. The same credential structuring, named authorship, and content review process that satisfies Google&apos;s YMYL standards is exactly what makes a practice eligible for AI citation too - the compliance and the discoverability are the same work.</p>
              <div className="space-y-3">
                {[
                  'Verifiable provider credentials structured for AI citation eligibility alongside search ranking',
                  'Medically reviewed, named-author content that AI health tools can cite with confidence',
                  'Structured data AI systems can parse accurately without ambiguity',
                  'Coordinated directly with Vareweb\'s web design and social teams for clients running both',
                ].map((item,i) => (
                  <div key={i} className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span className="text-black/65 dark:text-white/55 text-sm">{item}</span></div>
                ))}
              </div>
            </div>
            <div className="hc-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6">
                <p className="text-xs font-bold text-black/55 dark:text-white/50 uppercase tracking-widest mb-5">provider-schema-check.js</p>
                <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.04]">
                  {[
                    {l:'Provider schema coverage',v:'100%',c:'text-emerald-500'},
                    {l:'Medical content review process',v:'Active',c:'text-emerald-500'},
                    {l:'E-E-A-T signal strength',v:'Strong',c:'text-emerald-500'},
                    {l:'AI health citation readiness',v:'Ready',c:'text-emerald-500'},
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="w-2 h-2 rounded-full bg-vare-pink" /><span className="text-vare-pink">Questions &amp; Answers</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white">Healthcare SEO{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">FAQ</span></h2>
            <p className="text-black/60 dark:text-white/60 mt-3 text-sm">Straight answers to what providers and practice administrators ask us most. Not on the list?{' '}<Link href="/contact" className="text-vare-purple hover:underline">Reach out directly.</Link></p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
            {[
              {q:'What makes healthcare SEO different from other industries?',a:'Health content falls under Google\'s "Your Money or Your Life" classification - evaluated against stricter Experience, Expertise, Authoritativeness, and Trust standards than almost any other content category. Human quality raters review medical pages specifically against Google\'s Search Quality Evaluator Guidelines. The tactics that work for a restaurant or retail store - keyword density, generic content marketing, standard link building - simply don\'t transfer. Healthcare seo services must be built around verifiable credentials, named authorship, and YMYL-compliant content architecture from the foundation up, not applied as a layer on top of a generic SEO approach.'},
              {q:'Do you write the medical content, or does our clinical staff need to?',a:'We write and structure the content for SEO effectiveness, but it must be reviewed and attributed to a named, credentialed provider on your team. That named medical review is a core E-E-A-T signal - not something a content agency can substitute with an anonymous writing team. A well-optimized healthcare SEO page without clinical attribution will consistently underperform against one with it, regardless of how technically correct everything else is. This isn\'t a policy we\'ve created - it\'s what Google\'s YMYL standards specifically require.'},
              {q:'Can you help with HIPAA-compliant content and marketing?',a:'We build content and site architecture with HIPAA-aware practices throughout - no patient-identifying information, careful handling of contact forms and intake tools, and content that speaks to conditions and treatments without referencing individual patient situations. For organization-wide HIPAA compliance policy decisions, we recommend pairing our work with your compliance officer\'s review. Our responsibility is ensuring the SEO layer never creates a HIPAA exposure risk.'},
              {q:'We have providers across multiple specialties - can you handle that complexity?',a:'Yes. Multi-specialty and multi-location practices are exactly where department cannibalization and architecture problems tend to be most severe - and where a clear content hierarchy delivers the most significant ranking improvement. "Cardiology," "Heart Center," and "Cardiac Care" all competing inside one hospital system for the same patient intent is a structural problem we diagnose and fix in almost every hospital and large group practice audit we run.'},
              {q:'How do you handle negative reviews as part of healthcare SEO?',a:'We don\'t attempt to remove legitimate patient reviews - that\'s neither possible nor appropriate. Instead, we build a consistent, current review generation strategy across Google, Healthgrades, Vitals, and ZocDoc so a handful of older negative reviews don\'t dominate your overall rating, and flag any reviews that may violate platform policies for formal dispute. Review recency and volume are direct local ranking signals in healthcare - managing them strategically is core SEO work, not a reputation PR exercise separate from the technical engagement.'},
              {q:'How long before we see ranking improvements?',a:'Provider credential and bio page fixes typically show local ranking movement within 4 to 8 weeks. Patient-intent content and review-based authority gains compound over 3 to 6 months, depending on your specialty\'s local competition level. In competitive Texas healthcare markets like Dallas, Houston, or Austin, plan for the longer end of that range for competitive specialty terms - and for faster movement in suburban and secondary markets where the existing competition is optimized poorly.'},
              {q:'Are you a healthcare seo company based in Texas?',a:'Yes. Vareweb is a healthcare seo company headquartered in Dallas, Texas, delivering seo services for healthcare providers across the state and throughout the USA - including solo practices and group clinics in Houston, Austin, San Antonio, Fort Worth, and Plano. As a Texas-based healthcare local seo company, we understand the competitive dynamics of Texas medical markets and have ranked practices against established health system competitors in multiple Texas cities. If you\'re looking for a healthcare seo agency with a verifiable track record and a frank approach to what YMYL compliance actually requires, get in touch for a free practice audit.'},
              {q:'What should I look for in a healthcare seo agency?',a:'A credible healthcare seo agency should understand YMYL content standards specifically - not just claim expertise, but be able to explain what E-E-A-T requires for medical content and how they structure provider credentials for verifiability against NPI and board records. They should have a clear process for managing reviews across the healthcare-specific platforms that matter: Healthgrades, Vitals, ZocDoc, and Google, not Google alone. They should understand MedicalOrganization and Physician schema and implement it correctly. And they should report on appointment requests and call volume, not just rankings and sessions. Ask for case studies from practices in your specialty before committing.'},
              {q:'Do you offer healthcare local seo company services for multi-location practices?',a:'Yes. As a healthcare local seo company serving multi-location practices, we build a dedicated, independently optimized page and Google Business Profile for every clinic location - not a single central page trying to cover all of them. Each location page needs unique local signals, location-specific provider credentials, and citation data that exactly matches that address. Multi-location practices relying on one central page for all locations leave every satellite clinic invisible in its own local search market, losing patient inquiries within walking distance of each physical location.'},
              {q:'How do medical seo services differ for telehealth versus physical clinics?',a:'Physical clinics compete primarily on local search signals - map-pack visibility, proximity-based searches, and location-specific provider pages. Telehealth platforms have a different search landscape: national or state-level visibility for condition and symptom terms, patient intent that starts with the health concern rather than location, and a competitive set that includes major telehealth platforms rather than local group practices. Our medical seo services are scoped specifically around which search landscape your practice is actually competing in - because the keyword strategy, content architecture, and E-E-A-T requirements look substantially different between the two.'},
            ].map((faq,i) => (
              <div key={i} className="hc-fade">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-6 text-left">
                  <span className={`text-base font-bold transition-colors ${openFaq === i ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{faq.q}</span>
                  <span className={`text-vare-purple transition-transform duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openFaq === i ? 'max-h-[32rem] opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                  <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceBlogSection
        keyword="healthcare marketing SEO"
        heading="Healthcare Marketing"
        accentText="Insights"
        fadeClass="hc-fade"
      />

      {/* ─── CTA ─── */}
      <section className="py-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8"><span className="w-2 h-2 rounded-full bg-vare-purple" /><span className="text-vare-purple">Start Ranking</span></span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">Find Out What&apos;s Actually{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Costing You Patient Inquiries</span></h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">Get a free healthcare SEO audit from a Texas-based healthcare seo agency - and see exactly which pages, credentials, and technical issues are holding your rankings and appointment volume back, with specific fixes rather than a generic recommendations list.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">Get a Free Practice SEO Audit</Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Talk to Our Team</Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Free Audit','Specialty-Specific Strategy','No Long-Term Lock-In'].map((t,i) => (
                  <span key={i} className="text-black/50 dark:text-white/45 text-xs">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
