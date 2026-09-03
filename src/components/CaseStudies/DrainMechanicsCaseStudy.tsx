'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const IMG = 'https://res.cloudinary.com/np6wf7ks/image/upload/vareweb/portfolio/drain-mechanics';

const leadRecoverySteps = [
  { title: 'Inbound Call', desc: 'Customer calls for plumbing, septic, or repair help' },
  { title: 'Missed Call', desc: 'After-hours, team on road, busy line, no answer' },
  { title: 'Auto SMS', desc: 'Immediate text confirms the enquiry was received' },
  { title: 'Job Type', desc: 'Leak, drain, water heater, septic, builder bid' },
  { title: 'Booked Job', desc: 'Lead moves into the correct pipeline stage' },
];

const automationPriorities = [
  'Recover missed calls before a homeowner contacts the next contractor.',
  'Separate emergency jobs from standard quote requests.',
  'Give office staff one clean view of every open opportunity.',
  'Trigger reminders, dispatch notes, and review requests automatically.',
];

const challengeCards = [
  {
    label: 'CHALLENGE 01',
    title: 'Emergency Calls Do Not Wait for Office Capacity',
    desc: 'Drain cleaning, pipe leaks, toilet failures, water heater problems, shower issues, and septic calls often happen when customers are already stressed. If the call is missed or the callback is delayed, the lead can turn cold quickly. The automation plan had to respond immediately without making the brand feel robotic.',
    stats: [
      { v: '24/7', l: 'Emergency-service demand' },
      { v: '2', l: 'Primary service counties' },
    ],
    full: false,
  },
  {
    label: 'CHALLENGE 02',
    title: 'Different Jobs Needed Different Intake Logic',
    desc: 'A faucet replacement, septic pump-out, clogged line, builder bid, medical gas enquiry, and backflow certification cannot be routed through the same generic follow-up path. Each enquiry needed a clean job type, location, urgency, and next-step status inside the CRM.',
    stats: [
      { v: '12+', l: 'Service categories mapped' },
      { v: '3', l: 'Pipelines planned' },
    ],
    full: false,
  },
  {
    label: 'CHALLENGE 03',
    title: 'Manual Follow-Up Made Every Lead Dependent on Memory',
    desc: 'The business had strong trust signals: local experience, plumbing and septic licensing, customer feedback, emergency availability, and multiple direct phone channels. But the sales process still needed automation discipline. Quotes needed follow-up. Completed jobs needed review requests. Service enquiries needed status movement. New builder leads needed bid-focused nurturing. Vareweb built the GHL system to turn those touchpoints into repeatable workflows.',
    stats: [
      { v: 'Quote', l: 'Follow-up sequence' },
      { v: 'Review', l: 'Post-job request flow' },
      { v: 'Builder', l: 'Bid pipeline' },
      { v: 'Service', l: 'Reminder logic' },
    ],
    full: true,
  },
];

const solutionCards = [
  {
    tag: 'MCT',
    title: 'Missed-Call Text Back',
    desc: 'Configured a polite, service-specific SMS response for missed calls so urgent leads receive acknowledgement even when the team is unavailable.',
    bullets: [
      'Business-hours and after-hours branches',
      'Emergency wording for urgent requests',
      'Callback expectation and next-step prompt',
      'Auto-create opportunity if caller is new',
    ],
  },
  {
    tag: 'QTE',
    title: 'Quote Request Routing',
    desc: 'Built conditional routing for free estimates, service calls, septic work, builder bids, and backflow enquiries so each contact enters the right pipeline.',
    bullets: [
      'Job-type tags and custom fields',
      'County and service-area routing',
      'Builder-specific bid workflow',
      'Internal alert to office staff',
    ],
  },
  {
    tag: 'CAL',
    title: 'Booking & Dispatch Handoff',
    desc: 'Added appointment-ready logic for service calls, with staff alerts, confirmation messages, reschedule support, and notes for dispatch review.',
    bullets: [
      'Lead source tracked at contact level',
      'Confirmed job stage after booking',
      'SMS confirmation and reminders',
      'Technician handoff notes preserved',
    ],
  },
  {
    tag: 'PIPE',
    title: 'Pipeline Architecture',
    desc: 'Separated service enquiries into clear stages so the team could see what needed callback, quote, scheduling, follow-up, or closeout.',
    bullets: [
      'New lead',
      'Estimate requested',
      'Needs callback',
      'Booked / completed / review requested',
    ],
  },
  {
    tag: 'REV',
    title: 'Review Generation Flow',
    desc: 'Triggered review requests after completed jobs, with a delay that gives the customer time to experience the service before being asked.',
    bullets: [
      'Post-completion SMS request',
      'Follow-up only if no response',
      'Staff visibility inside Conversations',
      'Negative feedback routed internally first',
    ],
  },
  {
    tag: 'RET',
    title: 'Maintenance & Reactivation',
    desc: 'Created reminders for services that naturally repeat: septic maintenance, water heater care, drain cleaning follow-ups, and backflow testing.',
    bullets: [
      'Past-customer segmentation',
      'Seasonal reminder campaigns',
      'Old quote reactivation',
      'Customer type tagging',
    ],
  },
];

const pipelineColumns = [
  { title: 'New Lead', items: [{ t: 'Missed Call', d: 'Auto text + contact record' }, { t: 'Quote Request', d: 'Service type captured' }, { t: 'Emergency', d: 'Priority tag applied' }] },
  { title: 'Needs Callback', items: [{ t: 'Office Alert', d: 'Assigned to staff queue' }, { t: 'Second Touch', d: 'SMS if no reply' }, { t: 'Call Note', d: 'Outcome logged' }] },
  { title: 'Estimate', items: [{ t: 'Project Detail', d: 'Photo / address / scope' }, { t: 'Builder Bid', d: 'Routed separately' }, { t: 'Follow-Up', d: '48-hour check-in' }] },
  { title: 'Scheduled', items: [{ t: 'Confirmation', d: 'Customer receives SMS' }, { t: 'Reminder', d: 'Before appointment' }, { t: 'Dispatch Note', d: 'Job context saved' }] },
  { title: 'Completed', items: [{ t: 'Closeout', d: 'Stage updated' }, { t: 'Service Tag', d: 'Future reminders enabled' }, { t: 'Internal Note', d: 'Issue and work logged' }] },
  { title: 'Review / Recall', items: [{ t: 'Review Request', d: 'Sent after completion' }, { t: 'Maintenance', d: 'Septic / water heater reminders' }, { t: 'Reactivation', d: 'Old quotes re-engaged' }] },
];

const techStack = [
  { cat: 'Core Platform', chips: [{ t: 'GoHighLevel CRM', hi: true }, { t: 'Opportunities', hi: true }, { t: 'Conversations', hi: false }, { t: 'Contacts', hi: false }, { t: 'Custom Fields', hi: false }] },
  { cat: 'Communication', chips: [{ t: 'SMS Automation', hi: true }, { t: 'Missed-Call Text Back', hi: true }, { t: 'Call Tracking', hi: false }, { t: 'Email Follow-Up', hi: false }, { t: 'Internal Notifications', hi: false }] },
  { cat: 'Workflows', chips: [{ t: 'New Lead Workflow', hi: false }, { t: 'Emergency Routing', hi: false }, { t: 'Quote Follow-Up', hi: false }, { t: 'Builder Bid Flow', hi: false }, { t: 'Review Request Sequence', hi: false }, { t: 'Maintenance Reminders', hi: false }] },
  { cat: 'Reporting', chips: [{ t: 'Pipeline Reporting', hi: true }, { t: 'Source Tracking', hi: true }, { t: 'Open Opportunity View', hi: false }, { t: 'Response Status', hi: false }, { t: 'Review Status', hi: false }] },
];

const outcomeRows = [
  { area: 'Missed calls', before: 'Voicemail or delayed callback', after: 'Instant SMS acknowledgement with job-type prompt' },
  { area: 'Emergency enquiries', before: 'Mixed with regular messages', after: 'Priority tag, urgent wording, and staff alert' },
  { area: 'Quote requests', before: 'Manual review and follow-up', after: 'Auto-created opportunity with 48-hour follow-up logic' },
  { area: 'Builder bids', before: 'Same path as consumer leads', after: 'Dedicated builder pipeline and bid follow-up' },
  { area: 'Customer reminders', before: 'Dependent on manual notes', after: 'SMS reminders tied to service type and appointment status' },
  { area: 'Reviews', before: 'Asked inconsistently', after: 'Automated review requests after completed jobs' },
  { area: 'Past customers', before: 'No organized reactivation', after: 'Segmented recall campaigns for repeatable services' },
  { area: 'Office visibility', before: 'Scattered calls, forms, and notes', after: 'Single CRM view of every open opportunity' },
];

const processSteps = [
  {
    n: '01 / DISCOVERY',
    title: 'Lead Path Mapping',
    desc: 'Mapped how enquiries come in and how each should move through the business.',
    bullets: [
      'Emergency service calls',
      'Free estimate requests',
      'Septic and grease trap enquiries',
      'Builder bid requests',
      'Backflow and maintenance work',
    ],
  },
  {
    n: '02 / BUILD',
    title: 'CRM & Pipeline Setup',
    desc: 'Structured the GHL account so the team could see lead stage, job type, source, urgency, and owner at a glance.',
    bullets: [
      'Custom fields',
      'Contact tags',
      'Opportunity stages',
      'Lead source labels',
      'Internal notification rules',
    ],
  },
  {
    n: '03 / AUTOMATION',
    title: 'Workflow Deployment',
    desc: 'Built the workflows that handle the repetitive parts of the customer journey without removing staff control.',
    bullets: [
      'Missed-call text-back',
      'Quote request routing',
      'Emergency escalation',
      'Booking reminders',
      'Review and reactivation flows',
    ],
  },
  {
    n: '04 / QA',
    title: 'Testing & Handoff',
    desc: 'Tested every trigger, message, branch, and pipeline movement before handing the system to the team.',
    bullets: [
      'Missed-call test cases',
      'Form-to-pipeline checks',
      'SMS timing review',
      'Staff training notes',
      'Launch checklist',
    ],
  },
];

export default function DrainMechanicsCaseStudy() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.querySelectorAll('.hero-anim'),
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative pt-36 pb-16 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]">
        <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-vare-purple/[0.05] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="hero-anim flex items-center gap-2 text-[12px] text-black dark:text-white mb-4 opacity-0 flex-wrap">
            <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
            <span>Automation</span><span>/</span>
            <span className="text-black dark:text-white">Drain Mechanics</span>
          </nav>
          <div className="hero-anim mb-8 opacity-0 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Case Study</span>
            </span>
            {['GoHighLevel', 'Home Services', 'CRM Automation', 'Lead Recovery'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 text-black dark:text-white text-[11px] font-bold">{t}</span>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-14 items-start">
            <div>
              <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0">
                Turning Missed Calls Into{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Booked Plumbing Jobs</span>
              </h1>
              <p className="hero-anim text-black dark:text-white text-[16px] leading-[1.75] mb-8 opacity-0">
                Drain Mechanics needed more than a contact form and a phone number. As a plumbing, septic, backflow, and emergency-service contractor, the business receives high-intent enquiries from homeowners, builders, and commercial customers who often need help now - not after the office catches up. Vareweb mapped that demand into a GoHighLevel automation system built around speed-to-lead, job-type routing, quote follow-up, service reminders, and review generation.
              </p>
              <div className="hero-anim opacity-0 flex flex-wrap items-center gap-4 mb-10">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink text-white text-[13px] font-bold hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all"
                >
                  Build My Automation System <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/portfolio?filter=GHL Automation"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white text-[13px] font-bold hover:border-vare-purple hover:text-vare-purple transition-colors"
                >
                  Explore GHL Automation
                </Link>
              </div>

              <div className="hero-anim opacity-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
                {[
                  { l: 'Client', v: 'Drain Mechanics' },
                  { l: 'Industry', v: 'Plumbing, Septic & Backflow' },
                  { l: 'Platform', v: 'GoHighLevel' },
                  { l: 'Services', v: 'CRM, Workflows, SMS, Pipelines, Reviews' },
                  { l: 'Timeline', v: '21-Day Automation Build' },
                ].map((f, i) => (
                  <div key={i} className="p-4 lg:border-r border-gray-200 dark:border-white/10 last:border-r-0 border-t lg:border-t-0 first:border-t-0">
                    <p className="text-[9px] font-bold text-black dark:text-white uppercase tracking-widest mb-1.5">{f.l}</p>
                    <p className="text-black dark:text-white text-[13px] font-bold leading-snug">{f.v}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-anim opacity-0">
              <div className="relative rounded-3xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                <img src={`${IMG}/hero-truck-signage.jpg`} alt="Drain Mechanics branded septic truck and business signage" loading="eager" className="w-full h-auto object-cover" />
                <div className="p-4">
                  <div className="w-full rounded-xl bg-white dark:bg-black/30 border border-gray-200 dark:border-white/[0.08] p-4">
                    <p className="text-[9px] font-bold text-vare-purple uppercase tracking-widest mb-1">Service Fleet</p>
                    <p className="text-black dark:text-white text-[13px] font-bold">Brevard&apos;s Plumbing &amp; Drain Specialist</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-anim opacity-0 mt-8 grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
            {[
              { v: '24/7', d: 'Missed-call and emergency enquiry response coverage', sub: 'Office hours + nights + weekends' },
              { v: '6', d: 'Core workflows built for lead capture, booking, reminders, and reviews', sub: 'No manual copy-paste follow-up' },
              { v: '3', d: 'Dedicated pipelines for service calls, septic, and builder bids', sub: 'Cleaner routing by job type' },
              { v: '90s', d: 'Target acknowledgement window for new urgent enquiries', sub: 'SMS + internal alert logic' },
            ].map((m, i) => (
              <div key={i} className="p-5 sm:p-6 lg:border-r border-gray-200 dark:border-white/10 last:border-r-0">
                <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-2">{m.v}</div>
                <p className="text-black dark:text-white text-[12px] font-semibold leading-snug mb-1">{m.d}</p>
                <p className="text-black dark:text-white text-[10px]">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Recovery Flow + Automation Priorities */}
      <section className="pb-16 sm:pb-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 dark:divide-white/[0.06]">
            <div className="p-6 sm:p-8">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-vare-purple mb-5">Lead Recovery Flow</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {leadRecoverySteps.map((s, i) => (
                  <div key={i} className="rounded-xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-black/20 p-3.5">
                    <p className="text-black dark:text-white font-bold text-[12px] mb-1">{s.title}</p>
                    <p className="text-black dark:text-white text-[10.5px] leading-[1.5]">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-vare-purple mb-5">Automation Priorities</p>
              <div className="space-y-4">
                {automationPriorities.map((p, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-black dark:text-white text-[13px] leading-[1.6]">{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Challenge</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            A High-Urgency Service Business Was Losing Time in the Gaps Between Calls, Quotes, Crews, and Follow-Up
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-12">
            For a contractor handling plumbing, septic, grease trap, lift station, backflow, new construction, remodel, and emergency requests, the operational problem is not only getting leads. The harder problem is responding to the right lead with the right next step while the team is already managing field work.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {challengeCards.map((card, i) => (
              <div key={i} className={`rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] overflow-hidden flex flex-col ${card.full ? 'lg:col-span-2' : ''}`}>
                <div className="h-[3px] w-full bg-gradient-to-r from-vare-purple to-vare-pink flex-shrink-0" />
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-vare-purple mb-4">{card.label}</p>
                  <h3 className="text-black dark:text-white font-bold text-[16px] leading-[1.45] mb-4">{card.title}</h3>
                  <p className="text-black dark:text-white text-[13px] leading-[1.72] mb-5 flex-1">{card.desc}</p>
                  <div className="flex flex-wrap gap-6 sm:gap-8 pt-4 border-t border-gray-200 dark:border-white/[0.06]">
                    {card.stats.map((s, j) => (
                      <div key={j}>
                        <div className="text-black dark:text-white text-lg font-black">{s.v}</div>
                        <div className="text-black dark:text-white text-[10px] mt-0.5">{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Solution</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            A GoHighLevel Operating System for Calls, Quotes, Bookings, Follow-Up, and Reviews
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-12">
            The system was designed around how a field-service team actually works. Leads come in while technicians are driving, on jobs, or after hours. Every automation had to protect response time while keeping office staff in control.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {solutionCards.map((card, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.03] p-6 flex flex-col">
                <div className="w-9 h-9 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center font-mono text-[10px] font-black text-vare-purple mb-5">{card.tag}</div>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3">{card.title}</h3>
                <p className="text-black dark:text-white text-[13px] leading-[1.7] mb-5">{card.desc}</p>
                <div className="space-y-2 flex-1">
                  {card.bullets.map((b, j) => (
                    <div key={j} className="flex gap-2 items-start">
                      <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                      <span className="text-black dark:text-white text-[12px] leading-[1.5]">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Architecture */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Workflow Architecture</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            A Visual CRM Pipeline Built for Field-Service Speed
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-12">
            Instead of forcing every enquiry into one inbox, Vareweb organized the operation into stages that match how calls become jobs. The team can move faster because the system already knows the lead type, urgency, source, service area, and last touchpoint.
          </p>

          <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <p className="font-mono text-[10px] font-bold text-black dark:text-white uppercase tracking-[0.12em]">Drain Mechanics · GHL Pipeline</p>
              <div className="flex flex-wrap gap-2">
                {['SMS', 'Calls', 'Forms', 'Reviews', 'Reactivation'].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-full border border-gray-200 dark:border-white/10 text-black dark:text-white text-[10px] font-bold">{t}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
              {pipelineColumns.map((col, i) => (
                <div key={i}>
                  <p className="text-[9px] font-black uppercase tracking-[0.12em] text-vare-purple mb-2.5">{col.title}</p>
                  <div className="space-y-2">
                    {col.items.map((it, j) => (
                      <div key={j} className="rounded-lg border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-black/20 p-2.5">
                        <p className="text-black dark:text-white font-bold text-[11px] leading-tight mb-0.5">{it.t}</p>
                        <p className="text-black dark:text-white text-[9.5px] leading-tight">{it.d}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Tech Stack</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            A Lean GHL Setup Built Around the Daily Workload
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-xl mb-12">
            The build stayed practical: no overbuilt dashboards, no unnecessary AI gimmicks, and no complicated routing the office team would avoid. Every tool served a daily operational purpose.
          </p>

          <div className="space-y-6">
            {techStack.map((row, i) => (
              <div key={i}>
                <p className="font-mono text-[11px] text-black dark:text-white uppercase tracking-[0.12em] mb-2.5">{row.cat}</p>
                <div className="flex flex-wrap gap-2">
                  {row.chips.map((chip, j) => (
                    <span
                      key={j}
                      className={`px-3 py-1.5 rounded-lg border text-[12px] font-semibold ${
                        chip.hi
                          ? 'border-vare-purple/25 dark:border-vare-purple/35 text-vare-purple bg-vare-purple/8 dark:bg-vare-purple/12'
                          : 'border-gray-200 dark:border-white/10 text-black dark:text-white bg-gray-50 dark:bg-white/[0.03]'
                      }`}
                    >
                      {chip.t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operational Impact */}
      <section className="py-16 sm:py-20 bg-gray-50  dark:bg-[#0c0f1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Operational Impact</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            What Changed After the Automation Build
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-10">
            The goal was not to replace the office team. It was to remove the repetitive work around acknowledgement, routing, reminders, follow-up, and review requests so the team could focus on solving the customer&apos;s actual plumbing or septic problem.
          </p>

          <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
            <div className="hidden lg:grid grid-cols-[1fr_1.6fr_1.6fr] bg-gray-100 dark:bg-white/[0.04]">
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black dark:text-white">Area</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black dark:text-white border-l border-gray-200 dark:border-white/[0.06]">Before Automation</div>
              <div className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10 border-l border-gray-200 dark:border-white/[0.06]">After Vareweb GHL Build</div>
            </div>
            {outcomeRows.map((row, i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr_1.6fr] border-t border-gray-200 dark:border-white/[0.06] bg-white dark:bg-transparent">
                <div className="px-5 py-4 lg:py-3.5 flex items-center">
                  <span className="text-vare-purple font-bold text-[13px]">{row.area}</span>
                </div>
                <div className="px-5 py-3 lg:py-3.5 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/[0.04]">
                  <p className="text-[11px] font-bold text-black dark:text-white mb-1 lg:hidden">Before Automation</p>
                  <p className="text-[12.5px] text-black dark:text-white leading-[1.6]">{row.before}</p>
                </div>
                <div className="px-5 py-3 lg:py-3.5 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/[0.04] bg-vare-purple/[0.03] dark:bg-vare-purple/[0.06]">
                  <p className="text-[11px] font-bold text-vare-purple mb-1 lg:hidden">After Vareweb GHL Build</p>
                  <p className="text-[12.5px] text-black dark:text-white leading-[1.6] flex items-start gap-1.5">
                    <span>{row.after}</span>
                    <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Process</p>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4 max-w-2xl">
            From Service Intake Mapping to Live GHL Workflows in 21 Days
          </h2>
          <p className="text-black dark:text-white text-[15px] leading-[1.75] max-w-2xl mb-12">
            The project was planned around field-service reality: fast calls, urgent homeowners, technician schedules, quote details, and follow-up that cannot depend on memory.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.03] p-6">
                <p className="font-mono text-[10px] font-bold text-vare-purple tracking-[0.1em] mb-4">{step.n}</p>
                <h3 className="text-black dark:text-white font-bold text-[15px] mb-3 leading-snug">{step.title}</h3>
                <p className="text-black dark:text-white text-[12.5px] leading-[1.65] mb-4">{step.desc}</p>
                <div className="space-y-1.5">
                  {step.bullets.map((b, j) => (
                    <div key={j} className="flex gap-1.5 items-start">
                      <span className="text-vare-purple text-[10px] mt-1 flex-shrink-0">·</span>
                      <span className="text-black dark:text-white text-[11.5px] leading-[1.5]">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Big Stat + Testimonial */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-vare-purple via-purple-700 to-vare-pink relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 50%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl sm:text-7xl md:text-8xl font-black text-white leading-none mb-6">1<span className="text-white/70">CRM</span></div>
          <h2 className="text-xl sm:text-2xl font-black text-white mb-4">One System for Calls, Quotes, Jobs, Follow-Up, and Reviews</h2>
          <p className="text-white/65 text-[15px] leading-[1.75] max-w-xl mx-auto mb-12">
            For a home-service business, automation works only when it fits the daily rhythm of the office and the field team. This GHL build gave Drain Mechanics a central operating layer for the customer journey.
          </p>

          <div className="rounded-3xl bg-white/10 backdrop-blur-sm border border-white/15 p-8 sm:p-10 text-left max-w-2xl mx-auto">
            <span className="text-white/40 text-4xl font-serif leading-none">&ldquo;</span>
            <p className="text-white text-[15px] sm:text-base leading-[1.8] mb-6 -mt-2">
              The goal was simple: when a homeowner has a leak, a clog, or a septic problem, the system should respond before that customer feels ignored. Good automation does not sound like automation. It sounds like a business that is paying attention.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white text-sm font-bold">VW</div>
              <div>
                <p className="text-white font-bold text-sm">Vareweb Automation Team</p>
                <p className="text-white/60 text-xs">GoHighLevel CRM & Workflow Build</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Case Studies */}
      <section className="py-20 bg-white dark:bg-[#0a0e1a] border-t border-gray-200 dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
            <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.25em]">More Case Studies</span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-black dark:text-white text-center mb-10">More Ways Vareweb Builds Revenue Systems</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link href="/portfolio/shopify-frost-buttercream" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">Shopify Development</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Frost Buttercream</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">An elegant Shopify build for a gourmet frosting brand, focused on product education, reviews, recipes, and conversion-ready product pages.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/portfolio/josie-owusu-realty-seo" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">Real Estate SEO</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Josie Owusu Realty</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">A real estate SEO campaign built around on-page optimization, blog publishing, backlink creation, and a scalable listing-page roadmap.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-pink to-vare-purple-light text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-pink/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Ready to Build?</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Missed Calls Should Not Become{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Missed Revenue</span>
              </h2>
              <p className="text-black dark:text-white max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Vareweb builds GoHighLevel systems for service businesses that need faster lead response, cleaner pipelines, smarter follow-up, and better review generation without adding more manual work to the team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Build My GHL System
                </Link>
                <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                  See Automation Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
