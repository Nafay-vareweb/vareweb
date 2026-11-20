import Link from 'next/link';

export const automationSteps = [
  { label: 'New lead captured → Instant SMS reply', status: 'SENT', color: 'text-emerald-400' },
  { label: 'Day 1 email: welcome + booking link', status: 'SENT', color: 'text-emerald-400' },
  { label: 'No response → AI follow up call task', status: 'QUEUED', color: 'text-amber-400' },
  { label: 'Appointment booked → pipeline moved', status: 'FIRED', color: 'text-vare-purple-light' },
  { label: 'Job complete → review request fired', status: 'ACTIVE', color: 'text-emerald-400' },
];

export const ghlBullets = [
  'Pipelines, calendars, and sub account setup done for you',
  'Email and SMS nurture sequences that revive cold leads',
  'Missed call text back and AI booking bots',
  'Automated review requests that grow your Google rating',
  'Full reporting so you see every dollar in the pipeline',
];

export const services = [
  {
    icon: '🖥️',
    title: 'Custom Web Design',
    slug: 'custom-web-design',
    desc: 'Conversion focused websites built around your brand, your customers, and your sales process. Fast, mobile first, and structured to rank on Google and get cited by AI search.',
    tags: ['DESIGN', 'DEVELOPMENT', 'NEXT.JS'],
  },
  {
    icon: '📈',
    title: 'SEO & Digital Marketing',
    slug: 'search-engine-optimization',
    desc: 'Technical SEO, local SEO, content strategy, and answer engine optimization that put you in front of buyers on Google, in Maps, and inside AI answers from ChatGPT, Gemini, and Perplexity.',
    tags: ['SEO', 'MARKETING', 'PPC', 'CONTENT'],
  },
  {
    icon: '🛒',
    title: 'eCommerce Solutions',
    slug: 'ecommerce-development',
    desc: 'Shopify and WooCommerce stores with clean product architecture, secure checkout, and abandoned cart automation that recovers lost revenue.',
    tags: ['SHOPIFY', 'WOOCOMMERCE'],
  },
  {
    icon: '🎨',
    title: 'Brand Identity & UX/UI',
    slug: 'brand-identity-design',
    desc: 'Logos, guidelines, and research backed interface design that make your brand recognizable and your product effortless to use.',
    tags: ['BRANDING', 'UI', 'UX'],
  },
  {
    icon: '🔄',
    title: 'Website Redesign',
    slug: 'website-redesign',
    desc: 'Modernize an outdated site without losing your rankings. We migrate content, preserve SEO equity, and rebuild for speed and conversion.',
    tags: ['MIGRATE', 'OPTIMIZE'],
  },
  {
    icon: '💬',
    title: 'Social Media & Content',
    slug: 'social-media-management',
    desc: 'Consistent, on brand content and campaign management that grows your audience and feeds warm leads into your automated pipeline.',
    tags: ['CONTENT', 'STRATEGY'],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-10 sm:py-20 bg-white dark:bg-[#0a0612] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-vare-purple/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-1 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-vare-purple/60" />
              <span className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.25em]">What We Do</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-black dark:text-white leading-[1.1] mb-4">
              Three Pillars.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">One Growth System.</span>
            </h2>
            <p className="text-black dark:text-white/50 text-[15px] leading-[1.75] max-w-lg">
              Vareweb&apos;s work sits on three pillars: web design, digital marketing, and GoHighLevel automation. Every service below feeds one goal, more qualified leads, converted faster, at a lower cost per sale.
            </p>
          </div>
          <Link
            href="/services"
            className="flex-shrink-0 px-6 py-3 rounded-xl border border-gray-200 dark:border-white/[0.1] bg-gray-50 dark:bg-white/[0.04] text-black dark:text-white text-[13px] font-bold hover:border-vare-purple/40 dark:hover:border-vare-purple/40 transition-all duration-300 whitespace-nowrap"
          >
            Explore the Full Suite
          </Link>
        </div>

        {/* Featured GHL card */}
        <div className="rounded-2xl border shadow-lg border-vare-purple/20 dark:border-vare-purple/25 bg-gray-50 dark:bg-[#0d1020] p-4 mb-5">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_460px] gap-5 items-stretch">
            {/* Left: content */}
            <div className="flex flex-col">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-vare-purple/15 dark:bg-vare-purple/20 border border-vare-purple/25 flex items-center justify-center text-lg">⚡</div>
              </div>
              <h3 className="text-black dark:text-white font-black text-[22px] sm:text-[26px] mb-4 leading-snug">GoHighLevel CRM & Automation</h3>
              <p className="text-black dark:text-white/50 text-[16px] leading-[1.8] mb-6 max-w-xl">
                Our flagship service. GoHighLevel is the CRM we run every automation build on. We configure it to auto reply to new leads within minutes, nurture them by email and SMS, and get them onto your calendar without anyone on your team lifting a finger. Speed to lead wins deals, and automation is how you win every time.
              </p>
              <ul className="space-y-2.5 mb-7">
                {ghlBullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-black dark:text-white/65 text-[15px]">
                    <span className="text-vare-purple mt-0.5 flex-shrink-0">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                href="/services/gohighlevel-automation"
                className="inline-flex items-center px-6 py-3 rounded-xl bg-gradient-to-r from-vare-purple to-vare-pink text-white text-[13px] font-bold hover:opacity-90 transition-opacity mt-auto self-start"
              >
                Automate My Follow Up
              </Link>
            </div>

            {/* Right: automation workflow + pipeline stats */}
            <div className="rounded-xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#080d16] p-3 flex flex-col">
              {/* Live indicator */}
              <div className="flex items-center gap-2 mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/70 dark:text-white/30">Live Workflow</span>
              </div>

              {/* Automation steps */}
              <div className="divide-y divide-gray-100 dark:divide-white/[0.06]">
                {automationSteps.map((step, i) => (
                  <div key={i} className="flex items-center justify-between py-3 first:pt-0">
                    <span className="text-black dark:text-white/70 text-[12px] leading-snug pr-3">{step.label}</span>
                    <span className={`text-[10px] font-black uppercase tracking-[0.15em] flex-shrink-0 ${step.color}`}>{step.status}</span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100 dark:border-white/[0.06] mt-4 mb-4" />

              {/* Pipeline performance metrics */}
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/70 dark:text-white/30 mb-3">Pipeline Performance</p>
              <div className="grid grid-cols-3 gap-2 mb-5">
                {[
                  { value: '&lt;3m', label: 'Response', color: 'text-emerald-500' },
                  { value: '84%', label: 'Lead Rate', color: 'text-vare-purple-light' },
                  { value: '2×', label: 'Close Rate', color: 'text-amber-400' },
                ].map((stat, i) => (
                  <div key={i} className="text-center p-3 rounded-lg bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/[0.05]">
                    <p className={`text-[20px] font-black leading-none ${stat.color}`} dangerouslySetInnerHTML={{ __html: stat.value }} />
                    <p className="text-[9px] text-black/70 dark:text-white/30 uppercase tracking-wide mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Funnel bars */}
              <div className="space-y-2.5 mt-auto">
                {[
                  { label: 'Leads Captured', pct: 100, cls: 'from-vare-purple to-vare-purple-light' },
                  { label: 'Auto-Responded', pct: 97, cls: 'from-emerald-500 to-teal-400' },
                  { label: 'Appointments Booked', pct: 68, cls: 'from-amber-500 to-yellow-400' },
                  { label: 'Deals Closed', pct: 42, cls: 'from-vare-pink to-rose-400' },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-1">
                      <span className="text-[10px] text-black/80 dark:text-white/35">{item.label}</span>
                      <span className="text-[10px] font-bold text-black dark:text-white/50">{item.pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-gray-100 dark:bg-white/[0.06] overflow-hidden">
                      <div className={`h-full rounded-full bg-gradient-to-r ${item.cls}`} style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 6 service cards - 3x2 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <Link key={i} href={`/services/${svc.slug}`} className="group shadow-xl rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.03] p-6 hover:border-vare-purple/30 dark:hover:border-vare-purple/30 hover:bg-white dark:hover:bg-white/[0.05] transition-all duration-300 flex flex-col">
              <div className="text-2xl mb-4">{svc.icon}</div>
              <h3 className="text-black dark:text-white font-bold text-[16px] mb-3 group-hover:text-vare-purple dark:group-hover:text-vare-purple-light transition-colors">{svc.title}</h3>
              <p className="text-black dark:text-white/45 text-[15px] leading-[1.72] mb-4 flex-1">{svc.desc}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {svc.tags.map((tag, j) => (
                  <span key={j} className="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-white/[0.05] border border-gray-200 dark:border-white/[0.06] text-black/80 dark:text-white/35 text-[10px] font-bold uppercase tracking-wide">{tag}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
