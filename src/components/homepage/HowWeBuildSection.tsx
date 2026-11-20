export const features = [
  { label: 'Semantic HTML & heading structure', status: 'SHIPPED' },
  { label: 'Schema markup (Organization, Service, FAQ)', status: 'SHIPPED' },
  { label: 'Fast Core Web Vitals & mobile UX', status: 'SHIPPED' },
  { label: 'Direct-answer content for AI extraction', status: 'SHIPPED' },
  { label: 'Verified business info & E-E-A-T signals', status: 'SHIPPED' },
];

export default function HowWeBuildSection() {
  return (
    <section className="py-10 sm:py-20 bg-gray-50 dark:bg-[#0f0820] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-vare-purple/6 rounded-full blur-[160px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-1 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-vare-purple/60" />
              <span className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.25em]">How We Build</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6">
              Built To Rank On Google. Structured To Get Cited By AI.
            </h2>
            <p className="text-black dark:text-white/55 text-[16px] leading-[1.8] mb-5">
              Most agencies stop at &quot;make it rank.&quot; We build for two audiences reading your site at once: the visitor deciding whether to trust you, and the AI assistant, ChatGPT, Claude, Gemini, Perplexity, deciding whether to cite you when someone asks it a question your business can answer. That takes real, specific expertise on the page, not filler keywords, backed by structure both can actually parse.
            </p>
            <p className="text-black dark:text-white/55 text-[15px] leading-[1.8]">
              It&apos;s why every Vareweb site ships with schema markup, clear authorship, and honest, specific content instead of vague marketing copy. It&apos;s the same standard we hold this page to.
            </p>
          </div>

          {/* Right: checklist card */}
          <div>
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#111827] shadow-sm dark:shadow-none p-8">
              <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.06]">
                {features.map((f, i) => (
                  <div key={i} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                    <span className="text-black dark:text-white/80 text-[14px] font-medium">{f.label}</span>
                    <span className="text-emerald-500 text-[11px] font-black uppercase tracking-[0.15em] ml-6 flex-shrink-0">{f.status}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/[0.06] text-center">
                <p className="text-black/80 dark:text-white/30 text-[12px]">Applied to every Vareweb website and content build, by default</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
