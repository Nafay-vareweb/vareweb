'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Star, Quote } from 'lucide-react';
gsap.registerPlugin(ScrollTrigger);

const faqs = [
  { q: 'How long does a typical project take?', a: 'Most projects are completed within 2-4 weeks depending on complexity. We follow an agile process to deliver fast without sacrificing quality.' },
  { q: 'What technologies do you use?', a: 'We use Next.js, React, Tailwind CSS, Node.js, and modern cloud infrastructure. We pick the best stack for each project.' },
  { q: 'Do you offer ongoing support?', a: 'Yes! We offer maintenance packages including updates, security monitoring, performance optimization, and 24/7 support.' },
  { q: 'What is your pricing model?', a: 'We offer flexible pricing — from fixed project quotes to monthly retainers. Every project starts with a free discovery call.' },
  { q: 'Can you help with SEO and marketing?', a: 'Absolutely. We offer full-spectrum digital marketing including SEO, PPC, social media, and content strategy.' },
  { q: 'Do you work with international clients?', a: 'Yes, we serve clients across 15+ countries with seamless remote collaboration and communication.' },
];

const testimonials = [
  { name: 'Lisa Jo Davis', role: 'Founder, Healing Light With Lisa Jo', quote: 'VareWeb transformed our online presence completely. The team delivered beyond our expectations with a stunning website that drives real results for our business. Their attention to detail is unmatched.', rating: 5 },
  { name: 'Rachel Kennard', role: 'Co-Founder Exotic Dent Works', quote: 'Working with VareWeb was an absolute pleasure. Their attention to detail and creative approach helped us stand out in a crowded market. Revenue increased by 200% within three months of launch.', rating: 5 },
  { name: 'Todd Garner', role: 'Co-Founder, Viara Journeys', quote: 'The results speak for themselves. Our conversions increased by 300% after the redesign. Best investment we have made for our digital presence. The team was professional and responsive throughout.', rating: 5 },
];

export default function FAQTestimonialsSection() {
  const ref = useRef<HTMLElement>(null);
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [activeTest, setActiveTest] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTest(p => (p + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.faq-reveal').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
    }, ref.current!);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-24 sm:py-32 bg-gray-50 dark:bg-[#0f0820] relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#633585]/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#EC008C] to-transparent mx-auto mb-6" />
          <h2 className="text-sm font-black text-gray-400 dark:text-white/40 uppercase tracking-[0.4em] mb-4">FAQ & Reviews</h2>
          <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white">
            Questions & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">Answers</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {/* FAQ Accordion */}
          <div className="space-y-4 faq-reveal">
            {faqs.map((faq, i) => (
              <div key={i} className={`rounded-[2rem] border transition-all duration-500 ${openIdx === i ? 'bg-white dark:bg-white/[0.04] border-[#EC008C]/20 shadow-[0_14px_50px_rgba(236,0,140,0.08)]' : 'bg-white dark:bg-white/[0.04] border-gray-200 dark:border-white/[0.08] hover:border-gray-300 dark:hover:border-white/10'}`}>
                <button onClick={() => setOpenIdx(openIdx === i ? null : i)} className="w-full flex items-center justify-between gap-4 p-5 text-left sm:p-6">
                  <span className={`text-sm font-semibold transition-colors ${openIdx === i ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-white/80'}`}>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#EC008C] transition-transform duration-300 flex-shrink-0 ${openIdx === i ? 'rotate-180' : ''}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openIdx === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <p className="px-5 pb-6 text-gray-500 dark:text-white/50 text-sm leading-relaxed sm:px-6">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Auto-changing Testimonials */}
          <div className="faq-reveal flex flex-col justify-center gap-6 lg:mt-0 mt-4">
            <div className="relative overflow-hidden rounded-[2rem] border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] p-6 sm:p-8 backdrop-blur-sm shadow-sm dark:shadow-none">
              <div className="absolute -top-6 -right-6 h-36 w-36 rounded-full bg-[#EC008C]/10 blur-3xl pointer-events-none" />
              <Quote className="w-8 h-8 text-[#EC008C]/20 mb-4" />

              <div className="space-y-6">
                {testimonials.map((t, i) => (
                  <div key={i} className={`${activeTest === i ? 'block opacity-100' : 'hidden opacity-0'} transition-all duration-500`}>
                    <p className="text-gray-600 dark:text-white/60 text-base sm:text-lg leading-relaxed italic">&quot;{t.quote}&quot;</p>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#EC008C] to-[#633585] text-white text-base font-black shadow-lg shadow-[#EC008C]/20">
                        {t.name[0]}
                      </div>
                      <div>
                        <p className="text-gray-900 dark:text-white text-sm font-bold">{t.name}</p>
                        <p className="text-gray-500 dark:text-white/50 text-xs">{t.role}</p>
                      </div>
                      <div className="flex gap-1 ml-auto">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dots */}
              <div className="flex justify-center gap-2 mt-6">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTest(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${i === activeTest ? 'w-7 bg-gradient-to-r from-[#EC008C] to-[#633585]' : 'w-2 bg-gray-300 dark:bg-white/10'}`}
                    aria-label={`Show testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Trust score */}
            <div className="flex flex-col gap-3 rounded-[1.75rem] border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] p-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left shadow-sm dark:shadow-none">
              <div className="flex justify-center gap-1.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="text-gray-500 dark:text-white/50 text-sm">Rated <span className="text-gray-900 dark:text-white font-bold">5.0</span> on Google & Trustpilot</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
