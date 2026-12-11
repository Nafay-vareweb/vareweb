// LocalSEOLayout.tsx (from LocalSeoLayout.tsx)
// Full-page layout for /services/local-seo, rendered by ServiceDetailClient
// inside the site's global header and footer. Title/description come from
// services/[slug]/data.ts; this layout ships its own JSON-LD (ownSchema: true).
//
// Written for a local business owner. The page follows their questions in
// order: why am I not showing up, what do I get, who have you done it for,
// what do you promise, what does it cost.
//
// Sections run across the page, not down it: a grid of tick tiles with a live
// tally (plain checkboxes and a CSS counter, no JavaScript), a bento of the
// five jobs with a drawn illustration in each, a four-stop 90-day line, a row
// of postcards for case studies, promises side by side, and one price board
// with three columns. A call-to-action strip sits between the main sections.
// Same fonts and brand colours as the rest of vareweb.com.
//
// Server component. No hooks, no client JS. The only motion is the second phone
// rising into place once, off under prefers-reduced-motion.

import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Check, MapPin, Phone, Search, Star, X } from 'lucide-react';

const PAGE_URL = 'https://vareweb.com/services/local-seo';

// Update whenever facts on this page change. Schema only.
const LAST_REVIEWED = '2026-12-10';

const cld = (path: string, w: number) =>
  `https://res.cloudinary.com/np6wf7ks/image/upload/f_auto,q_auto,c_limit,w_${w}/${path}`;
const pf = (path: string, w: number) => cld(`vareweb/portfolio/${path}`, w);

/* ------------------------------------------------------------------ */
/* FAQ (page + JSON-LD)                                                */
/* ------------------------------------------------------------------ */

const faqs: { q: string; a: string }[] = [
  {
    q: 'How long before I see a difference?',
    a: 'Fixes to your Google listing and your details on other sites usually show on the map within three to six weeks. Steady gains build over two to four months, and take longer in a crowded trade or a big city.',
  },
  {
    q: 'I already have a Google listing. What else is there to do?',
    a: 'Most listings we audit have the wrong main category, services missing, old photos and reviews nobody answered. Then there is everything around it: your details on other sites, new reviews and pages for the towns you serve.',
  },
  {
    q: 'What do you need from me to get started?',
    a: 'Manager access to your Google listing, a login for your website and about 20 minutes on a call so we know your services and the areas you cover. We do the rest.',
  },
  {
    q: 'I go to my customers and have no shop front. Can you still get me on the map?',
    a: 'Yes. Plumbers, cleaners, mobile mechanics and other businesses that travel can hide their address, set the areas they cover and still appear in map results for those areas.',
  },
  {
    q: 'My business is new and has no reviews. Will this still work?',
    a: 'Yes, but give it longer. The first weeks go on getting your listing verified, filled in and reviewed by your first customers. Expect it to take a few months more than it would for an established business.',
  },
  {
    q: 'Do I need a website?',
    a: 'A Google listing can rank without one, but a website helps a lot. If you don’t have one, or yours is out of date, we can build the pages you need as part of the work.',
  },
  {
    q: 'Can you get my business recommended by ChatGPT?',
    a: 'We can make it more likely. AI assistants build local answers from business listings, reviews and what other sites say about you, which is the same work we already do. Nobody can guarantee a mention.',
  },
  {
    q: 'Do I have to sign a contract?',
    a: 'No. Every plan runs month to month and you can stop at the end of any month. Your Google listing, your pages and your logins stay yours.',
  },
];

/* ------------------------------------------------------------------ */
/* JSON-LD. No aggregateRating.                                        */
/* ------------------------------------------------------------------ */

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Local SEO Services',
      isPartOf: { '@id': 'https://vareweb.com/#website' },
      about: { '@id': `${PAGE_URL}#service` },
      dateModified: LAST_REVIEWED,
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      name: 'Local SEO Services',
      serviceType: 'Local SEO',
      description:
        'Local SEO services for small businesses: Google Business Profile optimization, local listings and citations, review requests and replies, location and service pages, local links and mentions, AI search visibility and a monthly report.',
      url: PAGE_URL,
      provider: { '@id': 'https://vareweb.com/#organization' },
      areaServed: { '@type': 'Country', name: 'United States' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Local SEO plans',
        itemListElement: [
          { '@type': 'Offer', price: 0, priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'Free local SEO audit' } },
          {
            '@type': 'Offer',
            priceSpecification: { '@type': 'UnitPriceSpecification', price: 299, priceCurrency: 'USD', unitText: 'MONTH' },
            itemOffered: { '@type': 'Service', name: 'Local Starter, one location' },
          },
          {
            '@type': 'Offer',
            priceSpecification: { '@type': 'UnitPriceSpecification', price: 399, priceCurrency: 'USD', unitText: 'MONTH' },
            itemOffered: { '@type': 'Service', name: 'Local Growth, one location' },
          },
          {
            '@type': 'Offer',
            priceSpecification: { '@type': 'UnitPriceSpecification', price: 499, priceCurrency: 'USD', unitText: 'MONTH' },
            itemOffered: { '@type': 'Service', name: 'Multi-Location, up to three locations' },
          },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://vareweb.com/services' },
        { '@type': 'ListItem', position: 3, name: 'Local SEO Services', item: PAGE_URL },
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
/* Page-scoped CSS                                                     */
/* ------------------------------------------------------------------ */

// .lc counts ticked boxes with a CSS counter, so the tally needs no JavaScript.
// A ticked tile turns purple through the sibling selector, again without JS.
const pageCss = `
.lc{counter-reset:lc}
.lc-box:checked{counter-increment:lc}
.lc-n::before{content:counter(lc)}
.lc-box:checked + .lc-tile{background:#633585;color:#fff;box-shadow:0 24px 50px -28px rgba(99,53,133,.9)}
.lc-box:checked + .lc-tile .lc-why{color:rgba(255,255,255,.8)}
.lc-box:checked + .lc-tile .lc-tick{background:#fff;border-color:#fff;color:#633585}
.lc-box:focus-visible + .lc-tile{outline:3px solid #ec008c;outline-offset:3px}
@keyframes lf-up{from{opacity:0;transform:translateY(46px)}to{opacity:1;transform:none}}
.lf-up{animation:lf-up .9s cubic-bezier(.2,.8,.2,1) .3s both}
@media (prefers-reduced-motion:reduce){.lf-up{animation:none}}
`;

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

const H2 = 'text-[2.4rem] font-black leading-[1.03] tracking-[-0.035em] md:text-[3.4rem]';

function A({ href, children, onDark = false }: { href: string; children: ReactNode; onDark?: boolean }) {
  return (
    <Link
      href={href}
      className={
        onDark
          ? 'font-semibold text-white underline decoration-white/50 underline-offset-4 transition-colors hover:decoration-white'
          : 'font-semibold text-vare-purple underline decoration-vare-purple/30 underline-offset-4 transition-colors hover:decoration-vare-purple dark:text-vare-purple-light'
      }
    >
      {children}
    </Link>
  );
}

function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light px-8 py-4 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(236,0,140,0.4)]"
    >
      {children}
      <ArrowRight size={16} aria-hidden />
    </Link>
  );
}

// Sits between sections. Dark on light backgrounds, white on tinted ones.
function CtaStrip({ line, sub, tone = 'dark' }: { line: string; sub: string; tone?: 'dark' | 'light' }) {
  const dark = tone === 'dark';
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-x-10 gap-y-6 rounded-[2rem] px-7 py-8 sm:px-10 lg:rounded-full lg:py-5 lg:pl-6 lg:pr-5 ${
        dark ? 'bg-[#0a0612] text-white' : 'bg-white text-black shadow-[0_30px_60px_-40px_rgba(99,53,133,0.7)] ring-1 ring-vare-purple/15'
      }`}
    >
      <p className="flex items-center gap-5">
        <span aria-hidden className="hidden h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-vare-purple-light to-vare-pink text-white sm:grid">
          <MapPin size={24} />
        </span>
        <span>
          <span className="block text-2xl font-black leading-tight tracking-tight">{line}</span>
          <span className={`mt-1 block text-lg ${dark ? 'text-white/65' : 'text-gray-600'}`}>{sub}</span>
        </span>
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <PrimaryButton href="/contact">Get a free audit</PrimaryButton>
        <a
          href="tel:+14694666031"
          className={`inline-flex items-center gap-2 rounded-full border px-6 py-4 text-sm font-bold transition-colors ${
            dark ? 'border-white/30 hover:bg-white/10' : 'border-black/20 hover:bg-black/5'
          }`}
        >
          <Phone size={15} aria-hidden /> +1 (469) 466-6031
        </a>
      </div>
    </div>
  );
}

function Stars({ size = 12, n = 5 }: { size?: number; n?: number }) {
  return (
    <span className="flex gap-0.5 text-[#f5a623]">
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} size={size} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Hero illustration: the same search, today and a few months in       */
/* ------------------------------------------------------------------ */

function PhoneShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`w-[214px] rounded-[2.4rem] border-[7px] border-[#1a1028] bg-white p-3 text-black sm:w-[258px] ${className}`}>
      <span className="mx-auto mb-3 block h-1.5 w-16 rounded-full bg-gray-200" />
      <p className="mb-3 flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2 text-[11px] font-semibold">
        <Search size={12} className="text-gray-500" /> dentist near me
      </p>
      {children}
    </div>
  );
}

function OtherResult({ w, rating }: { w: string; rating: string }) {
  return (
    <div className="mb-2 rounded-xl border border-gray-200 px-3 py-2.5">
      <span className={`mb-1.5 block h-2 rounded-full bg-gray-300 ${w}`} />
      <span className="flex items-center gap-1.5 text-[10px] text-gray-500">
        {rating} <Stars size={9} />
      </span>
    </div>
  );
}

function BeforeAfter() {
  return (
    <div
      role="img"
      aria-label="Illustration of the same search, dentist near me, on two phones. Today: three other businesses fill the map results and yours is not shown. A few months in: your business is first, with 4.8 stars and a call button."
      className="relative mx-auto h-[500px] w-full max-w-[520px] sm:h-[560px] lg:h-[660px]"
    >
      <div aria-hidden className="absolute inset-0 lg:inset-x-0 lg:bottom-[50px] lg:top-[50px] lg:scale-[1.18]">
        <div className="absolute left-1/2 top-10 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gradient-to-br from-vare-purple-light/25 to-vare-pink/25 blur-[70px]" />

        {/* today */}
        <div className="absolute left-0 top-0 -rotate-6 opacity-90 sm:left-2">
          <p className="mb-3 ml-3 w-fit rounded-full bg-gray-200 px-3.5 py-1.5 text-xs font-bold text-gray-700">Today</p>
          <PhoneShell className="shadow-xl saturate-50">
            <span className="mb-3 block h-20 rounded-xl bg-gray-100" />
            <OtherResult w="w-28" rating="4.6" />
            <OtherResult w="w-20" rating="4.4" />
            <OtherResult w="w-24" rating="4.1" />
            <p className="mt-3 rounded-xl border border-dashed border-gray-300 px-3 py-2.5 text-[11px] font-semibold text-gray-400">
              Your business: not shown
            </p>
            <span className="block h-8" />
          </PhoneShell>
        </div>

        {/* a few months in */}
        <div className="lf-up absolute bottom-0 right-0 rotate-3 sm:right-2">
          <p className="mb-3 ml-auto mr-3 w-fit rounded-full bg-gradient-to-r from-vare-purple to-vare-pink px-3.5 py-1.5 text-xs font-bold text-white">
            A few months in
          </p>
          <PhoneShell className="shadow-[0_40px_80px_-25px_rgba(99,53,133,0.7)]">
            <span className="relative mb-3 block h-20 overflow-hidden rounded-xl bg-[#ece2fa]">
              <span className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 bg-white" />
              <span className="absolute inset-y-0 left-1/3 w-2 bg-white" />
              <span className="absolute left-[52%] top-[22%] grid h-7 w-7 rotate-45 place-items-center rounded-full rounded-br-none bg-gradient-to-br from-vare-purple-light to-vare-pink">
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>
            </span>
            <div className="mb-2 rounded-xl bg-vare-purple/[0.08] px-3 py-3 ring-1 ring-vare-purple/30">
              <p className="mb-1 text-sm font-black tracking-tight">Your Business</p>
              <p className="mb-2.5 flex items-center gap-1.5 text-[10px] font-semibold text-gray-600">
                4.8 <Stars size={10} /> (96)
              </p>
              <p className="flex w-fit items-center gap-1.5 rounded-full bg-vare-purple px-3 py-1.5 text-[10px] font-bold text-white">
                <Phone size={10} /> Call
              </p>
            </div>
            <OtherResult w="w-28" rating="4.6" />
            <OtherResult w="w-20" rating="4.4" />
          </PhoneShell>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bento illustrations                                                 */
/* ------------------------------------------------------------------ */

function Tag({ children, className }: { children: ReactNode; className: string }) {
  return (
    <span className={`absolute whitespace-nowrap rounded-full bg-vare-pink px-3 py-1.5 text-[11px] font-bold text-white shadow-[0_10px_24px_-8px_rgba(236,0,140,0.9)] ${className}`}>
      {children}
    </span>
  );
}

function ListingCard() {
  return (
    <div
      role="img"
      aria-label="Illustration of a complete Google listing: photos, 4.8 stars from 96 reviews, the right category, opening hours, call and directions buttons and a list of services"
      className="relative mx-auto w-[272px] shrink-0"
    >
      <div aria-hidden>
        <div className="rotate-2 rounded-3xl bg-white p-4 text-black shadow-[0_40px_80px_-30px_rgba(236,0,140,0.55)]">
          <div className="mb-3.5 grid grid-cols-3 gap-1.5">
            <span className="col-span-2 h-[84px] rounded-xl bg-gradient-to-br from-[#d9c8f3] to-[#f6c9e3]" />
            <span className="grid gap-1.5">
              <span className="rounded-lg bg-[#f6c9e3]" />
              <span className="rounded-lg bg-[#e9e2f3]" />
            </span>
          </div>
          <p className="text-xl font-black tracking-tight">Your Business</p>
          <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-gray-600">
            4.8 <Stars size={12} /> (96)
          </p>
          <p className="mb-3.5 text-xs text-gray-600">
            Plumber · <span className="font-bold text-[#1f9d48]">Open</span> until 6 pm
          </p>
          <div className="mb-3.5 flex gap-1.5">
            <span className="flex items-center gap-1 rounded-full bg-vare-purple px-3 py-1.5 text-[11px] font-bold text-white">
              <Phone size={10} /> Call
            </span>
            <span className="rounded-full bg-gray-100 px-3 py-1.5 text-[11px] font-bold">Directions</span>
            <span className="rounded-full bg-gray-100 px-3 py-1.5 text-[11px] font-bold">Website</span>
          </div>
          <div className="flex flex-wrap gap-1.5 border-t border-gray-200 pt-3.5">
            {['Drain cleaning', 'Water heaters', 'Leak repair'].map((t) => (
              <span key={t} className="rounded-md border border-gray-200 px-2 py-1 text-[10px] font-semibold text-gray-700">
                {t}
              </span>
            ))}
          </div>
        </div>
        <Tag className="-right-2 top-5 sm:-right-5">New photos</Tag>
        <Tag className="-right-2 top-[147px] sm:-right-9">Right category</Tag>
        <Tag className="-right-2 bottom-4 sm:-right-5">Every service</Tag>
      </div>
    </div>
  );
}

function AiAnswer() {
  return (
    <div
      role="img"
      aria-label="Example of an AI assistant answering who is a good plumber nearby by naming your business, its reviews and its opening hours"
    >
      <div aria-hidden className="space-y-3">
        <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-white/20 px-4 py-3 text-[0.95rem] font-semibold leading-snug">
          Who’s a good plumber near me that’s open now?
        </p>
        <p className="w-fit max-w-[94%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-[0.95rem] leading-snug text-black shadow-lg">
          <span className="font-extrabold">Your Business</span> has 96 reviews averaging 4.8 and is open until 6 pm.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Reviews illustration: the request, the review, the reply            */
/* ------------------------------------------------------------------ */

function ReviewThread() {
  return (
    <div
      role="img"
      aria-label="Example of the three messages: a text asking a customer for a review after the job, the five-star review she leaves two days later, and the owner's reply"
      className="relative mx-auto w-full max-w-[520px]"
    >
      <div aria-hidden>
        <span className="absolute bottom-16 left-9 top-10 border-l-2 border-dashed border-vare-purple/30" />

        <div className="relative mb-7 ml-auto w-[86%]">
          <p className="mb-2 text-right text-sm font-bold text-gray-500 dark:text-white/50">Text sent after the job</p>
          <p className="rounded-3xl rounded-br-md bg-gradient-to-br from-vare-purple to-vare-purple-light px-6 py-5 text-lg font-semibold leading-snug text-white shadow-[0_24px_50px_-28px_rgba(99,53,133,0.9)]">
            Thanks for choosing us today, Dana. If you have a minute, would you leave us a review?{' '}
            <span className="underline decoration-white/50 underline-offset-4">Tap here</span>
          </p>
        </div>

        <div className="relative mb-7 w-[92%] rounded-3xl bg-white p-6 text-black shadow-[0_30px_60px_-30px_rgba(26,16,40,0.45)] ring-1 ring-black/5 sm:p-7">
          <div className="mb-3 flex items-center gap-3.5">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#1f9d48] text-lg font-black text-white">D</span>
            <p className="leading-tight">
              <span className="block text-lg font-extrabold">Dana M.</span>
              <span className="text-sm text-gray-500">2 days ago</span>
            </p>
            <span className="ml-auto">
              <Stars size={18} />
            </span>
          </div>
          <p className="text-lg leading-relaxed text-gray-800">
            Came out the same day and had it fixed within the hour. Will call them again.
          </p>
        </div>

        <div className="relative ml-auto w-[80%] rounded-3xl rounded-tl-md bg-[#f4eefc] px-6 py-5 text-[#1a1028]">
          <p className="mb-1 text-sm font-bold text-vare-purple">Reply from the owner</p>
          <p className="text-lg font-semibold leading-snug">Thanks, Dana. Glad we could sort it quickly.</p>
        </div>
      </div>
      <p className="mt-6 text-center text-sm text-gray-500 dark:text-white/45">An example, not a real review</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Closing illustration: what the free audit looks like                */
/* ------------------------------------------------------------------ */

function AuditSheet() {
  const lines: [boolean, string][] = [
    [false, 'Main category set to the wrong trade'],
    [false, 'Old phone number on 14 other sites'],
    [true, 'Opening hours correct'],
    [false, 'Last review was five months ago'],
    [false, 'No page for two of the towns you serve'],
    [true, 'Website loads quickly on a phone'],
  ];
  return (
    <div
      role="img"
      aria-label="Illustration of a one-page audit: a short list of findings, each marked as fine or needing a fix, and the first three things to do"
      className="relative"
    >
      <div aria-hidden className="rotate-2 rounded-3xl bg-white p-7 text-black shadow-[0_40px_80px_-30px_rgba(26,16,40,0.45)] sm:p-9">
        <p className="mb-1 text-xs font-bold text-vare-pink">Free audit · one page</p>
        <p className="mb-6 text-2xl font-black tracking-tight">Your Business</p>
        <ul className="mb-6 space-y-3.5">
          {lines.map(([ok, text]) => (
            <li key={text} className="flex items-start gap-3 text-[0.95rem] font-semibold leading-snug">
              <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-white ${ok ? 'bg-[#1f9d48]' : 'bg-vare-pink'}`}>
                {ok ? <Check size={12} strokeWidth={3.5} /> : <X size={12} strokeWidth={3.5} />}
              </span>
              {text}
            </li>
          ))}
        </ul>
        <p className="rounded-2xl bg-gray-100 px-5 py-4 text-sm leading-relaxed text-gray-700">
          <span className="font-extrabold text-black">Fix first:</span> the category, the phone number, then reviews.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const searches: string[] = [
  'plumber near me',
  'dentist open now',
  'roof repair in my area',
  'emergency AC repair',
  'best electrician nearby',
  'family lawyer near me',
];

const checks: [string, string][] = [
  ['My listing has the right main category', 'A “plumber” listed as “contractor” is invisible to people searching for a plumber.'],
  ['Every service I offer is on the listing', 'Google matches searches to the services you’ve listed.'],
  ['My hours and phone number are correct', 'A wrong number costs you the call and the customer’s trust.'],
  ['I’ve added new photos in the last month', 'Active listings are shown more than abandoned ones.'],
  ['I’ve had a new review in the last two weeks', 'People skip businesses whose newest review is a year old.'],
  ['I reply to my reviews, good and bad', 'A reply shows there’s a real person behind the business.'],
  ['My address is written the same way on every site', 'Mismatched details make Google less sure you are who you say.'],
  ['My website has a page for each town I serve', 'Without one, you only compete on your own street.'],
];

const listings: string[] = ['Apple Maps', 'Bing Places', 'Yelp', 'Facebook', 'Trade directories'];

const townPages: [string, string][] = [
  ['Plumber in Northgate', 'ml-0'],
  ['Plumber in Riverside', 'ml-6'],
  ['Plumber in Oak Hill', 'ml-12'],
];

const mentions: [string, string][] = [
  ['Chamber of commerce', '-rotate-2'],
  ['Local news', 'rotate-1'],
  ['Supplier pages', 'rotate-2'],
  ['“Best of” lists', '-rotate-1'],
  ['Trade associations', 'rotate-1'],
];

const phases: { when: string; title: string; notice: string }[] = [
  {
    when: 'Week 1',
    title: 'Free audit',
    notice: 'Your listing checked against the three businesses above you, and a one-page list of what to fix.',
  },
  {
    when: 'Weeks 1 to 6',
    title: 'Listing and details fixed',
    notice: 'Your listing is complete and your details match everywhere. First movement on the map, usually in three to six weeks.',
  },
  {
    when: 'Months 2 to 3',
    title: 'Reviews, pages and mentions',
    notice: 'New reviews every week, a page for each town, and searches coming in from the areas around you.',
  },
  {
    when: 'Every month',
    title: 'One-page report',
    notice: 'Calls, direction requests and where you sit on the map. If something dropped, we say so.',
  },
];

const reviewRules: [string, string][] = [
  ['A steady flow, not a one-off push.', 'New reviews every week do more for you than a pile from five years ago.'],
  ['A reply under every review.', 'A thank-you on the good ones and a calm answer on the bad ones. We draft them, you approve them.'],
  ['Only real customers.', 'We never write reviews, buy them or trade discounts for them. Google removes them and can suspend the listing.'],
];

const cards: { name: string; slug: string; city: string; trade: string; img: string; alt: string; did: string; tilt: string }[] = [
  {
    name: 'LB Heating and Cooling',
    slug: 'hvac-seo-lb-heating-and-cooling',
    city: 'Indianapolis, IN',
    trade: 'Heating and cooling',
    img: pf('hvac-seo-lb-heating-and-cooling/cover-ac-service.jpg', 1000),
    alt: 'Technician servicing an air conditioning unit',
    did: '42 new local listings and 16 service and location pages over 19 months.',
    tilt: 'lg:-rotate-3 lg:translate-y-5',
  },
  {
    name: 'Little River Family Dental',
    slug: 'dental-seo-little-river-family-dental',
    city: 'Woodstock, GA',
    trade: 'Dental practice',
    img: pf('dental-seo-little-river-family-dental/cover-dentist-patient.jpg', 1000),
    alt: 'Dentist talking with a patient',
    did: 'Listings cleaned up across five nearby cities and 18 service pages rewritten.',
    tilt: 'lg:rotate-2 lg:-translate-y-2',
  },
  {
    name: 'Agency Iowa',
    slug: 'agency-iowa-real-estate-seo',
    city: 'Ankeny, IA',
    trade: 'Real estate brokerage',
    img: pf('agency-iowa-real-estate-seo/cover-office-exterior.jpg', 1000),
    alt: 'Agency Iowa office exterior in Ankeny',
    did: 'City and community pages rewritten. 200 keywords gained in a year.',
    tilt: 'lg:-rotate-1 lg:translate-y-7',
  },
  {
    name: 'Wapsie Realty',
    slug: 'wapsie-realty-real-estate-seo',
    city: 'Independence, IA',
    trade: 'Real estate office',
    img: pf('wapsie-realty-real-estate-seo/cover-independence-aerial.jpg', 1000),
    alt: 'Aerial view of Independence, Iowa',
    did: 'One office covering seven counties, with eight local articles a month.',
    tilt: 'lg:rotate-3',
  },
];

const trades: string[] = [
  'Plumbers', 'Electricians', 'Roofers', 'Heating and cooling', 'Cleaners', 'Landscapers', 'Auto repair',
  'Dentists', 'Med spas', 'Clinics', 'Law firms', 'Restaurants', 'Salons', 'Real estate agents',
];

const wont: { promise: string; truth: string }[] = [
  {
    promise: 'Number one in 30 days.',
    truth: 'Google says there is no way to request or pay for a better local ranking. Anyone who guarantees a position is guessing.',
  },
  {
    promise: 'Ranking in a city you’re not in.',
    truth: 'Distance from the person searching counts, and we can’t move your address. We make you the obvious choice where you really work.',
  },
  {
    promise: 'Five-star reviews, written for you.',
    truth: 'Fake reviews get listings suspended. We ask your real customers and make it easy for them to answer.',
  },
];

const will: { promise: string; truth: string }[] = [
  { promise: 'A list of fixes in week one.', truth: 'Before you pay anything, you’ll know what’s wrong and what we’d do first.' },
  { promise: 'Work you can see every month.', truth: 'One page: what we did, your calls and direction requests, and where you sit on the map.' },
  { promise: 'Leave whenever you like.', truth: 'No contract. Your listing, your pages and your logins stay yours.' },
];

// Confirm every figure and limit here before publishing.
const plans: { name: string; who: string; price: string; items: string[]; featured?: boolean }[] = [
  {
    name: 'Local Starter',
    who: 'One location in a small or mid-size town',
    price: '$299',
    items: [
      'Google Business Profile optimized',
      '4 listing updates a month',
      'Your details fixed on 20 other sites',
      '1 new local page a month',
      'Review requests and help replying',
    ],
  },
  {
    name: 'Local Growth',
    who: 'One location in a busy city or a crowded trade',
    price: '$399',
    featured: true,
    items: [
      'Everything in Starter',
      '8 listing updates a month',
      'Your details fixed on 40 other sites',
      '2 new local pages a month',
      '3 local mentions a month',
    ],
  },
  {
    name: 'Multi-Location',
    who: 'Up to three locations',
    price: '$499',
    items: [
      'Everything in Starter for each location',
      'Each listing managed separately',
      'One report across all of them',
    ],
  },
];

const includes: string[] = [
  'Free audit first',
  'One-page monthly report',
  'No contract',
  'Your listing and logins stay yours',
];

const feature = {
  href: '/blogs/how-to-build-seo-friendly-location-pages-that-actually-rank',
  title: 'How to Build SEO-Friendly Location Pages That Actually Rank',
  why: 'If you serve more than one town, read this first. It shows what a real town page needs, and why copying one page and swapping the town name gets you nowhere.',
  img: cld('v1785280672/vareweb/legacy-uploads/legacy/2025/11/task_01kah1q26wfa7sad3aygy99w29_1763656406_img_1.webp', 1400),
  alt: 'Building location pages that rank',
};

// All four images are 1.9:1, so they fill their frames without cropping.
const more: { href: string; topic: string; title: string; img: string; alt: string }[] = [
  {
    href: '/blogs/how-to-choose-an-seo-company',
    topic: 'Before you hire',
    title: 'How to Choose an SEO Company',
    img: cld('v1793511082/vareweb/featured/2026/11/1814446e-e1f2-4e95-ab42-22d9aa1611ba.webp', 800),
    alt: 'Choosing an SEO company',
  },
  {
    href: '/blogs/how-american-consumers-judge-business-websites',
    topic: 'What customers look for',
    title: 'How American Consumers Judge Business Websites',
    img: cld('v1795402548/vareweb/featured/2026/11/6503d177-b477-4862-9e7e-3f4871688d7f.webp', 800),
    alt: 'How consumers judge business websites',
  },
  {
    href: '/blogs/entity-seo-how-to-get-google-and-ai-models-to-recognize-your-brand',
    topic: 'Getting your name known',
    title: 'Entity SEO: How to Get Google and AI Models to Recognize Your Brand',
    img: cld('v1794538296/vareweb/featured/2026/11/421b569f-8a83-4393-b6cd-90e586cd0dc4.webp', 800),
    alt: 'Getting Google and AI models to recognize your brand',
  },
  {
    href: '/blogs/10-best-ai-seo-tools-for-small-business',
    topic: 'Doing it yourself',
    title: '10 Best AI SEO Tools for Small Business',
    img: cld('v1785281030/vareweb/legacy-uploads/legacy/2026/06/10-best-ai-seo-tools-for-small-business.webp', 800),
    alt: 'AI SEO tools for small business',
  },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function LocalSEOLayout(_props: { service?: unknown }) {
  return (
    <div className="bg-white text-black dark:bg-[#0a0612] dark:text-white">
      <style dangerouslySetInnerHTML={{ __html: pageCss }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ================= HERO: the same search, before and after ================= */}
      <section className="overflow-hidden pt-36 pb-16 sm:pb-20">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-500 dark:text-white/45">
              <Link href="/" className="hover:text-vare-purple">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/services" className="hover:text-vare-purple">Services</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-800 dark:text-white/75">Local SEO</span>
            </nav>
            <h1 className="mb-8">
              <span className="mb-5 flex w-fit items-center gap-2 rounded-full bg-vare-purple/10 py-2 pl-2 pr-4 text-base font-extrabold text-vare-purple dark:bg-white/10 dark:text-white">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-vare-purple text-white">
                  <MapPin size={15} aria-hidden />
                </span>
                Local SEO services
              </span>
              <span className="block text-[clamp(3rem,6.4vw,5.4rem)] font-black leading-[0.95] tracking-[-0.045em]">
                Be the business people nearby find first.
              </span>
            </h1>
            <p className="mb-10 max-w-xl text-xl leading-[1.6] text-gray-700 dark:text-white/65">
              When someone near you searches for what you do, Google shows three businesses on the map. Most people
              call one of those three. We get you into them, and keep you there.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <PrimaryButton href="/contact">Get a free audit</PrimaryButton>
              <Link href="#check" className="inline-flex items-center gap-2 font-bold underline decoration-2 underline-offset-[6px] transition-colors hover:text-vare-purple">
                Or check your listing yourself
              </Link>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-[0.95rem] font-semibold text-gray-700 dark:text-white/65">
              {['Free audit first', 'From $299 a month', 'No contract'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-vare-purple text-white">
                    <Check size={12} strokeWidth={3.5} aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <BeforeAfter />
        </div>

        <div className="mx-auto mt-16 max-w-7xl px-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-3 border-t border-gray-200 pt-9 dark:border-white/10">
            <p className="mr-4 text-lg font-extrabold">The searches that bring you customers</p>
            {searches.map((q) => (
              <span key={q} className="flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2.5 font-semibold text-gray-800 dark:bg-white/10 dark:text-white">
                <Search size={15} aria-hidden className="text-vare-purple dark:text-vare-purple-light" /> {q}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SELF-CHECK: eight tiles and a live tally ================= */}
      <section id="check" className="scroll-mt-24 bg-[#f4eefc] py-20 sm:py-24 dark:bg-[#150b24]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 grid items-end gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <h2 className={H2}>Why isn’t my business showing up on Google Maps?</h2>
            <p className="text-xl leading-[1.6] text-gray-800 dark:text-white/75">
              It’s rarely bad luck. It’s usually a few small things on your Google listing that nobody has looked at
              since the day it was set up. Tick the ones that are true for you.
            </p>
          </div>

          <div className="lc">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {checks.map(([label, why]) => (
                <li key={label}>
                  <label className="block h-full cursor-pointer">
                    <input type="checkbox" className="lc-box sr-only" />
                    <span className="lc-tile flex h-full gap-4 rounded-3xl bg-white p-5 text-black sm:flex-col sm:gap-0 sm:p-6 shadow-[0_20px_40px_-34px_rgba(99,53,133,0.7)] transition-colors duration-200">
                      <span className="lc-tick grid h-8 w-8 shrink-0 place-items-center sm:mb-5 rounded-lg border-2 border-gray-300 text-transparent transition-colors duration-200">
                        <Check size={18} strokeWidth={3.5} aria-hidden />
                      </span>
                      <span>
                        <span className="mb-1.5 block text-lg font-extrabold leading-snug sm:mb-2">{label}</span>
                        <span className="lc-why block text-gray-600 transition-colors duration-200">{why}</span>
                      </span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-[2rem] bg-[#0a0612] px-7 py-6 text-white lg:rounded-full lg:py-5 lg:pl-10 lg:pr-5">
              <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <span className="text-2xl font-black tracking-tight">
                  You ticked <span className="lc-n text-[#ff8fcf]" /> of 8
                </span>
                <span className="text-lg text-white/65">Fewer than six? That’s what the free audit is for.</span>
              </p>
              <PrimaryButton href="/contact">Get a free audit</PrimaryButton>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT YOU GET: bento of the five jobs + the 90-day line ================= */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 grid items-end gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <h2 className={H2}>Everything we do to get you into the top three</h2>
            <p className="text-xl leading-[1.6] text-gray-700 dark:text-white/65">
              Our local SEO services cover five jobs. Each one fixes a reason Google leaves a business off the map, and
              you get all five on every plan.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* 1. Google Business Profile */}
            <article className="overflow-hidden rounded-[2rem] bg-[#0a0612] p-6 text-white sm:p-11 lg:col-span-7">
              <div className="grid items-center gap-12 md:grid-cols-[1fr_auto] md:gap-12 md:pr-6 lg:grid-cols-1 lg:pr-0 xl:grid-cols-[1fr_auto] xl:pr-6">
                <div>
                  <h3 className="mb-4 text-[1.9rem] font-black leading-[1.08] tracking-tight text-white md:text-[2.3rem]">
                    Google Business Profile optimization
                  </h3>
                  <p className="mb-7 text-lg leading-[1.65] text-white/70">
                    People see your listing before they ever see your website. We set the right main category, list
                    every service, correct your hours, add new photos and write a description that says what you do and
                    where.
                  </p>
                  <ul className="flex flex-wrap gap-2.5">
                    {['Main category', 'Services', 'Hours', 'Photos', 'Regular posts'].map((t) => (
                      <li key={t} className="rounded-full border border-white/25 px-4 py-1.5 text-sm font-bold">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <ListingCard />
              </div>
            </article>

            {/* 2. Listings and citations */}
            <article className="rounded-[2rem] bg-[#f4eefc] p-8 text-[#1a1028] sm:p-11 lg:col-span-5">
              <h3 className="mb-4 text-[1.9rem] font-black leading-[1.08] tracking-tight text-[#1a1028]">Local listings and citations</h3>
              <p className="mb-7 text-lg leading-[1.65] text-[#1a1028]/75">
                Your name, address and phone number, written the same way everywhere Google checks. We fix 20 to 40
                sites, depending on your plan.
              </p>
              <ul aria-label="Sites we correct" className="space-y-2">
                {listings.map((l) => (
                  <li key={l} className="flex items-center justify-between gap-4 rounded-xl bg-white px-4 py-3">
                    <span className="font-extrabold">{l}</span>
                    <span aria-hidden className="flex shrink-0 items-center gap-3 whitespace-nowrap text-sm text-gray-500">
                      (555) 010-0142
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-[#1f9d48] text-white">
                        <Check size={12} strokeWidth={3.5} />
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            {/* 3. Location and service pages */}
            <article className="rounded-[2rem] bg-white p-8 text-black ring-1 ring-black/10 sm:p-10 lg:col-span-4">
              <div aria-hidden className="mb-8 space-y-2.5">
                {townPages.map(([t, indent]) => (
                  <p key={t} className={`flex w-fit items-center gap-2.5 rounded-xl bg-gray-100 py-2.5 pl-3 pr-5 font-bold ${indent}`}>
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-vare-purple text-white">
                      <MapPin size={15} />
                    </span>
                    {t}
                  </p>
                ))}
              </div>
              <h3 className="mb-3 text-[1.7rem] font-black leading-[1.1] tracking-tight text-black">Location and service pages</h3>
              <p className="text-lg leading-[1.65] text-gray-600">
                If you work in four towns, you need four real pages, not one page with four town names pasted in. Here’s{' '}
                <A href="/blogs/how-to-build-seo-friendly-location-pages-that-actually-rank">how we build them</A>.
              </p>
            </article>

            {/* 4. Local links and mentions */}
            <article className="rounded-[2rem] bg-gray-100 p-8 text-black sm:p-10 lg:col-span-4">
              <ul aria-label="Where we get you mentioned" className="mb-8 flex flex-wrap gap-2.5">
                {mentions.map(([m, r]) => (
                  <li key={m} className={`rounded-full bg-white px-4 py-2.5 font-bold shadow-[0_10px_22px_-14px_rgba(26,16,40,0.6)] ${r}`}>
                    {m}
                  </li>
                ))}
              </ul>
              <h3 className="mb-3 text-[1.7rem] font-black leading-[1.1] tracking-tight text-black">Local links and mentions</h3>
              <p className="text-lg leading-[1.65] text-gray-600">
                Google reads a mention on a trusted local site as proof you’re known in your area. We go and get them,
                a few every month.
              </p>
            </article>

            {/* 5. AI search */}
            <article className="rounded-[2rem] bg-gradient-to-br from-vare-purple via-[#8a2a8e] to-vare-pink p-8 text-white sm:p-10 lg:col-span-4">
              <div className="mb-8">
                <AiAnswer />
              </div>
              <h3 className="mb-3 text-[1.7rem] font-black leading-[1.1] tracking-tight text-white">AI search visibility</h3>
              <p className="text-lg leading-[1.65] text-white/85">
                In BrightLocal’s Local Consumer Review Survey 2026, 45% of people said they use AI tools for local
                recommendations. Those tools read the same listings, reviews and mentions.{' '}
                <A onDark href="/blogs/how-to-get-your-website-cited-by-ai-search-engines">
                  How AI picks its sources
                </A>
                .
              </p>
            </article>
          </div>

          {/* the first 90 days, left to right */}
          <div className="mt-20">
            <h3 className="mb-10 text-[1.9rem] font-black leading-tight tracking-tight md:text-[2.3rem]">How the first 90 days go</h3>
            <ol className="relative grid gap-10 md:grid-cols-4 md:gap-8">
              <span
                aria-hidden
                className="absolute bottom-4 left-[21px] top-2 border-l-2 border-dashed border-vare-purple/35 md:bottom-auto md:left-0 md:right-0 md:top-[21px] md:border-l-0 md:border-t-2"
              />
              {phases.map((p) => (
                <li key={p.when} className="relative pl-16 md:pl-0 md:pr-4 md:pt-16">
                  <span aria-hidden className="absolute left-0 top-0 grid h-11 w-11 rotate-45 place-items-center rounded-full rounded-br-none bg-gradient-to-br from-vare-purple-light to-vare-pink shadow-lg">
                    <span className="h-3 w-3 rounded-full bg-white" />
                  </span>
                  <p className="mb-1.5 text-sm font-bold text-vare-pink">{p.when}</p>
                  <p className="mb-2.5 text-[1.45rem] font-black leading-tight tracking-tight">{p.title}</p>
                  <p className="text-lg leading-[1.6] text-gray-600 dark:text-white/60">{p.notice}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-16">
            <CtaStrip line="Want this done for your business?" sub="It starts with a free audit of your Google listing." />
          </div>
        </div>
      </section>

      {/* ================= REVIEWS: the request, the review, the reply ================= */}
      <section className="overflow-hidden bg-gray-50 py-20 sm:py-24 dark:bg-[#0d1225]/50">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24">
          <div className="order-2 lg:order-1">
            <ReviewThread />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className={`mb-7 ${H2}`}>More reviews, without chasing your customers</h2>
            <p className="mb-9 text-xl leading-[1.6] text-gray-800 dark:text-white/75">
              After every job, your customer gets a text with a one-tap link. We set it up, keep it running and help
              you answer what comes in. In BrightLocal’s Local Consumer Review Survey 2026, 97% of people said they
              read reviews of local businesses.
            </p>
            <dl className="space-y-6">
              {reviewRules.map(([t, d]) => (
                <div key={t} className="border-l-4 border-vare-pink pl-6">
                  <dt className="mb-1 text-[1.4rem] font-black leading-snug tracking-tight">{t}</dt>
                  <dd className="text-lg leading-[1.65] text-gray-600 dark:text-white/60">{d}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <PrimaryButton href="/contact">Get more reviews</PrimaryButton>
            </div>
          </div>
        </div>
      </section>

      {/* ================= POSTCARDS: four in a row ================= */}
      <section id="work" className="scroll-mt-24 overflow-hidden bg-[#f4eefc] py-20 sm:py-24 dark:bg-[#150b24]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 grid items-end gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <h2 className={H2}>Local businesses we’ve done this for</h2>
            <p className="text-xl leading-[1.6] text-gray-700 dark:text-white/65">
              A heating company, a dental practice and two real estate offices, in Indiana, Georgia and Iowa. We’re
              based in Dallas and work with local businesses across the United States.
            </p>
          </div>

          <div className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-10 pt-4 md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 lg:grid-cols-4 lg:gap-7 lg:pb-14">
            {cards.map((c) => (
              <article
                key={c.slug}
                className={`group relative w-[80%] shrink-0 snap-center bg-white p-3 pb-6 text-black shadow-[0_30px_60px_-30px_rgba(26,16,40,0.5)] transition-all duration-500 hover:z-10 hover:rotate-0 hover:scale-[1.03] md:w-auto ${c.tilt}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                  { }
                  <img src={c.img} alt={c.alt} loading="lazy" width={1000} height={750} className="h-full w-full object-cover" />
                  <p className="absolute bottom-3 left-3 -rotate-3 border-2 border-dashed border-white bg-[#0a0612]/45 px-2.5 py-1 text-[11px] font-black uppercase leading-tight tracking-wider text-white backdrop-blur-sm">
                    {c.city}
                  </p>
                </div>
                <div className="px-2 pt-5">
                  <p className="mb-1 text-sm font-bold text-vare-pink">{c.trade}</p>
                  <h3 className="mb-2.5 text-[1.4rem] font-black leading-tight tracking-tight text-black">
                    <Link href={`/portfolio/${c.slug}`} className="after:absolute after:inset-0">
                      {c.name}
                    </Link>
                  </h3>
                  <p className="mb-3.5 leading-relaxed text-gray-700">{c.did}</p>
                  <p className="inline-flex items-center gap-1.5 text-sm font-bold text-vare-purple">
                    Read what we did <ArrowUpRight size={16} aria-hidden className="transition-transform group-hover:rotate-45" />
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[0.42fr_1fr] lg:gap-14">
            <div>
              <h3 className="mb-3 text-[1.7rem] font-black leading-tight tracking-tight">It works the same way for</h3>
              <p className="text-lg leading-[1.65] text-gray-700 dark:text-white/65">
                We have separate pages for <A href="/services/seo-for-home-services">home services</A>,{' '}
                <A href="/services/healthcare-seo">healthcare</A> and <A href="/services/real-estate-seo">real estate</A>.
              </p>
            </div>
            <ul className="flex flex-wrap content-start gap-3">
              {trades.map((t) => (
                <li key={t} className="rounded-full bg-white px-5 py-2.5 text-lg font-bold text-[#1a1028] shadow-[0_8px_20px_-14px_rgba(99,53,133,0.7)] dark:bg-white/10 dark:text-white">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14">
            <CtaStrip tone="light" line="Not sure how you compare?" sub="We’ll check you against the three businesses above you, free." />
          </div>
        </div>
      </section>

      {/* ================= PROMISES: the ones we won't make beside the ones we do ================= */}
      <section className="bg-[#0a0612] py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={`mb-12 text-white ${H2}`}>What we won’t promise</h2>
            <ul className="space-y-9">
              {wont.map((w) => (
                <li key={w.promise}>
                  <p className="mb-3 text-[1.8rem] font-black leading-[1.08] tracking-[-0.03em] text-white/40 line-through decoration-vare-pink decoration-4 md:text-[2.2rem]">
                    {w.promise}
                  </p>
                  <p className="max-w-lg text-lg leading-[1.6] text-white/75">{w.truth}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] bg-white/[0.06] p-8 ring-1 ring-white/10 sm:p-12">
            <h3 className={`mb-12 text-white ${H2}`}>What we do promise</h3>
            <ul className="space-y-8">
              {will.map((w) => (
                <li key={w.promise} className="flex gap-5">
                  <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-vare-purple-light to-vare-pink">
                    <Check size={20} strokeWidth={3.5} aria-hidden />
                  </span>
                  <span>
                    <span className="mb-1.5 block text-[1.6rem] font-black leading-[1.1] tracking-tight md:text-[1.8rem]">{w.promise}</span>
                    <span className="block text-lg leading-[1.6] text-white/75">{w.truth}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-11 flex flex-wrap items-center gap-4">
              <PrimaryButton href="/contact">Get a free audit</PrimaryButton>
              <a href="tel:+14694666031" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-4 text-sm font-bold transition-colors hover:bg-white/10">
                <Phone size={15} aria-hidden /> +1 (469) 466-6031
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PRICES: one board, three columns ================= */}
      <section id="cost" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 grid items-end gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <h2 className={H2}>What does it cost?</h2>
            <p className="text-xl leading-[1.6] text-gray-800 dark:text-white/75">
              Local SEO with us costs $299 a month for one location, $399 a month in a busy market and $499 a month for
              up to three locations. You can stop at the end of any month.
            </p>
          </div>

          <ul className="grid overflow-hidden rounded-[2rem] ring-1 ring-black/10 lg:grid-cols-3 dark:ring-white/15">
            {plans.map((p) => (
              <li
                key={p.name}
                className={`flex flex-col border-b border-black/10 p-8 last:border-b-0 sm:p-11 lg:border-b-0 lg:border-r lg:last:border-r-0 dark:border-white/15 ${
                  p.featured ? 'bg-[#0a0612] text-white' : 'bg-white text-black'
                }`}
              >
                <h3 className={`mb-2 text-[1.9rem] font-black leading-none tracking-tight ${p.featured ? 'text-white' : 'text-black'}`}>{p.name}</h3>
                <p className={`mb-8 text-lg ${p.featured ? 'text-white/65' : 'text-gray-600'}`}>{p.who}</p>
                <p className="mb-8 flex items-baseline gap-2">
                  <span className={`text-[4rem] font-black leading-none tracking-[-0.04em] ${p.featured ? 'text-[#ff8fcf]' : 'text-vare-purple'}`}>
                    {p.price}
                  </span>
                  <span className={`text-lg font-semibold ${p.featured ? 'text-white/60' : 'text-gray-500'}`}>a month</span>
                </p>
                <ul className="mb-10 space-y-3.5">
                  {p.items.map((t) => (
                    <li key={t} className="flex items-start gap-3.5 text-lg leading-snug">
                      <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${p.featured ? 'bg-vare-pink text-white' : 'bg-vare-purple/10 text-vare-purple'}`}>
                        <Check size={14} strokeWidth={3.5} aria-hidden />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  {p.featured ? (
                    <PrimaryButton href="/contact">Start with a free audit</PrimaryButton>
                  ) : (
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full border-2 border-black px-7 py-3.5 text-sm font-bold transition-colors hover:bg-black hover:text-white"
                    >
                      Start with a free audit <ArrowRight size={16} aria-hidden />
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <ul className="mt-9 flex flex-wrap items-center gap-x-9 gap-y-4">
            <li className="text-lg font-extrabold">Every plan includes</li>
            {includes.map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-lg text-gray-700 dark:text-white/70">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-vare-purple text-white">
                  <Check size={14} strokeWidth={3.5} aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= QUESTIONS: all answers visible ================= */}
      <section className="border-t border-gray-200 py-20 sm:py-24 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className={`mb-14 ${H2}`}>Questions owners ask us</h2>
          <dl className="grid gap-x-16 gap-y-11 md:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="mb-3 text-[1.4rem] font-extrabold leading-snug tracking-tight">{f.q}</dt>
                <dd className="text-lg leading-[1.7] text-gray-700 dark:text-white/65">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-14 border-t border-gray-200 pt-8 text-lg text-gray-700 dark:border-white/10 dark:text-white/65">
            Need more than the map? See our <A href="/services/search-engine-optimization">SEO services</A>, or{' '}
            <A href="/services/ecommerce-seo">ecommerce SEO</A> if you sell online.
          </p>
        </div>
      </section>

      {/* ================= READING: one guide to start with, four more ================= */}
      <section className="bg-gray-50 py-20 sm:py-24 dark:bg-[#0d1225]/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div className="max-w-2xl">
              <h2 className={`mb-5 ${H2}`}>Worth reading before you hire anyone</h2>
              <p className="text-xl leading-[1.6] text-gray-700 dark:text-white/65">
                Whether you pick us or another local SEO company, these will help you ask better questions.
              </p>
            </div>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 rounded-full border-2 border-black px-6 py-3 text-sm font-bold transition-colors hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black"
            >
              All articles <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>

          <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-14">
            <article className="group relative">
              <div className="mb-7 aspect-[3/2] overflow-hidden rounded-[1.75rem] bg-[#e9e2f3] shadow-[0_30px_60px_-35px_rgba(26,16,40,0.55)]">
                { }
                <img
                  src={feature.img}
                  alt={feature.alt}
                  loading="lazy"
                  width={1400}
                  height={933}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mb-4 w-fit rounded-full bg-gradient-to-r from-vare-purple to-vare-pink px-4 py-1.5 text-sm font-bold text-white">
                Start here
              </p>
              <h3 className="mb-4 text-[1.9rem] font-black leading-[1.1] tracking-tight transition-colors group-hover:text-vare-purple md:text-[2.2rem] dark:group-hover:text-vare-purple-light">
                <Link href={feature.href} className="after:absolute after:inset-0">
                  {feature.title}
                </Link>
              </h3>
              <p className="mb-5 text-lg leading-[1.65] text-gray-600 dark:text-white/60">{feature.why}</p>
              <p className="inline-flex items-center gap-1.5 font-bold text-vare-purple dark:text-vare-purple-light">
                Read the guide <ArrowUpRight size={17} aria-hidden className="transition-transform group-hover:rotate-45" />
              </p>
            </article>

            <div className="grid gap-x-8 gap-y-11 sm:grid-cols-2">
              {more.map((m) => (
                <article key={m.href} className="group relative">
                  <div className="mb-5 aspect-[1200/630] overflow-hidden rounded-2xl bg-[#e9e2f3]">
                    { }
                    <img
                      src={m.img}
                      alt={m.alt}
                      loading="lazy"
                      width={800}
                      height={420}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </div>
                  <p className="mb-2 text-sm font-bold text-vare-pink">{m.topic}</p>
                  <h3 className="text-[1.3rem] font-extrabold leading-snug tracking-tight transition-colors group-hover:text-vare-purple dark:group-hover:text-vare-purple-light">
                    <Link href={m.href} className="after:absolute after:inset-0">
                      {m.title}
                    </Link>
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CLOSING: what the audit gives you ================= */}
      <section className="overflow-hidden bg-gradient-to-br from-vare-purple via-[#8a2a8e] to-vare-pink py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h2 className="mb-7 text-[clamp(2.6rem,5.6vw,4.6rem)] font-black leading-[0.98] tracking-[-0.04em] text-white">
              Find out why you’re not in the top three.
            </h2>
            <p className="mb-10 max-w-xl text-xl leading-[1.6] text-white/85">
              The audit is free and fits on one page. We’re a local SEO agency, but you can take the list and fix it
              yourself if you’d rather.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-vare-purple transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(0,0,0,0.3)]"
              >
                Get my free audit <ArrowRight size={16} aria-hidden />
              </Link>
              <a href="tel:+14694666031" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-4 text-sm font-bold transition-colors hover:bg-white/10">
                <Phone size={15} aria-hidden /> +1 (469) 466-6031
              </a>
            </div>
          </div>
          <AuditSheet />
        </div>
      </section>
    </div>
  );
}
