export const steps = [
  {
    num: 'STEP 01',
    title: 'Discover',
    desc: 'A free strategy call to understand your business, your customers, and your goals. You leave with a clear written proposal, whether you hire us or not.',
  },
  {
    num: 'STEP 02',
    title: 'Design & Build',
    desc: 'We design, write, and develop your site or system with review checkpoints along the way. Most projects launch in 2 to 4 weeks.',
  },
  {
    num: 'STEP 03',
    title: 'Automate',
    desc: 'We wire GoHighLevel into your operation: pipelines, nurture sequences, booking, and reviews, so every lead gets instant, consistent follow up.',
  },
  {
    num: 'STEP 04',
    title: 'Grow',
    desc: 'Ongoing SEO, content, and campaign optimization backed by transparent reporting. We measure what matters: leads, bookings, and revenue.',
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-18 sm:py-20 bg-gray-50 dark:bg-[#0f0820] relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-vare-purple/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-1 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-8 bg-vare-purple/60 dark:bg-[#C8278B]" />
            <span className="text-vare-purple dark:text-[#C8278B] text-[12px] font-bold uppercase tracking-[0.25em]">How We Work</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-black text-black dark:text-white leading-[1.1] max-w-3xl mx-auto mb-5">
            A Proven Process, From First Call to Live Growth
          </h2>
          <p className="text-black dark:text-white/50 text-[16px] max-w-xl mx-auto leading-[1.75]">
            No mystery, no black box. You always know exactly where your project stands and what happens next.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => (
            <div key={i} className="rounded-2xl border border-gray-200 shadow-xl dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6">
              <p className="text-vare-purple text-[10px] font-black uppercase tracking-[0.2em] mb-4">{step.num}</p>
              <h3 className="text-black dark:text-white font-bold text-[18px] leading-snug mb-3">{step.title}</h3>
              <p className="text-black dark:text-white/45 text-[15px] leading-[1.72]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
