'use client';

import React from 'react';
import { ServiceData } from '../../app/services/[slug]/data';
import { BookOpen } from 'lucide-react';

export default function UXLayout({ service }: { service: ServiceData }) {
  return (
    <section className="py-20 bg-white dark:bg-[#0a0612]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mb-8">
          <div>
            <div className="text-xs text-vare-purple-light uppercase tracking-widest font-black mb-3">UX / UI Showcase</div>
            <h3 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">Prototype & Usability</h3>
            <p className="text-gray-500 dark:text-white/50 mb-6">Interactive prototypes, user testing outputs, and design system deliverables that reduce development risk and improve outcomes.</p>
            <div className="bg-white dark:bg-[#0a0612] shadow-sm border border-gray-100 dark:border-white/[0.06] p-4 rounded-2xl">
              <div className="text-sm font-black text-gray-900 dark:text-white">Usability Highlights</div>
              <ul className="mt-3 text-gray-500 dark:text-white/50 list-disc list-inside">
                {service.highlights.slice(0, 4).map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="w-full h-[320px] bg-gray-50 dark:bg-[#0f0820] rounded-2xl border border-gray-200 dark:border-white/[0.08] flex items-center justify-center text-gray-400 dark:text-white/40">
              Prototype preview placeholder
            </div>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-[#0f0820] p-6 rounded-3xl border border-gray-200 dark:border-white/[0.08]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-gray-50 dark:bg-[#0f0820] flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-vare-purple-light" />
            </div>
            <div>
              <div className="text-sm font-black text-gray-900 dark:text-white">Design System Delivery</div>
              <div className="text-gray-500 dark:text-white/50 text-sm">We deliver component libraries, tokens, and documentation for fast developer handoff.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
