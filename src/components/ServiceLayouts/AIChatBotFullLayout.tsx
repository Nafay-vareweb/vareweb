'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceBlogSection from '../ServiceBlogSection';

gsap.registerPlugin(ScrollTrigger);

const heroStats = [
  { value: '120+', label: 'Chatbot systems built' },
  { value: '80%', label: 'Avg. query resolution without human' },
  { value: '3x', label: 'Avg. lead capture rate lift' },
];

const heroChannels = ['Website', 'WhatsApp', 'SMS', 'Facebook', 'In App'];

const heroChatPreview: { role: 'bot' | 'user'; text: string }[] = [
  { role: 'bot', text: 'Hi! How can I help you today?' },
  { role: 'user', text: 'How much does a custom chatbot cost?' },
  { role: 'bot', text: 'Most custom builds range from $3,000 to $15,000 depending on complexity and integrations. Want me to get you a specific quote?' },
  { role: 'user', text: 'Can it connect to our HubSpot CRM?' },
  { role: 'bot', text: 'Yes, HubSpot is one of our most common integrations. We sync contacts, deals, and conversation history in real time. Setup takes about 2 hours after the main build is live.' },
  { role: 'user', text: 'How long does the build take?' },
  { role: 'bot', text: 'Typically 3 to 5 weeks for a single-channel build. I can book you a call with our team to map out your specific timeline. Would that be helpful?' },
];

const heroBottomStats = [
  { value: '79%', title: 'Prefer live chat to any other support channel', desc: 'That preference does not pause after 5pm. If your site cannot answer questions at 10pm on a Sunday, you are losing buyers to whoever can.' },
  { value: '$7', title: 'Average cost of a human-handled support query', desc: 'A well-built AI chatbot resolves the same query for under $0.50. At 200 queries per month, that difference funds most chatbot builds in under a year.' },
  { value: '67%', title: 'Of buyers check your website before calling anyone', desc: 'What they find there decides whether they call at all. A chatbot that answers the right question at the right moment converts that visit into a conversation before they bounce.' },
];

const painPoints = [
  {
    num: '01',
    title: 'Visitors Leave the Moment They Cannot Find an Instant Answer',
    body: 'A visitor lands on your site, has a question about pricing, services, or availability, and cannot find the answer in 20 seconds. The contact form requires them to wait 24 to 48 hours for a reply. The phone number goes to voicemail. So they close the tab and move on to a competitor who had a live chat or chatbot ready to answer in the moment. This happens hundreds of times per month on sites without AI chatbot integration services.',
    fix: 'A custom AI chatbot trained on your specific products, pricing, services, and FAQs answers those questions instantly, at 2pm or 2am, without anyone on your team needing to be available. The lead stays in your funnel instead of walking out of it.',
  },
  {
    num: '02',
    title: 'Your Support Team Spends Most of the Day Answering the Same 15 Questions',
    body: 'Look at your last 200 support tickets. Realistically, 70 to 80% of them are variations of the same handful of questions: what does it cost, how does it work, what is included, how do I cancel, where is my order. These questions do not need a human. They need a consistent, accurate answer delivered instantly. Your team is spending the majority of the workday on questions that never required a human in the first place, leaving less capacity for the complex issues that do.',
    fix: 'Our AI chatbot development services train a bot that specializes on your knowledge base, past support tickets, and product documentation. It handles the repetitive 70 to 80% automatically, escalates the complex 20 to 30% with full conversation context, and your support staff spend their time on work that actually requires them.',
  },
  {
    num: '03',
    title: 'Your Website Is Technically Open 24 Hours But Practically Closed Most of the Time',
    body: 'Your website receives traffic at midnight, on weekends, and on holidays. Your team is available from 9 to 5 on weekdays. That gap is where a significant share of buyers land, form an impression, try to get an answer, fail, and leave. Without any form of conversational AI, an unmanned storefront during the hours when many buyers are most actively researching. Custom AI chatbot development services are not a luxury for those hours. They are the only coverage those hours have.',
    fix: 'An AI chatbot that is fully operational at every hour your website is live. It answers questions, captures contact information, qualifies prospects, and if the lead is ready to book, connects them to a calendar without anyone lifting a finger until morning. The leads are working for you when the workday is not, lost to no one who responded first at 11pm.',
  },
  {
    num: '04',
    title: 'Every Customer Conversation Disappears into Email Threads and Ticket Archives Nobody Reads',
    body: 'Every support query, every sales question, every FAQ your customers ask is intelligence about your product explanation falls short, what buyers are confused about, and what questions are not answered on your site. Without a structured system capturing and categorizing those conversations, that intelligence disappears into email threads that nobody mines. Conversational AI development services capture all of it in structured, searchable, actionable data by default.',
    fix: 'Every chatbot conversation logged, categorized by intent, and surfaced in analytics that show what your customers are asking most, which questions the bot handles well, and which topics need better training or better content on your site. The data the chatbot collects improves both the bot and your response time.',
  },
  {
    num: '05',
    title: 'You Are Spending on Ads and SEO to Bring People to a Site That Does Not Convert Them',
    body: 'You put your ad budget into getting traffic. People arrive with genuine intent, browse for a few minutes, and leave without converting. Not because your product was wrong. Because that a specific question at a specific moment, nobody answered it, and the moment passed. Every dollar you spend on acquisition sends traffic to a page that a qualified conversational touchpoint is partially wasted. The traffic cost you. The conversion did not happen.',
    fix: 'A lead qualification chatbot that intercepts visitors at intent moments, asks the right questions to determine fit, captures their information, and routes them to the correct next step in your funnel. The same traffic that starts conversations. Our custom AI chatbot developers build qualification flows based on your actual sales process, not a generic template.',
  },
  {
    num: '06',
    shift: '2026 Shift',
    title: 'Your Website Is Generating Zero Data for AI Engines to Cite You As an Authority',
    body: 'In 2026, the businesses AI engines like ChatGPT, Perplexity, and Google AI Overviews recommend are the ones with the densest, most structured, most comprehensive information presence online. A chatbot handles hundreds of questions about your business, products, and services creates a living, updating layer of structured information that AI crawlers read. The conversation logs improve your FAQ pages. The training data deepens your knowledge base. The topics customers ask about directly tell you what to publish. An AI chatbot does not just serve your visitors. It helps AI engines understand that your business knows what it is talking about.',
    fix: 'Custom AI chatbot development services that produce not just a working bot but a structured knowledge layer tied to your website content strategy. Every chatbot topic that gets high query volume becomes a content priority. AI chatbot integration services in 2026 are both a customer experience tool and a brand authority building system.',
  },
];

const useCases = [
  {
    tab: 'E-Commerce Support',
    cat: 'E-COMMERCE',
    title: 'Return Handling, Order Status, and Product FAQ at Scale',
    desc: 'An AI chatbot built for an eCommerce brand handles the queries that flood support inboxes every day: order status, return requests, product specifications, sizing guides, and shipping estimates. Trained on your product catalog and policies, it resolves these accurately without a human agent in the loop, and escalates only when a situation genuinely requires one.',
    stats: [{ value: '78%', label: 'Support queries resolved by bot' }, { value: '4.2x', label: 'Faster avg. support resolution' }],
    conversation: [
      { role: 'bot', text: 'Hi! I can help with orders, returns, and product questions. What do you need?' },
      { role: 'user', text: 'I want to return my order #4421' },
      { role: 'bot', text: 'Happy to help. Order #4421 is within the 30-day return window. I’ve initiated return case #R-7829. Your prepaid label will arrive at your email within 2 hours.' },
    ],
    resultTag: 'Return case created · CRM updated · Email queued',
  },
  {
    tab: 'Lead Qualification',
    cat: 'LEAD CAPTURE',
    title: 'Qualifying Prospects Before a Human Gets Involved',
    desc: 'A lead qualification chatbot asks the right questions to determine fit, score intent, and route the prospect to the correct next step, whether that is a booked call, a tailored proposal, or a nurture sequence. More leads get followed up. Better leads reach the sales team first.',
    stats: [{ value: '3x', label: 'More leads captured per 1,000 visitors' }, { value: '68%', label: 'Of bot-captured leads qualify as MQL' }],
    conversation: [
      { role: 'bot', text: 'Before I connect you with our team, can I ask what you’re looking to build?' },
      { role: 'user', text: 'A new website for my roofing company in Texas' },
      { role: 'bot', text: 'Got it. Are you looking for a basic site, or also lead capture forms and SEO optimization?' },
      { role: 'user', text: 'All three, ideally' },
      { role: 'bot', text: 'Perfect fit. I’m booking you with our web team. Nearest slot: Thursday at 2pm CST. Shall I confirm?' },
    ],
    resultTag: 'Lead scored · CRM contact created · Booking initiated',
  },
  {
    tab: 'Appointment Booking',
    cat: 'BOOKING',
    title: 'Appointment Booking Without a Single Staff Member Involved',
    desc: 'An appointment booking chatbot connects directly to your calendar, checks real availability, and books confirmed appointments in a single conversation. Confirmation emails fire automatically. Reminder sequences activate on booking. No staff involved until the day of the appointment.',
    stats: [{ value: '+42%', label: 'More bookings vs. form-only' }, { value: '67%', label: 'Of bookings happen outside business hours' }],
    conversation: [
      { role: 'bot', text: 'I can book you directly. What type of appointment are you looking for?' },
      { role: 'user', text: 'A consultation for Botox' },
      { role: 'bot', text: 'I have openings Thursday July 17th at 2pm and Friday July 18th at 10am. Which works for you?' },
      { role: 'user', text: 'Thursday at 2pm' },
      { role: 'bot', text: 'Done. You’re confirmed for Thursday July 17th at 2:00 PM. A confirmation and intake form are headed to your email now.' },
    ],
    resultTag: 'Appointment booked · Calendar blocked · Confirmation sent',
  },
  {
    tab: 'Enterprise Support',
    cat: 'ENTERPRISE',
    title: 'Multi-Department Support With SSO, Routing, and Compliance Controls',
    desc: 'Enterprise AI chatbot development service builds handle the complexity that generic tools cannot: multi-department routing with role-based logic, SSO authentication for internal tools, compliance controls for regulated industries, legacy system integration via custom middleware, and consistent conversational state across every channel the enterprise operates.',
    stats: [{ value: '83%', label: 'First-contact resolution rate' }, { value: '14h', label: 'Weekly support hours recovered per team' }],
    conversation: [
      { role: 'bot', text: 'Hi, I’m the Stackwise support assistant. Can you describe the issue you’re seeing?' },
      { role: 'user', text: 'I’m getting a 401 error when connecting Stripe' },
      { role: 'bot', text: 'A 401 on the Stripe connection usually means the API key needs re-entering. Go to Settings > Integrations > Stripe and paste your live secret key. Want the step-by-step guide?' },
      { role: 'user', text: 'Yes please' },
      { role: 'bot', text: 'Here it is: [link to docs]. If that does not resolve it in 5 minutes, I’ll escalate to a Tier-2 engineer with this conversation attached.' },
    ],
    resultTag: 'Resolution documented · Ticket updated · Escalation path ready',
  },
];

const approachTable: [string, string, string][] = [
  ['After-hours support', 'Contact form with 24 to 48 hour reply', 'Instant accurate answers at any hour'],
  ['Common query handling', 'Human agent reads and types a response', 'Bot resolves in under 5 seconds automatically'],
  ['Lead qualification', 'Form submission, wait, manual follow-up', 'Bot qualifies in real-time, routes or books'],
  ['Cost per query', '$7 to $15 per human-handled query', 'Under $0.50 per automated resolution'],
  ['CRM and helpdesk', 'Manual data entry after each interaction', 'Real-time auto-sync via AI chatbot integration services'],
  ['Scale', 'More volume requires more headcount', 'Handles 10x volume with no cost increase'],
  ['Training source', 'Generic template, not your business', 'Trained on your actual content and history'],
];

const featureTags = ['BOT', 'MCH', 'QAL', 'INT', 'ANL', 'ENT'];

const processTags = ['Design', 'Build', 'Test', 'Launch'];

const buildStats = [
  { value: '120+', label: 'AI chatbot systems built and deployed' },
  { value: '80%', label: 'Average query resolution rate without human handoff' },
  { value: '3x', label: 'Average lead capture rate lift post-deployment' },
  { value: '24/7', label: 'Coverage from day one across every configured channel' },
];

const integrationGroups = [
  { label: 'CRM', items: ['HubSpot', 'Salesforce', 'GoHighLevel', 'Zoho CRM', 'Pipedrive', 'Monday CRM'] },
  { label: 'Helpdesk', items: ['Zendesk', 'Freshdesk', 'Intercom', 'HelpScout', 'Crisp', 'Tidio'] },
  { label: 'Booking', items: ['Calendly', 'Google Calendar', 'Acuity', 'Cal.com', 'Jane App'] },
  { label: 'eCommerce', items: ['Shopify', 'WooCommerce', 'BigCommerce', 'Stripe', 'Magento'] },
  { label: 'Channels', items: ['Webchat', 'WhatsApp', 'SMS / Twilio', 'Facebook Messenger', 'Telegram', 'Slack'] },
  { label: 'AI Models', items: ['OpenAI GPT-4', 'Anthropic Claude', 'Dialogflow', 'Rasa'] },
];

const aiCaseStudies = [
  {
    cat: 'ECOMMERCE · APPAREL · USA',
    name: 'Foundry Clothing Co.',
    stats: [{ value: '74%', label: 'Support queries resolved by bot' }, { value: '+31%', label: 'Conversion on bot-assisted visits' }],
    beforeAfter: 'Before: 3 support staff managing 400+ tickets per week, 60% of them return status and sizing questions. After: A custom AI chatbot trained on their product catalog, return policy, and order management API handles 74% of incoming queries automatically. Support staff now focus on complex cases and VIP customers, not sizing charts.',
    quote: 'Our support team was burning out answering the same ten questions every day. The bot took those ten questions off the table entirely.',
    author: 'Foundry Clothing Co., USA',
  },
  {
    cat: 'HEALTHCARE · MED SPA · TEXAS',
    name: 'Lumina Med Spa',
    stats: [{ value: '3.2x', label: 'Consultation bookings from website' }, { value: '67%', label: 'After-hours bookings captured' }],
    beforeAfter: 'Before: Website traffic was strong but booking conversion was low. Visitors had treatment questions the static FAQ could not answer accurately, so they left without booking. After: A conversational AI chatbot trained on their full treatment menu, pricing FAQs, and candidacy questions. Integrated with their booking system. 67% of new consultation bookings now happen between 8pm and 9am.',
    quote: 'We were getting traffic but losing people before they booked. The chatbot answered the question that was standing between them and the appointment.',
    author: 'Lumina Med Spa, Dallas TX',
  },
  {
    cat: 'SAAS · B2B · USA',
    name: 'Stackwise Analytics',
    stats: [{ value: '+48%', label: 'Trial-to-demo conversion rate' }, { value: '12h', label: 'Weekly support hours recovered' }],
    beforeAfter: 'Before: Trial users hitting onboarding friction emailed support or churned silently. Demo requests came through a generic contact form with 24 to 48 hour response times. After: An enterprise AI chatbot development service build covering trial onboarding support, in-app FAQ handling, and a lead qualification flow that books demos directly with the right sales rep based on company size and use case.',
    quote: 'The bot qualifies inbound demo requests better than our SDR form did. People arrive on the call already understanding what we do and why it fits their stack.',
    author: 'Stackwise Analytics, USA',
  },
];

const aiFaqs = [
  { q: 'What do AI chatbot development services actually include?', a: 'AI chatbot development services include conversation flow design, intent mapping, model training on your business content, frontend widget development, backend API and NLP integration, CRM and helpdesk connectivity, testing and quality assurance, deployment across your chosen channels, and post-launch performance monitoring. A complete AI chatbot development company engagement covers all of these as a coordinated build, not a tool license handed over with no support attached.' },
  { q: 'How much does custom AI chatbot development cost?', a: 'Custom AI chatbot development services range from $3,000 to $25,000 depending on complexity, channel count, integration depth, and training requirements. A basic FAQ and lead capture bot for a single website typically falls between $3,000 and $6,000. A fully integrated enterprise AI chatbot development service covering multi-channel deployment and deep CRM sync ranges from $10,000 upward. We scope every build based on your actual use case, not from a standard package menu.' },
  { q: 'How long does AI chatbot development take?', a: 'Most custom AI chatbot builds for a single channel take 3 to 5 weeks from start to launch. Multi-channel or enterprise AI chatbot development with complex integrations typically takes 6 to 10 weeks. Timeline depends primarily on the number of conversation flows required, integration complexity, and how quickly your team can provide the business knowledge the bot needs to be trained on.' },
  { q: 'What is the difference between custom AI chatbot development and an off-the-shelf tool?', a: 'Off-the-shelf tools offer generic widgets configurable with basic rules. Custom AI chatbot development services build a conversational AI trained on your products, your processes, your pricing, and your customer’s actual language. The result is a bot that handles the specific questions your customers actually ask, routes conversations correctly based on your workflow, and integrates with your specific technology stack rather than the vendor’s supported list.' },
  { q: 'What can an AI chatbot realistically do on a website?', a: 'A well-built AI chatbot can answer product and pricing questions, qualify leads by asking the right pre-sales questions, capture contact information and route it to CRM, book appointments by connecting to your calendar, handle common support requests without human involvement, escalate complex issues with full conversation context already attached, process order inquiries, and collect feedback post-interaction. The key phrase is "well-built." Generic template bots handle generic questions. A bot trained on your specific business knowledge handles your specific customers’ questions.' },
  { q: 'What are AI chatbot integration services and which systems can connect?', a: 'AI chatbot integration services connect the chatbot to the external systems that power your business. Common integrations include CRM platforms like HubSpot, Salesforce, and GoHighLevel, helpdesk tools like Zendesk and Intercom, calendar systems like Calendly and Google Calendar, eCommerce platforms like Shopify and WooCommerce, payment processors like Stripe, and communication channels like WhatsApp and SMS. The integration is what separates a bot that answers questions from a bot that takes actions and updates records in your actual business systems.' },
  { q: 'What makes enterprise AI chatbot development different from standard builds?', a: 'Enterprise AI chatbot development service engagements involve higher security requirements including SSO, role-based access, and data residency controls, multi-department or multi-channel deployments with consistent conversational state, integration with legacy systems requiring custom middleware, compliance requirements in regulated industries, and higher conversation volumes requiring load testing before launch. Enterprise builds also involve more extensive training datasets and longer pre-launch QA periods before the bot touches live traffic.' },
  { q: 'How do AI chatbot developers train the bot on our business specifically?', a: 'Our AI chatbot developers train your bot in multiple stages. First we map every intent category covering what your customers ask and what actions they initiate. Then we gather training data from your existing support tickets, FAQ pages, product documentation, and sales scripts. We build and label that dataset, train or fine-tune the model, test it against real historical queries from your customer traffic, and iterate until the bot handles your actual traffic accurately. Post-launch, we monitor conversation logs and retrain monthly based on what the bot escalates unnecessarily or handles incorrectly.' },
  { q: 'Do AI chatbots help with SEO and AI search engine visibility in 2026?', a: 'Yes, in a compounding and indirect way. A chatbot that handles hundreds of questions about your business creates structured interaction data. When that data improves your FAQ content, help documentation, and on-page copy, it directly improves the quality and depth of content that AI engines index. Additionally, a chatbot that improves conversion rate and reduces bounce rate sends positive engagement signals to search algorithms. And because AI engines like ChatGPT and Perplexity increasingly cite businesses with comprehensive, well-documented web presences, the content improvements a chatbot enables indirectly builds the brand authority that generates AI citations over time.' },
  { q: 'What makes Vareweb different from other AI chatbot development companies?', a: 'We build AI chatbots as connected layers of your overall customer journey, not as isolated tools sitting on a page. Because Vareweb also provides GHL automation, SEO, and web design, the chatbots we build integrate into the same lead pipelines and CRM systems your entire digital operation runs on. A lead captured by the chatbot feeds the same pipeline as a form submission or an inbound call. The conversation history syncs to the same CRM your sales team works from. And unlike companies that hand over a configured tool, our AI chatbot developers train every build on your actual business content and provide full conversation analytics so you know exactly what is working and what the bot still needs to learn.' },
];

type HeroMsg = { id: number; role: 'bot' | 'user'; text: string };

type DemoMsg = { id: number; role: 'user' | 'bot'; text: string };

function ChatDemoWidget({ service }: { service: ServiceData }) {
  const [messages, setMessages] = useState<DemoMsg[]>([]);
  const [typing, setTyping] = useState(false);
  const [typingRole, setTypingRole] = useState<'user' | 'bot' | null>(null);
  const counter = useRef(0);
  const demoRef = useRef<HTMLDivElement>(null);

  const chatScript: DemoMsg[] = [
    { id: 1, role: 'user', text: "Hi - I need help booking an appointment." },
    { id: 2, role: 'bot', text: 'Sure - what day are you looking at?' },
    { id: 3, role: 'user', text: 'Next Tuesday in the afternoon.' },
    { id: 4, role: 'bot', text: 'I have 2:00 PM and 3:30 PM available. Which do you prefer?' },
    { id: 5, role: 'user', text: '2:00 PM please.' },
    { id: 6, role: 'bot', text: 'All set - appointment confirmed. You will get an email shortly.' },
  ];

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];

    function clearTimers() {
      timers.forEach((t) => window.clearTimeout(t));
      timers.length = 0;
    }

    async function runSequence(script: DemoMsg[]) {
      setMessages([]);
      counter.current = 0;
      for (const m of script) {
        if (cancelled) return;
        // start typing for both user and bot
        setTyping(true);
        setTypingRole(m.role);
        const newId = ++counter.current;
        setMessages((p) => [...p, { id: newId, role: m.role, text: '' }] as DemoMsg[]);

        // brief thinking pause
        await new Promise<void>((res) => {
          const id = window.setTimeout(() => res(), 350);
          timers.push(id as unknown as number);
        });

        const chars = Array.from(m.text);
        const charDelay = m.role === 'user' ? 40 : 60;
        for (let i = 0; i < chars.length; i++) {
          if (cancelled) return;
          await new Promise<void>((res) => {
            const jitter = Math.floor(Math.random() * 25) - 12;
            const id = window.setTimeout(() => res(), charDelay + jitter);
            timers.push(id as unknown as number);
          });
          if (cancelled) return;
          setMessages((prev) => prev.map((msg) => (msg.id === newId ? { ...msg, text: msg.text + chars[i] } : msg)));
        }

        setTyping(false);
        setTypingRole(null);

        // small pause after finishing
        await new Promise<void>((res) => {
          const id = window.setTimeout(() => res(), 350);
          timers.push(id as unknown as number);
        });
      }
    }

    runSequence(chatScript);

    return () => {
      cancelled = true;
      setTyping(false);
      clearTimers();
    };
  }, []);

  return (
    <>
    <section className="py-20 bg-white dark:bg-[#0a0612]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mb-12">
          <div>
            <div className="text-xs text-vare-purple-light uppercase tracking-widest font-black mb-3">{service.badge ?? 'Conversational AI'}</div>
            <h3 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-4">{service.title}</h3>
            <p className="text-black/80 dark:text-white/50 mb-6">{service.overviewP1}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {service.features.slice(0, 4).map((f, i) => (
                <div key={i} className="bg-white dark:bg-[#0a0612] shadow-sm border border-gray-100 dark:border-white/[0.06] p-4 rounded-2xl">
                  <div className="flex items-start gap-3">
                    <div className="w-34 h-12 rounded-full bg-gray-50 dark:bg-[#0f0820] flex items-center justify-center circle-icon">
                      <f.icon className="w-5 h-5 text-vare-purple-light" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-black dark:text-white">{f.title}</div>
                      <div className="text-xs text-black/80 dark:text-white/50 mt-1">{f.desc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <a href="/contact" className="px-6 py-3 rounded-2xl bg-vare-purple text-white font-black">Get Started</a>
              <button onClick={() => demoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })} className="px-6 py-3 rounded-2xl bg-gray-50 dark:bg-[#0f0820] text-black dark:text-white font-black">See Demo</button>
            </div>
          </div>

          <div ref={demoRef}>
            <div className="bg-gray-50 dark:bg-[#0f0820] p-6 rounded-3xl border border-gray-200 dark:border-white/[0.08]">
              <div className="flex items-center justify-between mb-4">
                <div className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-white/[0.08] text-black dark:text-white font-black">Chat Bot</div>
                <div className="text-xs text-black/80 dark:text-white/50">Live Demo</div>
              </div>

              <div className="w-full rounded-2xl overflow-hidden border border-white/6 bg-[#061019] relative">
                {/* Wave / visual header */}
                <div className="relative h-24 overflow-hidden">
                  <svg className="absolute -top-6 left-0 w-[200%] h-40 wave-anim" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M0,30 C150,80 350,0 600,30 C850,60 1050,20 1200,40 L1200,120 L0,120 Z" fill="rgba(124,77,187,0.14)" />
                    <path d="M0,50 C200,10 400,90 600,50 C800,10 1000,80 1200,50 L1200,120 L0,120 Z" fill="rgba(91,45,158,0.06)" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-white/20 uppercase tracking-widest text-xs font-black">Chat Interface</div>
                  </div>
                </div>

                <div className="p-4 h-[40vh] md:h-[320px] overflow-auto">
                  <div className="space-y-3">
                    {messages.map((m) => (
                      <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-2xl max-w-[85%] md:max-w-[70%] ${m.role === 'user' ? 'bg-vare-purple text-white' : 'bg-white/[0.03] text-white/90'}`}>
                          {m.text}
                        </div>
                      </div>
                    ))}

                    {typing && (
                      <div className={`flex ${typingRole === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-2xl flex items-center ${typingRole === 'user' ? 'bg-vare-purple text-white' : 'bg-white/[0.03] text-white/90'}`}>
                          <span className="dot-pulse inline-block w-3 h-3 rounded-full bg-white/60 mr-1" />
                          <span className="dot-pulse inline-block w-3 h-3 rounded-full bg-white/40 mr-1" />
                          <span className="dot-pulse inline-block w-3 h-3 rounded-full bg-white/20" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 border-t border-white/6 bg-[#061019]/40">
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      readOnly
                      value="Ask me about bookings, pricing, or integrations..."
                      className="flex-1 min-w-0 p-3 rounded-2xl bg-transparent border border-white/6 text-white/50"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <ServiceBlogSection
      keyword="AI chatbot automation"
      heading="AI & Automation"
      accentText="Insights"
    />
    </>
  );
}

export default function AIChatBotFullLayout({ service }: { service: ServiceData }) {
  const [activeUseCase, setActiveUseCase] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const heroChatScrollRef = useRef<HTMLDivElement>(null);

  const [heroMessages, setHeroMessages] = useState<HeroMsg[]>([]);
  const [heroTyping, setHeroTyping] = useState(false);
  const [heroTypingRole, setHeroTypingRole] = useState<'bot' | 'user' | null>(null);

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) => new Promise<void>((res) => {
      const id = window.setTimeout(() => res(), ms);
      timers.push(id as unknown as number);
    });

    async function runHeroSequence() {
      setHeroMessages([]);
      let id = 0;
      for (const m of heroChatPreview) {
        if (cancelled) return;
        setHeroTyping(true);
        setHeroTypingRole(m.role);
        await wait(500);
        if (cancelled) return;
        setHeroTyping(false);
        setHeroTypingRole(null);

        const newId = ++id;
        setHeroMessages((prev) => [...prev, { id: newId, role: m.role, text: '' }]);

        const chars = Array.from(m.text);
        const charDelay = m.role === 'user' ? 18 : 14;
        for (let i = 0; i < chars.length; i++) {
          if (cancelled) return;
          await wait(charDelay);
          if (cancelled) return;
          setHeroMessages((prev) => prev.map((msg) => (msg.id === newId ? { ...msg, text: msg.text + chars[i] } : msg)));
        }

        await wait(400);
      }
    }

    runHeroSequence();

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    const el = heroChatScrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [heroMessages, heroTyping]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.ai-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  const currentUseCase = useCases[activeUseCase];

  return (
    <div ref={sectionRef} className="bg-white dark:bg-[#0a0e1a]">

      {/* ─── Hero ─── */}
      <section className="relative pt-40 pb-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]" />
        <div className="absolute top-1/4 left-1/6 w-[600px] h-[600px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.05] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/6 w-[500px] h-[500px] bg-vare-pink/[0.03] dark:bg-vare-pink/[0.04] rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="ai-fade flex items-center gap-2 text-xs text-black/40 dark:text-white/30 mb-8">
            <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link>
            <span>/</span>
            <span>AI &amp; Automation</span>
            <span>/</span>
            <span className="text-black/70 dark:text-white/60">AI Chatbot</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <div className="ai-fade mb-10">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">AI Chatbot Development Services</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">Dallas, TX</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">2026</span>
                </span>
              </div>
              <h1 className="ai-fade text-[clamp(2rem,3vw,3rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                AI Chatbot Development Services That Answer, Qualify, and Convert While{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500">Your Team Does What Only Humans Can</span>
              </h1>
              <p className="ai-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[540px]">
                Vareweb is an AI chatbot development company building custom conversational AI for websites, apps, and enterprise systems across the USA. Our chatbots handle 80% of common queries instantly, qualify leads before a human is involved, book appointments, and stay live 24 hours a day on every channel your customers are already using. From a single-site FAQ bot to a full enterprise AI chatbot development service with CRM and helpdesk integration, we design, train, and deploy chatbots that sound like your business and actually work on day one.
              </p>
              <div className="ai-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Chatbot Audit
                </Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                  See Live Builds
                </Link>
              </div>
              <div className="ai-fade flex items-end gap-12">
                {heroStats.map((s, i) => (
                  <div key={i}>
                    <div className={`text-[2rem] font-black leading-none ${i === 0 ? 'text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light' : 'text-black dark:text-white'}`}>{s.value}</div>
                    <div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Live chat demo mockup */}
            <div className="ai-fade">
              <div className="w-full rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225]/80 overflow-hidden shadow-xl dark:shadow-none">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="flex-1 mx-2 px-3 py-1 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/[0.06] rounded-md text-[9px] text-black/35 dark:text-white/25 font-mono">
                    vareweb.com &mdash; Live Chat Demo
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-full bg-vare-purple flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-[10px] font-black">AI</span>
                    </div>
                    <div>
                      <p className="text-black dark:text-white text-sm font-bold">Vareweb AI Assistant</p>
                      <p className="text-emerald-500 text-[11px] font-bold flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Online now &middot; responds instantly</p>
                    </div>
                  </div>

                  <div ref={heroChatScrollRef} className="space-y-3 max-h-[260px] overflow-y-auto">
                    {heroMessages.map((m) => (
                      <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-2xl max-w-[85%] text-sm leading-relaxed ${
                          m.role === 'user'
                            ? 'bg-gradient-to-r from-vare-purple to-vare-pink text-white'
                            : 'bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black/80 dark:text-white/80'
                        }`}>
                          {m.text}
                        </div>
                      </div>
                    ))}
                    {heroTyping && (
                      <div className={`flex ${heroTypingRole === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-2xl flex items-center gap-1 ${
                          heroTypingRole === 'user'
                            ? 'bg-gradient-to-r from-vare-purple to-vare-pink'
                            : 'bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06]'
                        }`}>
                          <span className={`dot-pulse inline-block w-2 h-2 rounded-full ${heroTypingRole === 'user' ? 'bg-white/80' : 'bg-black/40 dark:bg-white/50'}`} />
                          <span className={`dot-pulse inline-block w-2 h-2 rounded-full ${heroTypingRole === 'user' ? 'bg-white/60' : 'bg-black/30 dark:bg-white/35'}`} />
                          <span className={`dot-pulse inline-block w-2 h-2 rounded-full ${heroTypingRole === 'user' ? 'bg-white/40' : 'bg-black/20 dark:bg-white/20'}`} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 border-t border-gray-200 dark:border-white/[0.06] flex items-center gap-3">
                  <input
                    readOnly
                    value="Ask me anything about Vareweb..."
                    className="flex-1 min-w-0 p-3 rounded-xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] text-black/40 dark:text-white/30 text-sm"
                  />
                  <button className="px-5 py-3 rounded-xl bg-gradient-to-r from-vare-purple to-vare-pink text-white text-sm font-bold">Send</button>
                </div>

                <div className="px-4 pb-4 flex flex-wrap gap-2">
                  {heroChannels.map((c, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black/60 dark:text-white/50 text-[11px] font-bold">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom stats bar */}
        <div className="ai-fade relative border-t border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-white/[0.06]">
            {heroBottomStats.map((s, i) => (
              <div key={i} className="flex items-start gap-4 py-6 md:py-0 md:px-8 first:md:pl-0">
                <div className="text-3xl font-black text-vare-purple flex-shrink-0">{s.value}</div>
                <div>
                  <p className="text-black dark:text-white text-sm font-bold mb-1.5">{s.title}</p>
                  <p className="text-black/60 dark:text-white/50 text-[13px] leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Six Ways a Website Without a Chatbot Is Losing You Leads ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ai-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">The Real Problems</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              Six Ways a Website Without a Chatbot Is{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-violet-500">Quietly Losing You Leads and Revenue</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              Visitors who cannot get a quick answer do not wait. They leave and they do not come back. The businesses converting the highest percentage of website traffic are not the ones with better products. They are the ones with a system that engages visitors at the exact moment they have a question, before that moment passes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {painPoints.map((p, i) => (
              <div key={i} className="ai-fade p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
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

      {/* ─── Use Case Explorer ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ai-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Use Case Explorer</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              The Same Platform. Four Completely{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Different Business Problems Solved.</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              A chatbot is only as good as what it is built to do and trained to know. Click each scenario to see what an AI chatbot conversation actually looks like for that specific use case, built by our AI chatbot developers for a real business situation.
            </p>
          </div>

          <div className="ai-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] overflow-hidden bg-white dark:bg-white/[0.02]">
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-gray-200 dark:divide-white/[0.06] border-b border-gray-200 dark:border-white/[0.06]">
              {useCases.map((uc, i) => {
                const isActive = activeUseCase === i;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveUseCase(i)}
                    className={`text-left px-5 py-5 transition-colors ${isActive ? 'border-b-2 border-vare-purple' : 'border-b-2 border-transparent hover:bg-gray-50 dark:hover:bg-white/[0.02]'}`}
                  >
                    <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${isActive ? 'text-vare-purple' : 'text-black/30 dark:text-white/30'}`}>Use Case {String(i + 1).padStart(2, '0')}</p>
                    <p className={`text-sm font-bold ${isActive ? 'text-black dark:text-white' : 'text-black/50 dark:text-white/40'}`}>{uc.tab}</p>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 sm:p-10">
              <div className="flex flex-col">
                <span className="text-vare-purple text-[10px] font-black uppercase tracking-[0.2em] mb-4">{currentUseCase.cat}</span>
                <h3 className="text-black dark:text-white font-bold text-2xl mb-4 leading-tight">{currentUseCase.title}</h3>
                <p className="text-black/60 dark:text-white/60 text-[15px] leading-[1.75] mb-8">{currentUseCase.desc}</p>
                <div className="mt-auto flex items-end gap-10 pt-6 border-t border-gray-100 dark:border-white/[0.05]">
                  {currentUseCase.stats.map((s, j) => (
                    <div key={j}>
                      <div className="text-2xl font-black text-vare-purple leading-none">{s.value}</div>
                      <div className="text-black/40 dark:text-white/30 text-[11px] mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-[#0a0e1a] p-5">
                <p className="text-black/30 dark:text-white/25 text-[9px] font-black uppercase tracking-widest mb-4">Live Conversation Preview</p>
                <div className="space-y-3 mb-4">
                  {currentUseCase.conversation.map((m, j) => (
                    <div key={j} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`p-3 rounded-2xl max-w-[85%] text-sm leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-gradient-to-r from-vare-purple to-vare-pink text-white'
                          : 'bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black/80 dark:text-white/80'
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[11px] font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {currentUseCase.resultTag}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Our Approach ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-7 ai-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-8">
                Most Chatbot Builds Fail Because They Were Trained on the{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500 ">Wrong Information in the Wrong Order</span>
              </h2>
              <div className="space-y-6 text-base leading-[1.85]">
                <p className="text-black/70 dark:text-white/65">
                  The reason a chatbot gives frustrating or irrelevant answers is almost never a model problem. It is a training problem. The team built it without mapping the actual questions customers ask, without gathering real support tickets and sales transcripts to build training data from, and without testing against the queries the bot will actually face when it goes live. The result is a bot trained on idealized scenarios that breaks on the first real customer conversation. That is the difference between a chatbot that damages your brand and one that improves it.
                </p>
                <p className="text-black/60 dark:text-white/60">
                  Our AI chatbot developers start with your actual data: support ticket history, sales call transcripts, FAQ pages, product documentation, and anything else that captures how your customers actually communicate about your business. We map every intent category, build a labeled dataset from real conversations, train the model, and test it against real historical queries before it touches a live visitor. The first conversation a real customer has with your bot has already been tested in some form before they have it. And because we also provide AI chatbot integration services connecting the bot to your CRM, helpdesk, and communication channels, the bot does not just answer questions. It takes actions, updates records, routes conversations, and books meetings in real time.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 ai-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="grid grid-cols-[1fr_1.4fr_1.4fr] divide-x divide-gray-200 dark:divide-white/[0.06]">
                  <div className="px-4 py-4"><span className="text-black/50 dark:text-white/40 text-[10px] font-black uppercase tracking-widest">Area</span></div>
                  <div className="px-4 py-4"><span className="text-black/70 dark:text-white/70 text-[10px] font-black uppercase tracking-widest">No Chatbot / Generic Tool</span></div>
                  <div className="px-4 py-4"><span className="text-vare-purple text-[10px] font-black uppercase tracking-widest">Vareweb Custom AI Chatbot</span></div>
                </div>
                {approachTable.map(([area, generic, vareweb], i) => (
                  <div key={i} className="grid grid-cols-[1fr_1.4fr_1.4fr] divide-x divide-gray-200 dark:divide-white/[0.06] border-t border-gray-200 dark:border-white/[0.06]">
                    <div className="px-4 py-4"><span className="text-black/70 dark:text-white/60 text-xs font-bold leading-snug">{area}</span></div>
                    <div className="px-4 py-4"><span className="text-black/45 dark:text-white/35 text-xs leading-snug">{generic}</span></div>
                    <div className="px-4 py-4"><span className="text-vare-purple text-xs leading-snug">{vareweb}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── What We Build ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ai-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">What We Build</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              The Complete Stack of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">AI Chatbot Development Services</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              Every Vareweb chatbot engagement covers the full build: intent architecture, model training, frontend integration, backend connectivity, testing, deployment, and post-launch monitoring. Not a platform license with a setup guide attached to it.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {service.features.map((f, i) => (
              <div key={i} className="ai-fade p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
                <div className="w-10 h-10 rounded-xl bg-vare-purple/10 dark:bg-vare-purple/15 border border-vare-purple/20 flex items-center justify-center mb-6">
                  <span className="text-vare-purple text-[9px] font-black">{featureTags[i] ?? f.title.slice(0, 3).toUpperCase()}</span>
                </div>
                <h3 className="text-black dark:text-white font-bold text-base mb-2.5">{f.title}</h3>
                <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.7]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Build Process ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ai-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Our Build Process</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              From Intent Mapping to Live Deployment{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">in Three to Six Weeks</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              We do not open a bot builder until we understand what the bot is supposed to do, who it is supposed to help, and what it needs to know. Every custom AI chatbot development services engagement starts with the knowledge architecture, because a bot trained on the wrong information in the wrong structure produces wrong answers at scale.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {service.process.map((step, i) => (
              <div key={i} className="ai-fade p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.12em] mb-5">
                  {step.num} / {(processTags[i] ?? step.title.split(' ')[0]).toUpperCase()}
                </div>
                <h3 className="text-black dark:text-white font-bold text-base mb-3 leading-snug">{step.title}</h3>
                <p className="text-black/65 dark:text-white/60 text-[13px] leading-[1.7]">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="ai-fade border-t border-gray-200 dark:border-white/[0.06] pt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {buildStats.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">{s.value}</div>
                  <div className="text-black/30 dark:text-white/30 text-[11px] mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Integrations ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mb-14">
            <div className="ai-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Integrations</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15]">
                Your Chatbot Connects to the{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Tools Your Business Already Runs On</span>
              </h2>
            </div>
            <p className="ai-fade text-black/60 dark:text-white/60 text-base leading-relaxed lg:pt-4">
              Our AI chatbot integration services connect the bot to every system that powers your business. Leads captured in a conversation flow directly into your CRM. Support cases sync to your helpdesk with full context attached. Appointments book directly to your calendar. Payments can be processed without leaving the chat. These are not optional add-ons. They are what separate a bot that answers questions from a bot that actually runs part of your business.
            </p>
          </div>
          <div className="space-y-5">
            {integrationGroups.map((group, i) => (
              <div key={i} className="ai-fade flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                <span className="text-black/30 dark:text-white/25 text-[10px] font-black uppercase tracking-widest sm:w-24 flex-shrink-0">{group.label}</span>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((item, j) => (
                    <span key={j} className="px-4 py-2 rounded-lg bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] text-black/70 dark:text-white/60 text-xs font-bold">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ai-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Results In The Wild</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              Custom AI Chatbot Development Services That{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Produced Real Business Outcomes</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base leading-relaxed">
              Not session counts and deflection rates in a dashboard that nobody acts on. Real outcomes: support hours recovered, leads captured, booking rates improved, and revenue attributed to conversations the bot handled alone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {aiCaseStudies.map((cs, i) => (
              <div key={i} className="ai-fade flex flex-col p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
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
                  <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.7] mb-2">&ldquo;{cs.quote}&rdquo;</p>
                  <p className="text-black/55 dark:text-white/50 text-xs">- {cs.author}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="ai-fade text-center">
            <Link href="/portfolio" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
              View All Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Conversational AI Demo (embedded widget + its own blog section) ─── */}
      <ChatDemoWidget service={service} />

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="ai-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Questions and Answers</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-tight mb-4">
                Straight Answers on{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">AI Chatbot Development</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 text-base leading-relaxed">The questions we get asked most before a client decides to work with our AI chatbot development company. Answered with the same specificity we bring to the builds, not the vague placeholder copy most chatbot agency pages give you.</p>
            </div>
            <div className="space-y-3">
              {aiFaqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={i} className="ai-fade rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] overflow-hidden">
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
          <div className="ai-fade rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Start Today</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">
                Your Visitors Have Questions Right Now.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Something on Your Website Should Be Answering Them.</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">
                Get a free chatbot audit and find out exactly what your current site is failing to answer, which visitor questions are costing you conversions, and what a correctly built AI chatbot looks like for your specific business model and customer type.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Chatbot Audit
                </Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                  Talk to Our Team
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-10 text-black/40 dark:text-white/30 text-[13px]">
                {['Free audit and strategy session', 'Trained on your actual business content', 'Full integration with your existing tools', '120+ chatbot systems delivered'].map((item, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> {item}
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
