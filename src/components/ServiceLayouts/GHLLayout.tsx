'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import {
  Zap, BarChart3, Globe, CheckCircle, ArrowRight, ChevronDown,
  ArrowUpRight, MessageSquare, Phone, Calendar, Users, Mail,
  Target, Settings, Layers, Shield, FileText, Bot,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceBlogSection from '../ServiceBlogSection';

gsap.registerPlugin(ScrollTrigger);

type StageKey = 'new' | 'nurture' | 'booked' | 'showed' | 'closed';

const STAGES: { key: StageKey; title: string; sub: string; count: number; label: string; Icon: any }[] = [
  { key: 'new', title: 'New Lead', sub: 'Captured & tagged in pipeline', count: 248, label: 'LEADS / MO', Icon: Target },
  { key: 'nurture', title: 'Nurture', sub: 'Sequence triggered', count: 186, label: 'ACTIVE', Icon: Zap },
  { key: 'booked', title: 'Booked', sub: 'Appointment confirmed', count: 94, label: 'BOOKED', Icon: Calendar },
  { key: 'showed', title: 'Showed', sub: 'Call completed', count: 71, label: 'SHOWED', Icon: Phone },
  { key: 'closed', title: 'Closed', sub: 'Deal won', count: 42, label: 'WON', Icon: CheckCircle },
];

const AUTOMATIONS: Record<StageKey, { title: string; sub: string; Icon: any }[]> = {
  new: [
    { title: 'Welcome email - New Lead', sub: 'New Lead', Icon: Mail },
    { title: 'SMS confirmation - New Lead', sub: 'New Lead', Icon: MessageSquare },
    { title: 'Tag added - New Lead', sub: 'New Lead', Icon: Target },
  ],
  nurture: [
    { title: 'Drip sequence started', sub: 'Nurture', Icon: Mail },
    { title: 'Voicemail drop triggered', sub: 'Nurture', Icon: Phone },
    { title: 'Lead score updated', sub: 'Nurture', Icon: BarChart3 },
  ],
  booked: [
    { title: 'Calendar invite sent', sub: 'Booked', Icon: Calendar },
    { title: 'Reminder SMS - 24h before', sub: 'Booked', Icon: MessageSquare },
    { title: 'Pre-call prep email', sub: 'Booked', Icon: Mail },
  ],
  showed: [
    { title: 'Post-call follow-up email', sub: 'Showed', Icon: Mail },
    { title: 'Proposal link sent', sub: 'Showed', Icon: FileText },
    { title: 'Pipeline stage updated', sub: 'Showed', Icon: Layers },
  ],
  closed: [
    { title: 'Welcome onboarding email', sub: 'Closed', Icon: Mail },
    { title: 'Review request triggered', sub: 'Closed', Icon: MessageSquare },
    { title: 'Referral sequence started', sub: 'Closed', Icon: Users },
  ],
};

const heroStats = [
  { value: '180+', label: 'GHL systems built' },
  { value: '65%', label: 'Avg. lead response time cut' },
  { value: '24/7', label: 'Automated follow-up coverage' },
];

const healthCheckRows: { label: string; sub: string; status: string; level: 'warn' | 'bad' }[] = [
  { label: 'Lead Response Speed', sub: 'Time from submission to first contact', status: '47 hrs avg.', level: 'bad' },
  { label: 'After-Hours Coverage', sub: 'Evenings, weekends, holidays', status: 'No Coverage', level: 'bad' },
  { label: 'Pipeline Visibility', sub: 'Lead stage tracking and follow-up', status: 'Spreadsheet', level: 'warn' },
  { label: 'Appointment Reminder System', sub: 'No-show prevention workflow', status: 'Manual or None', level: 'warn' },
  { label: 'Review Request Automation', sub: 'Post-job review collection', status: 'Not Running', level: 'bad' },
];

const heroWorkflowSteps = [
  { tag: 'IN', tagColor: 'bg-vare-purple', title: 'New Lead Submitted', sub: 'Trigger · Website form / Ad', time: ':00' },
  { tag: 'SMS', tagColor: 'bg-vare-pink', title: 'Instant SMS Sent to Lead', sub: 'Action · Personalized message', time: ':45s' },
  { tag: 'AI', tagColor: 'bg-vare-purple-light', title: 'AI Booking Reply', sub: 'Action · Calendar link sent', time: ':60s' },
  { tag: 'CRM', tagColor: 'bg-vare-purple', title: 'Pipeline Stage Updated', sub: 'Action · Stage: Booked', time: 'Auto' },
];

const revenueGaps = [
  {
    title: 'The 5-Minute Window',
    body: 'Businesses that respond to a lead within 5 minutes are 9 times more likely to convert that lead than those who wait 10 minutes. The average small business responds in 47 hours. By then, the prospect has already called three competitors and booked with whoever picked up first.',
    insight: 'GoHighLevel automation responds within 60 seconds, every time, without anyone touching their phone. That gap is where deals are won and lost.',
  },
  {
    title: 'After-Hours Revenue Gap',
    body: 'The average local service business misses roughly 34% of inquiries that come in after 5pm or on weekends. At a $350 average job value and 10 missed contacts per week, that is $1,225 in lost revenue going directly to the competitor who had a Missed Call Text-Back running.',
    insight: 'GHL automation covers after-hours without staff. Every missed call gets a text within 30 seconds, keeping the prospect in your pipeline until morning.',
  },
  {
    title: 'No-Show Revenue Drain',
    body: 'A 20 to 30% no-show rate is treated as normal by most service businesses. It is not normal. It is a systematic failure to remind people the appointment exists. At $300 average appointment value and 4 no-shows per week, that is $1,200 per month in blocked time that produced zero revenue.',
    insight: 'A three-step GHL reminder sequence (confirmation, 24hr reminder, 2hr reminder) cuts no-show rates by 35 to 45% in the first 60 days. That revenue comes back immediately.',
  },
  {
    title: 'Review Gap vs. Competitors',
    body: 'A business collecting reviews manually gets 4 to 8 new reviews per year. A competitor running automated review requests right after every job completion gets 4 to 8 per week. In 12 months, that competitor has 200 more reviews, dominates local search, and is the business AI engines cite when someone asks who to call.',
    insight: 'GHL review automation fires within 2 hours of job completion, when sentiment is highest. That velocity compounds into AI citations and local rankings that are nearly impossible to catch up to manually.',
  },
];

const salesPainPoints = [
  {
    num: '01',
    title: 'Your Leads Are Responding to Whoever Responded First. That Is Not You.',
    body: 'A prospect fills out your contact form at 2pm on a Tuesday. You get an email notification, get pulled into something else, and respond at 4:45pm. By then, they have already had a conversation with two other businesses and are leaning toward one of them. You were not worse. You were slower. In 2026, speed of response is the deciding factor in more buyer decisions than price, reviews, or reputation.',
    fix: 'GoHighLevel automation fires a personalized SMS response to every new lead within 60 seconds of submission, day or night, weekday or weekend. By the time they check their phone, you have already started the conversation. That first-mover advantage belongs to you from the day the system goes live.',
  },
  {
    num: '02',
    title: 'After 5pm, Your Business Stops Competing. Your Competitors Do Not.',
    body: 'Someone needs an HVAC repair on Saturday afternoon and calls three companies. The two that do not answer lose the job immediately to whichever one answers, or to the one whose Missed Call Text-Back fired in 30 seconds and kept the conversation alive. After hours is when a significant share of buying decisions happen for local service businesses, and most of them are being decided by automated systems, not by whoever happens to pick up.',
    fix: 'GHL Missed Call Text-Back activates within 30 seconds of a missed call, at any hour, any day. The message goes out in your voice, offers the right next step, and keeps the prospect engaged until your team is available. No staff needed. No leads lost to a voicemail that nobody listens to.',
  },
  {
    num: '03',
    title: 'Your Sales Pipeline Is a Spreadsheet Nobody Is Updating',
    body: 'You have leads in various stages of conversation, proposals sent, follow-ups pending, and appointments booked. You also have a spreadsheet or a notes app that is three weeks behind. When something falls through the cracks, it is not because your team does not care. It is because manual pipeline management breaks down under any real volume. Leads stop hearing from you, and they interpret that silence as disinterest and move on.',
    fix: 'A GHL visual pipeline that moves automatically. When a lead opens an email, they advance. When they book, the stage updates. When they no-show, a recovery sequence fires without anyone making a decision to send it. Every lead tracked, every stage visible, every next action handled by the system.',
  },
  {
    num: '04',
    title: 'You Are Paying for Five Tools That Were Never Built to Talk to Each Other',
    body: 'CRM over here. Email tool over there. SMS platform somewhere else. Booking calendar on a different tab. Funnel builder on yet another subscription. The average business running manual follow-up pays $200 to $400 per month for tools that require manual work to bridge the gaps between them, break when one updates its API, and create a new single point of failure every time someone forgets which password goes where.',
    fix: 'GoHighLevel replaces all five with one connected platform at a fraction of the combined cost. One login. One dashboard. One system where a lead that comes through a landing page automatically enters the CRM, triggers an SMS, and books into the calendar without any manual handoff between tools. As a GHL Setup & Automation Agency, the consolidation alone typically saves clients $150 to $300 per month on tool costs before automation benefits are even counted.',
  },
  {
    num: '05',
    title: 'Your Appointment No-Shows Are Not Bad Luck. They Are a Systems Problem.',
    body: 'A 20 to 30% no-show rate is often treated as an unfortunate reality of service-based businesses. It is not a reality. It is a predictable outcome of booking an appointment and then doing nothing to make the person feel accountable for showing up. You paid for staff availability. You blocked the slot. You earned nothing. And the person who did not show up probably just forgot, because no one reminded them more than once.',
    fix: 'A three-step GHL reminder sequence covering confirmation at booking, a 24-hour reminder, and a 2-hour reminder with a reschedule option. For no-shows, a recovery sequence fires automatically with a re-booking link. Most clients running this cut their no-show rate by 35 to 45% within 60 days. That is not a small number when multiplied across a full month of appointments.',
  },
  {
    num: '06',
    shift: '2026 Shift',
    title: 'Your Review Velocity Is So Slow That AI Engines Cannot Find Consistent Brand Signals',
    body: 'In 2026, the business AI engines like ChatGPT and Google AI Overviews recommend for local services are the ones with the densest, most recent, most consistent brand signal profiles. Review volume and recency are two of the most significant factors in those signals. A business asking for reviews manually, when someone remembers to ask, averages 6 to 10 new reviews per year. A competitor with automated review requests fired after every job averages that per week. That velocity gap becomes a citation gap within months, and once it compounds it is nearly impossible to close through manual effort.',
    fix: 'GHL review automation sends a review request within 2 hours of job completion or appointment close, when the customer\'s positive experience is freshest. Consistent review velocity builds the kind of brand signal density that AI engines recognize as a trusted, active business in your category. GoHighLevel automation services are not just a sales efficiency tool in 2026. They are brand presence infrastructure.',
  },
];

const approachTable: [string, string][] = [
  ['Lead response in hours or days when someone remembers', 'Automated response under 60 seconds, every lead, every time'],
  ['After-hours calls go to voicemail and are forgotten', 'Missed Call Text-Back fires in 30 seconds, any hour'],
  ['Follow-up depends on whoever remembers to follow up', 'Multi-step sequences run automatically based on lead behavior'],
  ['Pipeline is a spreadsheet two weeks out of date', 'Pipeline auto-advances based on actual lead actions'],
  ['Appointment reminders sent manually or not at all', 'Three-step reminder sequence runs from booking to day-of'],
  ['Reviews collected whenever someone thinks to ask', 'Review request fires within 2 hours of every job close'],
  ['Five tools that do not connect, breaking regularly', 'One GHL platform connecting every touchpoint end to end'],
];

const processTags = ['Map', 'Build', 'Test', 'Scale'];

const ghlCaseStudies = [
  {
    trigger: { tag: 'IN', tagColor: 'bg-vare-purple', title: 'Missed Call', sub: 'Instant Text-Back Sequence' },
    cat: 'HOME SERVICES · HVAC · DALLAS, TX',
    name: 'Apex Home Services',
    stats: [{ value: '+45%', label: 'Booked jobs (all 90 days)' }, { value: '<60s', label: 'Lead response time' }],
    beforeAfter: 'Before: After-hours calls went to voicemail and were lost. No follow-up system, no pipeline visibility, no review automation. After: Missed Call Text-Back captures every after-hours inquiry, a 5-step SMS sequence converts prospects to booked jobs, and automated review requests fire after every closed service call.',
    quote: 'We stopped losing after-hours calls to competitors the week this went live. First month, we booked 14 jobs that would have just gone cold.',
    author: 'Apex Home Services, Dallas, TX',
  },
  {
    trigger: { tag: 'CAL', tagColor: 'bg-vare-pink', title: 'Open House Lead', sub: 'Nurture Sequence' },
    cat: 'REAL ESTATE · BROKERAGE · TEXAS',
    name: 'Vanguard Realty Group',
    stats: [{ value: '3x', label: 'Faster lead response' }, { value: '70+', label: 'Leads nurtured per month' }],
    beforeAfter: 'Before: Open house leads collected on paper or a clipboard, entered manually into a spreadsheet, followed up sporadically. Most went cold within 72 hours. After: Every lead captured digitally, entered into GHL instantly, and enrolled in a 14-day nurture sequence that runs with no manual input from the agents.',
    quote: 'Leads from open houses actually get followed up now instead of going cold in a notebook. The pipeline finally shows us where every prospect actually is.',
    author: 'Vanguard Realty Group, Texas',
  },
  {
    trigger: { tag: 'RMD', tagColor: 'bg-vare-purple-light', title: 'Appointment Booked', sub: 'Reminder Sequence' },
    cat: 'HEALTHCARE · DENTAL · USA',
    name: 'Bright Smile Dental Group',
    stats: [{ value: '-38%', label: 'No-show rate reduction' }, { value: '+22%', label: 'Recall bookings' }],
    beforeAfter: 'Before: Staff manually called patients to confirm appointments, wrote recall notes on paper charts, and sent requests by hand when time allowed. After: Automated confirmation, 24hr reminder, and 2hr reminder for every appointment. Recall sequences trigger automatically at 6 months. Review requests fire 2 hours post-appointment.',
    quote: 'Our front desk got 12 hours back per week once the reminder and recall workflows ran themselves. The no-show drop paid for the entire build in under 30 days.',
    author: 'Bright Smile Dental Group, USA',
  },
];

const ghlFaqs = [
  { q: 'What does GoHighLevel automation actually do for a small business?', a: 'GoHighLevel automation handles the repetitive but revenue-critical parts of your sales and follow-up process automatically. When a lead submits a form, GHL responds via SMS or email within seconds without anyone touching their phone. It books appointments, sends reminders, moves leads through your pipeline based on their actual actions, requests reviews after jobs are completed, and tracks everything in one place. The result is consistent, fast follow-up at any scale without adding headcount.' },
  { q: 'How much does a GHL automation setup service cost?', a: 'GHL automation setup service pricing depends on the complexity of your sales process, the number of workflows, and whether third-party integrations are required. Most core builds covering CRM pipeline, lead capture, and primary follow-up sequences range from $1,500 to $5,000 as a one-time build. Ongoing managed engagements typically run $400 to $1,200 per month depending on scope. We scope every build individually after mapping your actual process, not from a fixed menu of packages.' },
  { q: 'How long does a GoHighLevel automation build take?', a: 'Most core GoHighLevel automation builds covering CRM pipeline, lead capture, and primary follow-up sequences take 2 to 3 weeks from start to live. More complex builds involving multiple funnels, third-party integrations, or multi-location configurations typically take 4 to 6 weeks. You receive a specific timeline after the initial business process mapping session, not a generic estimate before we understand what we are building.' },
  { q: 'Do I need to already have a GoHighLevel account?', a: 'No. We can set up a new GHL account and subaccount for your business, help you access GHL through a partner account at a reduced rate, or work inside an existing account you already have. If you are already in GHL but the automation is underperforming or incomplete, we audit and rebuild what is not working rather than starting from scratch unnecessarily.' },
  { q: 'What tools does GoHighLevel replace?', a: 'GoHighLevel natively replaces a CRM like HubSpot or Salesforce, an email marketing tool like Mailchimp or ActiveCampaign, an SMS platform like Twilio, a booking calendar like Calendly, a funnel builder like ClickFunnels, and a review management tool like Podium or BirdEye. Most businesses consolidate four to six separate subscriptions into one GHL account. We map your current stack and tell you specifically what can be replaced versus what should stay based on your actual usage.' },
  { q: 'How do I choose the right GHL automation providers?', a: 'The right GHL automation providers have delivered builds in your specific industry, map your business process before building anything, provide clear documentation and training so you are not permanently dependent on them for every change, and can show you real client outcomes rather than feature lists. Ask any provider for examples in your business category, ask how they handle testing before going live, and ask what post-launch support looks like. Providers offering a one-time setup with no follow-through tend to produce systems that degrade as the business evolves.' },
  { q: 'What businesses benefit most from GoHighLevel automation services?', a: 'Any business where leads come in faster than a team can manually respond, where appointments need booking and confirmation, or where follow-up consistency directly drives revenue. In practice: local service businesses like HVAC, plumbing, roofing, and dental practices, real estate agents and brokers, marketing agencies managing multiple clients, eCommerce brands needing post-purchase sequences, and SaaS companies running trial-to-paid flows. If your revenue depends on following up and you are doing it manually, GoHighLevel automation services directly address the constraint.' },
  { q: 'Will the automated messages sound robotic to my leads?', a: 'No. Every sequence we build is written in your business\'s voice, not a generic template. The difference between a gohighlevel automation setup that converts and one that feels like spam is almost entirely in the copywriting and personalization. Most leads cannot tell the first message was automated because it arrives fast, uses their name, references what they inquired about, and sounds like a responsive person, not a bot. We write every sequence from scratch for every client.' },
  { q: 'Can GoHighLevel automation help with local SEO and AI search citations?', a: 'Yes, and in a compounding way that most businesses have not fully connected yet. GHL review automation generates a consistent flow of new Google reviews that directly impact local search rankings. AI engines like ChatGPT, Perplexity, and Google AI Overviews factor in review volume, review recency, and brand responsiveness when surfacing local business recommendations. A business running automated review requests collects reviews at 10 to 20 times the rate of one asking manually. That velocity gap becomes a citation gap within months and a ranking gap within a year.' },
  { q: 'What makes Vareweb different from other Go High-Level Automation Agencies?', a: 'We build GoHighLevel automation as one connected layer of a complete revenue infrastructure, not a standalone tool setup. Because Vareweb also provides SEO, web design, and social media management, every GHL system we build connects to the actual lead sources our clients are already generating traffic from. A lead that comes from a blog post, a Google search, or a social profile feeds the same GHL pipeline. Every touchpoint is coordinated, not siloed. And every build includes full documentation and team training so you are not dependent on us to change a workflow when your offer evolves six months from now.' },
];

export default function GHLLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeStage, setActiveStage] = useState<StageKey>('new');
  const [revealedGaps, setRevealedGaps] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.ghl-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="bg-white dark:bg-[#0a0e1a]">

      {/* ─── Hero ─── */}
      <section className="relative pt-40 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]" />
        <div className="absolute top-1/4 left-1/6 w-[600px] h-[600px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.05] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/6 w-[500px] h-[500px] bg-vare-pink/[0.03] dark:bg-vare-pink/[0.04] rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade flex items-center gap-2 text-xs text-black/40 dark:text-white/30 mb-8">
            <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link>
            <span>/</span>
            <span>Automation</span>
            <span>/</span>
            <span className="text-black/70 dark:text-white/60">GoHighLevel</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <div className="ghl-fade mb-10">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">GoHighLevel Automation Services</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">Dallas, TX</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">2026</span>
                </span>
              </div>
              <h1 className="ghl-fade text-[clamp(2rem,4vw,3.5rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                GoHighLevel Automation Services That Follow Up in 60 Seconds and{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500">Convert Leads While You Sleep</span>
              </h1>
              <p className="ghl-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[540px]">
                Vareweb is a GHL Setup &amp; Automation Agency building GoHighLevel automation systems for small businesses and agencies across the USA. We build the workflows, pipelines, and follow-up sequences that capture every lead, respond within 60 seconds, book appointments without staff involvement, and run your entire sales process on autopilot. The leads you are losing to slow follow-up right now stop disappearing the week your GHL system goes live.
              </p>
              <div className="ghl-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Automation Audit
                </Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                  See Live Builds
                </Link>
              </div>
              {/* Stats */}
              <div className="ghl-fade flex items-end gap-12">
                {heroStats.map((s, i) => (
                  <div key={i}>
                    <div className={`text-[2rem] font-black leading-none ${i === 0 ? 'text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light' : 'text-black dark:text-white'}`}>{s.value}</div>
                    <div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Automation Health Check + Live Workflow */}
            <div className="ghl-fade lg:flex flex-col gap-5">
              <div className="w-full rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225]/80 overflow-hidden shadow-xl dark:shadow-none">
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]">
                  <span className="text-black dark:text-white text-xs font-bold">Automation Health Check</span>
                  <span className="text-black/30 dark:text-white/25 text-[9px] uppercase tracking-wider">Typical manual sales process</span>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {healthCheckRows.map((row, i) => (
                    <div key={i} className="flex items-center justify-between gap-4 px-5 py-4">
                      <div>
                        <p className="text-black dark:text-white text-sm font-bold">{row.label}</p>
                        <p className="text-black/40 dark:text-white/30 text-[11px] mt-0.5">{row.sub}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold whitespace-nowrap border ${
                        row.level === 'bad'
                          ? 'bg-red-500/10 text-red-500 border-red-500/20'
                          : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                      }`}>{row.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225]/80 overflow-hidden shadow-xl dark:shadow-none">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex-1 mx-2 px-3 py-1 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/[0.06] rounded-md text-[9px] text-black/35 dark:text-white/25 font-mono">
                    vareweb.ghl.com / workflows
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-emerald-500 text-[9px] font-bold uppercase tracking-widest whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Automation Active
                  </span>
                </div>

                <div className="p-5 space-y-1">
                  {heroWorkflowSteps.map((step, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && (
                        <div className="flex items-center pl-7">
                          <div className="w-px h-5 bg-vare-purple/30 dark:bg-vare-purple/20" />
                          <div className="w-2 h-2 rounded-full bg-vare-purple ml-[-4.5px] shadow-[0_0_6px_rgba(99,53,133,0.5)]" />
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06]">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-9 h-9 rounded-lg ${step.tagColor} flex items-center justify-center flex-shrink-0`}>
                            <span className="text-white text-[9px] font-black">{step.tag}</span>
                          </div>
                          <div className="min-w-0">
                            <p className="text-black dark:text-white text-sm font-bold truncate">{step.title}</p>
                            <p className="text-black/65 dark:text-white/60 text-xs truncate">{step.sub}</p>
                          </div>
                        </div>
                        <span className="text-black/30 dark:text-white/25 text-[10px] font-bold flex-shrink-0">{step.time}</span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Tracking Bar ─── */}
      <section className="py-5 border-y border-gray-200 dark:border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <span className="text-black/75 dark:text-white/75 text-xs font-bold uppercase tracking-[0.15em]">Certified Partner</span>
            <div className="hidden sm:flex items-center gap-8">
              {['GoHighLevel', 'Zapier', 'Make', 'Twilio', 'Stripe', 'Calendly'].map((name, i) => (
                <span key={i} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-[0.15em]">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── What Slow Follow-Up Actually Costs ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">What Slow Follow-Up Actually Costs</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              The Revenue Leaking Out of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-violet-500">Your Business Right Now</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              Click each gap to see the real numbers behind what manual follow-up costs a business in your category. These are not edge cases. They are the exact patterns we find in the first audit of every new client account, before we touch a single workflow.
            </p>
          </div>
          <div className="ghl-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06]">
              <span className="text-black/65 dark:text-white/55 text-[10px] font-bold uppercase tracking-[0.15em]">Lead Loss Revealer</span>
              <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em]">{revealedGaps.length} / {revenueGaps.length} revealed</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y lg:divide-y-0 lg:divide-x divide-gray-200 dark:divide-white/[0.06]">
              {revenueGaps.map((gap, i) => {
                const isRevealed = revealedGaps.includes(i);
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setRevealedGaps((prev) => (isRevealed ? prev.filter((x) => x !== i) : [...prev, i]))}
                    className="text-left p-6 hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors"
                  >
                    <h3 className="text-black dark:text-white font-bold text-base mb-3">{gap.title}</h3>
                    {isRevealed ? (
                      <>
                        <div className="p-3 rounded-lg border border-vare-purple/20 bg-vare-purple/[0.03] mb-3">
                          <p className="text-black/60 dark:text-white/55 text-[13px] italic leading-[1.7]">{gap.body}</p>
                        </div>
                        <p className="text-vare-purple text-[13px] leading-[1.6]">→ {gap.insight}</p>
                      </>
                    ) : (
                      <p className="text-black/35 dark:text-white/30 text-[13px]">Click to reveal what this is costing you.</p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Interactive Pipeline Stages ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade text-center mb-14">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
              <span className="text-black/70 dark:text-white/65">Pipeline Stages</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15]">
              Every Lead. Tracked &amp; Nurtured.
            </h2>
          </div>

          {/* Stage Cards Row */}
          <div className="ghl-fade grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
            {STAGES.map((stage) => {
              const isActive = activeStage === stage.key;
              return (
                <button
                  key={stage.key}
                  onClick={() => setActiveStage(stage.key)}
                  className={`text-left p-5 rounded-2xl border-2 transition-all duration-300 ${
                    isActive
                      ? 'border-vare-purple bg-white dark:bg-white/[0.04] shadow-lg dark:shadow-none'
                      : 'border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] hover:border-gray-300 dark:hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isActive
                        ? 'bg-vare-purple text-white'
                        : 'bg-gray-100 dark:bg-white/[0.06] text-black/60 dark:text-white/60'
                    }`}>
                      <stage.Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className={`font-bold text-sm ${isActive ? 'text-black dark:text-white' : 'text-black/70 dark:text-white/70'}`}>{stage.title}</p>
                      <p className="text-[10px] text-black/35 dark:text-white/35 leading-tight">{stage.sub}</p>
                    </div>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className={`text-3xl font-black ${isActive ? 'text-vare-purple' : 'text-black dark:text-white'}`}>{stage.count}</span>
                    <span className="text-[9px] font-bold text-black/30 dark:text-white/30 uppercase tracking-wider">{stage.label}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Automation Fires Row */}
          <div className="ghl-fade rounded-2xl bg-gray-50 dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.06] p-6">
            <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-6 items-start">
              {/* Left label */}
              <div>
                <p className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em] mb-1">Automation Fires</p>
                <p className="text-black dark:text-white font-black text-lg">{STAGES.find(s => s.key === activeStage)?.title} Stage</p>
              </div>
              {/* Right cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {AUTOMATIONS[activeStage].map((auto, i) => (
                  <div key={`${activeStage}-${i}`} className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06]">
                    <div className="w-9 h-9 rounded-lg bg-vare-purple/10 flex items-center justify-center flex-shrink-0">
                      <auto.Icon className="w-4 h-4 text-vare-purple" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-black dark:text-white text-sm font-bold leading-snug">{auto.title}</p>
                      <p className="text-black/30 dark:text-white/30 text-[10px]">{auto.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Six Ways a Manual Sales Process Is Costing You Leads, Time, and Closed Deals ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">The Real Problems</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              Six Ways a Manual Sales Process Is Costing You{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-violet-500">Leads, Time, and Closed Deals</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              Most businesses do not lose customers because their service is worse than a competitor&apos;s. They lose them because a competitor with GHL automation responded faster, followed up longer, and collected more reviews while the other business was doing it all by hand and forgetting half of it.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {salesPainPoints.map((p, i) => (
              <div key={i} className="ghl-fade p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-vare-purple text-[10px] font-black uppercase tracking-[0.15em]">Pain Point {p.num}</span>
                  {p.shift && <span className="px-2 py-0.5 rounded-full bg-vare-purple text-white text-[9px] font-black uppercase tracking-wider">{p.shift}</span>}
                </div>
                <h3 className="text-black dark:text-white font-bold text-lg mb-3 leading-snug">{p.title}</h3>
                <p className="text-black/60 dark:text-white/60 text-[15px] leading-[1.75] mb-5">{p.body}</p>
                <div className="p-4 rounded-xl border border-vare-purple/20 bg-vare-purple/[0.03]">
                  <span className="text-vare-purple text-[10px] font-black uppercase tracking-widest block mb-1.5">Fix</span>
                  <p className="text-black/65 dark:text-white/60 text-[13px] leading-[1.7]">{p.fix}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Approach ─── */}
      <section className="py-14 sm:py-14 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left: text */}
            <div className="lg:col-span-7 ghl-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-8">
                Most GHL Builds Fail Because They Were Built{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500 ">Before Anyone Mapped the Business Process</span>
              </h2>
              <div className="space-y-6 text-base leading-[1.85]">
                <p className="text-black/70 dark:text-white/65">
                  The most common reason a GoHighLevel automation setup fails to produce results is not a platform problem. It is a sequencing problem. An agency builds a workflow based on what looks logical in a template, without sitting down and mapping how the business actually sells, how its customers actually make decisions, and what the friction points in the current process actually are. The result is an automation system that fires messages at the wrong time, in the wrong order, to the wrong segment, and the business owner concludes that GHL does not work. It works. The build was just wrong.
                </p>
                <p className="text-black/60 dark:text-white/60">
                  As a Go High-Level Automation Agency with 180+ builds delivered across home services, real estate, healthcare, agencies, and eCommerce, we do not touch a single workflow until we have mapped your actual sales process: how leads come in, what the typical buying timeline looks like, where follow-up currently breaks down, and what your team&apos;s capacity realistically allows. The build that comes out of that mapping is specific to your business, not copied from another industry&apos;s snapshot. And because Vareweb also manages SEO, web design, and social media for many of the same clients, the GHL automation we build connects to the actual lead sources generating traffic, not to a hypothetical funnel that assumes the traffic exists.
                </p>
              </div>
            </div>

            {/* Right: comparison table */}
            <div className="lg:col-span-5 ghl-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06]">
                  <div className="px-6 py-4">
                    <span className="text-black/70 dark:text-white/70 text-xs font-black uppercase tracking-[0.15em]">Manual Process Without GHL</span>
                  </div>
                  <div className="px-6 py-4">
                    <span className="text-vare-purple text-xs font-black uppercase tracking-[0.15em]">Vareweb GoHighLevel Automation</span>
                  </div>
                </div>
                {approachTable.map(([manual, auto], i) => (
                  <div key={i} className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06] border-t border-gray-200 dark:border-white/[0.06]">
                    <div className="px-6 py-4">
                      <span className="text-black/55 dark:text-white/50 text-sm leading-snug">{manual}</span>
                    </div>
                    <div className="px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm leading-snug">{auto}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── What Is GoHighLevel ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left */}
            <div className="lg:col-span-6 ghl-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">What Is GoHighLevel?</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-8">
                One Platform,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500 ">Replacing Your Entire Stack</span>
              </h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.8] mb-10 max-w-[520px]">
                GoHighLevel (GHL) is an all-in-one sales and marketing platform built for small businesses and agencies. Instead of paying for - and manually connecting - a CRM, an email tool, an SMS tool, a booking calendar, and a funnel builder, GHL combines them into one connected system.
              </p>

              <div className="space-y-6">
                {[
                  { tag: 'CRM', title: 'CRM & Pipeline Management', desc: 'Every lead and customer tracked in one place, automatically.' },
                  { tag: 'SMS', title: 'SMS, Email & Call Automation', desc: 'Two-way messaging and automated sequences from a single inbox.' },
                  { tag: 'CAL', title: 'Appointment Booking', desc: 'Calendars that sync, confirm, and follow up without staff involvement.' },
                  { tag: '★', title: 'Reputation Management', desc: 'Automated review requests sent right after a job or sale closes.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-vare-purple/10 dark:bg-vare-purple/15 border border-vare-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-vare-purple text-[9px] font-black">{item.tag}</span>
                    </div>
                    <div>
                      <h3 className="text-black dark:text-white font-bold text-base">{item.title}</h3>
                      <p className="text-black/60 dark:text-white/60 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Replaces table */}
            <div className="lg:col-span-6 ghl-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { feature: 'CRM', replaces: 'HubSpot' },
                    { feature: 'Email Marketing', replaces: 'Mailchimp' },
                    { feature: 'SMS Marketing', replaces: 'Twilio setup' },
                    { feature: 'Appointment Booking', replaces: 'Calendly' },
                    { feature: 'Funnels & Landing Pages', replaces: 'ClickFunnels' },
                    { feature: 'Review Management', replaces: 'Podium' },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm">{row.feature}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-vare-purple text-sm font-bold">Included</span>
                        <span className="text-black/25 dark:text-white/25 text-xs line-through">replaces {row.replaces}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── What We Automate ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">What We Build</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              Full-Stack GHL Automation,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Not Just Workflows</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              Every Vareweb GoHighLevel automation engagement covers the complete revenue engine: lead capture, instant response, nurture sequences, appointment management, pipeline tracking, and reporting. Not a workflow template handed over in a ZIP file.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.features.map((f, i) => (
              <div key={i} className="ghl-fade group p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#1a1f35] border border-gray-200 dark:border-white/[0.08] flex items-center justify-center mb-5 group-hover:bg-vare-purple group-hover:border-vare-purple transition-colors">
                  <f.icon className="w-5 h-5 text-vare-purple group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2.5">{f.title}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-[1.7]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              From Business Audit to Fully Automated{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">in Three to Six Weeks</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              We do not start building until we understand the business. Every GHL automation setup service engagement begins with a process mapping session because building automation for a process you do not understand produces automation that runs the wrong process faster.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {service.process.map((step, i) => (
              <div key={i} className="ghl-fade p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.12em] mb-5">
                  {step.num} / {(processTags[i] ?? step.title.split(' ')[0]).toUpperCase()}
                </div>
                <h3 className="text-black dark:text-white font-bold text-base mb-3 leading-snug">{step.title}</h3>
                <p className="text-black/65 dark:text-white/60 text-base leading-[1.7]">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="ghl-fade border-t border-gray-200 dark:border-white/[0.06] pt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '180+', label: 'GoHighLevel automation systems built and delivered' },
                { value: '65%', label: 'Average lead response time reduction after go-live' },
                { value: '15h', label: 'Average weekly staff hours recovered through automation' },
                { value: '40%', label: 'Average close rate lift within first 90 days of automation' },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.value}</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Results In The Wild</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              Built, Launched,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">and Producing Results</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base leading-relaxed">
              Real GoHighLevel automation builds across home services, real estate, and healthcare. Not impressions and open rates. Booked jobs, response times, and revenue outcomes that were directly attributable to the automation system going live.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {ghlCaseStudies.map((cs, i) => (
              <div key={i} className="ghl-fade flex flex-col rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] overflow-hidden">
                {/* Trigger card */}
                <div className="p-5 bg-gray-50 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/[0.06]">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg ${cs.trigger.tagColor} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-[8px] font-black">{cs.trigger.tag}</span>
                    </div>
                    <div>
                      <p className="text-black dark:text-white text-sm font-bold">{cs.trigger.title}</p>
                      <p className="text-black/60 dark:text-white/55 text-xs">{cs.trigger.sub}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-xs text-vare-purple uppercase tracking-[0.15em] font-bold mb-2">{cs.cat}</div>
                  <h3 className="text-black dark:text-white font-bold text-xl mb-6">{cs.name}</h3>

                  <div className="flex items-end gap-6 mb-6">
                    {cs.stats.map((s, j) => (
                      <div key={j}>
                        <div className="text-2xl font-black text-vare-purple leading-none">{s.value}</div>
                        <div className="text-black/25 dark:text-white/25 text-[10px] mt-1">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <p className="text-black/55 dark:text-white/50 text-[12px] leading-[1.7] mb-5">{cs.beforeAfter}</p>

                  <div className="mt-auto pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                    <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.7]  mb-2">&ldquo;{cs.quote}&rdquo;</p>
                    <p className="text-black/55 dark:text-white/50 text-xs">- {cs.author}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="ghl-fade text-center">
            <Link href="/portfolio" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
              View All Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Use Cases ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Who We Build For</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              GoHighLevel Automation Built For{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Your Business Model</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              The right gohighlevel automation setup looks different depending on how your business acquires leads, how your customers buy, and what your team&apos;s capacity allows. Here is how we approach each major business type.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { tag: 'AGENCIES', title: 'Marketing Agencies', desc: 'White-label sub-accounts, client onboarding automations, snapshot templates for rapid deployment, and branded dashboards that your clients see without seeing GHL behind it.', bullets: ['Multi-client subaccount management', 'Branded white-label dashboards', 'Automated client onboarding flows', 'Snapshot deployment across accounts'], stat: '60+', statLabel: 'agency accounts configured' },
              { tag: 'LOCAL BUSINESS', title: 'Local Service Businesses', desc: 'Appointment booking, Missed Call Text-Back automation, review request sequences for home services, medical, dental, legal, and any other local service business where speed of response determines who gets the job.', bullets: ['Missed call text-back (30 second fire)', 'Google review automation', 'Appointment reminder sequences', 'Post-job follow-up and recall'], stat: '3x', statLabel: 'average review velocity increase' },
              { tag: 'ECOMMERCE', title: 'eCommerce Brands', desc: 'Abandoned cart recovery, post-purchase cross-sell sequences, VIP segmentation for lapsed customers, and loyalty automations that drive repeat revenue without requiring ongoing manual effort.', bullets: ['Abandoned cart recovery flows', 'Post-purchase cross-sell sequences', 'VIP and loyalty segmentation', 'Lapsed customer win-back campaigns'], stat: '+25%', statLabel: 'average repeat purchase rate' },
              { tag: 'SAAS', title: 'SaaS and B2B Companies', desc: 'Trial to paid conversion flows, onboarding drip sequences, usage-based trigger campaigns, churn prevention automations, and expansion revenue flows that run based on product behavioral signals.', bullets: ['Trial-to-paid conversion sequences', 'Usage-based trigger campaigns', 'Churn prevention workflows', 'Expansion and upsell automations'], stat: '+40%', statLabel: 'average trial conversion rate' },
            ].map((item, i) => (
              <div key={i} className="ghl-fade group flex flex-col p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
                <div className="text-xs text-vare-purple uppercase tracking-[0.15em] font-bold mb-2">{item.tag}</div>
                <h3 className="text-black dark:text-white font-bold text-base mb-3">{item.title}</h3>
                <p className="text-black/65 dark:text-white/60 text-base leading-[1.7] mb-5">{item.desc}</p>
                <ul className="space-y-2 mb-auto">
                  {item.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-black/60 dark:text-white/60 text-[13px]">
                      <span className="text-vare-purple/60 mt-px">→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                  <span className="text-vare-purple text-lg font-black">{item.stat}</span>
                  <span className="text-black/55 dark:text-white/50 text-xs ml-1.5">{item.statLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Tech Stack ───
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade text-center mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Integrations</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15]">
              Connected To{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Everything</span>
            </h2>
          </div>
          <div className="ghl-fade flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {service.technologies.map((tech, i) => (
              <span key={i} className="px-5 py-2.5 rounded-full bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] text-black/70 dark:text-white/65 text-xs font-bold uppercase tracking-wider hover:border-vare-purple/30 dark:hover:border-vare-purple/20 hover:text-vare-purple transition-all cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section> */}

      {/* ─── Connected To Growth ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 ghl-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Connected To Growth</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-6">
                Automation That Works{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500 ">With Your Marketing</span>
              </h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.8] mb-10 max-w-[520px]">
                GHL automation is most powerful when it&apos;s connected to the channels actually generating your leads - your website, your ads, your SEO. We build workflows that plug directly into the rest of your marketing stack, so every lead source feeds the same system instead of living in its own silo.
              </p>
              <ul className="space-y-4">
                {[
                  'Website & landing page form integration',
                  'Paid ad lead-source tracking by campaign',
                  'Call tracking & recording built in',
                  'Works alongside our SEO & web design teams',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-black/60 dark:text-white/60 text-sm">
                    <CheckCircle className="w-4 h-4 text-vare-purple-light flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 ghl-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { label: 'Avg. lead response time', value: '< 60 sec', color: 'text-vare-purple-light' },
                    { label: 'Missed-call recovery', value: 'Automated', color: 'text-vare-purple-light', dot: true },
                    { label: 'Pipeline visibility', value: 'Real-time ✓', color: 'text-vare-purple-light' },
                    { label: 'Review request automation', value: 'Active ✓', color: 'text-vare-purple-light' },
                    { label: 'Reporting cadence', value: 'Monthly', color: 'text-vare-purple-light' },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm">{row.label}</span>
                      <span className={`${row.color} text-sm font-bold flex items-center gap-1.5`}>
                        {row.value}
                        {row.dot && <span className="w-2 h-2 rounded-full bg-vare-purple animate-pulse" />}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceBlogSection
        keyword="GoHighLevel automation"
        heading="GHL & Automation"
        accentText="Insights"
        fadeClass="ghl-fade"
      />

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="ghl-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Questions and Answers</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-tight mb-4">
                Straight Answers on{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">GoHighLevel Automation</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 text-base leading-relaxed">The questions we get asked most before a new client decides to work with us as their GoHighLevel automation agency. Answered the way we would answer them in a call, not with the vague copy most GHL agency pages give you.</p>
            </div>
            <div className="space-y-3">
              {ghlFaqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={i} className="ghl-fade rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <h3 className="text-black dark:text-white font-bold text-sm sm:text-base">{faq.q}</h3>
                      <span className="w-7 h-7 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center flex-shrink-0 text-vare-purple">
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                      </span>
                    </button>
                    {isOpen && (
                      <p className="px-6 pb-5 text-black/65 dark:text-white/60 text-sm leading-[1.8]">{faq.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ghl-fade rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Stop Losing Leads</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">
                Every Lead You Lose to Slow Follow-Up{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Is a Lead That Found Someone Faster.</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">
                Get a free automation audit and see exactly where leads are falling through the cracks in your current process, what fixing each gap is worth in revenue, and what a correctly built GHL system looks like for your specific business model.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Automation Audit
                </Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                  Talk to Our Team
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-10 text-black/40 dark:text-white/30 text-[13px]">
                {['Free strategy session included', 'Custom workflow map delivered', 'No long-term lock-in required', '180+ GHL systems built'].map((item, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
