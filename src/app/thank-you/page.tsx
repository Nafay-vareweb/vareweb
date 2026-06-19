'use client';

import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Home } from 'lucide-react';
import Navigation from '@/components/Navigation';
import ParticleBackground from '@/components/ParticleBackground';

export default function ThankYouPage() {
  return (
    <>
      <Navigation />
      <div className="relative min-h-screen bg-white dark:bg-[#0a0612] flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-vare-purple/20 blur-[120px] rounded-full mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full mix-blend-screen" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-vare-gold/5 blur-[150px] rounded-full mix-blend-screen" />
        </div>
        
        <ParticleBackground count={60} interactive={false} zIndex={1} />

        {/* Content */}
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20">
          <div className="animate-in zoom-in duration-700 ease-out flex justify-center mb-10">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/30 to-green-500/30 blur-2xl rounded-full animate-pulse" />
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 flex items-center justify-center shadow-[0_0_50px_rgba(16,185,129,0.5)] relative z-10">
                <CheckCircle2 className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 animate-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
            Thank <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple-light to-blue-400">You!</span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-white/60 mb-12 animate-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both leading-relaxed">
            Your submission has been received. Our team is reviewing your details and will get back to you shortly. We're excited to learn more about your vision!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 animate-in slide-in-from-bottom-8 duration-700 delay-500 fill-mode-both">
            <Link 
              href="/"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gray-100 dark:bg-white/[0.08] border border-gray-200 dark:border-white/[0.08] text-gray-900 dark:text-white font-bold hover:bg-gray-200 dark:hover:bg-white/10 hover:border-gray-300 dark:hover:border-white/10 transition-all duration-300 flex items-center justify-center gap-3 group"
            >
              <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Back to Home
            </Link>
            
            <Link 
              href="/portfolio"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-vare-purple-light to-blue-500 text-white font-bold hover:shadow-[0_0_30px_rgba(124,77,187,0.5)] transition-all duration-300 flex items-center justify-center gap-3 group"
            >
              View Our Work
              <ArrowLeft className="w-5 h-5 rotate-180 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
