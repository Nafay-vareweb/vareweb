'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import gsap from 'gsap';
import { useTheme } from 'next-themes';
import {
  Menu, X, ChevronDown, ChevronRight, Home, User, Layers, Grid, Tag, FileText, Briefcase,
  Monitor, Smartphone, Search, Zap, ShoppingCart, Globe, PenTool,
  Sun, Moon, RefreshCw, Palette, Code, Share2, Cloud, Star, MessageSquare, Phone,
  type LucideIcon,
} from 'lucide-react';

const serviceCategories = [
  { label: 'Web Design', services: [
    { name: 'Custom Web Design', href: '/services/custom-web-design', icon: Monitor, desc: 'Bespoke, pixel-perfect websites', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80' },
    { name: 'Responsive Design', href: '/services/responsive-web-design', icon: Smartphone, desc: 'Flawless on every device', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80' },
    { name: 'Website Redesign', href: '/services/website-redesign', icon: RefreshCw, desc: 'Modernize your digital presence', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80' },
    { name: 'UX/UI Design', href: '/services/ux-ui-design', icon: Palette, desc: 'Research-driven interfaces', image: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&w=600&q=80' },
    { name: 'Brand Identity', href: '/services/brand-identity-design', icon: Star, desc: 'Logos & brand systems', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=600&q=80' },
  ]},
  { label: 'Web Development', services: [
    { name: 'eCommerce Development', href: '/services/ecommerce-development', icon: ShoppingCart, desc: 'Stores built for 2026', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80' },
    { name: 'Shopify Development', href: '/services/shopify-development', icon: ShoppingCart, desc: 'Clean Liquid theme builds', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80' },
    { name: 'WooCommerce Development', href: '/services/woocommerce-development', icon: Code, desc: 'WordPress eCommerce done right', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80' },
    { name: 'Mobile Apps', href: '/services/mobile-app-development', icon: Smartphone, desc: 'iOS & Android apps', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80' },
    { name: 'Hosting', href: '/services/hosting-solutions', icon: Cloud, desc: '99.99% uptime infra', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80' },
  ]},
  { label: 'Digital Marketing', services: [
    { name: 'SEO Optimization', href: '/services/search-engine-optimization', icon: Search, desc: 'Dominate search rankings', image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&w=600&q=80' },
    { name: 'Local SEO', href: '/services/local-seo', icon: Search, desc: 'Map-pack & GBP visibility', image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80' },
    { name: 'eCommerce SEO', href: '/services/ecommerce-seo', icon: Search, desc: 'Category & feed optimization', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80' },
    { name: 'Real Estate SEO', href: '/services/real-estate-seo', icon: Search, desc: 'Agents & brokerages ranked', image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80' },
    { name: 'Healthcare SEO', href: '/services/healthcare-seo', icon: Search, desc: 'Medical E-E-A-T & map pack', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80' },
    { name: 'Home Services SEO', href: '/services/home-services-seo', icon: Search, desc: 'HVAC, plumbing & roofing', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80' },
    { name: 'Social Media', href: '/services/social-media-management', icon: Share2, desc: 'Grow your audience', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80' },
  ]},
  { label: 'AI & Automation', services: [
    { name: 'GHL Automation', href: '/services/ghl-development', icon: Zap, desc: 'GoHighLevel workflows', image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80' },
    { name: 'AI Chat & Voice Bots', href: '/services/ai-chat-bot', icon: MessageSquare, desc: 'Conversational AI agents', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80' },
  ]},
];

const servicePages = serviceCategories.flatMap(c => c.services);

const portfolioPages = [
  { name: 'Solstice Dental', href: '/portfolio/solstice-dental', category: 'SEO', icon: Search, gradient: 'from-cyan-500 to-emerald-600', stat: '+312% organic traffic', image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=600&q=80' },
  { name: 'Pulse Fit', href: '/portfolio/pulse-fit', category: 'Mobile App', icon: Smartphone, gradient: 'from-blue-600 to-teal-500', stat: '4.8★ · 120K downloads', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80' },
  { name: 'Aurelio Home', href: '/portfolio/aurelio-home', category: 'Web Design', icon: Globe, gradient: 'from-amber-500 to-rose-700', stat: '+210% organic traffic', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80' },
  { name: 'GHL · Meridian Roofing', href: '/portfolio/ghl-automation-meridian-roofing', category: 'GHL Automation', icon: Zap, gradient: 'from-violet-700 to-pink-600', stat: '+312% booked appts', image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80' },
  { name: 'E-Commerce Platform', href: '/portfolio/e-commerce-platform', category: 'eCommerce', icon: ShoppingCart, gradient: 'from-purple-700 to-indigo-700', stat: '+150% conversion rate', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80' },
  { name: 'Brand Identity System', href: '/portfolio/brand-identity-system', category: 'Branding', icon: Star, gradient: 'from-sky-500 to-cyan-600', stat: '12 sub-brands unified', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=600&q=80' },
];

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services', mega: 'services' as const },
  { name: 'Portfolio', href: '/portfolio', mega: 'portfolio' as const },
  { name: 'Blog', href: '/blog' },
  { name: 'Careers', href: '/careers' },
];

function MegaServices({ hoveredIdx, setHoveredIdx, activePath }: { hoveredIdx: number; setHoveredIdx: (i: number) => void; activePath: string }) {
  const preview = servicePages[hoveredIdx] ?? servicePages[0];
  return (
    <div className="flex flex-col xl:flex-row min-h-[380px]">
      {/* Left: categorized service links */}
      <div className="flex-1 p-6">
        <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-6">
          {serviceCategories.map((cat) => (
            <div key={cat.label}>
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-vare-purple mb-3">{cat.label}</p>
              <div className="space-y-0.5">
                {cat.services.map((s) => {
                  const Icon = s.icon;
                  const globalIdx = servicePages.indexOf(s);
                  const isActive = activePath === s.href;
                  const isHighlighted = hoveredIdx === globalIdx || isActive;
                  return (
                    <Link
                      key={s.href}
                      href={s.href}
                      onMouseEnter={() => setHoveredIdx(globalIdx)}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-all duration-150 group ${
                        isHighlighted
                          ? 'bg-vare-purple/5 dark:bg-vare-purple/10'
                          : 'hover:bg-gray-50 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 transition-colors ${
                        isHighlighted
                          ? 'bg-vare-purple text-white'
                          : 'bg-gray-100 dark:bg-white/[0.06] text-black/80 dark:text-white/55 group-hover:bg-vare-purple/10 group-hover:text-vare-purple'
                      }`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className={`text-[13px] font-semibold leading-snug ${isHighlighted ? 'text-vare-purple dark:text-vare-purple-light' : 'text-black dark:text-white'}`}>{s.name}</p>
                        <p className="text-[11px] text-black dark:text-white/55 leading-snug">{s.desc}</p>
                      </div>
                      {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-vare-purple flex-shrink-0" />}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 pt-4 border-t border-gray-100 dark:border-white/[0.06] flex items-center justify-between">
          <Link href="/services" className="inline-flex items-center gap-1.5 text-xs font-bold text-vare-purple hover:text-vare-purple-light transition-colors uppercase tracking-wider">
            View All Services <ChevronRight className="w-3.5 h-3.5" />
          </Link>
          <span className="text-[10px] text-black/80 dark:text-white/45">{servicePages.length} services</span>
        </div>
      </div>
      {/* Right: live image preview, xl+ only so the lg-only range stays uncluttered */}
      <div className="hidden xl:flex w-[240px] flex-shrink-0 border-l border-gray-100 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.03] p-5 flex-col">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/80 dark:text-white/50 mb-3">Preview</p>
        <div className="flex-1 rounded-xl overflow-hidden relative bg-gray-200 dark:bg-white/[0.06] min-h-[220px]">
          <img
            key={preview.image}
            src={preview.image}
            alt={preview.name}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-white text-sm font-bold leading-tight">{preview.name}</p>
            <p className="text-white/90 text-sm mt-0.5">{preview.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MegaPortfolio({ hoveredIdx, setHoveredIdx, activePath }: { hoveredIdx: number; setHoveredIdx: (i: number) => void; activePath: string }) {
  const preview = portfolioPages[hoveredIdx];
  return (
    <div className="grid grid-cols-12 gap-0 min-h-[360px]">
      {/* Left: portfolio links */}
      <div className="col-span-7 p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/55 dark:text-white/40 mb-4">Featured Case Studies</p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1">
          {portfolioPages.map((p, i) => {
            const Icon = p.icon;
            const isActive = activePath === p.href;
            const isHighlighted = hoveredIdx === i || isActive;
            return (
              <Link
                key={p.href}
                href={p.href}
                onMouseEnter={() => setHoveredIdx(i)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 ${
                  isHighlighted
                    ? 'bg-vare-purple/5 dark:bg-vare-purple/10'
                    : 'hover:bg-gray-50 dark:hover:bg-white/[0.04]'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br ${p.gradient} transition-opacity duration-150 ${isHighlighted ? 'opacity-100 shadow-sm' : 'opacity-65'}`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className={`text-[13px] font-semibold leading-tight ${isHighlighted ? 'text-vare-purple dark:text-vare-purple-light' : 'text-black dark:text-white'}`}>{p.name}</p>
                  <p className="text-[10px] text-black/45 dark:text-white/35 leading-snug mt-0.5">{p.category}</p>
                </div>
                {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-vare-purple flex-shrink-0" />}
              </Link>
            );
          })}
        </div>
        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-white/[0.06] flex items-center justify-between">
          <Link href="/portfolio" className="inline-flex items-center gap-1.5 text-xs font-bold text-vare-purple hover:text-vare-purple-light transition-colors uppercase tracking-wider">
            View Full Portfolio <ChevronRight className="w-3.5 h-3.5" />
          </Link>
          <span className="text-[10px] text-black/35 dark:text-white/25">{portfolioPages.length} featured projects</span>
        </div>
      </div>
      {/* Right: preview image */}
      <div className="col-span-5 bg-gray-50 dark:bg-white/[0.03] border-l border-gray-100 dark:border-white/[0.06] p-5 flex flex-col">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/55 dark:text-white/40 mb-3">Project Preview</p>
        <div className="flex-1 rounded-xl overflow-hidden relative bg-gray-200 dark:bg-white/[0.06]">
          <img
            key={preview.image}
            src={preview.image}
            alt={preview.name}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-white text-sm font-bold leading-tight">{preview.name}</p>
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-[10px] font-semibold">
                {React.createElement(preview.icon, { className: 'w-2.5 h-2.5' })}
                {preview.category}
              </span>
              <span className="text-white/85 text-[10px] font-bold">{preview.stat}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [megaServiceIdx, setMegaServiceIdx] = useState(0);
  const [megaPortfolioIdx, setMegaPortfolioIdx] = useState(0);
  const [hiddenByFooter, setHiddenByFooter] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { setTheme, resolvedTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  const handleBookCall = () => {
    if (pathname === '/contact') {
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      sessionStorage.setItem('scrollTarget', 'book');
      router.push('/contact');
    }
  };

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setActiveDropdown(null);

      const footer = document.querySelector('footer');
      if (footer) {
        const shouldHide = footer.getBoundingClientRect().top < window.innerHeight;
        setHiddenByFooter(prev => {
          if (prev !== shouldHide && shouldHide) setIsOpen(false);
          return shouldHide;
        });
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(navRef.current, { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' });
    }
  }, []);

  useEffect(() => {
    if (!navRef.current) return;
    if (hiddenByFooter) {
      gsap.to(navRef.current, { y: '-100%', opacity: 0, duration: 0.35, ease: 'power2.in', overwrite: true });
    } else {
      gsap.to(navRef.current, { y: '0%', opacity: 1, duration: 0.4, ease: 'power2.out', overwrite: true });
    }
  }, [hiddenByFooter]);

  useEffect(() => {
    if (mobileMenuRef.current && isOpen) {
      gsap.fromTo(mobileMenuRef.current, { x: '100%', opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: 'power3.out' });
    }
  }, [isOpen]);

  const isDark = resolvedTheme === 'dark';
  const toggleTheme = () => setTheme(isDark ? 'light' : 'dark');

  const openDropdown = (name: string) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setActiveDropdown(name);
    if (name === 'Services') {
      const idx = servicePages.findIndex(s => s.href === pathname);
      setMegaServiceIdx(idx >= 0 ? idx : 0);
    }
    if (name === 'Portfolio') {
      const idx = portfolioPages.findIndex(p => p.href === pathname);
      setMegaPortfolioIdx(idx >= 0 ? idx : 0);
    }
  };

  const closeDropdown = () => {
    dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  const keepDropdown = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[9999] pointer-events-auto transition-[padding] duration-500 will-change-transform ${scrolled ? 'py-2' : 'py-4'}`}
      >
        <div className={`absolute inset-0 transition-all duration-500 pointer-events-none ${
          scrolled
            ? 'bg-white/90 dark:bg-[#0a0612]/90 backdrop-blur-xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_16px_rgba(0,0,0,0.4)] border-b border-gray-200/80 dark:border-white/[0.06]'
            : 'bg-transparent'
        }`} />
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-2 relative z-20 pointer-events-auto">
          <div className="flex items-center justify-between h-16">
            {/* Logo — slides out, wordmark slides in on hover */}
            <Link
              href="/"
              aria-label="VareWeb home"
              className="flex-shrink-0 group relative flex items-center overflow-hidden"
              style={{ width: 136, height: 50 }}
            >
              {/* Icon: exits left */}
              <div className="absolute inset-0 flex items-center transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:-translate-x-full">
                <Image
                  src="/hover-logo-dark.png"
                  alt="VareWeb" width={70} height={70}
                  className=" dark:hidden" priority
                />
                <Image
                  src="/hover-logo.png"
                  alt="VareWeb" width={70} height={70}
                  className="object-cover hidden dark:block" priority
                />
              </div>
              {/* Wordmark: enters from right */}
              <div className="absolute inset-0 flex items-center translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-0">
                <span className="text-[30px] font-black whitespace-nowrap select-none ">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">V</span>
                  <span className="text-black dark:text-white">areweb</span>
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.mega ? openDropdown(link.name) : undefined}
                  onMouseLeave={() => link.mega ? closeDropdown() : undefined}
                >
                  <Link
                    href={link.href}
                    className={`px-3 py-2 text-[16px] font-medium rounded-md flex items-center gap-1 transition-all duration-200 ${
                      scrolled
                        ? 'text-black dark:text-white/90 hover:text-vare-purple dark:hover:text-vare-purple-light hover:bg-gray-100 dark:hover:bg-white/[0.06]'
                        : 'text-black dark:text-white/90 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
                    } ${(activeDropdown === link.name || isActive) ? (scrolled ? 'text-vare-purple bg-gray-100 dark:bg-white/[0.06]' : 'text-vare-purple dark:text-white bg-black/5 dark:bg-white/10') : ''}`}
                  >
                    <span>{link.name}</span>
                    {link.mega && <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${activeDropdown === link.name ? 'rotate-180' : ''}`} />}
                  </Link>
                </div>
                );
              })}
            </div>

            {/* Right: toggle + CTA + mobile */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleBookCall}
                className="hidden lg:inline-flex items-center gap-2 px-4 py-2 text-[11px] font-bold uppercase tracking-widest rounded-lg border border-black/20 dark:border-white/15 text-black/80 dark:text-white/80 hover:border-vare-purple/50 hover:text-vare-purple dark:hover:text-vare-purple-light transition-all duration-300"
              >
                <span className="relative flex h-2 w-2 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <Phone className="w-3 h-3" />
                Book a Call
              </button>
              <Link
                href="/contact"
                className="hidden lg:inline-flex px-5 py-2 text-[11px] font-bold uppercase tracking-widest text-white rounded-lg hover:shadow-[0_0_24px_rgba(236,0,140,0.35)] transform hover:-translate-y-0.5 transition-all duration-300 items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #EC008C, #633585)' }}
              >
                Get a Quote
              </Link>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`lg:hidden p-2 rounded-md transition-colors duration-200 ${
                  scrolled ? 'text-black dark:text-white hover:bg-gray-100 dark:hover:bg-white/[0.06]' : 'text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
                {mounted && (
                <button
                  onClick={toggleTheme}
                  className={`p-2 rounded-md transition-all duration-200 ${
                    scrolled
                      ? 'text-black/60 dark:text-white/60 hover:bg-gray-100 dark:hover:bg-white/[0.06]'
                      : 'text-black/60 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                  aria-label="Toggle theme"
                >
                  {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
                </button>
              )}  
            </div>
          </div>
        </div>

        {/* Mega Dropdown Panels */}
        {activeDropdown && (activeDropdown === 'Services' || activeDropdown === 'Portfolio') && (
          <div
            className="absolute left-0 right-0 top-full"
            onMouseEnter={keepDropdown}
            onMouseLeave={closeDropdown}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
              <div className="bg-white dark:bg-[#12081f] rounded-2xl shadow-2xl shadow-black/10 dark:shadow-black/40 border border-gray-200 dark:border-white/[0.08] overflow-hidden animate-[scaleIn_0.15s_ease-out] origin-top">
                {activeDropdown === 'Services' && (
                  <MegaServices hoveredIdx={megaServiceIdx} setHoveredIdx={setMegaServiceIdx} activePath={pathname} />
                )}
                {activeDropdown === 'Portfolio' && (
                  <MegaPortfolio hoveredIdx={megaPortfolioIdx} setHoveredIdx={setMegaPortfolioIdx} activePath={pathname} />
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div ref={mobileMenuRef} className="fixed inset-0 z-[99] bg-white/98 dark:bg-[#0a0612]/98 backdrop-blur-xl lg:hidden overflow-y-auto">
          <div className="pt-28 px-5 pb-8">
            <div className="space-y-0.5">
              {navLinks.map((link, index) => (
                <div key={link.name}>
                  {link.mega ? (
                    <button
                      onClick={() => setMobileAccordion(mobileAccordion === link.name ? null : link.name)}
                      className={`flex items-center justify-between w-full px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                        mobileAccordion === link.name
                          ? 'text-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10'
                          : 'text-black dark:text-white/80 hover:bg-gray-50 dark:hover:bg-white/[0.06]'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${mobileAccordion === link.name ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 text-base font-medium text-black dark:text-white/80 hover:bg-gray-50 dark:hover:bg-white/[0.06] rounded-lg transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  )}
                  {link.mega === 'services' && mobileAccordion === 'Services' && (
                    <div className="ml-2 mt-1 space-y-3 border-l-2 border-vare-purple/20 pl-3">
                      {serviceCategories.map((cat) => (
                        <div key={cat.label}>
                          <p className="px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-vare-purple">{cat.label}</p>
                          {cat.services.map((s) => (
                            <Link key={s.href} href={s.href} onClick={() => setIsOpen(false)}
                              className="flex items-center gap-2.5 px-3 py-2 text-sm text-black dark:text-white/60 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/[0.06] rounded-lg transition-colors">
                              <s.icon className="w-4 h-4 text-black/70 dark:text-white/30 flex-shrink-0" />
                              <span>{s.name}</span>
                            </Link>
                          ))}
                        </div>
                      ))}
                      <Link href="/services" onClick={() => setIsOpen(false)}
                        className="block px-3 py-2 text-sm font-semibold text-vare-purple">
                        View All Services →
                      </Link>
                    </div>
                  )}
                  {link.mega === 'portfolio' && mobileAccordion === 'Portfolio' && (
                    <div className="ml-2 mt-1 space-y-0.5 border-l-2 border-vare-purple/20 pl-3">
                      {portfolioPages.map((p) => (
                        <Link key={p.href} href={p.href} onClick={() => setIsOpen(false)}
                          className="flex items-center justify-between px-3 py-2 text-sm text-black dark:text-white/60 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/[0.06] rounded-lg transition-colors">
                          <span>{p.name}</span>
                          <span className="text-[10px] text-black/70 dark:text-white/30">{p.category}</span>
                        </Link>
                      ))}
                      <Link href="/portfolio" onClick={() => setIsOpen(false)}
                        className="block px-3 py-2 text-sm font-semibold text-vare-purple">
                        View Full Portfolio →
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/contact" onClick={() => setIsOpen(false)}
                className="block w-full text-center px-6 py-3 text-sm text-white gradient-purple rounded-xl font-semibold">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
