'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Monitor, Palette, Search, Zap, Layers, Users, ShoppingCart, ArrowRight, Smartphone, RefreshCw, Code, Shield, TrendingUp, ShoppingBag, Heart, MessageSquare, Target, ChevronDown, Settings } from 'lucide-react';
gsap.registerPlugin(ScrollTrigger);

const services = [
  
  {
    icon: Monitor,
    title: 'Custom Web Design',
    slug: 'custom-web-design',
    desc: 'Tailored websites that reflect your brand and convert visitors into customers.',
    color: 'from-purple-500 to-indigo-600',
    tag: 'DESIGN • DEVELOPMENT',
    category: 'WEB DESIGN',
    catNum: '01',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    slug: 'responsive-web-design',
    desc: 'Seamless iOS & Android apps with native-quality performance.',
    color: 'from-blue-500 to-cyan-500',
    tag: 'IOS • ANDROID',
    category: 'MOBILE APPS',
    catNum: '02',
  },
  {
    icon: ShoppingCart,
    title: 'eCommerce Solutions',
    slug: 'ecommerce-development',
    desc: 'Powerful online stores with secure payments and smooth checkout.',
    color: 'from-emerald-500 to-teal-500',
    tag: 'SHOPIFY • WOOCOMMERCE',
    category: 'ECOMMERCE',
    catNum: '03',
  },
  {
    icon: Search,
    title: 'SEO & Marketing',
    slug: 'search-engine-optimization',
    desc: 'Data-driven SEO strategies to dominate search rankings.',
    color: 'from-violet-500 to-purple-600',
    tag: 'SEO • CONTENT',
    category: 'ORGANIC GROWTH',
    catNum: '04',
  },
  {
    icon: Palette,
    title: 'UX/UI Design',
    slug: 'ux-ui-design',
    desc: 'Intuitive interfaces backed by research and user psychology.',
    color: 'from-orange-500 to-red-500',
    tag: 'UI • UX',
    category: 'DESIGN & UX',
    catNum: '05',
  },
  {
    icon: RefreshCw,
    title: 'Website Redesign',
    slug: 'website-redesign',
    desc: 'Modernize outdated sites with fresh design and optimized performance.',
    color: 'from-pink-500 to-rose-500',
    tag: 'REBRAND • OPTIMIZE',
    category: 'REDESIGN',
    catNum: '06',
  },
  {
    icon: Code,
    title: 'Custom Software',
    slug: 'custom-software-development',
    desc: 'Bespoke software solutions built for your unique business needs.',
    color: 'from-amber-500 to-yellow-500',
    tag: 'SAAS • API • CLOUD',
    category: 'DEVELOPMENT',
    catNum: '07',
  },
  {
    icon: Layers,
    title: 'Brand Identity',
    slug: 'brand-identity-design',
    desc: 'Cohesive branding that tells your story and builds recognition.',
    color: 'from-fuchsia-500 to-pink-600',
    tag: 'LOGO • GUIDELINES',
    category: 'BRANDING',
    catNum: '08',
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    slug: 'performance-optimization',
    desc: 'Lightning-fast load times with advanced speed optimization.',
    color: 'from-lime-500 to-green-500',
    tag: 'SPEED • CORE WEB',
    category: 'OPTIMIZATION',
    catNum: '09',
  },
  {
    icon: Shield,
    title: 'Cyber Security',
    slug: 'cyber-security',
    desc: 'Protect your digital assets with enterprise-grade security.',
    color: 'from-red-500 to-rose-600',
    tag: 'SSL • FIREWALL',
    category: 'SECURITY',
    catNum: '10',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    desc: 'Strategic campaigns that drive traffic and boost conversions.',
    color: 'from-cyan-500 to-blue-600',
    tag: 'PPC • SOCIAL • EMAIL',
    category: 'MARKETING',
    catNum: '11',
  },
  {
    icon: Users,
    title: 'Social Media Management',
    slug: 'social-media-management',
    desc: 'Grow your audience with engaging content and strategy.',
    color: 'from-indigo-500 to-violet-600',
    tag: 'CONTENT • STRATEGY',
    category: 'SOCIAL',
    catNum: '12',
  },
  {
    icon: Target,
    title: 'GHL Implementation',
    slug: 'ghl-implementation',
    desc: 'Set up and optimize GoHighLevel systems for client acquisition, lead nurturing, and automated follow-up.',
    color: 'from-blue-500 to-cyan-500',
    tag: 'CRM • WORKFLOWS',
    category: 'AUTOMATION',
    catNum: '13',
  },
  {
    icon: Settings,
    title: 'Automatication',
    slug: 'automatication',
    desc: 'Automate sales, support, and marketing processes with intelligent triggers and seamless integrations.',
    color: 'from-lime-500 to-emerald-500',
    tag: 'TRIGGERS • PIPELINES',
    category: 'SYSTEMS',
    catNum: '14',
  },
];

export default function ServicesSection() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const previewRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Helper to render the custom 3D preview for each service
  const renderServicePreview = (index: number) => {
    switch (index) {
      case 0:
        return (
          <div className="w-full max-w-[320px] aspect-[16/10] relative" style={{ perspective: '1200px' }}>
            <div className="w-full h-full relative" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(5deg) rotateY(-5deg)' }}>
              <div className="absolute inset-0 bg-white/5 border border-white/20 rounded-xl overflow-hidden shadow-2xl backdrop-blur-sm">
                <div className="bg-white/8 border-b border-white/10 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  </div>
                  <div className="flex-1 mx-4 px-3 py-1 bg-white/5 border border-white/10 rounded text-xs text-white/40 font-mono truncate">vareweb.com</div>
                </div>
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-gradient-to-r from-vare-purple/40 to-transparent rounded w-3/4" />
                  <div className="h-2 bg-gradient-to-r from-vare-purple/20 to-transparent rounded w-full" />
                  <div className="h-2 bg-gradient-to-r from-vare-purple/20 to-transparent rounded w-5/6" />
                  <div className="flex gap-2 pt-2">
                     <div className="w-12 h-6 rounded bg-vare-gold/30" />
                     <div className="w-12 h-6 rounded bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="relative" style={{ perspective: '1200px' }}>
            <div className="relative" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-8deg) rotateY(12deg)' }}>
              <div className="w-40 h-72 bg-[#050505] rounded-[2.5rem] border-[6px] border-[#1a1a1a] shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#1a1a1a] rounded-b-2xl z-10" />
                <div className="w-full h-full bg-gradient-to-b from-blue-900/20 via-black to-black pt-8 px-3">
                  <div className="flex justify-between items-center mb-4 px-1">
                     <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-500 shadow-lg" />
                     <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-white/20" />
                        <div className="w-2 h-2 rounded-full bg-white/20" />
                     </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 bg-white/20 rounded w-full" />
                    <div className="h-2 bg-white/10 rounded w-3/4" />
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <div className="h-16 rounded-xl bg-white/5 border border-white/10" />
                      <div className="h-16 rounded-xl bg-white/5 border border-white/10" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/20 rounded-full" />
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="w-72 h-64 relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-white/5 border border-white/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-10deg) rotateY(10deg)' }}>
              <div className="h-36 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 flex items-center justify-center p-6">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 shadow-2xl flex items-center justify-center" style={{ transform: 'rotateZ(-10deg)' }}>
                   <ShoppingBag className="w-10 h-10 text-white" />
                </div>
              </div>
              <div className="p-5 flex-1 bg-black/40">
                <div className="h-3 bg-white/20 rounded w-1/2 mb-3" />
                <div className="flex items-center justify-between mt-auto">
                  <div className="h-4 bg-emerald-400/30 rounded w-20" />
                  <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                     <div className="w-3 h-0.5 bg-white" />
                     <div className="w-3 h-0.5 bg-white rotate-90 absolute" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="w-full max-w-[320px] aspect-[16/10] relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-[#0a0a0a]/80 border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-5 flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(8deg) rotateY(-8deg)' }}>
              <div className="flex justify-between items-center mb-6">
                 <div className="h-3 bg-white/20 rounded w-24" />
                 <div className="flex gap-1">
                    <div className="w-4 h-1 bg-vare-purple rounded-full" />
                    <div className="w-4 h-1 bg-white/10 rounded-full" />
                 </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-10 rounded-lg bg-white/5 border border-white/5 p-2">
                     <div className="h-1.5 bg-white/10 rounded w-full mb-1.5" />
                     <div className={`h-1.5 rounded w-1/2 ${i === 2 ? 'bg-emerald-500/40' : 'bg-vare-purple/40'}`} />
                  </div>
                ))}
              </div>
              <div className="flex-1 flex items-end gap-1.5 px-2">
                {[40, 70, 50, 90, 60, 80, 100, 75].map((h, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-vare-purple to-vare-purple-light rounded-t-sm" style={{ height: `${h * 0.4}px`, opacity: 0.4 + i * 0.08 }} />
                ))}
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="relative w-72 h-64" style={{ perspective: '1200px' }}>
            <div className="w-full h-full relative" style={{ transformStyle: 'preserve-3d' }}>
              <div className="absolute inset-0 bg-orange-500/10 border border-orange-500/20 rounded-2xl shadow-xl" style={{ transform: 'translateZ(-40px) rotateX(15deg) rotateY(-15deg)' }} />
              <div className="absolute inset-4 border border-white/10 rounded-xl flex items-center justify-center" style={{ transform: 'translateZ(0px) rotateX(15deg) rotateY(-15deg)', background: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '10px 10px' }}>
                 <div className="w-20 h-20 rounded-full border border-white/20 animate-ping" />
              </div>
              <div className="absolute -top-6 left-8 w-full h-full bg-white/5 border border-white/30 rounded-2xl shadow-2xl p-4 backdrop-blur-md" style={{ transform: 'translateZ(40px) rotateX(15deg) rotateY(-15deg)' }}>
                 <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500" />
                    <div className="space-y-2">
                       <div className="h-2 bg-white/20 rounded w-20" />
                       <div className="h-1.5 bg-white/10 rounded w-12" />
                    </div>
                 </div>
                 <div className="h-2 bg-white/10 rounded w-full mb-2" />
                 <div className="h-2 bg-white/10 rounded w-2/3" />
              </div>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="w-full max-w-[320px] aspect-[16/11] relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(5deg) rotateY(5deg)' }}>
              <div className="w-1/2 h-full bg-gray-900/50 p-4 border-r border-white/10">
                 <div className="text-[10px] text-white/20 font-black uppercase tracking-widest mb-4">Before</div>
                 <div className="space-y-3 opacity-30">
                    <div className="h-2 bg-white/20 rounded w-full" />
                    <div className="h-2 bg-white/10 rounded w-full" />
                    <div className="h-10 bg-white/5 rounded w-full" />
                 </div>
              </div>
              <div className="w-1/2 h-full bg-gradient-to-br from-rose-500/20 to-pink-600/10 p-4">
                 <div className="text-[10px] text-rose-400 font-black uppercase tracking-widest mb-4">After</div>
                 <div className="space-y-3">
                    <div className="h-3 bg-rose-500/40 rounded w-full" />
                    <div className="h-2 bg-white/20 rounded w-full" />
                    <div className="h-10 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 shadow-lg shadow-rose-500/20" />
                 </div>
              </div>
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-white/30 z-10 flex items-center justify-center">
                 <div className="w-6 h-6 rounded-full bg-white border border-rose-500 flex items-center justify-center shadow-xl">
                    <div className="flex gap-0.5">
                       <div className="w-0.5 h-2 bg-rose-500" />
                       <div className="w-0.5 h-2 bg-rose-500" />
                    </div>
                 </div>
              </div>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="w-full max-w-[320px] aspect-[16/10] relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-[#0d1117] border border-white/20 rounded-xl overflow-hidden shadow-2xl flex" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(8deg) rotateY(-5deg)' }}>
              <div className="w-12 h-full bg-[#161b22] border-r border-white/10 flex flex-col items-center py-4 gap-4">
                 <div className="w-6 h-6 rounded bg-vare-gold/20 flex items-center justify-center"><Code className="w-3 h-3 text-vare-gold" /></div>
                 <div className="w-6 h-6 rounded bg-white/5" />
                 <div className="w-6 h-6 rounded bg-white/5" />
              </div>
              <div className="flex-1 p-4 font-mono text-[10px] leading-relaxed">
                <div className="flex gap-2 mb-2"><span className="text-pink-400">import</span><span className="text-blue-300">Software</span><span className="text-pink-400">from</span><span className="text-vare-gold">'@vare/core'</span></div>
                <div className="flex gap-2 mb-2"><span className="text-purple-400">const</span><span className="text-blue-300">engine</span><span className="text-white">=</span><span className="text-yellow-300">new</span><span className="text-blue-400">Engine</span>()</div>
                <div className="flex gap-2 mb-2"><span className="text-blue-300">engine</span>.<span className="text-yellow-400">deploy</span>({`{`}</div>
                <div className="pl-4 text-vare-gold">'scalable': true,</div>
                <div className="pl-4 text-vare-gold">'performance': 100</div>
                <div className="text-white">{`})`}</div>
                <div className="mt-4 h-1 w-2/3 bg-white/10 rounded animate-pulse" />
              </div>
            </div>
          </div>
        );
      case 7:
        return (
          <div className="w-72 h-64 relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl p-6 flex flex-col gap-6" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-5deg) rotateY(12deg)' }}>
               <div className="flex items-center justify-center p-8 bg-gradient-to-br from-fuchsia-500/20 to-pink-600/10 rounded-2xl border border-white/5">
                  <div className="relative">
                     <div className="w-16 h-16 border-2 border-fuchsia-500 rotate-45 flex items-center justify-center">
                        <div className="w-8 h-8 bg-fuchsia-500 -rotate-45 rounded-sm" />
                     </div>
                     <div className="absolute -top-2 -right-2 w-4 h-4 bg-vare-gold rounded-full" />
                  </div>
               </div>
               <div className="flex gap-3 justify-center">
                  {['#3a1a70', '#5b2d9e', '#EC008C', '#FF48A5', '#f59e0b'].map((c, i) => (
                    <div key={i} className="group relative">
                       <div className="w-10 h-10 rounded-xl border border-white/20 shadow-lg transition-transform hover:-translate-y-2" style={{ backgroundColor: c }} />
                    </div>
                  ))}
               </div>
            </div>
          </div>
        );
      case 8:
        return (
          <div className="w-72 h-56 relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-lime-500/10 to-green-600/5 border border-white/20 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col items-center justify-center p-8" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(10deg) rotateY(-10deg)' }}>
               <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90">
                     <circle cx="64" cy="64" r="56" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                     <circle cx="64" cy="64" r="56" fill="transparent" stroke="url(#speed-gradient-mobile)" strokeWidth="8" strokeDasharray="351" strokeDashoffset="35" strokeLinecap="round" />
                     <defs>
                        <linearGradient id="speed-gradient-mobile" x1="0%" y1="0%" x2="100%" y2="0%">
                           <stop offset="0%" stopColor="#84cc16" />
                           <stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                     </defs>
                  </svg>
                  <div className="absolute flex flex-col items-center">
                     <span className="text-4xl font-black text-white">100</span>
                     <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest">Score</span>
                  </div>
               </div>
               <div className="mt-6 flex gap-3">
                  <div className="px-3 py-1 bg-green-500/20 border border-green-500/40 rounded-full text-[9px] text-green-300 font-bold tracking-widest">0.4s LCP</div>
               </div>
            </div>
          </div>
        );
      case 9:
        return (
          <div className="w-72 h-64 relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-[#0a0a0a] border border-red-500/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center p-10" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-5deg) rotateY(15deg)' }}>
               <div className="relative">
                  <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center border border-red-500/30">
                     <Shield className="w-12 h-12 text-red-500" />
                  </div>
                  <div className="absolute inset-0 border border-red-500/40 rounded-full animate-[ping_3s_infinite]" />
               </div>
               <div className="mt-8 space-y-2 w-full">
                  <div className="h-1 bg-red-500/30 rounded-full w-full overflow-hidden">
                     <div className="h-full bg-red-500 w-2/3" />
                  </div>
                  <div className="flex justify-between">
                     <span className="text-[9px] text-red-500 font-bold uppercase">Threat Protection</span>
                     <span className="text-[9px] text-red-500 font-bold">ACTIVE</span>
                  </div>
               </div>
            </div>
          </div>
        );
      case 10:
        return (
          <div className="w-full max-w-[320px] aspect-[16/11] relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-white/5 border border-white/20 rounded-2xl overflow-hidden shadow-2xl p-5 flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(8deg) rotateY(-8deg)' }}>
               <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center text-white"><Target className="w-4 h-4" /></div>
                  <div className="h-3 bg-white/20 rounded w-32" />
               </div>
               <div className="grid grid-cols-2 gap-4 flex-1">
                  <div className="bg-white/5 rounded-xl border border-white/10 p-3 space-y-2">
                     <div className="text-xl font-bold text-white">4.2x</div>
                     <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">ROAS</div>
                  </div>
                  <div className="bg-white/5 rounded-xl border border-white/10 p-3 space-y-2">
                     <div className="text-xl font-bold text-white">12.5k</div>
                     <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Conversions</div>
                  </div>
               </div>
            </div>
          </div>
        );
      case 11:
        return (
          <div className="w-64 h-80 relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-white/5 border border-white/20 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-5deg) rotateY(15deg)' }}>
               <div className="p-3 flex items-center gap-2 border-b border-white/5">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-[1px]" />
                  <div className="h-2 bg-white/30 rounded w-16" />
               </div>
               <div className="flex-1 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 p-6 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center gap-3">
                     <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
                  </div>
               </div>
               <div className="p-4 bg-black/60 backdrop-blur-md">
                  <div className="flex gap-4 mb-3">
                     <Heart className="w-4 h-4 text-white/60" />
                     <MessageSquare className="w-4 h-4 text-white/60" />
                  </div>
                  <div className="h-2 bg-white/20 rounded w-3/4" />
               </div>
            </div>
          </div>
        );
      case 12:
        return (
          <div className="w-full max-w-[320px] aspect-[16/11] relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-[#05070c] border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(8deg) rotateY(-6deg)' }}>
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center">
                    <Target className="w-5 h-5 text-blue-300" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm uppercase tracking-[0.2em]">GHL</p>
                    <p className="text-white font-black text-xl">Lead Automation</p>
                  </div>
                </div>
                <div className="text-[10px] text-white/40 uppercase tracking-widest">CRM</div>
              </div>

              <div className="p-6 flex-1 grid grid-cols-2 gap-4">
                <div className="rounded-3xl bg-white/5 border border-white/10 p-4 space-y-4">
                  <div className="h-3 bg-gradient-to-r from-blue-400 to-cyan-400 rounded w-3/4" />
                  <div className="h-3 bg-white/10 rounded w-full" />
                  <div className="h-3 bg-white/10 rounded w-5/6" />
                  <div className="flex items-center gap-2 pt-2">
                     <div className="w-2 h-2 rounded-full bg-cyan-400" />
                     <span className="text-white/50 text-xs">Pipeline Trigger</span>
                  </div>
                </div>
                <div className="rounded-3xl bg-[#07101a] border border-white/10 p-4 relative overflow-hidden">
                  <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-blue-500/10 to-transparent" />
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white/70 text-[10px] uppercase tracking-[0.3em]">Campaign</span>
                    <span className="text-cyan-300 text-xs font-bold">Active</span>
                  </div>
                  <div className="space-y-3">
                    {[70, 55, 40].map((w, idx) => (
                      <div key={idx} className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-400 to-cyan-400" style={{ width: `${w}%` }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white shadow-lg">
                    <Settings className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Automate follow-ups</p>
                    <div className="h-2 bg-white/10 rounded-full w-24 mt-2" />
                  </div>
                </div>
                <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-[0.3em] text-white/70">Sync</div>
              </div>
            </div>
          </div>
        );
      case 13:
        return (
          <div className="w-full max-w-[320px] aspect-[16/11] relative" style={{ perspective: '1200px' }}>
            <div className="absolute inset-0 bg-[#051107] border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(8deg) rotateY(-6deg)' }}>
              <div className="p-6 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-lime-500/15 border border-lime-500/20 flex items-center justify-center">
                    <Settings className="w-5 h-5 text-lime-300" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm uppercase tracking-[0.2em]">Automatication</p>
                    <p className="text-white font-black text-xl">Smart Workflows</p>
                  </div>
                </div>
                <span className="text-lime-300 text-[10px] uppercase tracking-[0.3em]">Live</span>
              </div>

              <div className="p-6 flex-1 grid gap-4">
                <div className="rounded-3xl bg-white/5 border border-white/10 p-4 space-y-4">
                  <div className="h-3 bg-gradient-to-r from-lime-400 to-emerald-400 rounded w-2/3" />
                  <div className="h-2 bg-white/10 rounded w-full" />
                  <div className="h-2 bg-white/10 rounded w-5/6" />
                  <div className="flex items-center gap-2 text-[10px] text-white/50 uppercase tracking-[0.3em]">
                    <span className="w-2 h-2 rounded-full bg-lime-300" />
                    <span>Trigger Chain</span>
                  </div>
                </div>
                <div className="rounded-3xl bg-[#0b1408] border border-white/10 p-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-white/70 text-[10px] uppercase tracking-[0.3em]">Automations</span>
                    <span className="text-emerald-300 text-[10px] font-bold">4 Active</span>
                  </div>
                  <div className="space-y-3">
                    {['Lead capture', 'Follow-up', 'Billing', 'Support'].map((label, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-3 text-[10px] text-white/70">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-300" />
                          <span>{label}</span>
                        </div>
                        <span className="text-white/40">OK</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-white/10 flex items-center justify-between">
                <div className="text-white/60 text-sm">Integrated with 12 apps</div>
                <div className="px-4 py-2 rounded-full bg-lime-500/10 border border-lime-500/20 text-[10px] uppercase tracking-[0.3em] text-lime-200">Auto Sync</div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      const svcHeader = sectionRef.current?.querySelector('.svc-header');
      if (svcHeader) {
        gsap.fromTo(
          svcHeader,
          { y: 60, opacity: 0 },
          { 
            y: 0, opacity: 1, duration: 1, ease: 'power4.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
          }
        );
      }

      // Bars entrance animation
      const bars = sectionRef.current?.querySelectorAll('.service-bar');
      if (bars && bars.length) {
        gsap.fromTo(
          bars,
          { x: -60, opacity: 0 },
          {
            x: 0, opacity: 1,
            duration: 0.8, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          }
        );
      }

      // Preview entrance
      if (previewRef.current) {
        gsap.fromTo(
          previewRef.current,
          { x: 60, opacity: 0 },
          {
            x: 0, opacity: 1,
            duration: 1, delay: 0.2, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          }
        );
      }
    }, sectionRef.current!);
    return () => ctx.revert();
  }, []);

  const handleBarHover = (index: number) => {
    setActiveIndex(index);
    
    // Animate the preview image
    if (previewRef.current) {
      gsap.to(previewRef.current, {
        opacity: 0.7,
        duration: 0.3,
        ease: 'power2.out',
      });
      gsap.to(previewRef.current, {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out',
        delay: 0.1,
      });
    }

    // Highlight animation
    barsRef.current.forEach((bar, i) => {
      if (bar) {
        gsap.to(bar, {
          opacity: i === index ? 1 : 0.4,
          scale: i === index ? 1.02 : 1,
          duration: 0.4,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    });
  };

  const handleBarClick = (index: number) => {
    if (window.innerWidth < 1024) { // Mobile/Tablet check
      if (activeIndex === index) {
        setActiveIndex(-1); // Toggle off if already active
      } else {
        setActiveIndex(index);
      }
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section id="services" ref={sectionRef} className="py-32 bg-[#5B2C68]  relative">
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient-dark opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[#090510]/30 backdrop-blur-md pointer-events-none" />
      
      {/* Animated Orbs - reduced size for performance */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-vare-purple/15 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/12 rounded-full blur-[100px] animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="svc-header text-center mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#FF48A5] text-xs font-bold uppercase tracking-widest mb-8">
            Core Infrastructure
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-tight">
            Innovative <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#FF48A5]">Solutions</span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg md:text-xl font-medium">
            Propelling brands into the future through elite technical architecture and visionary design.
          </p>
        </div>

        {/* Services Grid - Left Bars & Right Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Service Bars */}
          <div className="space-y-4 flex flex-col w-full">
            {services.map((service, i) => (
              <div
                key={i}
                ref={(el) => {
                  barsRef.current[i] = el;
                }}
                className="service-bar group cursor-pointer"
                onMouseEnter={() => handleBarHover(i)}
                onClick={() => handleBarClick(i)}
              >
                <div className="block relative overflow-hidden">
                  {/* Bar Background */}
                  <div
                    className={`relative p-6 rounded-2xl border transition-all duration-500 ${
                      activeIndex === i
                        ? 'bg-gradient-to-r from-white/10 to-white/5 border-white/30 shadow-[0_0_40px_rgba(124,77,187,0.3)]'
                        : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                    }`}
                    style={{
                      background: activeIndex === i 
                        ? 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)'
                        : 'rgba(255,255,255,0.02)'
                    }}
                  >
                    {/* Active Indicator Line */}
                    <div
                      className={`absolute left-0 top-0 bottom-0 w-1 rounded-full transition-all duration-500 ${
                        activeIndex === i
                          ? `bg-gradient-to-b ${service.color}`
                          : 'bg-white/10'
                      }`}
                    />

                    {/* Content */}
                    <div className="flex items-center justify-between gap-4 pl-4">
                      {/* Icon & Text */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-4 mb-3">
                          <div
                            className={`w-10 h-10 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-all duration-500 ${
                              activeIndex === i ? 'scale-110 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' : ''
                            }`}
                          >
                            <service.icon className="w-5 h-5 text-white" />
                          </div>
                          <h3 className={`font-black tracking-tight transition-colors duration-500 truncate ${
                            activeIndex === i ? 'text-vare-gold text-lg' : 'text-white text-base group-hover:text-vare-purple-light'
                          }`}>
                            {service.title}
                          </h3>
                        </div>
                        <p className={`text-sm font-medium leading-relaxed transition-all duration-500 ${
                          activeIndex === i ? 'text-white/70 line-clamp-none' : 'text-white/50 group-hover:text-white/60 line-clamp-2'
                        }`}>
                          {service.desc}
                        </p>
                      </div>

                      {/* Desktop Arrow / Mobile Toggle */}
                      <div className="flex items-center">
                        {/* Desktop Arrow */}
                        <ArrowRight className={`hidden lg:block w-5 h-5 flex-shrink-0 transition-all duration-500 ${
                          activeIndex === i
                            ? 'text-vare-gold translate-x-1 opacity-100'
                            : 'text-white/30 -translate-x-2 opacity-0 group-hover:opacity-60 group-hover:translate-x-0'
                        }`} onClick={(e) => {
                          e.stopPropagation();
                          router.push(`/services/${service.slug || ''}`);
                        }} />
                        
                        {/* Mobile Toggle Arrow */}
                        <div className="lg:hidden w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-500">
                          <ChevronDown className={`w-5 h-5 text-white/40 transition-transform duration-500 ${activeIndex === i ? 'rotate-180 text-vare-gold' : ''}`} />
                        </div>
                      </div>
                    </div>

                    {/* Mobile Expanded Content */}
                    <div className={`lg:hidden overflow-hidden transition-all duration-700 ease-in-out ${
                      activeIndex === i ? 'max-h-[800px] opacity-100 mt-8' : 'max-h-0 opacity-0'
                    }`}>
                      <div className="pt-6 border-t border-white/10 flex flex-col items-center">
                        {/* Interactive Preview for Mobile */}
                        <div 
                          className="w-full flex justify-center py-10 relative group/preview"
                          onClick={(e) => {
                            e.stopPropagation();
                            router.push(`/services/${service.slug || ''}`);
                          }}
                        >
                           {renderServicePreview(i)}
                           
                           {/* Floating Navigation Hint for Mobile */}
                           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-vare-gold/20 border border-vare-gold/40 text-vare-gold text-[10px] font-black uppercase tracking-widest backdrop-blur-sm opacity-0 group-hover/preview:opacity-100 transition-opacity">
                              Tap to View Service
                           </div>
                        </div>

                        {/* Tags for Mobile */}
                        <div className="flex flex-wrap gap-2 mt-12 justify-center">
                          {service.tag.split(' • ').map((tag, j) => (
                            <span key={j} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/40 text-[10px] font-bold uppercase tracking-wider">
                              {tag}
                            </span>
                          ))}
                        </div>
                        
                        <button 
                          className="mt-8 w-full py-4 rounded-xl bg-white/5 border border-white/10 text-white/60 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            router.push(`/services/${service.slug || ''}`);
                          }}
                        >
                          Learn More
                        </button>
                      </div>
                    </div>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Preview Image */}
          <div ref={previewRef} className="hidden lg:block sticky top-32 z-[50]" style={{ height: 'fit-content' }}>
            <div className="relative rounded-3xl overflow-hidden border border-white/10 h-[700px] bg-gradient-to-br from-white/5 to-white/[0.02]">
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-vare-purple/20 via-transparent to-blue-500/10" />

              {/* Service Preview */}
              <div className="relative w-full h-full flex flex-col items-center justify-center p-8" style={{ perspective: '1200px' }}>
                {renderServicePreview(activeIndex)}

                {activeIndex !== -1 && (
                  <>
                    {/* Service Info */}
                    <div className="mt-12">
                      <h3 className="text-3xl font-black text-white text-center mb-4 tracking-tight">
                        {services[activeIndex].title}
                      </h3>
                      <p className="text-white/60 text-center text-lg leading-relaxed mb-8 max-w-sm">
                        {services[activeIndex].desc}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-3 justify-center">
                        {services[activeIndex].tag.split(' • ').map((tag, i) => (
                          <span
                            key={i}
                            className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/70 text-xs font-bold uppercase tracking-wider hover:bg-white/15 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-gradient-to-r from-white/10 to-white/5 border border-white/20 backdrop-blur">
                      <span className={`text-xs font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r ${services[activeIndex].color}`}>
                        {services[activeIndex].category}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-20">
          <Link
            href="/services"
            className="group relative px-12 py-5 gradient-purple text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:shadow-[0_30px_60px_rgba(124,77,187,0.4)] transition-all transform hover:-translate-y-2 overflow-hidden inline-flex items-center gap-4"
          >
            <span className="relative z-10">Explore Full Suite</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </Link>
        </div>
      </div>
    </section>
  );
}