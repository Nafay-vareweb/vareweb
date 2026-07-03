'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'How long does a typical project take?', a: 'Most projects are completed within 2–4 weeks depending on complexity. We follow an agile process to deliver fast without sacrificing quality.' },
  { q: 'What technologies do you use?', a: 'We use Next.js, React, Tailwind CSS, Node.js, and modern cloud infrastructure. We pick the best stack for each project.' },
  { q: 'Do you offer ongoing support?', a: 'Yes! We offer maintenance packages including updates, security monitoring, performance optimization, and 24/7 support.' },
  { q: 'What is your pricing model?', a: 'We offer flexible pricing — from fixed project quotes to monthly retainers. Every project starts with a free discovery call.' },
  { q: 'Can you help with SEO and marketing?', a: 'Absolutely. We offer full-spectrum digital marketing including SEO, PPC, social media, and content strategy.' },
  { q: 'Do you work with international clients?', a: 'Yes, we serve clients across 15+ countries with seamless remote collaboration and communication.' },
];

export default function FAQTestimonialsSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 sm:py-32 bg-gray-50 dark:bg-[#0f0820] relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-vare-purple/6 rounded-full blur-[150px] pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-8 bg-vare-purple/60" />
            <span className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.25em]">FAQ</span>
            <div className="h-px w-8 bg-vare-purple/60" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-black dark:text-white leading-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className={`rounded-2xl border transition-all duration-300 ${openIdx === i ? 'bg-white dark:bg-white/[0.04] border-vare-purple/20 shadow-sm' : 'bg-white dark:bg-white/[0.04] border-gray-200 dark:border-white/[0.08] hover:border-gray-300 dark:hover:border-white/10'}`}>
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className={`text-[16px] font-semibold transition-colors ${openIdx === i ? 'text-black dark:text-white' : 'text-gray-700 dark:text-white/75'}`}>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-vare-purple flex-shrink-0 transition-transform duration-300 ${openIdx === i ? 'rotate-180' : ''}`} />
              </button>
              <div className={`overflow-hidden transition-all duration-400 ${openIdx === i ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="px-6 pb-5 text-gray-600 dark:text-white/55 text-[16px] leading-[1.75]">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
