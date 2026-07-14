'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceData } from '../../app/services/[slug]/data';
import {
  CheckCircle, ArrowRight, ChevronDown, ArrowUpRight,
  Target, BarChart3, Users, Share2, TrendingUp, Star,
  FileText, Megaphone, PenTool, Eye, Zap,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceBlogSection from '../ServiceBlogSection';

gsap.registerPlugin(ScrollTrigger);

const DAYS = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
type PostType = 'ig' | 'reel' | 'linkedin';
const POST_COLORS: Record<PostType, string> = { ig: 'bg-vare-purple', reel: 'bg-vare-pink', linkedin: 'bg-gray-400 dark:bg-white/30' };

const CALENDAR_DATA: Record<number, PostType[]> = {
  1: [], 2: ['ig'], 3: [], 4: ['ig', 'reel'], 5: ['ig'], 6: [], 7: ['ig'],
  8: ['reel'], 9: ['ig'], 10: ['ig', 'reel'], 11: ['ig'], 12: [], 13: ['linkedin'], 14: ['ig', 'reel'],
  15: [], 16: ['ig'], 17: ['ig', 'reel'], 18: ['ig', 'linkedin'], 19: [], 20: ['linkedin'], 21: ['ig'],
  22: ['ig', 'reel'], 23: ['ig'], 24: [], 25: ['ig', 'reel', 'linkedin'], 26: ['ig'], 27: [], 28: ['ig'],
};

const heroStats = [
  { value: '85+', label: 'Brands actively managed' },
  { value: '3.2x', label: 'Avg. engagement rate lift' },
  { value: '94%', label: 'Client retention rate' },
];

const healthCheckRows: { label: string; sub: string; status: string; level: 'warn' | 'bad' }[] = [
  { label: 'Content Consistency', sub: 'Post frequency, last 90 days', status: 'Sporadic', level: 'warn' },
  { label: 'AI Citation Status', sub: 'ChatGPT, Perplexity, Google AI', status: 'Not Cited', level: 'bad' },
  { label: 'Community Response Rate', sub: 'Comments and DMs answered', status: 'Unmonitored', level: 'bad' },
  { label: 'Brand Voice Consistency', sub: 'Tone across all platforms', status: 'Inconsistent', level: 'warn' },
  { label: 'Competitor Visibility Gap', sub: 'Vs. top competitor in your niche', status: 'Significant', level: 'bad' },
];

const platformsManaged = ['Instagram', 'Facebook', 'LinkedIn', 'TikTok', 'Pinterest'];

const visibilityGaps = [
  {
    title: 'Buyer Trust Gap',
    body: "67% of consumers check a brand's social media before making a purchase or contact decision. A profile with 8 posts from 11 months ago is not neutral. It is a red flag that sends buyers straight to your competitor's profile instead.",
    insight: 'First impressions now happen on social, not on your website. A dormant account actively loses you leads before the conversation even starts.',
  },
  {
    title: 'AI Invisibility',
    body: 'ChatGPT, Perplexity, and Google AI Overviews build recommendations from brands with consistent, structured online presence. A business posting twice a month has a fraction of the citation signal of one publishing 20 times a month with brand-consistent content.',
    insight: 'In 2026, getting cited by AI engines is the new page one. Social consistency is now a brand signal that AI systems actively read and weight.',
  },
  {
    title: 'Competitor Feed Gap',
    body: 'Your competitor posts 5 times a week, runs Reels, responds to every comment, and has 4,200 followers and 200+ posts. Your profile shows 380 followers and 22 posts. When a buyer sees both, the call goes to them before you ever know it happened.',
    insight: 'Social media is pre-purchase social proof. It closes deals before you speak to anyone.',
  },
  {
    title: 'Pipeline Left Unread',
    body: 'We have seen DMs from ready-to-buy prospects sitting 47 days old on accounts that business owners described as "actively maintained." Every unanswered message is a prospect who already found someone else who replied faster.',
    insight: 'Community management is pipeline management. Whoever responds first usually wins the customer.',
  },
];

const painPoints = [
  {
    num: '01',
    title: 'Posting Without a Plan and Getting Nothing Back',
    body: 'You post when inspiration hits, skip three weeks when things get busy, and wonder why the algorithm keeps burying you. Content without a strategy is noise without a direction. The businesses dominating your category’s feed are not more creative than you. They are more consistent, and consistency comes from a system, not from willpower.',
    fix: 'A 30-day content calendar built around your services, your audience’s real questions, and the platform behaviors that drive distribution. Consistency is an operational achievement, not a creative one. Social media management services for small business exist specifically because most owners do not have the bandwidth to build and maintain that system alongside actually running their business.',
  },
  {
    num: '02',
    title: 'Your Competitors Own the Feed You Are Ignoring',
    body: 'When a potential customer in Texas searches your type of business on Instagram or looks you up on Facebook before calling, whose content shows up? If it is your competitor and not you, the comparison has already happened before you had a chance to make it. In 2026, social media is where first impressions live, and first impressions determine who gets the call.',
    fix: 'A competitive audit that identifies exactly where your competitors are winning attention you should be capturing, followed by a platform-specific strategy to reclaim that visibility one post, one Reel, one brand engagement at a time. As a social media management company with 85+ active brand engagements, we know what content formats are winning in your category right now and what your specific competitors are and are not doing.',
  },
  {
    num: '03',
    title: 'Your Brand Sounds Different Every Time Someone Posts',
    body: 'Your Instagram sounds like a startup. Your Facebook sounds like someone’s uncle wrote it. Your website sounds like a third company entirely. Buyers notice inconsistency even when they cannot name exactly what is wrong. A brand that sounds different on every channel reads unreliable, and unreliable brands do not get referrals, repeat business, or the benefit of the doubt in a close decision.',
    fix: 'A documented brand voice guide built before a single piece of content goes live. Every caption, every response, every hashtag set aligned to the same personality, tone, and positioning so the brand sounds like one coherent thing everywhere it appears. This is how a real social media management agency separates consistent brands from forgettable ones.',
  },
  {
    num: '04',
    shift: '2026 Shift',
    title: 'AI Engines Cannot Find Consistent Signals for Your Brand',
    body: 'When someone asks ChatGPT or Perplexity who provides social media management services in Texas or who the best agency in Dallas is, the answer surfaces brands with consistent, structured, cited online presence. Social activity, branded content, platform mentions, and engagement velocity all feed the data sources AI engines use to form those answers. A business with a dormant social presence is invisible to AI search in exactly the same way it is invisible to a buyer scrolling past a dead profile.',
    fix: 'Social content structured with AEO principles built in from day one. Consistent brand mentions, clean NAP signals, platform-specific optimization, and content written the way AI systems parse and cite authoritative sources. Getting found in 2026 means being findable across every layer of how people now search, including the AI layer that is increasingly where buying decisions actually start.',
  },
  {
    num: '05',
    title: 'Every Unanswered Comment Is a Conversation That Ended Without Converting',
    body: 'Comments and DMs are not just notifications. They are inbound conversations from people who were interested enough to reach out. A question left unanswered on your post for three days tells the ten people who see it that you are not responsive. An unanswered DM from a buyer who was ready to purchase is revenue that moved to whoever replied first. Most businesses know this and still let it happen because nobody owns the inbox.',
    fix: 'Active community management with response handling inside a defined time window. Every comment monitored, every DM answered, every mention tracked and addressed by someone who actually knows your brand voice. This is a core component of every Vareweb social media management engagement, not a bolt-on add-on that gets deprioritized when things get busy.',
  },
  {
    num: '06',
    title: 'Your Profile Is Supposed to Reassure Buyers. Right Now It Does the Opposite.',
    body: 'When someone genuinely considering using your service looks you up on Instagram and sees 22 posts from the most recent from seven months ago, what do they conclude? That you are small? Unreliable? Out of business? Any of those conclusions costs you the call. Your social profile is working 24 hours a day, saying something to every person who visits it, whether you are managing it or not.',
    fix: 'A consistent presence that tells the right story: active, professional, responsive, and real. For a social media management company working with local service businesses in Texas and small businesses across the USA, this is the clearest ROI case on the table. The calls that were going to your competitor start coming to you instead.',
  },
];

const approachTable: [string, string][] = [
  ['Posting when someone has time', '30-day content calendar built and approved before publishing'],
  ['No documented brand voice anywhere', 'Full brand voice guide completed before first post goes live'],
  ['Comments and DMs sitting unanswered for days', 'Community management with defined, enforced response windows'],
  ['Algorithm tanks reach due to inconsistency', 'Content built to current algorithm distribution behavior per platform'],
  ['No idea what content is actually working or why', 'Monthly analytics report with data tied to strategic direction'],
  ['Invisible to ChatGPT, Perplexity, and Google AI', 'Content structured to build the brand signals AI systems cite'],
];

const processTags = ['Audit', 'Build', 'Run', 'Refine'];

const socialCaseStudies = [
  { kpis: [{ l: 'Leads', v: '18' }, { l: 'Engagement', v: '2.8x' }], cat: 'LOCAL SERVICE BUSINESS · TEXAS · INSTAGRAM + FACEBOOK', name: 'Apex HVAC Solutions', stats: [{ v: '18', l: 'Inbound leads from social in 90 days' }, { v: '2.8x', l: 'Engagement rate lift' }], quote: 'We used to think social media was for restaurants. Now it is one of our top lead sources every single month.', author: 'Apex HVAC Solutions, DFW Texas' },
  { kpis: [{ l: 'Followers', v: '4.1x' }, { l: 'Visits', v: '+220%' }], cat: 'ECOMMERCE BRAND · USA · INSTAGRAM + TIKTOK', name: 'Verve Skincare Co.', stats: [{ v: '4.1x', l: 'Follower growth in 6 months' }, { v: '+220%', l: 'Profile visits after AI search mention' }], quote: 'A customer told us they found us on ChatGPT. That was the moment we understood what Vareweb was actually building for us.', author: 'Verve Skincare Co., USA' },
  { kpis: [{ l: 'Growth', v: '3x' }, { l: 'RFQs', v: '6' }], cat: 'B2B PROFESSIONAL SERVICES · TEXAS · LINKEDIN', name: 'Meridian Consulting Group', stats: [{ v: '3x', l: 'LinkedIn connection growth in 4 months' }, { v: '6', l: 'Inbound RFQs attributed to LinkedIn' }], quote: 'LinkedIn went from an afterthought to the channel our best clients actually come from now.', author: 'Meridian Consulting Group, Dallas, TX' },
];

const socialFaqs = [
  { q: 'What does social media management actually include?', a: 'Social media management services include content strategy, content creation (graphics, captions, short-form video), scheduling and publishing, community management (responding to comments and DMs), performance analytics, and ongoing strategy refinement. A complete social media management company handles all of these as a coordinated system, not as isolated tasks handed to different vendors.' },
  { q: 'How much do social media management services cost for a small business?', a: 'For most small businesses, professional social media management services range from $800 to $3,000 per month depending on the number of platforms, post frequency, content complexity, and whether community management is included. The right number depends on your goals and your competitive situation, not a one-size-fits-all package. We size every engagement around what actually moves the needle for the specific business.' },
  { q: 'How long before social media management produces real results?', a: 'Meaningful engagement growth typically starts showing within 60 to 90 days of consistent, strategy-driven posting. Brand recognition and inbound attribution usually become visible around the 90 to 120-day mark. Social media management is a compounding discipline. The businesses that win on social are the ones that started and stayed consistent long before the results became obvious to anyone watching.' },
  { q: 'Do small businesses in Texas really need social media management?', a: 'Yes, especially in 2026. A Texas small business without consistent social presence is invisible to the growing share of buyers who research on Instagram, check Facebook reviews, and ask AI engines for recommendations before picking up the phone. Social media management services for small business are not about going viral. They are about being findable, looking credible, and showing up consistently while your competitors do not.' },
  { q: 'How does consistent social activity help with AI search citations?', a: 'AI engines like ChatGPT, Perplexity, and Google AI Overviews build answers from brands with consistent, structured online presence. Social activity, branded content, business mentions, and platform engagement all contribute to the brand signal footprint those systems read. A business with a well-structured, consistent social presence has a measurably stronger chance of appearing in AI-generated recommendations than one with a dormant or sporadic profile.' },
  { q: 'Which platforms should a Texas small business actually focus on?', a: 'It depends on your industry and how your specific customers behave. Service businesses like HVAC, roofing, and plumbing typically see the highest ROI from Facebook and Instagram. B2B businesses usually find the most traction on LinkedIn. Restaurants, retail, and consumer brands benefit most from Instagram and TikTok. A social media management agency worth working with tells you which platforms make sense for your business, not which ones they prefer to manage.' },
  { q: 'What is the difference between an agency and doing this in-house?', a: 'An agency brings an established content system, a creative team, platform expertise, and accountability structures that a single in-house hire rarely matches at the same cost. A junior social media hire at $40,000 to $50,000 per year delivers one perspective and one skill set. A social media management company at a fraction of that cost brings a strategist, a content creator, a community manager, and a reporting function working as a coordinated team on your account.' },
  { q: 'Can you manage accounts we already have, or do we start over?', a: 'We work from your existing accounts in almost every engagement. Your history, followers, and existing content are assets we build on, not replace. If your current accounts have structural problems such as incorrect categories, missing contact information, or incomplete bios, we fix those in the first two weeks as part of the onboarding audit before any content goes live.' },
  { q: 'How many posts per month does Vareweb publish for clients?', a: 'Most social media management services engagements we run publish between 16 and 30 posts per month depending on platform mix and content type. Volume is not the goal. Consistent, quality content that serves the algorithm and your audience’s actual interests is. We recommend the right cadence for your specific situation in the initial brand audit, not a default package number.' },
  { q: 'What makes Vareweb different from other social media management companies?', a: 'We treat social media as one layer of a complete brand presence, not a standalone channel. Because Vareweb also provides SEO, web design, and marketing automation services, the social content we produce feeds the same brand signals your website and search presence are already building. When a buyer sees your social profile, visits your website, and then asks ChatGPT who the best provider in your category is, all three channels should point to you. That requires coordination across channels, not just a content calendar and a monthly report.' },
];

function CalendarWidget() {
  const POST_LABELS: Record<PostType, string> = { ig: 'Instagram Post', reel: 'Story / Reel', linkedin: 'LinkedIn / Facebook' };
  const firstDay = 6;
  const daysInMonth = 28;

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-black dark:text-white font-black text-xl">February 2026</h3>
        <div className="flex gap-1.5">
          <div className="w-7 h-7 rounded-full border border-gray-200 dark:border-white/[0.08] flex items-center justify-center text-black/30 dark:text-white/30 text-xs">←</div>
          <div className="w-7 h-7 rounded-full border border-gray-200 dark:border-white/[0.08] flex items-center justify-center text-black/30 dark:text-white/30 text-xs">→</div>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS.map(d => <div key={d} className="text-center text-[9px] font-bold text-black/30 dark:text-white/25 uppercase tracking-wider py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const posts = CALENDAR_DATA[day] || [];
          const hasContent = posts.length > 0;
          return (
            <div key={day} className="group relative">
              <div className={`aspect-square rounded-lg flex flex-col items-center justify-center text-[11px] transition-all duration-200 ${
                hasContent
                  ? 'bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black dark:text-white font-medium hover:border-vare-purple/40 hover:bg-vare-purple/5 dark:hover:bg-vare-purple/10 hover:scale-110 cursor-pointer'
                  : 'text-black/30 dark:text-white/20'
              }`}>
                <span>{day}</span>
                {posts.length > 0 && (
                  <div className="flex gap-0.5 mt-0.5">
                    {posts.map((p, j) => <span key={j} className={`w-1.5 h-1.5 rounded-full ${POST_COLORS[p]}`} />)}
                  </div>
                )}
              </div>
              {hasContent && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-md bg-black dark:bg-white text-white dark:text-black text-[8px] font-bold opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-20 shadow-lg text-center leading-tight max-w-[100px]">
                  {posts.map(p => POST_LABELS[p]).join(', ')}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-gray-100 dark:border-white/[0.06]">
        <div className="text-center"><div className="text-2xl font-black text-vare-purple">16</div><div className="text-[8px] text-black/30 dark:text-white/25 uppercase tracking-widest font-bold">Posts Scheduled</div></div>
        <div className="text-center"><div className="text-2xl font-black text-vare-purple">8</div><div className="text-[8px] text-black/30 dark:text-white/25 uppercase tracking-widest font-bold">Stories / Reels</div></div>
        <div className="text-center"><div className="text-2xl font-black text-vare-purple">6</div><div className="text-[8px] text-black/30 dark:text-white/25 uppercase tracking-widest font-bold">Cross-Platform</div></div>
      </div>
    </div>
  );
}

export default function SocialMediaLayout({ service }: { service: ServiceData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [revealedGaps, setRevealedGaps] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.sm-fade').forEach((el) => {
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
          <div className="sm-fade flex items-center gap-2 text-xs text-black/40 dark:text-white/30 mb-8">
            <Link href="/services" className="hover:text-vare-purple transition-colors">Services</Link>
            <span>/</span>
            <span>Marketing</span>
            <span>/</span>
            <span className="text-black/70 dark:text-white/60">Social Media Management</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <div className="sm-fade mb-10">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-vare-purple" />
                  <span className="text-black/60 dark:text-white/60">Social Media Management Services</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">Dallas, TX</span>
                  <span className="text-black/20 dark:text-white/20 mx-1">&middot;</span>
                  <span className="text-black/60 dark:text-white/60">2026</span>
                </span>
              </div>
              <h1 className="sm-fade text-[clamp(2rem,3vw,3rem)] font-black text-black dark:text-white leading-[1.08] mb-8">
                Social Media Management Services That Build a Brand People Remember and{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light">AI Engines Recognize</span>
              </h1>
              <p className="sm-fade text-black/60 dark:text-white/45 text-lg leading-[1.75] mb-10 max-w-[540px]">
                Vareweb provides social media management services for small businesses in Texas and across the USA. We handle the content, the consistency, the community, and the brand voice that makes your business the one people recognize online and the one AI engines like ChatGPT and Google AI Overviews actually cite when someone searches for what you do.
              </p>
              <div className="sm-fade flex flex-wrap gap-4 mb-14">
                <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Social Audit
                </Link>
                <Link href="/portfolio" className="px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">
                  See Our Work
                </Link>
              </div>
              {/* Stats */}
              <div className="sm-fade flex items-end gap-12">
                {heroStats.map((s, i) => (
                  <div key={i}>
                    <div className={`text-[2rem] font-black leading-none ${i === 0 ? 'text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light' : 'text-black dark:text-white'}`}>{s.value}</div>
                    <div className="text-black/60 dark:text-white/55 text-xs mt-1.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Social Brand Health Check card */}
            <div className="sm-fade hidden lg:flex justify-end">
              <div className="w-full max-w-[440px] rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-[#0d1225]/80 overflow-hidden shadow-xl dark:shadow-none">
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-white/[0.06]">
                  <span className="text-black dark:text-white text-xs font-bold">Social Brand Health Check</span>
                  <span className="text-black/30 dark:text-white/25 text-[9px] uppercase tracking-wider">Typical unmonitored account</span>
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
                <div className="px-5 py-4">
                  <p className="text-black/30 dark:text-white/25 text-[9px] uppercase tracking-wider mb-3">Platforms We Manage</p>
                  <div className="flex flex-wrap gap-2">
                    {platformsManaged.map((p, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-black/70 dark:text-white/60 text-[11px] font-bold">{p}</span>
                    ))}
                  </div>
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
            <span className="text-black/75 dark:text-white/75 text-xs font-bold uppercase tracking-[0.15em]">Campaigns Managed On</span>
            <div className="hidden sm:flex items-center gap-8">
              {['Meta Ads', 'TikTok Ads', 'LinkedIn Ads', 'Google Ads', 'Pinterest'].map((name, i) => (
                <span key={i} className="text-black/65 dark:text-white/65 text-xs font-bold uppercase tracking-[0.15em]">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── What You Are Actually Losing ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">What You Are Actually Losing</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              The Real Cost of an Unmanaged Social{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Presence in 2026</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              Click each gap to reveal what it is actually costing a business in your category. Not hypotheticals. These are the patterns we see every time a new client hands us an account that has been &ldquo;managed in-house&rdquo; or simply left to post whenever someone remembers.
            </p>
          </div>
          <div className="sm-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/[0.06]">
              <span className="text-black/65 dark:text-white/55 text-[10px] font-bold uppercase tracking-[0.15em]">Visibility Gap Explorer</span>
              <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.15em]">{revealedGaps.length} / {visibilityGaps.length} revealed</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y lg:divide-y-0 lg:divide-x divide-gray-200 dark:divide-white/[0.06]">
              {visibilityGaps.map((gap, i) => {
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

      {/* ─── Content Calendar ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade text-center mb-16">
            <span className="text-vare-purple text-[10px] font-bold uppercase tracking-[0.2em] mb-4 block">Content Calendar</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-black dark:text-white leading-tight">
              EVERY DAY.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">PLANNED &amp; PUBLISHED.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left - Info card */}
            <div className="sm-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-8 flex flex-col justify-between">
              <div>
                <p className="text-black/75 dark:text-white/65 text-base leading-relaxed mb-8">
                  We map out a full 30-day content roadmap every month - themes, creative, copy, timing. You approve, we execute. Zero stress on your end.
                </p>
                <ul className="space-y-4 mb-10">
                  {['30-day editorial roadmap', 'Platform-specific creative formats', 'Copy and captions included', 'Client approval before publishing'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-black/60 dark:text-white/60 text-sm">
                      <CheckCircle className="w-5 h-5 text-vare-purple flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2 pt-6 border-t border-gray-100 dark:border-white/[0.06]">
                <div className="flex items-center gap-2 text-[11px]"><span className="w-2.5 h-2.5 rounded-full bg-vare-purple" /> <span className="text-black/70 dark:text-white/65 uppercase tracking-wider font-bold">Instagram Post</span></div>
                <div className="flex items-center gap-2 text-[11px]"><span className="w-2.5 h-2.5 rounded-full bg-vare-pink" /> <span className="text-black/70 dark:text-white/65 uppercase tracking-wider font-bold">Story / Reel</span></div>
                <div className="flex items-center gap-2 text-[11px]"><span className="w-2.5 h-2.5 rounded-full bg-gray-400 dark:bg-white/30" /> <span className="text-black/70 dark:text-white/65 uppercase tracking-wider font-bold">LinkedIn / Facebook</span></div>
              </div>
            </div>

            {/* Right - Interactive Calendar */}
            <div className="sm-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-6 overflow-hidden">
              <CalendarWidget />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Six Ways an Unmanaged Social Presence Is Quietly Costing You Business ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">The Real Problems</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              Six Ways an Unmanaged Social Presence Is{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Quietly Costing You Business</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              Most businesses do not lose customers because their product or service is bad. They lose them because a competitor showed up consistently and they did not. Social media management services for small business are not about going viral. They are about not disappearing.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {painPoints.map((p, i) => (
              <div key={i} className="sm-fade p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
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
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 sm-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Our Approach</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-8">
                Social Media Management Is Infrastructure.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">Most Businesses Treat It Like a Side Project.</span>
              </h2>
              <div className="space-y-6 text-base leading-[1.85]">
                <p className="text-black/70 dark:text-white/65">
                  The reason social media management services fail for small businesses is almost never a budget problem or a platform problem. It is a consistency problem. A post a day when someone has time, a reshare when nothing else comes to mind, and a three-week gap when Q4 hits. The algorithm reads inconsistency as disengagement and stops distributing content to the audience you spent months building. Then the business owner concludes that social media does not work. What does not work is the approach, not the channel.
                </p>
                <p className="text-black/60 dark:text-white/60">
                  As a social media management agency serving businesses across Texas and the USA, we run social media the way a real marketing operation does: documented strategy, repeatable content systems, and a community management process that runs whether your team is slammed or not. We manage 85+ brands across Instagram, Facebook, LinkedIn, and TikTok and produce content that sounds like the brand, not like an agency trying to mimic the brand. And because 2026 means AI engines are now a real discovery channel, every piece of content we publish is structured to build the brand signals that get cited in AI-generated recommendations, not just scroll-stopping on a feed that forgets it in 24 hours.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 sm-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06]">
                  <div className="px-6 py-4"><span className="text-black/70 dark:text-white/70 text-xs font-black uppercase tracking-[0.15em]">Unmanaged Social Presence</span></div>
                  <div className="px-6 py-4"><span className="text-vare-purple text-xs font-black uppercase tracking-[0.15em]">Vareweb Social Media Management</span></div>
                </div>
                {approachTable.map(([old, pro], i) => (
                  <div key={i} className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.06] border-t border-gray-200 dark:border-white/[0.06]">
                    <div className="px-6 py-4"><span className="text-black/55 dark:text-white/50 text-sm leading-snug">{old}</span></div>
                    <div className="px-6 py-4"><span className="text-black/60 dark:text-white/60 text-sm leading-snug">{pro}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Tracking & Signal Quality ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 sm-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Tracking &amp; Signal Quality</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-6">
                Your Results Are Only as Good{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">as Your Tracking</span>
              </h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.8] mb-10 max-w-[520px]">
                Since browser-based tracking lost significant accuracy after iOS 14.5 and growing ad-blocker adoption, the platforms that win are the ones feeding clean, server-side conversion data back into Meta and TikTok&apos;s own optimization systems. Better signal quality means their algorithm finds better customers, faster.
              </p>
              <div className="space-y-6">
                {[
                  { tag: 'CAPI', title: 'Conversion API / Server-Side Tracking', desc: 'Purchase and lead events sent directly from your server, bypassing browser tracking limitations entirely.' },
                  { tag: '1PD', title: 'First-Party Data Matching', desc: 'Hashed customer data fed back into ad platforms to improve targeting and lookalike audience quality.' },
                  { tag: 'UTM', title: 'Clean UTM & Landing Page Mapping', desc: 'Every campaign mapped to a matching landing page, so attribution stays accurate from click to conversion.' },
                  { tag: 'DDA', title: 'Data-Driven Attribution Review', desc: 'Monthly review of which touchpoints are actually driving conversions, not just claiming the last click.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-vare-purple/10 border border-vare-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-vare-purple text-[8px] font-black">{item.tag}</span>
                    </div>
                    <div>
                      <h3 className="text-black dark:text-white font-bold text-base">{item.title}</h3>
                      <p className="text-black/60 dark:text-white/60 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 sm-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-white/[0.06]">
                  <span className="text-black/65 dark:text-white/55 text-[10px] font-bold uppercase tracking-[0.15em]">Tracking Health Check</span>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { label: 'Meta Conversion API', value: 'Connected ✓', color: 'text-emerald-500' },
                    { label: 'Server-side event match quality', value: '8.4 / 10', color: 'text-vare-purple' },
                    { label: 'TikTok Events API', value: 'Connected ✓', color: 'text-emerald-500' },
                    { label: 'UTM coverage across campaigns', value: '100%', color: 'text-vare-purple' },
                    { label: 'Landing page-to-ad match', value: 'Verified ✓', color: 'text-emerald-500' },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm">{row.label}</span>
                      <span className={`${row.color} text-sm font-bold`}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── What We Run ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">What We Do</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              Every Layer of Social Media Management,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Handled</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              A complete social media management company engagement covers strategy through execution through reporting. Not a content calendar dropped in a shared folder once a month. The full system, built and run by a team that knows the platforms and knows your brand.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.features.map((f, i) => (
              <div key={i} className="sm-fade group p-7 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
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

      {/* ─── Process ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Our Process</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              From Brand Audit to Published Content{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">in Under Two Weeks</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">
              We do not start creating content before we understand the brand. Every Vareweb social media management services engagement starts with the strategy work, because content without strategy is just noise with a logo on it.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {service.process.map((step, i) => (
              <div key={i} className="sm-fade p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06]">
                <div className="text-vare-purple text-[11px] font-black uppercase tracking-[0.12em] mb-5">
                  {step.num} / {(processTags[i] ?? step.title.split(' ')[0]).toUpperCase()}
                </div>
                <h3 className="text-black dark:text-white font-bold text-base mb-3 leading-snug">{step.title}</h3>
                <p className="text-black/65 dark:text-white/60 text-base leading-[1.7]">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="sm-fade border-t border-gray-200 dark:border-white/[0.06] pt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '85+', label: 'Brands actively managed across Texas and the USA' },
                { value: '200+', label: 'Posts published per month across all active client accounts' },
                { value: '3.2x', label: 'Average engagement rate lift within first 90 days' },
                { value: '94%', label: 'Client retention rate across all active engagements' },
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

      {/* ─── Tech Stack ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade text-center mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Platforms &amp; Tools</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15]">
              Built On{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Industry Leaders</span>
            </h2>
          </div>
          <div className="sm-fade flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {service.technologies.map((tech, i) => (
              <span key={i} className="px-5 py-2.5 rounded-full bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] text-black/70 dark:text-white/65 text-xs font-bold uppercase tracking-wider hover:border-vare-purple/30 dark:hover:border-vare-purple/20 hover:text-vare-purple transition-all cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Platform Specialties ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Platform Specialties</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              The Right Ad Platform{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">For Your Funnel</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">Every platform buys attention differently. We match the platform - and the budget split - to where your customers actually convert.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { tag: 'META', title: 'Facebook & Instagram Ads', desc: 'The broadest targeting and retargeting infrastructure available. Ideal for both cold prospecting and warm conversion.', bullets: ['Advantage+ & manual campaign structure', 'Dynamic retargeting catalogs', 'Conversion API implementation', 'Creative testing at scale'], stat: '4.1x', statLabel: 'avg. client ROAS' },
              { tag: 'TIKTOK', title: 'TikTok Ads', desc: 'Native, fast-moving creative built for the For You page - where production speed matters as much as targeting.', bullets: ['Spark Ads & creator partnerships', 'TikTok Events API setup', 'Rapid creative iteration cycles', 'Cold-audience prospecting at scale'], stat: '-41%', statLabel: 'avg. CPA vs. cold Meta' },
              { tag: 'LINKEDIN', title: 'LinkedIn Ads', desc: 'The highest-cost, highest-precision platform for reaching specific job titles, industries, and company sizes in B2B.', bullets: ['Job title & company targeting', 'Lead Gen Forms setup', 'Account-based marketing campaigns', 'Sponsored content & InMail'], stat: '+95%', statLabel: 'avg. lead quality score' },
              { tag: 'MULTI-PLATFORM', title: 'Cross-Platform Strategy', desc: 'Budget allocated dynamically across platforms based on where the marginal dollar is currently performing best.', bullets: ['Unified attribution & reporting', 'Cross-platform retargeting sequences', 'Incrementality & budget testing', 'Single point of account management'], stat: '+28%', statLabel: 'blended ROAS vs. single platform' },
            ].map((item, i) => (
              <div key={i} className="sm-fade group flex flex-col p-6 rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] hover:border-vare-purple/30 dark:hover:border-vare-purple/15 transition-all">
                <div className="text-xs text-vare-purple uppercase tracking-[0.15em] font-bold mb-2">{item.tag}</div>
                <h3 className="text-black dark:text-white font-bold text-base mb-3">{item.title}</h3>
                <p className="text-black/65 dark:text-white/60 text-base leading-[1.7] mb-5">{item.desc}</p>
                <ul className="space-y-2 mb-auto">
                  {item.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-black/60 dark:text-white/60 text-[13px]">
                      <span className="text-vare-purple/60 mt-px">→</span><span>{b}</span>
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

      {/* ─── Results In The Wild ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Results In The Wild</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              What Consistent Social Media Management{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">Actually Produces</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">Representative outcomes from real client engagements. Not follower counts and impressions. Engagement growth, inbound attribution, and AI citation shifts that showed up in the business, not just in a reporting dashboard.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {socialCaseStudies.map((cs, i) => (
              <div key={i} className="sm-fade flex flex-col rounded-2xl bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none border border-gray-200 dark:border-white/[0.06] overflow-hidden">
                <div className="p-5 bg-gray-50 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/[0.06]">
                  <div className="flex gap-3">{cs.kpis.map((k, j) => (
                    <div key={j} className="px-3 py-2 rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06]">
                      <div className="text-[8px] text-black/30 dark:text-white/25 uppercase">{k.l}</div>
                      <div className="text-base font-black text-vare-purple">{k.v}</div>
                    </div>
                  ))}</div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-xs text-vare-purple uppercase tracking-[0.15em] font-bold mb-2">{cs.cat}</div>
                  <h3 className="text-black dark:text-white font-bold text-xl mb-6">{cs.name}</h3>
                  <div className="flex items-end gap-6 mb-6">{cs.stats.map((s, j) => (
                    <div key={j}><div className="text-2xl font-black text-vare-purple leading-none">{s.v}</div><div className="text-black/25 dark:text-white/25 text-[10px] mt-1">{s.l}</div></div>
                  ))}</div>
                  <div className="mt-auto pt-5 border-t border-gray-100 dark:border-white/[0.05]">
                    <p className="text-black/60 dark:text-white/60 text-[13px] leading-[1.7]  mb-2">&ldquo;{cs.quote}&rdquo;</p>
                    <p className="text-black/55 dark:text-white/50 text-xs">- {cs.author}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="sm-fade text-center">
            <Link href="/portfolio" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-vare-purple to-vare-pink text-white font-bold text-sm rounded-full hover:opacity-90 hover:shadow-lg hover:shadow-vare-purple/30 transition-all duration-300">View All Case Studies</Link>
          </div>
        </div>
      </section>

      {/* ─── Connected To Marketing ─── */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 sm-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Connected To The Rest Of Your Marketing</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-6">
                Paid Social Works Best{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">With a Landing Page That Converts</span>
              </h2>
              <p className="text-black/65 dark:text-white/60 text-base leading-[1.8] mb-10 max-w-[520px]">
                The best ad campaign in the world can&apos;t fix a landing page that doesn&apos;t load fast or doesn&apos;t match what the ad promised. We coordinate paid social directly with our web design and SEO teams, so traffic lands somewhere built to convert it - not a generic homepage.
              </p>
              <ul className="space-y-4">
                {['Dedicated, ad-matched landing pages', 'Page speed optimized for paid traffic', 'Coordinated with our organic social & SEO teams', 'Shared first-party data across channels'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-black/60 dark:text-white/60 text-sm">
                    <CheckCircle className="w-4 h-4 text-vare-purple flex-shrink-0" /><span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 sm-fade">
              <div className="rounded-2xl border border-gray-200 dark:border-white/[0.08] overflow-hidden">
                <div className="divide-y divide-gray-200 dark:divide-white/[0.06]">
                  {[
                    { label: 'Landing page load time', value: '< 1.5s', color: 'text-vare-purple-light' },
                    { label: 'Ad-to-page message match', value: 'Verified ✓', color: 'text-emerald-500' },
                    { label: 'Mobile conversion rate', value: 'Optimized ✓', color: 'text-emerald-500' },
                    { label: 'Cross-channel attribution', value: 'Active', color: 'text-emerald-500', dot: true },
                    { label: 'Reporting cadence', value: 'Weekly', color: 'text-vare-purple-light' },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm">{row.label}</span>
                      <span className={`${row.color} text-sm font-bold flex items-center gap-1.5`}>{row.value}{row.dot && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Creative Testing ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm-fade mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
              <span className="w-2 h-2 rounded-full bg-vare-purple" />
              <span className="text-vare-purple">Creative Testing In Practice</span>
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white leading-[1.15] mb-5">
              We Don&apos;t Guess Which Ad Wins.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light ">We Test Until We Know.</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl text-base">Every campaign launches with multiple creative variants running in parallel against the same audience. Underperformers get killed early; winners get scaled - usually within the first two weeks of spend.</p>
          </div>
          <div className="sm-fade rounded-2xl border border-gray-200 dark:border-white/[0.06] overflow-hidden">
            <div className="grid grid-cols-[1fr_80px_80px_100px] sm:grid-cols-[1fr_100px_100px_120px] text-[10px] text-black/60 dark:text-white/55 uppercase tracking-widest font-bold px-5 py-3 border-b border-gray-200 dark:border-white/[0.06]">
              <span>Creative Variant</span><span className="text-center">CTR</span><span className="text-center">CPA</span><span className="text-center">Status</span>
            </div>
            {[
              { name: 'UGC Testimonial - Hook A', sub: '15 sec vertical video', ctr: '3.4%', cpa: '$14.80', status: 'SCALED', sColor: 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30' },
              { name: 'Product Demo - Static', sub: 'Single image carousel', ctr: '1.9%', cpa: '$31.20', status: 'KILLED', sColor: 'bg-gray-200 dark:bg-white/[0.06] text-black/60 dark:text-white/55 border-gray-300 dark:border-white/[0.08]' },
              { name: 'Founder Story - Hook B', sub: '30 sec vertical video', ctr: '2.6%', cpa: '$22.10', status: 'TESTING', sColor: 'bg-vare-purple/10 text-vare-purple border-vare-purple/20' },
              { name: 'Before/After - Carousel', sub: '4 slide carousel', ctr: '3.1%', cpa: '$16.50', status: 'SCALED', sColor: 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30' },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-[1fr_80px_80px_100px] sm:grid-cols-[1fr_100px_100px_120px] items-center px-5 py-4 border-b border-gray-200 dark:border-white/[0.06] last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] flex-shrink-0" />
                  <div>
                    <p className="text-black dark:text-white text-sm font-bold">{row.name}</p>
                    <p className="text-black/30 dark:text-white/25 text-[10px]">{row.sub}</p>
                  </div>
                </div>
                <span className={`text-center text-sm font-bold ${row.status === 'KILLED' ? 'text-black/30 dark:text-white/25' : 'text-vare-purple'}`}>{row.ctr}</span>
                <span className={`text-center text-sm font-bold ${row.status === 'KILLED' ? 'text-black/30 dark:text-white/25' : 'text-black dark:text-white'}`}>{row.cpa}</span>
                <div className="flex justify-center"><span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider border ${row.sColor}`}>{row.status}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceBlogSection
        keyword="social media advertising"
        heading="Paid Social"
        accentText="Insights"
        fadeClass="sm-fade"
      />

      {/* ─── FAQ ─── */}
      <section className="py-24 sm:py-28 bg-gray-50 dark:bg-[#0d1225]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="sm-fade">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Questions and Answers</span>
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-black text-black dark:text-white leading-tight mb-4">
                Straight Answers on{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-purple-light">Social Media Management</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 text-base leading-relaxed">The questions we get asked most often before a new client decides to work with us as their social media management agency. Answered the way we would answer them in a call, not with the vague non-answers most agency FAQ pages give you.</p>
            </div>
            <div className="space-y-3">
              {socialFaqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={i} className="sm-fade rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] overflow-hidden">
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
          <div className="sm-fade rounded-[2rem] bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-[#0d1225] dark:via-[#0a0e1a] dark:to-[#0a0e1a] border border-gray-200 dark:border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vare-purple/[0.06] dark:bg-vare-purple/[0.08] rounded-full blur-[150px]" />
            <div className="relative z-10 py-16 sm:py-20 px-8 sm:px-12 md:px-20 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] text-xs font-bold uppercase tracking-[0.15em] mb-8">
                <span className="w-2 h-2 rounded-full bg-vare-purple" />
                <span className="text-vare-purple">Start Today</span>
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 leading-[1.15]">
                Your Competitors Are Showing Up Consistently.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light ">You Should Be Too.</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto mb-10 text-base leading-relaxed">
                Get a free social brand audit and find out exactly where your current presence is losing you visibility, credibility, and leads before the next buyer decides between you and someone who posts every week.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-vare-purple via-vare-pink to-vare-purple-light text-white font-bold text-sm rounded-full hover:shadow-[0_10px_40px_rgba(99,53,133,0.35)] transition-all hover:-translate-y-0.5">
                  Get a Free Social Brand Audit
                </Link>
                <Link href="/contact" className="px-10 py-4 bg-transparent text-black/80 dark:text-white/80 font-bold text-sm rounded-full border border-gray-300 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                  Talk to Our Team
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-10 text-black/40 dark:text-white/30 text-[13px]">
                {['Free brand audit included', 'No long-term lock-in', 'Transparent monthly reporting', '85+ brands actively managed'].map((item, i) => (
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
