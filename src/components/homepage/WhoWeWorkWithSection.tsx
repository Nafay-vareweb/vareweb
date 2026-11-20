export const industries = [
  { icon: '🏆', title: 'Med Spas & Wellness', desc: 'Booking focused sites, review automation, and local SEO for aesthetics and wellness brands.' },
  { icon: '🦷', title: 'Dental & Healthcare', desc: 'HIPAA aware forms, insurance friendly content, and appointment automation patients actually use.' },
  { icon: '🍽️', title: 'Restaurants & Hospitality', desc: 'Menus, online ordering, and reservation flows built for mobile, where most diners actually search.' },
  { icon: '🏠', title: 'Real Estate', desc: 'Listing rich sites, IDX ready structure, and instant lead follow up before a competitor calls first.' },
  { icon: '🔧', title: 'Home Services', desc: 'Local SEO, service area pages, and missed call text back that turns every ring into a booked job.' },
  { icon: '💼', title: 'Professional Services', desc: 'Authority driven content and lead nurture for law, accounting, consulting, and B2B firms.' },
  { icon: '✈️', title: 'Travel & Nonprofits', desc: 'Story led design and email/SMS journeys that turn browsers into bookings or donors.' },
  { icon: '📦', title: 'eCommerce & Retail', desc: 'Shopify and WooCommerce builds with cart recovery automation that wins back lost sales.' },
];

export default function WhoWeWorkWithSection() {
  return (
    <section className="py-20 sm:py-20 bg-white dark:bg-[#0a0612] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-vare-purple/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-1 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-8 bg-vare-purple/60" />
            <span className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.25em]">Who We Work With</span>
            <div className="h-px w-8 bg-vare-purple/60" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-black text-black dark:text-white leading-[1.1] max-w-3xl mx-auto mb-6">
            Built For Businesses That Rely On Their Website To Bring In Customers
          </h2>
          <p className="text-black dark:text-white/50 text-[17px] max-w-2xl mx-auto leading-[1.75]">
            Every industry converts differently. A med spa lead behaves nothing like a B2B software lead. We build the site, the content, and the automation around how your specific buyer actually decides.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((ind, i) => (
            <div key={i} className="rounded-2xl shadow-xl border border-gray-300 dark:border-white/[0.1] bg-gray-50 dark:bg-white/[0.03] p-6 hover:border-vare-purple/30 dark:hover:border-vare-purple/30 hover:bg-white dark:hover:bg-white/[0.05] transition-all duration-300 group cursor-default">
              <div className="text-3xl mb-5">{ind.icon}</div>
              <h3 className="text-black dark:text-white font-bold text-[15px] mb-2 group-hover:text-vare-purple dark:group-hover:text-vare-purple-light transition-colors">{ind.title}</h3>
              <p className="text-black dark:text-white/45 text-[15px] leading-[1.72]">{ind.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
