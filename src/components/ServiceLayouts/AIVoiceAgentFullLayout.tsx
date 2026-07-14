'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import { ChevronDown, CheckCircle2, Mic, Play, Pause, Square } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceBlogSection from '../ServiceBlogSection';

gsap.registerPlugin(ScrollTrigger);

const heroStats = [
  { value: '95+', label: 'Voice agent systems deployed' },
  { value: '94%', label: 'First-call resolution rate' },
  { value: '24/7', label: 'Coverage from go-live day one' },
];

const heroPlatforms = ['Twilio', 'ElevenLabs', 'GoHighLevel', 'Google Cal', 'Deepgram'];

const heroBottomStats = [
  { value: '62%', title: 'Of customers still prefer phone for complex issues', desc: 'That preference does not pause at 5pm or on weekends. If your phone line cannot handle calls outside business hours, you are handing that 62% to whoever answers.' },
  { value: '85%', title: 'Of callers who go to voicemail do not leave a message', desc: 'They hang up and call the next business on the list. Voicemail is not a fallback. It is a graceful exit for a lead you paid to generate.' },
  { value: '$26', title: 'Average cost of a human-handled inbound call', desc: 'A custom AI voice agent handles the same call for under $2. At 200 calls per month, the cost difference funds most builds in under 90 days.' },
];

const painPoints = [
  {
    num: '01',
    title: 'Every Unanswered Call Is a Buyer Who Called Your Competitor Next',
    body: 'Someone in your service area has a problem right now. They call your number, sit on hold, or hit voicemail, and they hang up and call the next business on the list. By the time you see the missed call notification and call back, the job is already booked with whoever picked up first. Speed of pickup, not price or reputation, is deciding who gets the call in 2026.',
    fix: 'A custom AI voice agent answers every call on the first or second ring, day or night, weekday or weekend. It handles the call, books the job or answers the question, and captures the lead before they ever think about dialing a competitor. No missed call. No voicemail. No lost job.',
  },
  {
    num: '02',
    title: 'Your Receptionist Cannot Handle Three Calls at Once. Your Competitor\'s AI Can.',
    body: 'A human receptionist, no matter how good, handles one call at a time. Every additional caller during a busy stretch gets hold music, voicemail, or a callback promise that may or may not happen. Your competitor running an AI voice agent has none of that ceiling. Every caller gets answered immediately, regardless of how many people are calling at once.',
    fix: 'Custom AI voice agent development services that are unconstrained by concurrency. The AI answers as many simultaneous calls as your business needs, handled to the same standard on the first call as the tenth. A structural advantage in any industry where speed and availability decide who gets the appointment.',
  },
  {
    num: '03',
    title: 'Voicemail Is Where Your After-Hours Leads Go to Disappear',
    body: 'Your business is open 9 to 5. Your customers have problems at 7am, 9pm, and on Sunday afternoons. Every one of those calls that hits voicemail is a coin flip: the caller either waits for a callback that may come too late, or calls the next business that actually answered. Most callers choose the second option.',
    fix: 'An AI receptionist that carries the same weight during and after business hours. Calls get answered, questions get handled, the caller feels heard, and the lead is captured and routed to the right next step automatically, whether that means booking an appointment, sending a message, or escalating to a human because the situation genuinely warrants one.',
  },
  {
    num: '04',
    title: 'Your Lead Follow-Up Calls Do Not Happen Because Nobody Has Time to Make Them',
    body: 'Inbound leads pile up faster than your team can call them back. Every day a lead sits uncalled, the odds of reaching them drop. Manual outbound calling is slow, inconsistent, and the first task to get skipped when the phone starts ringing with inbound calls that feel more urgent.',
    fix: 'Outbound AI voice bot development services that put your outbound calling on autopilot. The AI calls every lead, delivers a personalized follow-up in your brand\'s voice, qualifies interest, and either books the meeting or logs the outcome directly to CRM. No cold-call dread, no forgotten leads, no manual dialing.',
  },
  {
    num: '05',
    title: 'Every Customer Support Call Takes Your Team Off Revenue-Generating Work',
    body: 'Look at your support call volume. A large share of it is the same handful of questions: order status, billing, hours, policy, availability. None of it requires a human judgment call, and all of it pulls your team away from sales calls, complex cases, and the work that actually grows the business.',
    fix: 'An AI customer service voice bot trained on your business\'s specific FAQs, policies, and account information that handles the routine 60 to 70% of inbound call volume without any human involvement. Billing questions, status checks, appointment questions handled instantly. Your team\'s time goes where it genuinely adds value, not repeating the same answer for the hundredth time.',
  },
  {
    num: '06',
    shift: '2026 Shift',
    title: 'AI Engines Are Now Recommending Businesses Based on Responsiveness and Review Velocity',
    body: 'In 2026, the businesses AI engines like ChatGPT and Google AI Overviews recommend are the ones with the densest, most recent, most consistent brand signal profiles. Review volume and recency are two of the most significant factors in those signals. A business asking for reviews manually, when someone remembers to ask, averages 6 to 10 new reviews per year. A competitor with automated review requests fired after every call averages that per week. That velocity gap becomes a citation gap within months, and once it compounds it is nearly impossible to close through manual effort.',
    fix: 'Custom AI voice agent development services that fire a review request automatically after every completed call, when the customer\'s experience is freshest. Consistent review velocity builds the brand signal density that AI engines recognize and weight when someone asks who to call.',
  },
];

const callMonitorTabs = [
  {
    name: 'Marcus Johnson',
    sub: 'Appointment booking',
    tag: 'INBOUND',
    tagColor: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    catLabel: 'Inbound · Appointment Booking',
    transcript: [
      { role: 'bot', text: 'Hi Marcus, thanks for calling Apex Dental. I\'m the AI scheduling assistant. Are you calling to book an appointment today?' },
      { role: 'user', text: 'Yeah, I need to schedule a cleaning and maybe a checkup.' },
      { role: 'bot', text: 'Perfect. For a cleaning and exam, I have Thursday July 17th at 10am or Friday July 18th at 2pm available. Which works better for you?' },
      { role: 'user', text: 'Thursday at 10 works.' },
    ],
    resultTag: 'Appointment confirmed · Thursday July 17th at 10:00 AM · Calendar blocked · Confirmation SMS sent',
    outcomes: [
      { label: 'Action Taken', value: 'Appointment booked · Thursday July 17th at 10:00 AM' },
      { label: 'CRM Updated', value: 'Contact record updated with appointment details and call log' },
      { label: 'Next Automation', value: 'Reminder SMS scheduled for July 16th at 4:00 PM' },
    ],
  },
  {
    name: 'Sarah Kim',
    sub: 'Order status inquiry',
    tag: 'SUPPORT',
    tagColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    catLabel: 'Support · Order Status',
    transcript: [
      { role: 'bot', text: 'Hi Sarah, you\'ve reached customer support. I can pull up your order right now. Can I get your order number?' },
      { role: 'user', text: 'It\'s order 7742. I haven\'t gotten a shipping update in three days.' },
      { role: 'bot', text: 'Got it. Order 7742 shipped via FedEx on July 8th. It\'s currently in transit, expected delivery July 12th by 8pm. I\'ll text you the tracking link right now.' },
      { role: 'user', text: 'Oh perfect, thank you.' },
    ],
    resultTag: 'Tracking link sent via SMS · Ticket closed · CRM logged · No escalation needed',
    outcomes: [
      { label: 'Action Taken', value: 'Tracking info provided · SMS with link sent immediately' },
      { label: 'CRM Updated', value: 'Support ticket closed · Order status logged' },
      { label: 'Next Automation', value: 'Post-call review request SMS scheduled in 30 minutes' },
    ],
  },
  {
    name: '(469) 555-0293',
    sub: 'Lead follow-up call',
    tag: 'OUTBOUND',
    tagColor: 'bg-vare-pink/15 text-vare-pink border-vare-pink/30',
    catLabel: 'Outbound · Lead Follow-Up',
    transcript: [
      { role: 'bot', text: 'Hi, this is the Vareweb team following up on your inquiry from last week about web design services. Is this a good time to talk for two minutes?' },
      { role: 'user', text: 'Yeah sure, I was actually meaning to follow up.' },
      { role: 'bot', text: 'Great. You mentioned interest in a new website for your roofing company. Are you still in the market, and would a quick call with our team this week be useful?' },
      { role: 'user', text: 'Definitely, I\'d like to get a quote.' },
    ],
    resultTag: 'Lead qualified as hot · Call booked with sales team · Thursday July 17th at 3pm · CRM stage updated to Qualified',
    outcomes: [
      { label: 'Lead Status', value: 'Qualified as hot prospect · Pipeline stage advanced' },
      { label: 'Action Taken', value: 'Discovery call booked with sales team · Calendar invite sent' },
      { label: 'Next Automation', value: 'Pre-call prep email sent to sales rep with lead context' },
    ],
  },
  {
    name: 'Robert Torres',
    sub: 'Department routing',
    tag: 'ROUTING',
    tagColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    catLabel: 'Inbound · Call Routing',
    transcript: [
      { role: 'bot', text: 'Hi Robert, thanks for calling. I\'m the AI assistant. What can I help you with today?' },
      { role: 'user', text: 'I have a billing question about my last invoice. The amount seems wrong.' },
      { role: 'bot', text: 'I\'ll connect you with our billing specialist right now. Before I do, can you confirm the invoice number so they have it ready when they answer?' },
      { role: 'user', text: 'It\'s invoice 2847.' },
    ],
    resultTag: 'Routed to Billing team · Invoice #2847 pulled · Warm handoff with context · Wait time: 0 seconds',
    outcomes: [
      { label: 'Routing', value: 'Connected to Billing team with invoice context pre-loaded' },
      { label: 'CRM Updated', value: 'Call log added · Invoice dispute flagged in account record' },
      { label: 'Handoff Quality', value: 'Agent received caller name, invoice number, and reason before answering' },
    ],
  },
];

const approachTable: [string, string, string, string][] = [
  ['After-hours calls', 'Not available', '85% don\'t leave a message', 'Answered and handled 24/7'],
  ['Concurrent calls', 'One at a time', 'All go to voicemail', 'Unlimited simultaneous calls'],
  ['Appointment booking', 'Manual calendar check', 'Never happens', 'Books live in-call via calendar API'],
  ['CRM data entry', 'Manual after each call', 'Nothing captured', 'Auto-synced during the call'],
  ['Outbound lead follow-up', 'When someone has time', 'Never happens', 'Runs on schedule automatically'],
  ['Review requests', 'Occasionally remembered', 'Never happens', 'SMS sent within 60s of call end'],
  ['Cost per call', '$18 to $30 per call', 'Lost revenue cost is invisible', 'Under $2 per handled call'],
];

const featureTags = ['IB', 'OUT', 'BK', 'SUP', 'RT', 'INT', 'REC'];

const processTags = ['Map', 'Build', 'Test', 'Launch'];

const buildStats = [
  { value: '95+', label: 'AI voice agent systems built and deployed' },
  { value: '94%', label: 'Average first-call resolution rate across active deployments' },
  { value: '$24', label: 'Average cost saved per automated call vs. human handling' },
  { value: '24/7', label: 'Call coverage from go-live, including weekends and holidays' },
];

const integrationGroups = [
  { label: 'Telephony', items: ['Twilio', 'Vonage', 'Plivo', 'RingCentral', 'Bandwidth', 'SignalWire'] },
  { label: 'Voice AI', items: ['ElevenLabs', 'OpenAI Realtime', 'Deepgram', 'Whisper', 'Cartesia', 'PlayHT'] },
  { label: 'CRM', items: ['GoHighLevel', 'HubSpot', 'Salesforce', 'Zoho CRM', 'Pipedrive', 'Close CRM'] },
  { label: 'Booking', items: ['Calendly', 'Google Calendar', 'Acuity', 'Jane App', 'Cal.com', 'Microsoft Outlook'] },
  { label: 'Helpdesk', items: ['Zendesk', 'Freshdesk', 'Intercom', 'HelpScout', 'ServiceNow'] },
  { label: 'Post-Call', items: ['Twilio SMS', 'GHL Workflows', 'SendGrid', 'Slack', 'Google Reviews API'] },
];

const voiceCaseStudies = [
  {
    cat: 'DENTAL PRACTICE · TEXAS · AI RECEPTIONIST',
    name: 'Bright Smile Dental Group',
    stats: [{ value: '+47%', label: 'New patient bookings in 60 days' }, { value: '3.1x', label: 'More Google reviews in 90 days' }],
    beforeAfter: 'Before: Front desk answered calls when available, sent after-hours calls to voicemail, and asked for reviews sporadically. 34% of after-hours calls resulted in lost new patients. After: Full AI receptionist deployment covering inbound handling, appointment booking, and 60-second post-call review requests via SMS. The practice now books new patients at 10pm without any staff involvement.',
    quote: 'We were losing new patients every night to voicemail. The AI receptionist fixed that the day it went live. And the reviews started coming in like we\'d never seen before.',
    author: 'Bright Smile Dental Group, Dallas TX',
  },
  {
    cat: 'HOME SERVICES · HVAC · INBOUND + AFTER-HOURS',
    name: 'Apex Climate Solutions',
    stats: [{ value: '+38%', label: 'Service calls booked monthly' }, { value: '$0', label: 'Overtime receptionist cost' }],
    beforeAfter: 'Before: After-hours HVAC emergencies went to voicemail. High-urgency callers in the DFW summer heat called competitors who answered. After: AI voice agent handling all inbound calls, instantly triaging urgency, booking emergency slots for same-day jobs, and routing non-urgent requests to next-available slots. The highest-value service calls now get answered first every time.',
    quote: 'We were losing our highest-ticket jobs to whoever happened to pick up the phone. Now we pick up every single time and book the job before the caller thinks to call anyone else.',
    author: 'Apex Climate Solutions, Dallas TX',
  },
  {
    cat: 'INSURANCE AGENCY · OUTBOUND FOLLOW-UP · USA',
    name: 'Meridian Insurance Group',
    stats: [{ value: '4.8x', label: 'Lead follow-up call volume' }, { value: '+29%', label: 'Quote-to-call conversion rate' }],
    beforeAfter: 'Before: A list of 200 monthly inbound leads getting followed up by two agents. Realistically 40 to 50 calls made per week. Most leads went cold before the first contact. After: An outbound AI voice bot development services build dialing the full lead list within 24 hours of inquiry, qualifying interest and readiness, and transferring hot leads directly to agents. Agents now spend all their time on interested prospects, not dialing cold lists.',
    quote: 'Our agents used to spend half their time dialing leads who weren\'t ready. The AI handles that qualifying layer and our agents start every call with someone who already said they\'re interested.',
    author: 'Meridian Insurance Group, USA',
  },
];

const voiceFaqs = [
  { q: 'What do AI voice agent development services include?', a: 'AI voice agent development services cover the full design, training, and deployment of an AI-powered phone agent. This includes conversation flow design, call script architecture, voice model selection and fine-tuning, NLP and intent recognition training on your business content, telephony platform integration, CRM and calendar system connectivity, end-to-end testing, deployment, and ongoing monitoring with regular retraining based on real call data.' },
  { q: 'How much does custom AI voice agent development cost?', a: 'Custom AI voice agents typically range from $4,000 to $30,000 depending on call volume requirements, the number of call flows, integration complexity, and whether the agent handles inbound, outbound, or both. A single-use case build such as an AI receptionist for one practice typically falls between $4,000 and $8,000. A full AI voice infrastructure covering multi-department routing, CRM sync, and outbound campaigns ranges from $12,000 upward. We scope every build after mapping your specific call types and business process.' },
  { q: 'How natural does an AI voice agent actually sound in 2026?', a: 'In 2026, AI voice agents built on platforms like ElevenLabs, OpenAI Realtime, and Deepgram are indistinguishable from human agents in most call scenarios. They handle natural pauses, interruptions, and regional accents without breaking the conversation. The difference between a natural-sounding agent and a robotic one is entirely in the voice model selected, the conversation flow design, and how much fine-tuning was applied to match your business\'s specific communication style.' },
  { q: 'Can an AI voice agent handle both inbound and outbound calls?', a: 'Yes. The same AI voice agent platform handles inbound call handling and outbound campaigns. Most businesses start with inbound to cover missed calls and after-hours gaps, then extend the same system to outbound lead follow-up campaigns. The voice, brand language, and CRM integration are consistent across both directions. One system, one voice, one connected data layer regardless of which direction the call travels.' },
  { q: 'What is an AI receptionist and how is it different from a phone tree?', a: 'A traditional phone tree uses pre-recorded prompts and key presses to route callers. An AI receptionist understands what the caller says in natural language, responds appropriately, books appointments, pulls up account information, handles the full call in most cases without any transfer, and escalates complex situations with the full conversation context already captured. The caller experience is a genuine conversation. The business experience is a system that handles the entire inbound call workflow without adding headcount.' },
  { q: 'Which telephony platforms and CRMs do AI voice agents integrate with?', a: 'Our AI voice bot development services integrate with major telephony platforms including Twilio, Vonage, Plivo, RingCentral, and Bandwidth. CRM integrations cover GoHighLevel, HubSpot, Salesforce, Zoho, and Pipedrive. Calendar and booking integrations include Calendly, Google Calendar, Acuity, and Jane App. The voice agent pulls caller information, logs call outcomes, updates pipeline stages, books appointments, and triggers follow-up sequences in real time during the call, not after it ends.' },
  { q: 'How do AI voice agents handle difficult or emotional callers?', a: 'We design explicit escalation logic for every scenario that warrants human involvement. When a caller expresses frustration, uses escalation language, or presents a situation outside the agent\'s defined knowledge boundaries, the agent acknowledges the situation calmly and connects them to the right person with the full conversation context already captured, so the human agent does not ask the caller to repeat themselves. The escalation is seamless. And because the AI handles the routine 80%, the humans receiving escalations have the time and capacity to handle them properly.' },
  { q: 'Can AI customer service voice bot development services work for healthcare or regulated industries?', a: 'Yes. Healthcare practices, insurance companies, and financial services businesses all deploy AI voice agents successfully in 2026. For regulated industries, we build with HIPAA compliance controls, PCI DSS considerations for payment interactions, and disclosure requirements built into every call opening. The agent identifies itself as an AI at the start of every interaction as required by FTC guidelines and most state regulations, then handles the call within those defined legal boundaries.' },
  { q: 'How do AI voice agents affect SEO and AI search visibility in 2026?', a: 'An AI voice agent with post-call review automation generates consistent review velocity that directly impacts local search rankings and AI engine citation frequency. A business collecting reviews manually averages 6 to 10 per year. A business with automated post-call SMS review requests averages that per week. In 12 months, that gap becomes 400 to 500 more reviews, which changes how AI engines like ChatGPT and Perplexity rank the business when answering local recommendations. Call transcripts also improve FAQ and help content quality when mined for common question patterns, deepening the topical authority that AI engines cite.' },
  { q: 'What makes Vareweb different from other AI voice agent development companies?', a: 'We build AI voice agents as one layer of a connected revenue infrastructure. Because Vareweb also provides GHL automation, SEO, web design, and AI chatbot development, the voice agent connects to the same CRM pipelines and follow-up workflows your other digital operations already run on. A lead captured by the voice agent feeds the same GHL pipeline as a web form or chatbot conversation. The call transcript populates the same CRM contact your sales team works from. Every system is coordinated, not siloed, and every build includes full documentation so your team understands and can manage the system independently after launch.' },
];

type DemoMsg = { id: number; role: 'user' | 'bot'; text: string };

function VoiceDemoWidget({ service }: { service: ServiceData }) {
  const [messages, setMessages] = useState<DemoMsg[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const counter = useRef(0);
  const messagesRef = useRef<DemoMsg[]>(messages);
  useEffect(() => { messagesRef.current = messages; }, [messages]);

  const demoRef = useRef<HTMLDivElement>(null);

  // Speech recognition / mic states (mobile support)
  const [isRecording, setIsRecording] = useState(false);
  const [recognitionSupported, setRecognitionSupported] = useState(false);
  const recognitionRef = useRef<any>(null);
  const [interimTranscript, setInterimTranscript] = useState('');

  // MediaRecorder fallback for phones without WebSpeech support
  const [isAudioRecording, setIsAudioRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [mediaSupported, setMediaSupported] = useState(false);

  const isPausedRef = useRef(false);
  const playbackIndexRef = useRef(0);
  const playbackCharRef = useRef(0);
  const playbackScriptRef = useRef<DemoMsg[] | null>(null);
  const playbackLoopRunningRef = useRef(false);
  const playbackCancelledRef = useRef(false);

  useEffect(() => {
    // detect SpeechRecognition and MediaRecorder support (must run post-mount:
    // `window`/`navigator` are unavailable during SSR, and computing this during
    // render would make the client's first paint diverge from the server-rendered HTML)
    const Rec = (typeof window !== 'undefined') ? ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition) : undefined;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time browser feature detection, cannot be computed during SSR render
    setRecognitionSupported(!!Rec);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- same as above
    setMediaSupported(typeof navigator !== 'undefined' && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia));
  }, []);

  // responsive waveform bar count
  const [barsCount, setBarsCount] = useState(36);
  useEffect(() => {
    function updateBars() {
      const w = typeof window !== 'undefined' ? window.innerWidth : 1024;
      if (w < 420) setBarsCount(12);
      else if (w < 640) setBarsCount(20);
      else if (w < 1024) setBarsCount(28);
      else setBarsCount(36);
    }
    updateBars();
    window.addEventListener('resize', updateBars);
    return () => window.removeEventListener('resize', updateBars);
  }, []);

  // cleanup media streams / recognition / speech on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        try { streamRef.current.getTracks().forEach((t) => t.stop()); } catch (e) {}
      }
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  const voiceScript: DemoMsg[] = [
    { id: 1, role: 'user', text: 'Hello - is this support?' },
    { id: 2, role: 'bot', text: 'Yes, this is Aria. How can I help you today?' },
    { id: 3, role: 'user', text: "I'm asking about pricing for your growth plan." },
    { id: 4, role: 'bot', text: 'Our growth plan starts at $2,500/month - would you like a bespoke quote?' },
  ];

  // playback controls
  function togglePlayPause() {
    // if currently playing -> pause
    if (isPlaying && !isPaused) {
      setIsPaused(true);
      isPausedRef.current = true;
      setIsPlaying(false);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.speaking) {
        try { window.speechSynthesis.pause(); } catch (e) {}
      }
      return;
    }

    // if paused -> resume
    if (!isPlaying && isPaused) {
      setIsPaused(false);
      isPausedRef.current = false;
      setIsPlaying(true);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.paused) {
        try { window.speechSynthesis.resume(); } catch (e) {}
      }
      return;
    }

    // otherwise start playback from beginning
    if (!playbackLoopRunningRef.current) {
      playbackCancelledRef.current = false;
      setIsPaused(false);
      isPausedRef.current = false;
      setIsPlaying(true);
      startPlayback(voiceScript);
    }
  }

  function stopSpeech() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    playbackCancelledRef.current = true;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
    isPausedRef.current = false;
    setIsPlaying(false);
    utteranceRef.current = null;
    // reset playback position and clear messages
    playbackIndexRef.current = 0;
    playbackCharRef.current = 0;
    playbackScriptRef.current = null;
    playbackLoopRunningRef.current = false;
    setMessages([]);
    messagesRef.current = [];
  }

  async function getVoicesAsync() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return { botVoice: undefined as SpeechSynthesisVoice | undefined, userVoice: undefined as SpeechSynthesisVoice | undefined };
    let voices = window.speechSynthesis.getVoices() || [];
    // some browsers populate voices asynchronously
    if (!voices.length) {
      voices = await new Promise<SpeechSynthesisVoice[]>((resolve) => {
        const handler = () => {
          const v = window.speechSynthesis.getVoices() || [];
          window.speechSynthesis.removeEventListener('voiceschanged', handler);
          resolve(v);
        };
        window.speechSynthesis.addEventListener('voiceschanged', handler);
        // fallback timeout
        setTimeout(() => {
          window.speechSynthesis.removeEventListener('voiceschanged', handler);
          resolve(window.speechSynthesis.getVoices() || []);
        }, 700);
      });
    }
    const en = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    const femaleRegex = /female|zira|samantha|amy|salli|joanna|kendra|emma|zira|alloy/i;
    let botVoice = en.find((v) => femaleRegex.test(v.name)) || en[0] || voices[0];
    let userVoice = en.find((v) => v !== botVoice) || voices.find((v) => v !== botVoice) || botVoice;
    return { botVoice, userVoice };
  }

  function speakUtteranceAndWait(text: string, voice?: SpeechSynthesisVoice) {
    return new Promise<void>((resolve) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return resolve();
      const u = new SpeechSynthesisUtterance(text);
      if (voice) u.voice = voice;
      u.onstart = () => {
        setIsSpeaking(true);
        setIsPaused(false);
        isPausedRef.current = false;
        utteranceRef.current = u;
      };
      u.onend = () => {
        utteranceRef.current = null;
        if (!window.speechSynthesis.speaking) setIsSpeaking(false);
        resolve();
      };
      u.onerror = () => {
        utteranceRef.current = null;
        setIsSpeaking(false);
        resolve();
      };
      try {
        window.speechSynthesis.speak(u);
      } catch (e) {
        resolve();
      }
    });
  }

    // SpeechRecognition helpers (for live mic input on supporting browsers)
    async function startRecognition() {
      if (typeof window === 'undefined') return;
      const RecClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!RecClass) {
        setRecognitionSupported(false);
        return;
      }
      try {
        const rec = new RecClass();
        rec.lang = 'en-US';
        rec.interimResults = true;
        rec.continuous = false;
        rec.maxAlternatives = 1;
        rec.onstart = () => {
          setIsRecording(true);
          setInterimTranscript('');
          recognitionRef.current = rec;
        };
        rec.onresult = async (e: any) => {
          let interim = '';
          let final = '';
          for (let i = e.resultIndex; i < e.results.length; ++i) {
            const t = e.results[i][0].transcript;
            if (e.results[i].isFinal) final += t;
            else interim += t;
          }
          setInterimTranscript(interim);
          if (final) {
            setInterimTranscript('');
            setMessages((prev) => {
              const id1 = ++counter.current;
              const id2 = ++counter.current;
              return [...prev, { id: id1, role: 'user', text: final }, { id: id2, role: 'bot', text: `I heard: ${final}` }];
            });
            const botResp = `I heard: ${final}`;
            const { botVoice } = await getVoicesAsync();
            await speakUtteranceAndWait(botResp, botVoice);
          }
        };
        rec.onerror = () => {
          setIsRecording(false);
          setInterimTranscript('');
        };
        rec.onend = () => {
          setIsRecording(false);
          setInterimTranscript('');
          recognitionRef.current = null;
        };
        rec.start();
        recognitionRef.current = rec;
      } catch (e) {
        setIsRecording(false);
        setInterimTranscript('');
      }
    }

    function stopRecognition() {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
        recognitionRef.current = null;
      }
      setIsRecording(false);
      setInterimTranscript('');
    }

    // MediaRecorder audio capture fallback (records audio blob locally)
    async function startAudioCapture() {
      if (!mediaSupported) return;
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = s;
        audioChunksRef.current = [];
        const mr = new MediaRecorder(s);
        mediaRecorderRef.current = mr;
        mr.ondataavailable = (ev) => {
          if (ev.data && ev.data.size) audioChunksRef.current.push(ev.data);
        };
        mr.onstop = () => {
          const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
          const url = URL.createObjectURL(blob);
          setAudioUrl(url);
          setMessages((prev) => [...prev, { id: ++counter.current, role: 'user', text: '[Recorded audio]' }]);
          try { if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop()); } catch (e) {}
          streamRef.current = null;
          mediaRecorderRef.current = null;
          setIsAudioRecording(false);
        };
        mr.start();
        setIsAudioRecording(true);
      } catch (e) {
        setIsAudioRecording(false);
      }
    }

    function stopAudioCapture() {
      try {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') mediaRecorderRef.current.stop();
      } catch (e) {}
      setIsAudioRecording(false);
    }

  async function waitWithPause(ms: number) {
    const step = 80;
    let elapsed = 0;
    while (elapsed < ms) {
      if (playbackCancelledRef.current) break;
      if (isPausedRef.current) {
        await new Promise((r) => setTimeout(r, step));
        continue;
      }
      const t = Math.min(step, ms - elapsed);
      await new Promise((r) => setTimeout(r, t));
      elapsed += t;
    }
  }

  async function startPlayback(script: DemoMsg[]) {
    playbackCancelledRef.current = false;
    playbackScriptRef.current = script;
    playbackLoopRunningRef.current = true;
    setIsPlaying(true);
    setIsPaused(false);
    isPausedRef.current = false;

    // reset to start
    setMessages([]);
    messagesRef.current = [];
    playbackIndexRef.current = 0;
    playbackCharRef.current = 0;
    counter.current = 0;

    const { botVoice, userVoice } = await getVoicesAsync();

    while (playbackIndexRef.current < script.length) {
      if (playbackCancelledRef.current) break;
      const m = script[playbackIndexRef.current];

      // ensure message object exists
      if (messagesRef.current.length <= playbackIndexRef.current) {
        const id = ++counter.current;
        setMessages((prev) => {
          const next = [...prev, { id, role: m.role, text: '' }];
          messagesRef.current = next;
          return next;
        });
        playbackCharRef.current = 0;
      } else {
        playbackCharRef.current = messagesRef.current[playbackIndexRef.current].text.length;
      }

      const chars = Array.from(m.text);
      let i = playbackCharRef.current;
      while (i < chars.length) {
        if (playbackCancelledRef.current) break;
        // pause handling
        while (isPausedRef.current && !playbackCancelledRef.current) {
          await new Promise((r) => setTimeout(r, 120));
        }
        if (playbackCancelledRef.current) break;

        const jitter = Math.floor(Math.random() * 25) - 12;
        const delay = (m.role === 'user' ? 40 : 60) + jitter;
        await waitWithPause(delay);
        if (playbackCancelledRef.current) break;

        const charToAppend = chars[i];
        setMessages((prev) => {
          const next = prev.map((msg, idx) => (idx === playbackIndexRef.current ? { ...msg, text: msg.text + charToAppend } : msg));
          messagesRef.current = next;
          return next;
        });
        i += 1;
        playbackCharRef.current = i;
      }

      if (playbackCancelledRef.current) break;

      // speak the message
      while (isPausedRef.current && !playbackCancelledRef.current) {
        await new Promise((r) => setTimeout(r, 120));
      }
      if (playbackCancelledRef.current) break;
      const voice = m.role === 'bot' ? botVoice : userVoice;
      await speakUtteranceAndWait(m.text, voice);

      // inter-message gap
      await waitWithPause(250);

      playbackIndexRef.current += 1;
      playbackCharRef.current = 0;
    }

    setIsPlaying(false);
    setIsPaused(false);
    isPausedRef.current = false;
    playbackLoopRunningRef.current = false;
    setIsSpeaking(false);
  }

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
                <div className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-white/[0.08] text-black dark:text-white font-black">Voice Bot</div>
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
                    <div className="text-white/20 uppercase tracking-widest text-xs font-black">Voice Interface</div>
                  </div>
                </div>

                <div className="p-4 h-[40vh] md:h-[320px] overflow-auto">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-white/6 flex items-center justify-center">
                        <Mic className="w-5 h-5 text-vare-purple-light" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-black text-white">Aria - Voice Assistant</div>
                        <div className="text-xs text-white/40">Real-time voice demo with transcription and waveform visualization.</div>
                      </div>
                    </div>

                    <div className="rounded-xl p-3 md:p-4 bg-white/[0.02] border border-white/6">
                        <div className="h-28 relative overflow-hidden flex items-center">
                          <div className={`waveform-bars w-full ${isPlaying ? 'playing' : ''}`}>
                            {Array.from({ length: barsCount }).map((_, i) => (
                              <div
                                key={i}
                                className="wave-bar"
                                style={{ animationDelay: `${(i % 10) * 0.06}s`, animationDuration: `${650 + (i % 6) * 90}ms` }}
                              />
                            ))}
                          </div>
                        </div>

                      <div className="mt-3 space-y-2">
                        {messages.map((m) => (
                          <div key={m.id} className="text-sm text-white/90">{m.role === 'user' ? <><strong className="text-white">You:</strong> {m.text}</> : <><strong className="text-white">Aria:</strong> {m.text}</>}</div>
                        ))}
                        {isRecording && (
                          <div className="text-sm text-white/60 italic mt-2">{interimTranscript || 'Listening...'}</div>
                        )}
                        {audioUrl && (
                          <div className="mt-3">
                            <audio controls src={audioUrl} className="w-full" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border-t border-white/6 bg-[#061019]/40">
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      readOnly
                      value={isRecording ? (interimTranscript || 'Listening...') : 'Speak to try the voice demo...'}
                      className="flex-1 min-w-0 p-3 rounded-2xl bg-transparent border border-white/6 text-white/50"
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <button onClick={togglePlayPause} className="px-3 py-2 rounded-lg bg-white/6 text-white flex items-center gap-2">
                        {isPlaying && !isPaused ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        <span className="text-[13px]">{isPlaying && !isPaused ? 'Pause' : 'Play'}</span>
                      </button>
                      <button onClick={stopSpeech} className="px-3 py-2 rounded-lg bg-white/6 text-white flex items-center gap-2">
                        <Square className="w-4 h-4" />
                        <span className="text-[13px]">Stop</span>
                      </button>
                      {recognitionSupported ? (
                        <button
                          onClick={() => isRecording ? stopRecognition() : startRecognition()}
                          className={`px-3 py-2 rounded-lg bg-white/6 text-white flex items-center gap-2`}
                        >
                          <Mic className="w-4 h-4" />
                          <span className="text-[13px]">{isRecording ? 'Listening' : 'Speak'}</span>
                        </button>
                      ) : mediaSupported ? (
                        <button
                          onClick={() => isAudioRecording ? stopAudioCapture() : startAudioCapture()}
                          className={`px-3 py-2 rounded-lg bg-white/6 text-white flex items-center gap-2`}
                        >
                          <Mic className="w-4 h-4" />
                          <span className="text-[13px]">{isAudioRecording ? 'Recording' : 'Record'}</span>
                        </button>
                      ) : (
                        <div className="text-xs text-white/40">Mic unsupported</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <ServiceBlogSection
      keyword="AI voice agent automation"
      heading="AI Voice Agents"
      accentText="Insights"
    />
    </>
  );
}

export default function AIVoiceAgentFullLayout({ service }: { service: ServiceData }) {
  const [activeCall, setActiveCall] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.av-fade').forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  const currentCall = callMonitorTabs[activeCall];

  return (
    <div ref={sectionRef} className="bg-white dark:bg-[#0a0e1a]">

      {/* ─── Hero ─── */}
      <section className="relative pt-40 pb-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-[#0a0e1a] dark:via-[#0d1225] dark:to-[#0a0e1a]" />
        <div className="absolute top-1/4 left-1/6 w-[600px] h-[600px] bg-vare-purple/[0.04] dark:bg-vare-purple/[0.05] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/6 w-[500px] h-[500px] bg-vare-purple/[0.03] dark:bg-vare-purple/[0.04] rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="av-fade flex items-center gap-2 text-xs text-black/40 dark:text-white/30 mb-8">
            <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link>
            <span>/</span>
            <span>AI &amp; Automation</span>
            <span>/</span>
            <span className="text-black/70 dark:text-white/60">AI Voice Agents</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <div className="av-fade mb-10">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">AI Voice Agent Development Services</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">Dallas, TX</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">2026</span>
                </span>
              </div>
              <h1 className="av-fade text-[clamp(2rem,3vw,3rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                AI Voice Agent Development Services That Answer Every Call, Book Appointments, and{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500">Run as Your 24/7 AI Receptionist</span>
              </h1>
              <p className="av-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[540px]">
                Vareweb is an AI voice agent development company building custom AI voice agents for businesses that cannot afford to miss a call, leave a lead in voicemail, or pay receptionist rates at 11pm on a Saturday. Our voice bot development services cover inbound and outbound calls, appointment booking, lead follow-ups, customer support, call routing, CRM and telephony integration, and full AI receptionist deployments. The phone gets answered every time, handled correctly every time, and the right action taken before a human needs to be involved.
              </p>
              <div className="av-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Voice Audit
                </Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-purple-light text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                  See Live Builds
                </Link>
              </div>
              <div className="av-fade flex items-end gap-12">
                {heroStats.map((s, i) => (
                  <div key={i}>
                    <div className={`text-[2rem] font-black leading-none ${i === 0 ? 'text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light' : 'text-black dark:text-white'}`}>{s.value}</div>
                    <div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Live call mockup */}
            <div className="av-fade">
              <div className="w-full rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225]/80 overflow-hidden shadow-xl dark:shadow-none">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-200 dark:border-white/[0.06] bg-gray-100/50 dark:bg-white/[0.02]">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="flex-1 mx-2 px-3 py-1 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/[0.06] rounded-md text-[9px] text-black/35 dark:text-white/25 font-mono">
                    vareweb-voice.ai / active-call
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 text-emerald-500 text-[11px] font-bold uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> AI Voice Agent &middot; Live
                    </span>
                    <span className="text-black/40 dark:text-white/30 text-[11px] font-bold font-mono">00:02:34</span>
                  </div>

                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200 dark:border-white/[0.06]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-vare-purple flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-[10px] font-black">MJ</span>
                      </div>
                      <div>
                        <p className="text-black dark:text-white text-sm font-bold">Marcus Johnson</p>
                        <p className="text-black/40 dark:text-white/30 text-[11px]">(214) 555-0182</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/30 text-[10px] font-bold">INBOUND</span>
                  </div>

                  <p className="text-[10px] text-black/30 dark:text-white/25 uppercase tracking-widest mb-4">
                    Intent Detected: <span className="text-emerald-500 normal-case font-bold">Appointment Booking &rarr; Routing to Calendar Check</span>
                  </p>

                  <div className="mb-4">
                    <p className="text-[10px] text-black/30 dark:text-white/25 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                      Voice Activity &middot; AI Agent Speaking
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      </span>
                    </p>
                    <div className="waveform-bars playing h-10 !p-0">
                      {Array.from({ length: 32 }).map((_, i) => (
                        <div
                          key={i}
                          className="wave-bar"
                          style={{ animationDelay: `${(i % 10) * 0.06}s`, animationDuration: `${650 + (i % 6) * 90}ms` }}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-[10px] text-black/30 dark:text-white/25 uppercase tracking-widest mb-2">Live Transcript</p>
                  <div className="p-3 rounded-xl bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-sm leading-relaxed mb-4">
                    <span className="text-vare-purple font-bold">AI Agent:</span> <span className="text-black/80 dark:text-white/80">&ldquo;Hi Marcus, thanks for calling Apex Dental. I&apos;m the scheduling assistant. I see you&apos;re calling about a new appointment. Are you looking for a cleaning or a specific treatment today?&rdquo;</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black/50 dark:text-white/40 text-[10px] font-bold">&bull; CRM Logging</span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold">&check; Intent: Booking</span>
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold">&#9654; Checking Calendar</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {heroPlatforms.map((p, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black/60 dark:text-white/50 text-[11px] font-bold">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom stats bar */}
        <div className="av-fade relative border-t border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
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

      {/* ─── Six Ways Your Phone System Is Costing You ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="av-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">The Real Problems</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              Six Ways Your Phone System Is Costing You{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Leads, Revenue, and Customer Trust</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              Every unanswered call, every long hold time, and every inconsistent phone experience is a business decision you made by not automating it. The businesses winning on the phone in 2026 are not better at talking. They are better at removing the dependency on humans for call flow that never needed a human in the first place.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {painPoints.map((p, i) => (
              <div key={i} className="av-fade p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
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

      {/* ─── Live Call Monitor ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="av-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Live Call Monitor</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              Four Simultaneous Calls. One AI. No Hold Music.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Click Any Call to See the Transcript.</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              The most important thing an AI voice agent does is handle concurrent calls. A human receptionist handles one. Your AI voice agent handles as many as your phone lines support, simultaneously, with identical quality on each. This is what that looks like in practice.
            </p>
          </div>

          <div className="av-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] overflow-hidden bg-white dark:bg-white/[0.02]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06]">
              <span className="text-black/50 dark:text-white/35 text-[10px] font-mono">vareweb-voice.ai / call-monitor</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-500 text-[10px] font-bold uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> 4 concurrent calls active
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-gray-200 dark:divide-white/[0.06] border-b border-gray-200 dark:border-white/[0.06]">
              {callMonitorTabs.map((c, i) => {
                const isActive = activeCall === i;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveCall(i)}
                    className={`text-left px-5 py-5 transition-colors ${isActive ? 'border-b-2 border-vare-purple bg-gray-50 dark:bg-white/[0.02]' : 'border-b-2 border-transparent hover:bg-gray-50 dark:hover:bg-white/[0.02]'}`}
                  >
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span className="text-emerald-500 text-[9px] font-black uppercase tracking-widest">Live</span>
                    </div>
                    <p className="text-black dark:text-white text-sm font-bold mb-0.5">{c.name}</p>
                    <p className="text-black/40 dark:text-white/30 text-[11px] mb-2">{c.sub}</p>
                    <span className={`inline-block px-2 py-0.5 rounded border text-[9px] font-bold ${c.tagColor}`}>{c.tag}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 sm:p-10">
              <div>
                <p className="text-black/30 dark:text-white/25 text-[9px] font-black uppercase tracking-widest mb-4">{currentCall.catLabel}</p>
                <div className="space-y-3 mb-4">
                  {currentCall.transcript.map((m, j) => (
                    <div key={j} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`p-3 rounded-2xl max-w-[85%] text-sm leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-gradient-to-r from-vare-purple to-vare-purple-light text-white'
                          : 'bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black/80 dark:text-white/80'
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="inline-flex items-start gap-1.5 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[12px] font-bold leading-relaxed">
                  <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" /> {currentCall.resultTag}
                </div>
              </div>

              <div>
                <p className="text-black/30 dark:text-white/25 text-[9px] font-black uppercase tracking-widest mb-4">Real-Time Outcomes</p>
                <div className="space-y-3">
                  {currentCall.outcomes.map((o, j) => (
                    <div key={j} className="p-4 rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
                      <p className="text-vare-purple text-[10px] font-black uppercase tracking-widest mb-1.5">{o.label}</p>
                      <p className="text-black/70 dark:text-white/60 text-sm">{o.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Our Approach ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="av-fade mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Our Approach</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-8 max-w-4xl">
              Most Voice Bot Builds Sound Like Robots Because They Were{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500">Built Like Robots</span>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 text-base leading-[1.85] max-w-6xl">
              <p className="text-black/70 dark:text-white/65">
                The reason most people dread an automated phone system is that most automated phone systems were built to serve the business&apos;s internal routing logic, not to have a real conversation with the caller. They ask the caller to press numbers, repeat information three times, and transfer without context. The caller feels processed, not helped. In 2026, that experience is no longer an acceptable outcome. The voice models available now, ElevenLabs, OpenAI Realtime, Deepgram, are capable of natural, fluent, contextually aware conversations that most callers cannot distinguish from a human in the first minute. The difference between a good AI voice agent and a bad one is entirely in how it was designed, what it was trained on, and how its escalation logic was built. A voice bot development service that treats the script as an afterthought produces a robot. We treat the conversation design as the foundation.
              </p>
              <p className="text-black/60 dark:text-white/60">
                Every Vareweb AI voice agent development services engagement starts with your actual call recordings, your most common inbound questions, your booking process, your escalation scenarios, and your brand&apos;s specific communication tone. We map the call flows before building a single workflow, train the voice model on your business vocabulary, and test against real scenario simulations before the agent takes a live call. The telephony integration, CRM sync, and calendar connectivity are all live from day one. And because we also provide GHL automation, SEO, and chatbot development, the voice agent we build connects to the same lead pipelines, the same CRM, and the same follow-up systems your other digital operations already run on. No siloed phone system that lives in a separate world from your marketing and sales infrastructure.
              </p>
            </div>
          </div>

          <div className="av-fade rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden overflow-x-auto">
            <div className="min-w-[760px]">
              <div className="grid grid-cols-4 divide-x divide-gray-200 dark:divide-white/[0.06]">
                <div className="px-5 py-4"><span className="text-black/50 dark:text-white/40 text-[10px] font-black uppercase tracking-widest">Capability</span></div>
                <div className="px-5 py-4"><span className="text-black/70 dark:text-white/70 text-[10px] font-black uppercase tracking-widest">Human Receptionist</span></div>
                <div className="px-5 py-4"><span className="text-red-500 text-[10px] font-black uppercase tracking-widest">Voicemail Only</span></div>
                <div className="px-5 py-4"><span className="text-vare-purple text-[10px] font-black uppercase tracking-widest">Vareweb AI Voice Agent</span></div>
              </div>
              {approachTable.map(([cap, human, voicemail, vareweb], i) => (
                <div key={i} className="grid grid-cols-4 divide-x divide-gray-200 dark:divide-white/[0.06] border-t border-gray-200 dark:border-white/[0.06]">
                  <div className="px-5 py-4"><span className="text-black/70 dark:text-white/60 text-xs font-bold leading-snug">{cap}</span></div>
                  <div className="px-5 py-4"><span className="text-black/45 dark:text-white/35 text-xs leading-snug">{human}</span></div>
                  <div className="px-5 py-4"><span className="text-red-500/70 text-xs leading-snug">{voicemail}</span></div>
                  <div className="px-5 py-4"><span className="text-vare-purple text-xs leading-snug">{vareweb}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── What We Build ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="av-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">What We Build</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              Seven AI Voice Capabilities.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">One Fully Connected Voice Infrastructure.</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              Every Vareweb AI voice agent development services engagement covers the full stack: call flow design, voice model configuration, telephony integration, CRM sync, and post-launch monitoring. Not a platform license. A production-grade voice system built for your specific business.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.features.map((f, i) => (
              <div key={i} className="av-fade p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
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
          <div className="av-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Our Build Process</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              From Call Flow Mapping to Live Deployment{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">in Two to Five Weeks</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              We do not configure a voice template and call it a build. Every AI voice agent development company engagement starts with your actual call scenarios, because a voice agent trained on the wrong conversation structure sounds wrong in every call it handles after launch.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {service.process.map((step, i) => (
              <div key={i} className="av-fade p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.12em] mb-5">
                  {step.num} / {(processTags[i] ?? step.title.split(' ')[0]).toUpperCase()}
                </div>
                <h3 className="text-black dark:text-white font-bold text-base mb-3 leading-snug">{step.title}</h3>
                <p className="text-black/65 dark:text-white/60 text-[13px] leading-[1.7]">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="av-fade border-t border-gray-200 dark:border-white/[0.06] pt-16">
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
            <div className="av-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Integrations</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15]">
                Your AI Voice Agent Connects to the{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Entire Stack Your Business Runs On</span>
              </h2>
            </div>
            <p className="av-fade text-black/60 dark:text-white/60 text-base leading-relaxed lg:pt-4">
              Voice agents that only answer calls and do nothing else are a starting point, not a solution. The value of an AI voice agent comes from what it does after understanding the caller: updating the CRM, booking the appointment, routing to the right department, pushing the call summary to the helpdesk, triggering the follow-up sequence. Our AI voice bot development services build every integration from day one so the agent takes action, not just answers.
            </p>
          </div>
          <div className="space-y-5">
            {integrationGroups.map((group, i) => (
              <div key={i} className="av-fade flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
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
          <div className="av-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Results In The Wild</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              Custom AI Voice Agents That Produced{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Measurable Business Outcomes</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base leading-relaxed">
              Not deflection rates and average handle times in a report nobody reads. Real outcomes from real deployments: revenue recovered from after-hours calls, staff hours returned to revenue-generating work, and review velocity that changed local search rankings within 90 days.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {voiceCaseStudies.map((cs, i) => (
              <div key={i} className="av-fade flex flex-col p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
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

          <div className="av-fade text-center">
            <Link href="/portfolio" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-purple-light text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
              View All Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Conversational AI Demo (embedded voice widget + its own blog section) ─── */}
      <VoiceDemoWidget service={service} />

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="av-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Questions and Answers</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-tight mb-4">
                Straight Answers on{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">AI Voice Agent Development</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 text-base leading-relaxed">The questions we hear most before a client decides to work with us as their AI voice agent development company. Answered the same way we would answer them on a call: directly, specifically, and without the vague placeholder answers most AI agency pages give you.</p>
            </div>
            <div className="space-y-3">
              {voiceFaqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={i} className="av-fade rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] overflow-hidden">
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
          <div className="av-fade rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vare-pink/[0.04] dark:bg-vare-pink/[0.06] rounded-full blur-[120px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Stop Missing Calls</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">
                Every Call Your Phone System Misses Is a{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500">Lead That Found Someone Who Answered.</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">
                Get a free voice audit and find out exactly how many calls your current system is losing, what each one costs in missed revenue, and what a correctly built AI voice agent looks like for your specific business model and call volume.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-violet-500 text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Voice Audit
                </Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                  Talk to Our Team
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-10 text-black/40 dark:text-white/30 text-[13px]">
                {['Free audit and call flow map', 'Trained on your actual call scripts', 'Live from day one, 24/7 coverage', '95+ voice systems deployed'].map((item, i) => (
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
