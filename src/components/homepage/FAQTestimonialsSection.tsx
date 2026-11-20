'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const faqs = [
  { q: 'What does Vareweb actually do?', a: "We're a full-service digital agency built around three pillars: web design and development, digital marketing, and GoHighLevel automation. We design websites that convert, drive qualified traffic to them through SEO and paid marketing, then install automation so every lead gets an instant follow-up, a nurture sequence, and a booked appointment without manual work." },
  { q: 'How long does a typical project take?', a: 'Most websites launch within 2 to 4 weeks. A five to seven page business site typically takes 2 to 3 weeks, eCommerce builds run 3 to 5 weeks, and a full GoHighLevel system with pipelines, workflows, and nurture campaigns is usually live within 7 to 14 days. You get a clear timeline in writing before we start.' },
  { q: 'What is GoHighLevel and why should my business use it?', a: 'GoHighLevel is an all-in-one CRM and marketing automation platform. It replaces separate tools for email, SMS, booking, pipelines, funnels, and reviews with one system. We use it to make sure every lead gets a reply within minutes, gets nurtured automatically, and lands on your calendar. Businesses that respond within the first five minutes convert dramatically more leads, and automation is the only way to do that consistently.' },
  { q: 'What technologies do you use?', a: 'We use Next.js, React, Tailwind CSS, Node.js, and modern cloud infrastructure. We pick the best stack for each project.' },
  { q: 'How much do your web design and marketing services cost?', a: 'Standard business websites start around $1,500, with eCommerce and custom builds quoted per scope after a discovery call. GoHighLevel automation setup starts around $997, with optional monthly management. SEO and digital marketing run as monthly retainers scoped to your goals and market. Every engagement gets a clear written proposal after a free strategy call, so there are no surprises later.' },
  { q: 'Can you show real client results, not just promises?', a: 'Yes. Thompson Restaurants saw online orders increase 300% after a VareWeb redesign. Exotic Dent Works reported a 200% revenue lift within three months of launch. Healing Light With Lisa Jo doubled conversion rates in its first month live. Named testimonials and video reviews from these owners are on this page.' },
  { q: 'Will my website rank on Google and show up in AI search results?', a: 'Every site we build ships with technical SEO handled: semantic structure, schema markup, fast Core Web Vitals, and content organized so both Google and AI assistants like ChatGPT, Claude, Gemini, and Perplexity can read, understand, and cite it. Where you land depends on competition and ongoing content, which our marketing plans cover.' },
  { q: 'Do you work with businesses outside Dallas or outside the US?', a: "Yes. We're headquartered at 5400 Preston Oaks Rd in Dallas, Texas, and serve clients across the United States and in 15+ countries. Onboarding, design reviews, and project management run smoothly over Zoom, email, and shared project boards, so location is never a barrier." },
  { q: 'What industries do you work with?', a: "We've built websites, marketing systems, and GoHighLevel automation for med spas, dental and healthcare practices, restaurants and hospitality brands, real estate and travel businesses, home service companies, professional services firms, nonprofits, and eCommerce retailers." },
  { q: 'Do you offer ongoing support after launch?', a: 'Yes. Our care plans cover updates, security monitoring, performance optimization, content changes, and CRM management. Most clients stay with us on a monthly plan so their site and automation keep improving long after launch day, instead of going stale.' },
];

export default function FAQTestimonialsSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-16 sm:py-20 bg-gray-50 dark:bg-[#0f0820] relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-vare-purple/6 rounded-full blur-[150px] pointer-events-none" />
      <div className="max-w-6xl mx-auto px-1 sm:px-6 lg:px-8 relative">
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
            <div key={i} className={`rounded-2xl border transition-all duration-300 ${openIdx === i ? 'bg-white dark:bg-white/[0.04] border-vare-purple shadow-sm' : 'bg-white dark:bg-white/[0.04] border-black dark:border-white/[0.08] hover:border-black/60 dark:hover:border-white/10'}`}>
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className={`text-[16px] font-semibold transition-colors ${openIdx === i ? 'text-black dark:text-white' : 'text-black dark:text-white/75'}`}>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-vare-purple flex-shrink-0 transition-transform duration-300 ${openIdx === i ? 'rotate-180' : ''}`} />
              </button>
              <div className={`overflow-hidden transition-all duration-400 ${openIdx === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="px-6 pb-5 text-black dark:text-white/55 text-[16px] leading-[1.75]">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
