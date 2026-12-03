'use client';

// Eric's Pressure Washing and Lawn Care GoHighLevel automation case study.
// Rendered inside /portfolio/[slug], which supplies the global header (Navigation),
// the <main> wrapper and the global footer, so this component renders sections only.
// SEO title/description/OG image live in data.ts (item.seo) and are applied by
// src/app/portfolio/[slug]/layout.tsx. No outbound links to the client's site by design.
// The homepage screenshot is cropped below the site's contact bar so the owner's
// personal email and phone number are not republished here.

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Phone, PhoneMissed } from 'lucide-react';

const SLUG = 'gohighlevel-erics-pressure-washing';
const PAGE_URL = `https://vareweb.com/portfolio/${SLUG}`;
const PUBLISHED = '2026-12-03';
const CLD = 'https://res.cloudinary.com/np6wf7ks/image/upload';
const FOLDER = `vareweb/portfolio/${SLUG}`;

/** Cloudinary URL for a screenshot, optionally resized to `w` pixels wide. */
const img = (name: string, w?: number) => `${CLD}/f_auto,q_auto${w ? `,c_limit,w_${w}` : ''}/${FOLDER}/${name}.webp`;
const srcSet = (name: string, widths: number[]) => widths.map((w) => `${img(name, w)} ${w}w`).join(', ');
const raw = (name: string) => `${CLD}/${FOLDER}/${name}.webp`;
const WIDE = [640, 1080, 1600, 2160];

const DESCRIPTION =
  'How Vareweb set up GoHighLevel for Eric’s Pressure Washing in Zephyrhills, FL: missed-call text-back, review requests by SMS and email, and one place to track every lead.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const facts: [string, string][] = [
  ['Client', 'Eric’s Pressure Washing and Lawn Care'],
  ['Location', 'Zephyrhills, Florida'],
  ['Serves', 'Zephyrhills, Wesley Chapel and Dade City'],
  ['Platform', 'GoHighLevel'],
];

const before = [
  'Calls rang out while Eric was on a job, with the pressure washer running.',
  'Callers who reach voicemail often hang up and try the next company instead.',
  'No record of who had called, so there was no one to call back.',
  'Reviews depended on Eric remembering to ask after a long day.',
];

const after = [
  'Every missed call gets a text back within moments, from the business number.',
  'Callers reply by text, so the quote request is captured even while he works.',
  'Every caller is saved as a contact, with the whole conversation in one inbox.',
  'Finished jobs trigger a review request by text, with an email reminder.',
];

type Step = { kind: 'trigger' | 'action' | 'wait' | 'branch'; text: string };

const missedCall: Step[] = [
  { kind: 'trigger', text: 'Call to the business number is not answered' },
  { kind: 'action', text: 'Send SMS from the business number: sorry we missed you, how can we help?' },
  { kind: 'action', text: 'Create or update the contact with the caller’s number' },
  { kind: 'action', text: 'Add an opportunity to the New Lead stage of the pipeline' },
  { kind: 'action', text: 'Notify Eric on his phone so he can reply between jobs' },
];

const reviews: Step[] = [
  { kind: 'trigger', text: 'Job is marked as completed' },
  { kind: 'action', text: 'Send SMS thanking the customer, with a direct link to leave a Google review' },
  { kind: 'wait', text: 'Wait a few days' },
  { kind: 'branch', text: 'Has the customer left a review?' },
  { kind: 'action', text: 'If not, send a friendly email reminder with the same link' },
];

const tracking = [
  { title: 'One inbox', body: 'Texts and call history from every customer sit in one place, on the desktop and in the mobile app.' },
  { title: 'A simple pipeline', body: 'New leads, quoted jobs, booked jobs and completed jobs, so nothing sits forgotten in a text thread.' },
  { title: 'Alerts, not admin', body: 'Eric gets a notification when someone replies. The follow-up and review messages send themselves.' },
];

const faqs = [
  {
    q: 'What is missed-call text-back?',
    a: 'It’s an automation that sends a text message to anyone whose call goes unanswered. The caller gets an instant reply from the business number instead of silence, which keeps them from calling a competitor and gives the owner a written record to follow up on. For a business where the owner is out on jobs all day, it turns most missed calls into conversations.',
  },
  {
    q: 'Do I need to register my number to send business texts in the US?',
    a: 'Yes. US carriers require business text messaging from local numbers to be registered through A2P 10DLC, which GoHighLevel handles through its phone system. Registration takes some time to approve, and unregistered numbers can have messages blocked, so it should be done before automations go live.',
  },
  {
    q: 'Can I keep my existing business phone number?',
    a: 'Usually, yes. The number can be ported into GoHighLevel, or calls can be forwarded to a GoHighLevel number so the automations can see when a call is missed. Which route works best depends on your carrier and how you use the number today.',
  },
  {
    q: 'Is it okay to automate Google review requests?',
    a: 'Yes, as long as every customer gets the same request. Google’s policies don’t allow review gating, which means only asking customers you expect to be happy. Sending every completed job the same review link is allowed and is the most reliable way to build reviews steadily.',
  },
  {
    q: 'Is GoHighLevel worth it for a one-person service business?',
    a: 'It’s most useful exactly there. An owner who is on jobs all day can’t answer every call or remember every follow-up. Two or three well-built automations, like missed-call text-back and review requests, cover the jobs that otherwise fall through the cracks.',
  },
];

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

// The Vareweb Organization and WebSite nodes are already on every page (root layout),
// so this graph references them by @id instead of repeating them.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${PAGE_URL}#article`,
      headline: 'GoHighLevel missed-call and review automation for Eric’s Pressure Washing and Lawn Care',
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'en-US',
      articleSection: 'Case Studies',
      keywords: ['GoHighLevel automation', 'missed-call text-back', 'review automation', 'SMS automation', 'CRM pipeline', 'home services', 'case study'],
      image: [raw('home-desktop')],
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL, url: PAGE_URL, isPartOf: { '@id': 'https://vareweb.com/#website' } },
      author: { '@id': 'https://vareweb.com/#organization' },
      publisher: { '@id': 'https://vareweb.com/#organization' },
      about: { '@id': `${PAGE_URL}#client` },
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${PAGE_URL}#client`,
      name: 'Eric’s Pressure Washing and Lawn Care',
      address: { '@type': 'PostalAddress', addressLocality: 'Zephyrhills', addressRegion: 'FL', addressCountry: 'US' },
      areaServed: ['Zephyrhills, FL', 'Wesley Chapel, FL', 'Dade City, FL'].map((name) => ({ '@type': 'City', name })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com/' },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://vareweb.com/portfolio' },
        { '@type': 'ListItem', position: 3, name: 'Eric’s Pressure Washing', item: PAGE_URL },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

const h2 = 'text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-black dark:text-white';
const body = 'text-[1rem] sm:text-[1.05rem] leading-[1.8] text-gray-700 dark:text-gray-300';

// A phone showing a sample missed-call conversation. The screen stays light in dark mode,
// like a real phone would.
function PhoneMock() {
  return (
    <figure className="mx-auto w-full max-w-[330px]">
      <div className="rounded-[2.6rem] border-[9px] border-[#1a1028] bg-[#f6f4fa] text-[#1a1028] shadow-[0_50px_110px_-40px_rgba(26,16,40,0.65)] dark:shadow-[0_50px_110px_-40px_rgba(149,72,224,0.45)] dark:ring-1 dark:ring-white/10">
        <div className="flex justify-center pt-2.5">
          <span aria-hidden className="h-[22px] w-24 rounded-full bg-[#1a1028]" />
        </div>
        <div className="px-4 pb-6 pt-4">
          <p className="text-center text-sm font-bold">Eric’s Pressure Washing</p>
          <p className="text-center text-xs text-gray-500">Business line</p>

          <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fde8ef] text-[#d6336c]">
              <PhoneMissed size={17} aria-hidden />
            </span>
            <span className="text-sm">
              <span className="block font-semibold">Missed call</span>
              <span className="block text-xs text-gray-500">(813) 555-0142 · 10:42 AM</span>
            </span>
          </div>

          <div className="mt-5 space-y-3 text-[0.85rem] leading-snug">
            <div className="ml-auto w-[86%] rounded-2xl rounded-br-md bg-gradient-to-br from-vare-purple to-vare-pink p-3 text-white">
              Hi, this is Eric’s Pressure Washing and Lawn Care. Sorry we missed your call, we’re out on a job. How can we help you today?
              <span className="mt-1.5 block text-right text-[0.65rem] text-white/75">Sent automatically · 10:42 AM</span>
            </div>
            <div className="w-[80%] rounded-2xl rounded-bl-md bg-white p-3 ring-1 ring-black/5">
              Hi! Looking for a quote to pressure wash my driveway and pool deck.
              <span className="mt-1.5 block text-[0.65rem] text-gray-500">10:44 AM</span>
            </div>
            <div className="ml-auto w-[70%] rounded-2xl rounded-br-md bg-gradient-to-br from-vare-purple to-vare-pink p-3 text-white">
              Sure thing. I’ll be done here in an hour and will call you right after.
              <span className="mt-1.5 block text-right text-[0.65rem] text-white/75">Eric · 10:51 AM</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">Sample conversation. Caller details are made up.</figcaption>
    </figure>
  );
}

const kindStyle: Record<Step['kind'], { label: string; cls: string }> = {
  trigger: { label: 'Trigger', cls: 'bg-gradient-to-r from-vare-purple to-vare-pink text-white' },
  action: { label: 'Action', cls: 'bg-[#efe6fb] text-[#5C2C96] dark:bg-vare-purple/20 dark:text-vare-purple-light' },
  wait: { label: 'Wait', cls: 'bg-[#fff3d6] text-[#8a5a00] dark:bg-amber-400/15 dark:text-amber-300' },
  branch: { label: 'If / else', cls: 'bg-[#e3f4ff] text-[#0b5c8a] dark:bg-sky-400/15 dark:text-sky-300' },
};

function Workflow({ title, intro, steps }: { title: string; intro: string; steps: Step[] }) {
  return (
    <article className="rounded-[1.5rem] sm:rounded-[2rem] bg-white dark:bg-white/[0.03] p-6 ring-1 ring-vare-purple/10 dark:ring-white/10 sm:p-9">
      <h3 className="text-xl sm:text-2xl font-black text-black dark:text-white">{title}</h3>
      <p className="mt-3 leading-[1.75] text-gray-600 dark:text-gray-400">{intro}</p>
      <ol className="mt-8">
        {steps.map((s, i) => (
          <li key={s.text} className="relative pb-6 pl-10 last:pb-0">
            {i < steps.length - 1 && <span aria-hidden className="absolute bottom-0 left-[11px] top-7 w-0.5 bg-vare-purple/20" />}
            <span
              aria-hidden
              className={`absolute left-0 top-1 h-6 w-6 rounded-full border-4 border-white dark:border-[#0c0f1e] shadow-[0_0_0_2px_rgba(149,72,224,0.35)] ${s.kind === 'trigger' ? 'bg-vare-pink' : 'bg-vare-purple'}`}
            />
            <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${kindStyle[s.kind].cls}`}>{kindStyle[s.kind].label}</span>
            <p className="mt-2 font-medium leading-snug text-black dark:text-white">{s.text}</p>
          </li>
        ))}
      </ol>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function EricsPressureWashingCaseStudy() {
  return (
    <div className="font-sans text-[#1a1028] dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#f4ecfb] via-[#faf6fe] to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a] pb-16 sm:pb-20 pt-36 lg:pb-28">
        <div aria-hidden className="pointer-events-none absolute -right-24 top-24 -z-10 h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] rounded-full bg-vare-purple/20 dark:bg-vare-purple/10 blur-[130px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8 text-[12px] sm:text-sm text-gray-500 dark:text-gray-400">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link href="/" className="hover:text-vare-purple">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/portfolio" className="hover:text-vare-purple">Portfolio</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-gray-800 dark:text-white">Eric’s Pressure Washing</li>
            </ol>
          </nav>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-vare-purple/20 dark:border-vare-purple/30 text-[11px] font-bold uppercase tracking-[0.15em] bg-white/60 dark:bg-vare-purple/10">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple dark:text-vare-purple-light">Case Study · GHL Automation</span>
            </span>
            {['Missed-Call Text-Back', 'Review Automation', 'Home Services'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-transparent text-black dark:text-white text-[11px] font-bold">{t}</span>
            ))}
          </div>

          <div className="grid grid-cols-1 items-center gap-12 sm:gap-16 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="min-w-0">
              <h1 className="text-[2.1rem] font-black leading-[1.04] tracking-[-0.035em] text-black dark:text-white sm:text-6xl lg:text-[4.1rem]">
                GoHighLevel automation that stopped a{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">pressure washing business</span>{' '}
                losing calls
              </h1>
              <p className={`mt-7 sm:mt-8 max-w-[58ch] ${body} sm:text-lg sm:leading-[1.75]`}>
                Eric’s Pressure Washing and Lawn Care serves Zephyrhills, Wesley Chapel and Dade City, Florida, and Eric runs the business himself. While he was out on jobs, more than 100 calls were going unanswered. Vareweb set up GoHighLevel so every missed call gets an instant text back, every completed job gets a review request by SMS and email, and every lead is tracked in one place.
              </p>
              <dl className="mt-9 sm:mt-10 grid grid-cols-1 min-[420px]:grid-cols-2 gap-x-8 gap-y-6 border-t border-vare-purple/15 dark:border-white/10 pt-8">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm text-gray-500 dark:text-gray-400">{k}</dt>
                    <dd className="mt-1 font-semibold leading-snug text-black dark:text-white">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-9 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-x-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-7 py-3.5 font-bold text-white shadow-lg shadow-vare-purple/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vare-purple"
                >
                  Automate your follow-up <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
                <Link
                  href="/services/gohighlevel-automation"
                  className="inline-flex items-center justify-center font-semibold text-gray-800 dark:text-white underline decoration-gray-300 dark:decoration-white/30 underline-offset-4 hover:decoration-vare-purple"
                >
                  GoHighLevel automation services
                </Link>
              </div>
            </div>
            <PhoneMock />
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="bg-[#0a0612] py-16 sm:py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-6 sm:gap-10 lg:grid-cols-[auto_1fr] lg:gap-16">
            <p className="bg-gradient-to-br from-vare-purple-light to-vare-pink bg-clip-text text-[5.5rem] font-black leading-[0.85] tracking-[-0.06em] text-transparent sm:text-[10rem]">100+</p>
            <div className="pb-3">
              <h2 className="text-[1.75rem] sm:text-4xl font-black leading-tight tracking-tight text-white">Missed calls, each one a job that could go to a competitor</h2>
              <p className="mt-5 max-w-[58ch] text-[1rem] sm:text-[1.05rem] leading-[1.8] text-white/70">
                Pressure washing and lawn care happen outside, with loud equipment and wet hands. A one-owner business can’t stop mid-job to answer the phone, and a caller who reaches voicemail will often just call the next company on Google.
              </p>
            </div>
          </div>

          <div className="mt-12 sm:mt-16 grid gap-px overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] bg-white/10 md:grid-cols-2">
            <div className="bg-[#0a0612] p-6 sm:p-10">
              <h3 className="text-xl font-black text-white/60">Before</h3>
              <ul className="mt-6 space-y-4">
                {before.map((t) => (
                  <li key={t} className="flex gap-3 leading-[1.7] text-white/70">
                    <span aria-hidden className="mt-2.5 h-1.5 w-4 shrink-0 rounded-full bg-white/30" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-[#1d0f33] to-[#2a0f2c] p-6 sm:p-10">
              <h3 className="bg-gradient-to-r from-vare-purple-light to-vare-pink bg-clip-text text-xl font-black text-transparent">After GoHighLevel</h3>
              <ul className="mt-6 space-y-4">
                {after.map((t) => (
                  <li key={t} className="flex gap-3 leading-[1.7] text-white/90">
                    <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-vare-purple-light to-vare-pink" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Website */}
      <section className="bg-white dark:bg-[#0a0e1a] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 sm:gap-12 px-4 sm:px-6 lg:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className={h2}>Every lead starts as a phone call</h2>
            <p className={`mt-6 max-w-[52ch] ${body}`}>
              Eric’s website does exactly what a local service site should: it makes the phone ring. Call Us Now, Schedule Appointment and the number in the header all lead to the same line. That made the phone the one place to fix. Instead of rebuilding the site around forms, we made sure no call that reaches the business is ever lost.
            </p>
          </div>
          <figure className="min-w-0">
            <div className="overflow-hidden rounded-[1rem] sm:rounded-[1.25rem] bg-white shadow-[0_40px_100px_-40px_rgba(26,16,40,0.5)] ring-1 ring-black/10 dark:ring-white/10">
              <div className="flex items-center gap-2 border-b border-black/5 bg-[#f3f1ee] px-3 py-2.5 sm:px-4 sm:py-3">
                <span aria-hidden className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#ff5f57]" />
                <span aria-hidden className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#febc2e]" />
                <span aria-hidden className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#28c840]" />
              </div>
              <img
                src={img('home-desktop', 1080)}
                srcSet={srcSet('home-desktop', WIDE)}
                sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
                alt="Eric’s Pressure Washing and Lawn Care homepage with Call Us Now and Schedule Appointment buttons"
                width={2160}
                height={1498}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-4 text-[0.95rem] leading-relaxed text-gray-600 dark:text-gray-400">The client’s homepage. Every call to action is a phone call.</figcaption>
          </figure>
        </div>
      </section>

      {/* Workflows */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className={h2}>The two workflows doing the work</h2>
            <p className={`mt-5 ${body}`}>
              Both run in GoHighLevel without Eric touching them. One catches new customers the moment they call. The other turns finished jobs into reviews that bring in the next customers.
            </p>
          </div>
          <div className="mt-10 sm:mt-14 grid gap-6 lg:grid-cols-2">
            <Workflow title="Missed-call text-back" intro="Runs the moment a call to the business goes unanswered, day or night." steps={missedCall} />
            <Workflow title="Review requests" intro="Runs when a job is completed, so every customer is asked the same way, at the right time." steps={reviews} />
          </div>
        </div>
      </section>

      {/* Tracking */}
      <section className="bg-white dark:bg-[#0a0e1a] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h2 className={h2}>Run the business from the truck</h2>
              <p className={`mt-6 max-w-[52ch] ${body}`}>
                Eric spends his days on site, not at a desk. GoHighLevel keeps track of what he can’t: who called, who has been quoted, which jobs are done and who has been asked for a review.
              </p>
            </div>
            <div className="divide-y divide-gray-200 dark:divide-white/10 border-y border-gray-200 dark:border-white/10">
              {tracking.map((t) => (
                <div key={t.title} className="grid gap-2 py-6 sm:py-7 sm:grid-cols-[11rem_1fr] sm:gap-8">
                  <h3 className="text-lg font-black text-black dark:text-white">{t.title}</h3>
                  <p className="leading-[1.75] text-gray-700 dark:text-gray-300">{t.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#faf6fe] dark:bg-[#0c0f1e] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 sm:gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className={`${h2} lg:sticky lg:top-28 lg:self-start`}>GoHighLevel questions from service businesses</h2>
          <div className="divide-y divide-vare-purple/10 dark:divide-white/10 border-y border-vare-purple/10 dark:border-white/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5 sm:py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[1.05rem] sm:text-lg font-bold text-black dark:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vare-purple [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-vare-purple/30 text-vare-purple dark:text-vare-purple-light transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-[64ch] leading-[1.8] text-gray-700 dark:text-gray-300">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* More Case Studies */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0a0e1a] border-t border-gray-200 dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
            <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.25em]">More Case Studies</span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link href="/portfolio/woocommerce-honey-lane-farms" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-purple/40 hover:shadow-xl hover:shadow-vare-purple/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-purple to-vare-pink mb-7" />
              <span className="text-vare-purple text-[11px] font-black uppercase tracking-[0.2em]">eCommerce · WooCommerce</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-purple transition-colors">Honey Lane Farms</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">A WooCommerce store for a Kentucky goat milk soap maker, with 41 products in 14 categories and Core Web Vitals passed on shared hosting.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-purple/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" aria-hidden />
              </span>
            </Link>
            <Link href="/portfolio/ghl-automation-drain-mechanics" className="group block rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 sm:p-8 hover:border-vare-pink/40 hover:shadow-xl hover:shadow-vare-pink/[0.06] transition-all duration-300">
              <div className="w-full h-1 rounded-full bg-gradient-to-r from-vare-pink to-vare-purple-light mb-7" />
              <span className="text-vare-pink text-[11px] font-black uppercase tracking-[0.2em]">GHL Automation · Home Services</span>
              <h3 className="text-black dark:text-white font-black text-[22px] mt-2 mb-2 group-hover:text-vare-pink transition-colors">Drain Mechanics</h3>
              <p className="text-black dark:text-white text-[14px] mb-7 leading-relaxed">Turning missed calls into booked plumbing jobs, with six GoHighLevel workflows for lead capture, booking, reminders and reviews.</p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vare-pink to-vare-purple-light text-white text-sm font-bold rounded-full group-hover:opacity-90 group-hover:shadow-lg group-hover:shadow-vare-pink/30 transition-all duration-300">
                View Case Study <ArrowRight className="w-4 h-4" aria-hidden />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA (same card style as the other case studies; the global footer follows) */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[1.75rem] sm:rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div aria-hidden className="absolute top-0 right-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div aria-hidden className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
            <div className="relative z-10 py-12 sm:py-20 px-6 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Stop Missing Calls</span>
              </span>
              <h2 className="text-[1.75rem] sm:text-3xl md:text-[2.75rem] font-black text-black dark:text-white mb-6 leading-[1.15]">
                Missing calls{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">while you’re on the job?</span>
              </h2>
              <p className="text-black dark:text-white max-w-xl mx-auto mb-10 text-[15px] leading-relaxed">
                We’ll set up missed-call text-back, review requests and a simple pipeline in GoHighLevel, built around how your business actually runs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-8 sm:px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Book a Free Strategy Call
                </Link>
                <Link href="/services/gohighlevel-automation" className="inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 rounded-full border border-gray-300 dark:border-white/20 text-black dark:text-white font-bold text-sm hover:border-vare-purple hover:text-vare-purple transition-colors">
                  See Our GoHighLevel Services <ArrowUpRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
              <a href="tel:+14694666031" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-white/70 hover:text-vare-purple dark:hover:text-white">
                <Phone size={15} aria-hidden /> +1 (469) 466-6031
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
