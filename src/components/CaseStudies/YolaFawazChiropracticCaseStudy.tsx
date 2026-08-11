'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const problems = [
  {
    label: 'PROBLEM 01',
    title: 'New Patient Inquiries Were Going to Voicemail - and Straight to a Competitor',
    desc: "Dr. Yola's front desk team was excellent at managing the patients already in the clinic. What they could not do was answer the phone while adjusting a patient, during lunch, or at 7pm when someone finally had time to call about their back pain. A new patient inquiry during those windows went to voicemail. Most of those callers never left a message. They called the next chiropractic clinic in the Google results instead.",
    quote: '"We had no idea how many people were calling and not reaching us. We just knew we weren\'t as full as we should have been."',
  },
  {
    label: 'PROBLEM 02',
    title: 'A 22% No-Show Rate Was Draining Revenue the Practice Had Already Earned',
    desc: 'The national average for chiropractic no-shows sits between 15% and 22% for practices without automated reminder systems. Dr. Yola\'s practice was at the upper end of that range. With 55 appointments scheduled per week, that meant 12 empty slots every week. At an average visit value of $110, that was $1,320 in direct revenue loss every single week - not from a lack of patients, but from appointments that were booked and never filled. The reminder process was manual: one front desk call, once, the morning of. If the patient did not pick up, the slot stayed empty.',
    quote: '"We were losing over $5,000 a month to no-shows. And we were calling people to confirm appointments by hand instead of seeing patients."',
  },
  {
    label: 'PROBLEM 03',
    title: 'Hundreds of Former Patients Were Sitting in a Spreadsheet With No Re-Engagement Plan',
    desc: 'Like most chiropractic practices, Dr. Yola had accumulated years of patient records - people who had completed treatment plans, people who had come in once and never returned, and people who had not been seen in six months or more. The practice had no systematic way to reach out to them. There was a vague idea that someone would "send a newsletter sometime," but no workflow, no trigger, and no capacity to execute it manually for 300+ former patients. The reactivation rate from this database was effectively zero. Fourteen Google reviews after four years in practice meant the clinic was nearly invisible in local search despite being excellent at what it did.',
    quote: '"We had hundreds of people who had been here and loved it. We just never had a way to stay in front of them."',
  },
];

const systems = [
  {
    icon: '📱',
    title: 'Missed Call Text-Back & New Inquiry Response',
    desc: 'Any missed call to the clinic fires an automatic, personalized SMS within 90 seconds - keeping the conversation open before the prospective patient considers calling the next name on the list. Separate flows built for new patients versus returning patients, and separate after-hours messaging for calls outside business hours.',
    bullets: [
      'Fires within 90 seconds of any missed call, 24 hours a day',
      "Personalized with caller's name via GHL dynamic values where available",
      'Direct link to online booking calendar embedded in the SMS',
      'Separate after-hours flow ("We\'re closed but here\'s our next availability")',
      'New patient vs. returning patient routing based on CRM contact status',
    ],
    statValue: '34%',
    statLabel: 'of missed callers booked online without calling back',
  },
  {
    icon: '📋',
    title: 'New Patient Welcome & Intake Sequence',
    desc: 'The moment a new patient books an appointment, a fully automated onboarding sequence begins. Intake forms are sent immediately. A welcome email provides clinic information, what to bring, and what to expect. Directions and parking details go out 24 hours before the appointment. All without a single front desk action required.',
    bullets: [
      'Intake form link sent within 5 minutes of booking confirmation',
      'Welcome email: what to expect, what to wear, what to bring',
      'Directions and parking SMS 24 hours before appointment',
      'HIPAA-conscious messaging: no PHI in SMS, intake forms hosted on secure GHL form',
      'Confirmation triggers pipeline stage movement to "New Patient Booked"',
    ],
    statValue: '91%',
    statLabel: 'Intake form completion rate before first appointment',
  },
  {
    icon: '⏰',
    title: '3-Touch Appointment Reminder System',
    desc: 'Three automated reminders fire before every scheduled appointment - 72 hours, 24 hours, and 2 hours out. Each includes a one-tap confirmation link. Patients who confirm are removed from the next reminder. No-shows trigger an immediate re-booking SMS within 30 minutes of the missed slot, recovering appointments that would otherwise be lost entirely.',
    bullets: [
      '72hr SMS: "Your appointment is coming up - reply 1 to confirm, 2 to reschedule"',
      '24hr email + SMS: reminder with a direct reschedule link if needed',
      '2hr SMS: "Your appointment is in 2 hours - we\'ll see you soon"',
      'No-show recovery: rebook link fires 30 minutes after missed appointment time',
      'Confirmed patients removed from sequence to avoid over-communication',
    ],
    statValue: '22% → 6%',
    statLabel: 'no-show rate drop in first 60 days',
  },
  {
    icon: '💬',
    title: '45 / 90-Day Patient Reactivation Campaign',
    desc: 'Former patients who have not been seen in 45 days enter a three-touch reactivation sequence that checks in on how they are feeling, shares a helpful piece of content about chiropractic wellness, and offers an easy path back to the schedule. No hard sell. Just a warm, human-sounding message from the clinic that reminds patients the relationship is still there.',
    bullets: [
      'Day 0 trigger: contact has not had an appointment in 45 days',
      'Touch 1: "Hi {Name}, we\'ve been thinking about you - how are you feeling?"',
      'Touch 2 (day 4): educational SMS - "3 signs your back is telling you something"',
      'Touch 3 (day 7): soft booking CTA with available slot visibility',
      'Separate 90-day flow for longer-lapsed patients with slightly different tone',
    ],
    statValue: '14',
    statLabel: 'avg. reactivated patients per month (up from 2)',
  },
  {
    icon: '⭐',
    title: 'Post-Visit Review Request Automation',
    desc: 'When a patient\'s appointment is marked complete in the GHL pipeline, a review request fires automatically 24 hours later - right when the positive experience is still fresh. A sentiment filter asks patients to rate their visit first. Four- and five-star ratings receive a direct Google review link. Lower ratings go to a private feedback form so the practice can follow up before the experience becomes a public review.',
    bullets: [
      'Triggers 24 hours after pipeline stage changes to "Visit Completed"',
      'Sentiment filter SMS first: "How was your visit with Dr. Yola today? Rate 1-5"',
      '4 or 5 star response: direct Google review link sent immediately',
      '1-3 star response: private feedback form with follow-up task created for clinic',
      'Email follow-up fires 3 days later for patients who did not respond to SMS',
    ],
    statValue: '11 → 87',
    statLabel: 'Google reviews in 6 months',
  },
];

const beforeAfterRows = [
  { label: 'Avg. inquiry response time', before: '3 to 4 hours (front desk only)', after: '90 seconds, 24 hours a day' },
  { label: 'New patients per month', before: '26', after: '46 (77% increase)' },
  { label: 'Appointment no-show rate', before: '22%', after: '6% (73% reduction)' },
  { label: 'Google review count', before: '11 (after 4 years)', after: '87 (in 6 months)' },
  { label: 'Patient reactivation per month', before: '2 to 3 (manual, inconsistent)', after: '14 (automated, every month)' },
  { label: 'Follow-up consistency', before: 'Manual, whoever remembered', after: '100% automated, always on time' },
  { label: 'Rebooking after first visit', before: '61%', after: '84%' },
  { label: 'Pipeline visibility', before: 'None (paper and email)', after: 'Full 5-stage visual pipeline' },
];

const buildWeeks = [
  {
    w: 'Week 1',
    t: 'Sub-Account Setup, Phone Auth & HIPAA Configuration',
    d: "GHL sub-account provisioned with clinic branding. Custom values configured for business name, phone number, review link, and provider name. New clinic phone number acquired and verified through Twilio. Email sending domain authenticated (SPF, DKIM, DMARC) to ensure deliverability. HIPAA conscious message guidelines established: no protected health information transmitted via SMS or unencrypted email. All intake forms built inside GHL's secure HIPAA compliant form builder.",
    tags: ['Sub-Account', 'Twilio SMS', 'Email Auth', 'HIPAA Config'],
  },
  {
    w: 'Week 2',
    t: 'CRM Pipeline + Patient Segmentation Built',
    d: 'Five stage patient pipeline built: New Inquiry → New Patient Booked → Visit Completed → Reactivation Needed → Converted. Opportunity values attached to each stage using average visit value and treatment plan length. All existing patient records imported from the clinic\'s scheduling software and tagged: active, lapsed (45+ days), and former patient (90+ days). Lead sources connected: Google Business Profile, website contact form, and manual entry. Round-robin assignment disabled (solo provider practice).',
    tags: ['5-Stage Pipeline', 'Patient Import', 'Segmentation Tags', 'Lead Sources'],
  },
  {
    w: 'Week 3',
    t: 'Missed Call Text-Back + Booking Calendar + 3-Touch Reminder Sequence',
    d: "Missed Call Text-Back workflow built and tested across 15+ inbound scenarios. GHL native calendar configured with Dr. Yola's availability windows, buffer times between appointments, and an after-hours block. Booking calendar embedded in the SMS text-back, the website, and the Google Business Profile link. The three-touch reminder sequence (72hr, 24hr, 2hr) written in clinic voice, tested through real appointment scenarios, and validated for SMS deliverability. Old Calendly subscription confirmed for cancellation upon go-live.",
    tags: ['Missed Call Text-Back', 'GHL Calendar', 'Reminder Sequence', 'Calendly Replaced'],
  },
  {
    w: 'Week 4',
    t: 'Reactivation Campaign + Review Request Automation Live',
    d: 'Patient reactivation sequences built for both the 45-day and 90-day lapsed segments. All three-touch copy reviewed and approved by Dr. Yola to ensure the tone matched how she actually speaks to patients. Review request workflow built: triggers on pipeline stage change to "Visit Completed," fires sentiment filter SMS at 24hr, routes 4-5 star responses to Google review link and 1-3 star responses to private feedback form. Manual task created in GHL for negative responses so Dr. Yola can follow up personally. Both workflows tested end-to-end with test contacts before any live patients entered the system.',
    tags: ['Reactivation Campaign', 'Review Automation', 'Sentiment Filter', 'Feedback Routing'],
  },
  {
    w: 'Week 5',
    t: 'Full QA, Go-Live & Team Training',
    d: 'End-to-end quality assurance across all five automation workflows: real test patients put through every path, including missed calls, form submissions, appointment bookings, no-shows, and post-visit review flows. Two training sessions with the front desk team covering the GHL mobile app, how to action incoming tasks, how to move patients through the pipeline, and how to read the dashboard. Dr. Yola trained separately on the owner dashboard view, revenue reporting, and how to review reactivation campaign performance. System went live with 7-day active monitoring from the Vareweb team before handoff.',
    tags: ['End-to-End QA', 'Team Training', 'Mobile App', 'Go-Live'],
  },
];

const journeySteps = [
  { n: '1', label: 'INSTANT', icon: '⚡', title: 'Instant SMS Response', desc: 'Fires within 90 seconds. Personalized, friendly, and with a direct booking link.', pill: 'Under 90 seconds', pillLight: 'bg-emerald-50 border-emerald-200 text-emerald-700', pillDark: 'dark:bg-emerald-500/15 dark:border-emerald-500/25 dark:text-emerald-400', active: true },
  { n: '2', label: 'BOOK', icon: '📅', title: 'Calendar Booking', desc: 'Patient selects a time - auto-confirmed instantly. Intake forms sent within 5 minutes.', pill: 'Intake forms sent within 5 minutes', pillLight: 'bg-purple-50 border-purple-200 text-vare-purple', pillDark: 'dark:bg-vare-purple/15 dark:border-vare-purple/25 dark:text-vare-purple-light', active: false },
  { n: '3', label: 'REMIND', icon: '🔔', title: 'Reminder Sequence', desc: '72hr, 24hr, and 2hr reminders fire automatically. One-tap confirm link on each.', pill: '3-touch sequence', pillLight: 'bg-blue-50 border-blue-200 text-blue-700', pillDark: 'dark:bg-blue-500/15 dark:border-blue-500/25 dark:text-blue-400', active: true },
  { n: '4', label: 'VISIT', icon: '✅', title: 'Visit Completed', desc: 'Pipeline stage updated. Revenue tracked. Reactivation timer starts for next visit.', pill: 'Pipeline stage updated', pillLight: 'bg-pink-50 border-pink-200 text-pink-700', pillDark: 'dark:bg-vare-pink/15 dark:border-vare-pink/25 dark:text-vare-pink', active: false },
  { n: '5', label: 'REVIEW', icon: '⭐', title: 'Review Request', desc: 'Sentiment filter SMS fires 24 hours post-visit. Google review link for 4-5 stars.', pill: '24hr post-visit', pillLight: 'bg-amber-50 border-amber-200 text-amber-700', pillDark: 'dark:bg-amber-500/15 dark:border-amber-500/25 dark:text-amber-400', active: false },
];

const faqs = [
  { q: 'Is GoHighLevel HIPAA compliant for a chiropractic practice?', a: "GHL can be configured for HIPAA-conscious use with the right setup. For Dr. Yola's build, we followed specific guidelines: no protected health information (PHI) was included in SMS messages, intake forms were built inside GHL's secure form builder rather than third-party platforms, and all communication was structured to avoid transmitting clinical details through unencrypted channels. We recommend discussing your specific compliance needs with a healthcare attorney, but the GHL platform provides the tools needed to operate within HIPAA-aware workflows when configured correctly." },
  { q: 'Can GHL integrate with our existing scheduling software (ChiroTouch, Jane App, etc.)?', a: "It depends on the platform. For Dr. Yola's practice, we replaced the existing scheduling tool with GHL's native calendar, which eliminated the need for a separate integration entirely. For practices that need to keep their existing practice management software (like ChiroTouch or Jane App) for clinical documentation, we can build a parallel GHL setup for communication and marketing automation that runs alongside the existing system. We audit what you have before recommending whether to replace, integrate, or run in parallel." },
  { q: "How quickly did Dr. Fawaz's clinic see results?", a: 'The no-show rate improvement was visible within the first two weeks of go-live because the reminder sequences were active from day one. The new patient booking increase became clear at the 30-day mark as the Missed Call Text-Back system started converting callers who would have previously bounced to a voicemail. The review count growth started slowly in week one and compounded each month as the post-visit automation ran consistently. The reactivation campaign results arrived in the second month after the lapsed patient segments received their first outreach.' },
  { q: 'Does this replace the front desk, or does it work alongside them?', a: 'It works alongside the front desk. The automation handles the repetitive, time-sensitive tasks that were previously eating into front desk capacity: reminder calls, booking confirmations, intake form collection, and review requests. The front desk still handles complex patient needs, insurance questions, and in-person interactions. What they stop doing is spending Friday afternoons calling 55 patients to confirm Monday appointments. That time goes back to patient care. The system is an operational upgrade for the front desk, not a replacement.' },
  { q: 'What does GHL cost after Vareweb completes the setup?', a: "GHL is approximately $97 to $297 per month depending on the plan, billed directly to you. Twilio SMS costs are separate and usage-based (typically $10 to $40/month for a single-provider practice). The Vareweb setup fee is a one-time project cost. For Dr. Yola's practice, the reduction in no-shows alone recovered more than the entire setup cost in the first 60 days. Most clinic clients cover the ongoing GHL subscription cost from the first two or three reactivated patients per month." },
];

export default function YolaFawazChiropracticCaseStudy() {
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
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="hero-anim flex items-center gap-2 text-[12px] text-black/40 dark:text-white/40 mb-4 opacity-0">
            <Link href="/portfolio" className="hover:text-vare-purple transition-colors">Portfolio</Link><span>/</span>
            <span>GHL Automation</span><span>/</span>
            <span className="text-black dark:text-white">Dr. Yola Fawaz Chiropractic</span>
          </nav>
          <div className="hero-anim mb-8 opacity-0">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-vare-purple/5 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">GHL Automation Case Study</span>
            </span>
          </div>
          <h1 className="hero-anim text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.1] mb-6 opacity-0 max-w-3xl">
            From Voicemail and No-Shows to a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Chiropractic Practice Running on Autopilot</span>
          </h1>
          <p className="hero-anim text-black/50 dark:text-white/50 text-[16px] leading-[1.75] mb-12 opacity-0 max-w-2xl">
            Dr. Yola Fawaz was losing new patients to voicemail, spending Friday afternoons chasing appointment confirmations, and watching a database of former patients collect dust with no re-engagement plan. Here is how Vareweb built a GoHighLevel automation system that responds to every patient inquiry in 90 seconds, cut no-shows from 22% to 6%, and generated 76 new Google reviews in six months without anyone having to ask.
          </p>
          <div className="hero-anim flex flex-wrap gap-8 sm:gap-12 pt-8 border-t border-gray-200 dark:border-white/[0.06] opacity-0">
            <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Client</p><p className="text-black dark:text-white text-sm font-bold">Dr. Yola Fawaz, DC</p></div>
            <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Industry</p><p className="text-black dark:text-white text-sm font-bold">Healthcare / Chiropractic Care</p></div>
            <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Location</p><p className="text-black dark:text-white text-sm font-bold">Plano, TX (DFW)</p></div>
            <div><p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Timeline</p><p className="text-black dark:text-white text-sm font-bold">5 Weeks to Go-Live</p></div>
            <div>
              <p className="text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-widest mb-1">Services</p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {['GHL Setup', 'CRM Pipeline', 'Automation', 'Reactivation', 'Reputation'].map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded-full bg-vare-purple/8 dark:bg-vare-purple/15 text-vare-purple text-[10px] font-bold border border-vare-purple/15 dark:border-vare-purple/25">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-14 bg-white dark:bg-[#0a0e1a] border-b border-gray-100 dark:border-white/[0.04]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { v: '77%', l: 'More booked new patient appointments', sub: '90-day comparison' },
              { v: '90s', l: 'Average patient inquiry response time', sub: 'vs. 3-4 hour clinic avg' },
              { v: '$172K', l: 'Revenue tracked through', sub: 'GHL pipelines' },
              { v: '76', l: 'New Google reviews generated', sub: 'in first 6 months' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-1">{s.v}</div>
                <div className="text-black dark:text-white text-[11px] font-bold mb-0.5">{s.l}</div>
                <div className="text-black/35 dark:text-white/30 text-[10px]">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 01 The Problem */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-5">The Problem</p>
            <h2 className="text-3xl md:text-[2.6rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              Good Patients Were Slipping Through<br />the Cracks Every Single Week
            </h2>
            <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mx-auto">
              The clinic was busy. The care was excellent. The referrals were coming in. None of that helped the leads that got voicemail and never called back, the appointments that were never confirmed and simply did not show, or the former patients who had not heard from the practice in eight months.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {problems.map((card, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] overflow-hidden flex flex-col">
                <div className="h-[3px] w-full bg-gradient-to-r from-vare-purple to-vare-pink flex-shrink-0" />
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-vare-purple mb-4">{card.label}</p>
                  <h3 className="text-black dark:text-white font-bold text-[15px] leading-[1.45] mb-4">{card.title}</h3>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.72] mb-5 flex-1">{card.desc}</p>
                  <div className="rounded-xl bg-gray-100 dark:bg-black/20 border border-gray-200 dark:border-white/[0.06] px-4 py-3.5">
                    <p className="text-[12px] leading-[1.65] text-black/55 dark:text-white/50 italic">{card.quote}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GHL Explainer */}
      <section className="py-16 bg-gradient-to-r from-vare-purple/5 via-vare-pink/3 to-vare-purple/5 dark:from-vare-purple/10 dark:via-vare-pink/5 dark:to-vare-purple/10 border-y border-vare-purple/10 dark:border-vare-purple/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center text-lg">⚡</div>
            <div>
              <h3 className="text-black dark:text-white font-black text-[15px] mb-2">What Is GoHighLevel Automation?</h3>
              <p className="text-black/55 dark:text-white/50 text-[14px] leading-[1.75]">
                GHL (GoHighLevel) is an all-in-one CRM and automation platform used by clinics and service businesses to handle patient communication, appointment scheduling, follow-up sequences, reputation management, and pipeline tracking from a single dashboard. For a chiropractic practice like Dr. Yola&apos;s, it replaces five to seven separate tools with one connected system - and it runs automatically without adding to the front desk&apos;s daily workload. Everything that used to require a staff member to remember and execute now fires on its own, on time, every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Five Systems */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0c0f1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">THE GHL STACK WE BUILT</p>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">
              Five Automation Systems.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">One Platform. Zero Additional Headcount.</span>
            </h2>
            <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-2xl mx-auto">
              Every piece of the Dr. Yola Fawaz automation system lives inside GoHighLevel. One login, one dashboard, one source of truth. No Zapier duct tape connecting five different tools. No separate calendar software, no third-party review platform, no email tool that does not know about the SMS tool.
            </p>
          </div>

          <div className="space-y-5">
            {systems.map((sys, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-vare-purple/10 dark:bg-vare-purple/20 border border-vare-purple/20 dark:border-vare-purple/30 flex items-center justify-center text-lg flex-shrink-0">{sys.icon}</div>
                    <h3 className="text-black dark:text-white font-bold text-[16px] leading-snug">{sys.title}</h3>
                  </div>
                  <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.7] mb-5">{sys.desc}</p>
                  <div className="space-y-2">
                    {sys.bullets.map((b, j) => (
                      <div key={j} className="flex gap-2 items-start">
                        <span className="text-vare-purple text-[11px] mt-0.5 flex-shrink-0">→</span>
                        <span className="text-black/45 dark:text-white/40 text-[12px] leading-[1.5]">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-row lg:flex-col justify-between lg:justify-center items-center lg:items-end text-left lg:text-right border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/[0.06] pt-4 lg:pt-0 lg:pl-6">
                  <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none">{sys.statValue}</div>
                  <div className="text-black/40 dark:text-white/35 text-[11px] mt-0 lg:mt-2 max-w-[160px]">{sys.statLabel}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Lead Journey */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0c0f1e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-4">HOW THE AUTOMATION WORKS</p>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-4">
              The Full Patient Journey,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">From First Inquiry to Google Review</span>
            </h2>
            <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-xl mx-auto">
              From the moment a prospective patient reaches out to the moment a Google review lands on the clinic&apos;s profile, every step is automated, tracked, and logged inside GoHighLevel. This is the system that replaced the manual processes that were costing the practice new patients, filled appointment slots, and online reputation every month.
            </p>
          </div>

          {/* Trigger source chips */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {[
              { icon: '📞', label: 'Missed Call' },
              { icon: '📋', label: 'Website Form' },
              { icon: '⭐', label: 'Google Ad Lead' },
              { icon: '🚶', label: 'Walk-In Inquiry' },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.04] text-black dark:text-white shadow-sm dark:shadow-none text-sm font-bold">
                <span className="text-base">{s.icon}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-center mb-8">
            <div className="flex flex-col items-center">
              <div className="w-px h-8 bg-gradient-to-b from-vare-purple/60 to-vare-purple/20" />
              <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-vare-purple" />
            </div>
          </div>

          {/* Mobile - vertical stack */}
          <div className="flex flex-col sm:hidden">
            {journeySteps.map((step, i, arr) => (
              <div key={i} className="flex items-start gap-4">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="pt-3 relative">
                    <div className={`relative w-16 h-16 rounded-full flex flex-col items-center justify-center ${step.active ? 'border-2 border-vare-purple bg-vare-purple/8 dark:bg-vare-purple/15 shadow-[0_0_18px_rgba(99,53,133,0.2)]' : 'border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04]'}`}>
                      <span className="absolute -top-2.5 -right-2.5 z-10 w-6 h-6 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink text-white text-[10px] font-black flex items-center justify-center shadow-md border-2 border-white dark:border-[#0c0f1e]">{step.n}</span>
                      <span className="text-xl leading-none">{step.icon}</span>
                      <span className={`text-[7px] font-black uppercase tracking-wider mt-1 ${step.active ? 'text-vare-purple' : 'text-black/30 dark:text-white/30'}`}>{step.label}</span>
                    </div>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="w-px h-8 bg-gradient-to-b from-vare-purple/35 to-vare-purple/10 my-1 flex-shrink-0" />
                  )}
                </div>
                <div className="pt-3 pb-6">
                  <h4 className="text-black dark:text-white font-bold text-[14px] leading-snug mb-1">{step.title}</h4>
                  <p className="text-black/45 dark:text-white/40 text-[12px] leading-[1.55] mb-2.5">{step.desc}</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold border ${step.pillLight} ${step.pillDark}`}>{step.pill}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop - horizontal flow */}
          <div className="hidden sm:block relative pt-4 pb-2">
            <div className="absolute top-[calc(1rem+42px)] left-[10%] right-[10%] h-px bg-gradient-to-r from-vare-purple/20 via-vare-purple/40 to-vare-purple/20 dark:from-vare-purple/30 dark:via-vare-purple/50 dark:to-vare-purple/30 pointer-events-none" />
            <div className="flex items-start">
              {journeySteps.map((step, i) => (
                <div key={i} className="flex-1 flex flex-col items-center relative z-10 px-2">
                  <div className="relative mt-2 mb-5">
                    <div className={`w-[5.5rem] h-[5.5rem] rounded-full flex flex-col items-center justify-center transition-all ${step.active ? 'border-2 border-vare-purple bg-vare-purple/8 dark:bg-vare-purple/15 shadow-[0_0_22px_rgba(99,53,133,0.22)] dark:shadow-[0_0_28px_rgba(99,53,133,0.38)]' : 'border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04]'}`}>
                      <span className="text-2xl leading-none">{step.icon}</span>
                      <span className={`text-[7px] font-black uppercase tracking-wider mt-1.5 ${step.active ? 'text-vare-purple' : 'text-black/30 dark:text-white/30'}`}>{step.label}</span>
                    </div>
                    <span className="absolute -top-3 -right-3 z-20 w-6 h-6 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink text-white text-[10px] font-black flex items-center justify-center shadow-md border-2 border-white dark:border-[#0c0f1e]">{step.n}</span>
                  </div>
                  <h4 className="text-black dark:text-white font-bold text-[13px] text-center leading-snug mb-2">{step.title}</h4>
                  <p className="text-black/45 dark:text-white/40 text-[11px] text-center leading-[1.55] mb-3">{step.desc}</p>
                  <span className={`inline-block px-3 py-1.5 rounded-full text-[10px] font-bold border ${step.pillLight} ${step.pillDark}`}>{step.pill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fallback branches */}
          <div className="mt-14 pt-10 border-t border-gray-200 dark:border-white/[0.06]">
            <div className="flex flex-col sm:flex-row items-stretch gap-0 max-w-3xl mx-auto">
              <div className="flex-1 rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6">
                <p className="text-amber-600 dark:text-amber-400 text-[10px] font-bold uppercase tracking-[0.15em] mb-3">IF PATIENT DOES NOT BOOK AFTER STEP 1</p>
                <h4 className="text-black dark:text-white font-bold text-[15px] mb-3">Nurture Sequence Fires</h4>
                <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.65]">No reply within 4 hours triggers a 3-touch educational sequence over 7 days. &ldquo;The 3 most common signs you need a chiropractor.&rdquo; No hard sell. Just value-first messaging that keeps the clinic top of mind while the patient is deciding.</p>
              </div>
              <div className="flex sm:flex-col items-center justify-center px-4 py-3 sm:py-0">
                <span className="text-black/25 dark:text-white/25 text-xs font-bold uppercase tracking-wider">OR</span>
              </div>
              <div className="flex-1 rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03] p-6">
                <p className="text-amber-600 dark:text-amber-400 text-[10px] font-bold uppercase tracking-[0.15em] mb-3">IF PATIENT DOES NOT REAPPEAR AFTER 45 DAYS</p>
                <h4 className="text-black dark:text-white font-bold text-[15px] mb-3">Reactivation Campaign Begins</h4>
                <p className="text-black/50 dark:text-white/45 text-[13px] leading-[1.65]">GHL automatically enrolls lapsed patients into the reactivation sequence. &ldquo;Hi {'{Name}'}, it&apos;s been a while - we hope you&apos;re feeling well.&rdquo; Three-touch campaign over 9 days with a soft path back to the schedule. Average of 14 reactivated patients per month without any front desk effort.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 Before / After */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-vare-purple text-sm font-black">04</span>
            <span className="text-black/40 dark:text-white/30 text-[11px] font-bold uppercase tracking-[0.15em]">Before vs. After</span>
          </div>
          <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mb-12">
            The Same Practice.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">A Completely Different Operation.</span>
          </h2>
          <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden overflow-x-auto">
            <div className="min-w-[640px]">
              <div className="grid grid-cols-3 divide-x divide-gray-200 dark:divide-white/[0.06]">
                <div className="px-5 py-4"><span className="text-black/50 dark:text-white/40 text-[10px] font-black uppercase tracking-widest">Area</span></div>
                <div className="px-5 py-4"><span className="text-black/70 dark:text-white/60 text-[10px] font-black uppercase tracking-widest">Before GHL</span></div>
                <div className="px-5 py-4"><span className="text-vare-purple text-[10px] font-black uppercase tracking-widest">After GHL - Vareweb Build</span></div>
              </div>
              {beforeAfterRows.map((row, i) => (
                <div key={i} className="grid grid-cols-3 divide-x divide-gray-200 dark:divide-white/[0.06] border-t border-gray-200 dark:border-white/[0.06]">
                  <div className="px-5 py-4"><span className="text-black/70 dark:text-white/60 text-xs font-bold leading-snug">{row.label}</span></div>
                  <div className="px-5 py-4"><span className="text-black/40 dark:text-white/30 text-xs leading-snug">{row.before}</span></div>
                  <div className="px-5 py-4"><span className="text-vare-purple text-xs font-bold leading-snug">{row.after}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 Build Timeline */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-vare-purple text-[11px] font-bold uppercase tracking-[0.2em] mb-5">The Build Timeline</p>
            <h2 className="text-3xl md:text-[2.6rem] font-black text-black dark:text-white leading-[1.15] mb-5">
              5 Weeks.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Zero Disruption to the Clinic.</span>
            </h2>
            <p className="text-black/50 dark:text-white/45 text-[15px] leading-[1.75] max-w-xl mx-auto">
              The entire GHL system was built, tested, and launched without interrupting the clinic&apos;s daily operations. No migration headaches. No downtime. The practice kept running exactly as it was while the new system was built alongside it, then switched on when it was ready.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-[6.25rem] sm:left-[7.75rem] top-[18px] bottom-[18px] w-px bg-gradient-to-b from-vare-purple/20 via-vare-purple/45 to-vare-purple/20 dark:from-vare-purple/25 dark:via-vare-purple/55 dark:to-vare-purple/25" />
            <div className="space-y-5">
              {buildWeeks.map((week, i) => (
                <div key={i} className="grid grid-cols-[5rem_2.5rem_1fr] sm:grid-cols-[6.5rem_2.5rem_1fr] items-start">
                  <div className="text-right pr-3 pt-2">
                    <span className="text-black/35 dark:text-white/30 text-[10px] font-bold uppercase tracking-[0.15em] leading-tight whitespace-nowrap">{week.w}</span>
                  </div>
                  <div className="flex justify-center relative z-10 pt-0.5">
                    <div className="w-9 h-9 rounded-full border-2 border-vare-purple/50 dark:border-vare-purple/65 bg-white dark:bg-[#0a0e1a] flex items-center justify-center shadow-[0_0_14px_rgba(99,53,133,0.18)] dark:shadow-[0_0_16px_rgba(99,53,133,0.28)]">
                      <span className="text-vare-purple text-[12px] font-black leading-none">{i + 1}</span>
                    </div>
                  </div>
                  <div className="pl-4 pb-5">
                    <div className="rounded-xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.03] p-5">
                      <h3 className="text-black dark:text-white font-bold text-[15px] leading-snug mb-3">{week.t}</h3>
                      <p className="text-black/45 dark:text-white/40 text-[13px] leading-[1.72] mb-4">{week.d}</p>
                      <div className="flex flex-wrap gap-2">
                        {week.tags.map((tag, j) => (
                          <span key={j} className="px-2.5 py-1 rounded-md border border-vare-purple/30 dark:border-vare-purple/40 text-vare-purple bg-vare-purple/5 dark:bg-vare-purple/10 text-[10px] font-bold">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6% Highlight */}
      <section className="py-24 sm:py-28 bg-gradient-to-br from-vare-purple via-purple-700 to-vare-pink relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 50%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white/60 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The number that changed everything</p>
          <div className="text-7xl sm:text-8xl md:text-9xl font-black text-white leading-none mb-6">6%</div>
          <h2 className="text-xl sm:text-2xl font-black text-white mb-4">The new no-show rate at Fawaz Chiropractic &amp; Wellness. Down from 22%.</h2>
          <p className="text-white/65 text-[15px] leading-[1.75] max-w-xl mx-auto">
            The industry average for chiropractic practices without automated reminders sits between 15% and 22%. Dr. Yola&apos;s practice hit the upper range before this build. At 6%, she is now among the top-performing practices in the country for appointment attendance - without her front desk spending a minute on reminder calls.
          </p>
        </div>
      </section>

      {/* 06 Results */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <span className="text-vare-purple text-sm font-black">06</span>
            <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-[1.15] mt-2">
              Numbers That{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Speak for Themselves</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {[
              { v: '77%', l: 'More New Patient Appointments', sub: '90-day comparison' },
              { v: '90s', l: 'Avg Patient Inquiry Response', sub: 'Down from 3-4 hour' },
              { v: '$172K', l: 'Revenue Tracked via GHL', sub: 'Sales pipeline view' },
              { v: '76', l: 'New Google Reviews', sub: 'in first 6 months' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">{s.v}</div>
                <div className="text-black dark:text-white text-[12px] font-bold mt-2 mb-0.5">{s.l}</div>
                <div className="text-black/35 dark:text-white/30 text-[10px]">{s.sub}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-10 border-t border-gray-100 dark:border-white/[0.05]">
            {[
              { label: 'Appointment show rate', before: '78%', after: '94%' },
              { label: 'Inquiry-to-booking conversion', before: '24%', after: '61%' },
              { label: 'Reactivated patients per month', before: '2', after: '14' },
            ].map((m, i) => (
              <div key={i} className="rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] p-5">
                <p className="text-black/40 dark:text-white/35 text-[11px] font-bold uppercase tracking-[0.12em] mb-3">{m.label}</p>
                <div className="flex items-center gap-3">
                  <span className="text-black/30 dark:text-white/25 text-sm line-through">{m.before}</span>
                  <span className="text-black/20 dark:text-white/15 text-xs">→</span>
                  <span className="text-vare-purple text-xl font-black">{m.after}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-vare-purple text-4xl mb-8">&ldquo;&rdquo;</div>
          <p className="text-black/80 dark:text-white/80 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium mb-10">
            Before Vareweb built our GHL system, we were losing new patients to voicemail without knowing it, and my front desk was spending Friday afternoons calling patients to confirm Monday appointments by hand. Now the system handles all of that automatically. New patients get a response in seconds. Appointment reminders go out on their own. Reviews come in every week. And I have a clear view of every patient in our pipeline for the first time in four years. It is like having a second front desk that never takes a day off and never forgets to follow up.
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vare-purple to-vare-pink flex items-center justify-center text-white text-sm font-bold">Y</div>
            <div className="text-left">
              <p className="text-black dark:text-white font-bold text-sm">Dr. Yola Fawaz, DC</p>
              <p className="text-black/40 dark:text-white/40 text-xs">Owner, Fawaz Chiropractic &amp; Wellness, Plano, TX</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 sm:py-28 bg-white dark:bg-[#0a0e1a]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-12">
            <span className="text-vare-purple text-sm font-black">07</span>
            <h2 className="text-2xl font-black text-black dark:text-white">Common Questions</h2>
          </div>
          <div className="space-y-0 divide-y divide-gray-100 dark:divide-white/[0.05]">
            {faqs.map((item, i) => (
              <details key={i} className="group py-6 cursor-pointer list-none">
                <summary className="flex items-center justify-between gap-4 list-none [&::-webkit-details-marker]:hidden">
                  <span className="text-black dark:text-white font-bold text-[15px] leading-snug">{item.q}</span>
                  <span className="flex-shrink-0 w-5 h-5 rounded-full border border-gray-300 dark:border-white/20 flex items-center justify-center text-black/40 dark:text-white/35 text-xs transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="text-black/50 dark:text-white/45 text-[14px] leading-[1.75] mt-4">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* More Case Studies */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1225]/40 border-t border-gray-200 dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
            <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.25em]">More Case Studies</span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link href="/portfolio/shopify-viking-coffee-co" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">eCommerce</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Viking Coffee Co</h3>
              <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink leading-none mb-4">6-Week Launch</div>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A roast-to-order coffee brand built on Shopify, with 10 core products and 3 roast discovery paths at launch.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/portfolio/viara-journeys-wordpress-web-design" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">Web Design</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Viara Journeys</h3>
              <div className="text-[2.25rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-pink to-vare-purple-light leading-none mb-4">4.9★ Reviews</div>
              <p className="text-black/50 dark:text-white/45 text-[14px] mb-7 leading-relaxed">A brochure-style travel site rebuilt into a lead-ready WordPress experience, with 6 lead paths built across the site.</p>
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
                <span className="text-vare-purple">Start Your GHL Build</span>
              </span>
              <h2 className="text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Want a Patient System That Never Misses an Inquiry,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">Never Forgets a Reminder, and Never Stops Asking for Reviews?</span>
              </h2>
              <p className="text-black/40 dark:text-white/40 max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                Get a free GHL audit and see exactly what your current setup is losing - new patients to voicemail, revenue to no-shows, and reputation to a review process that never happens.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free GHL Audit
                </Link>
                <Link href="/portfolio" className="px-10 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                  View More Case Studies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
